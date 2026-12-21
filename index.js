/**
 * Host half of Calendar planner.
 *
 * One durable state document holds projects and their steps. The browser page
 * and the model-facing calendar_planner tool both call the same operations on
 * one CalendarPlanner instance, so a change made in chat appears in the page
 * and vice versa.
 */
import { randomUUID } from 'node:crypto'

export const name = 'calendar-planner'
export const inject = ['storageDomain', 'tools', 'connection']

const TONES = ['blue', 'sage', 'amber', 'coral']
const PRIORITIES = ['low', 'medium', 'high']
const HTTP_PATH = '/api/calendar-planner'
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const MAX_PROJECTS = 200
const MAX_STEPS = 5000
const DEFAULT_DAILY_MINUTES = 60

class PlannerError extends Error {
  constructor(message, code = 'invalid_input', status = 400) {
    super(message)
    this.name = 'PlannerError'
    this.code = code
    this.status = status
  }
}

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function clone(value) {
  return JSON.parse(JSON.stringify(value))
}

function isoNow() {
  return new Date().toISOString()
}

function localToday() {
  const now = new Date()
  const year = String(now.getFullYear()).padStart(4, '0')
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function newId(prefix) {
  return `${prefix}_${randomUUID().replaceAll('-', '').slice(0, 12)}`
}

function isDate(value) {
  if (typeof value !== 'string' || !DATE_RE.test(value)) return false
  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
}

function requireDate(value, label) {
  if (!isDate(value)) {
    throw new PlannerError(`${label} must be a real date in YYYY-MM-DD format.`)
  }
  return value
}

function addDays(date, days) {
  const [year, month, day] = date.split('-').map(Number)
  const value = new Date(Date.UTC(year, month - 1, day + days))
  return value.toISOString().slice(0, 10)
}

function weekday(date) {
  return new Date(`${date}T00:00:00.000Z`).getUTCDay()
}

function nextWorkday(date, skipWeekends) {
  let cursor = date
  while (skipWeekends && (weekday(cursor) === 0 || weekday(cursor) === 6)) {
    cursor = addDays(cursor, 1)
  }
  return cursor
}

function cleanText(value, label, { required = true, max = 160 } = {}) {
  if (value === undefined || value === null) {
    if (required) throw new PlannerError(`${label} is required.`)
    return ''
  }
  if (typeof value !== 'string') throw new PlannerError(`${label} must be a string.`)
  const text = value.trim()
  if (required && text.length === 0) throw new PlannerError(`${label} cannot be empty.`)
  if (text.length > max) throw new PlannerError(`${label} cannot exceed ${max} characters.`)
  return text
}

function cleanTone(value) {
  if (value === undefined) return undefined
  if (!TONES.includes(value)) throw new PlannerError(`tone must be one of: ${TONES.join(', ')}.`)
  return value
}

function cleanPriority(value) {
  if (value === undefined) return 'medium'
  if (!PRIORITIES.includes(value)) {
    throw new PlannerError(`priority must be one of: ${PRIORITIES.join(', ')}.`)
  }
  return value
}

function cleanEstimate(value, fallback = 30) {
  if (value === undefined || value === null) return fallback
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 1 || value > 1440) {
    throw new PlannerError('estimateMinutes must be an integer between 1 and 1440.')
  }
  return value
}

function cleanBoolean(value, fallback, label) {
  if (value === undefined) return fallback
  if (typeof value !== 'boolean') throw new PlannerError(`${label} must be a boolean.`)
  return value
}

function allowedPatch(patch, fields, label) {
  if (!isRecord(patch)) throw new PlannerError(`${label} must be an object.`)
  const unknown = Object.keys(patch).filter(key => patch[key] !== undefined && !fields.includes(key))
  if (unknown.length > 0) {
    throw new PlannerError(`${label} does not accept: ${unknown.join(', ')}.`)
  }
}

function emptyState() {
  return { version: 1, projects: [], steps: [] }
}

/** Runtime schema consumed by storageDomain's Zod-shaped table contract. */
const stateSchema = {
  parse(value) {
    if (!isRecord(value)) throw new Error('state must be an object')
    if (value.version !== 1) throw new Error('state.version must be 1')
    if (!Array.isArray(value.projects)) throw new Error('state.projects must be an array')
    if (!Array.isArray(value.steps)) throw new Error('state.steps must be an array')
    if (value.projects.length > MAX_PROJECTS) throw new Error('state has too many projects')
    if (value.steps.length > MAX_STEPS) throw new Error('state has too many steps')
    const projectIds = new Set()
    for (const [index, project] of value.projects.entries()) {
      const where = `projects[${index}]`
      if (!isRecord(project)) throw new Error(`${where} must be an object`)
      if (typeof project.id !== 'string' || project.id.length === 0) throw new Error(`${where}.id is invalid`)
      if (projectIds.has(project.id)) throw new Error(`${where}.id is duplicated`)
      projectIds.add(project.id)
      if (typeof project.title !== 'string' || project.title.trim().length === 0) throw new Error(`${where}.title is invalid`)
      if (typeof project.goal !== 'string') throw new Error(`${where}.goal is invalid`)
      if (!isDate(project.startDate) || !isDate(project.deadline)) throw new Error(`${where} has an invalid date`)
      if (project.deadline < project.startDate) throw new Error(`${where}.deadline precedes startDate`)
      if (!TONES.includes(project.tone)) throw new Error(`${where}.tone is invalid`)
      if (typeof project.createdAt !== 'string' || typeof project.updatedAt !== 'string') throw new Error(`${where} timestamps are invalid`)
    }
    const stepIds = new Set()
    for (const [index, step] of value.steps.entries()) {
      const where = `steps[${index}]`
      if (!isRecord(step)) throw new Error(`${where} must be an object`)
      if (typeof step.id !== 'string' || step.id.length === 0) throw new Error(`${where}.id is invalid`)
      if (stepIds.has(step.id)) throw new Error(`${where}.id is duplicated`)
      stepIds.add(step.id)
      if (!projectIds.has(step.projectId)) throw new Error(`${where}.projectId does not name a project`)
      if (typeof step.title !== 'string' || step.title.trim().length === 0) throw new Error(`${where}.title is invalid`)
      if (typeof step.note !== 'string') throw new Error(`${where}.note is invalid`)
      if (typeof step.stage !== 'string') throw new Error(`${where}.stage is invalid`)
      if (step.date !== null && !isDate(step.date)) throw new Error(`${where}.date is invalid`)
      if (!Number.isInteger(step.estimateMinutes) || step.estimateMinutes < 1 || step.estimateMinutes > 1440) throw new Error(`${where}.estimateMinutes is invalid`)
      if (!PRIORITIES.includes(step.priority)) throw new Error(`${where}.priority is invalid`)
      if (typeof step.done !== 'boolean') throw new Error(`${where}.done is invalid`)
      if (step.completedAt !== null && typeof step.completedAt !== 'string') throw new Error(`${where}.completedAt is invalid`)
      if (!Number.isInteger(step.order) || step.order < 0) throw new Error(`${where}.order is invalid`)
      if (typeof step.createdAt !== 'string' || typeof step.updatedAt !== 'string') throw new Error(`${where} timestamps are invalid`)
    }
    return value
  },
}

/**
 * The single state document makes each mutation durable in one write.
 * No module import is needed for the spec: only its descriptor and `parse`
 * hook are read by the running storage-domain facility.
 */
const stateDomain = {
  name: 'calendar_planner',
  version: 1,
  tables: { state: { valueSchema: stateSchema } },
}

class CalendarPlanner {
  constructor(ctx) {
    this.ctx = ctx
    this.domain = undefined
    this.cache = emptyState()
    this.closed = false
    this.queue = Promise.resolve()
    this.ready = ctx.storageDomain.open(stateDomain).then(async domain => {
      if (this.closed) {
        await domain.close()
        throw new PlannerError('Calendar planner is shutting down.', 'closed', 503)
      }
      this.domain = domain
      const stored = domain.table('state').get('main')
      if (stored === undefined) {
        this.cache = emptyState()
        await domain.table('state').put('main', this.cache)
      } else {
        this.cache = stored
      }
      return domain
    })
    // A later route or tool call awaits this promise and reports its failure.
    this.ready.catch(() => {})
  }

  async close() {
    this.closed = true
    await this.queue.catch(() => {})
    try {
      const domain = this.domain ?? await this.ready
      await domain.close()
    } catch {
      // Opening may already have failed or closed the unit.
    }
    this.domain = undefined
  }

  async getState() {
    await this.ready
    if (this.closed) throw new PlannerError('Calendar planner is shutting down.', 'closed', 503)
    const stored = this.domain.table('state').get('main') ?? emptyState()
    this.cache = stored
    return clone(stored)
  }

  snapshot() {
    return clone(this.cache)
  }

  mutate(change) {
    const run = this.queue.then(async () => {
      const draft = await this.getState()
      const result = await change(draft)
      stateSchema.parse(draft)
      if (this.closed) throw new PlannerError('Calendar planner is shutting down.', 'closed', 503)
      await this.domain.table('state').put('main', draft)
      this.cache = draft
      return clone(result)
    })
    this.queue = run.catch(() => {})
    return run
  }

  async createProject(input) {
    if (!isRecord(input)) throw new PlannerError('Project input must be an object.')
    const allowed = ['title', 'goal', 'startDate', 'deadline', 'tone']
    allowedPatch(input, allowed, 'project')
    const title = cleanText(input.title, 'title', { max: 160 })
    const goal = cleanText(input.goal, 'goal', { required: false, max: 2000 })
    const startDate = input.startDate === undefined ? localToday() : requireDate(input.startDate, 'startDate')
    const deadline = input.deadline === undefined ? addDays(startDate, 30) : requireDate(input.deadline, 'deadline')
    if (deadline < startDate) throw new PlannerError('deadline cannot be earlier than startDate.')
    const tone = cleanTone(input.tone) ?? 'blue'
    return this.mutate(state => {
      if (state.projects.length >= MAX_PROJECTS) throw new PlannerError('The project limit has been reached.')
      const now = isoNow()
      const project = {
        id: newId('prj'), title, goal, startDate, deadline, tone, createdAt: now, updatedAt: now,
      }
      state.projects.push(project)
      return { project }
    })
  }

  async updateProject(id, patch) {
    if (typeof id !== 'string' || id.length === 0) throw new PlannerError('projectId is required.')
    allowedPatch(patch, ['title', 'goal', 'startDate', 'deadline', 'tone'], 'project patch')
    return this.mutate(state => {
      const project = state.projects.find(item => item.id === id)
      if (project === undefined) throw new PlannerError('Project not found.', 'project_not_found', 404)
      const next = { ...project }
      if (patch.title !== undefined) next.title = cleanText(patch.title, 'title', { max: 160 })
      if (patch.goal !== undefined) next.goal = cleanText(patch.goal, 'goal', { required: false, max: 2000 })
      if (patch.startDate !== undefined) next.startDate = requireDate(patch.startDate, 'startDate')
      if (patch.deadline !== undefined) next.deadline = requireDate(patch.deadline, 'deadline')
      if (patch.tone !== undefined) next.tone = cleanTone(patch.tone)
      if (next.deadline < next.startDate) throw new PlannerError('deadline cannot be earlier than startDate.')
      next.updatedAt = isoNow()
      Object.assign(project, next)
      return { project }
    })
  }

  async deleteProject(id) {
    if (typeof id !== 'string' || id.length === 0) throw new PlannerError('projectId is required.')
    return this.mutate(state => {
      const index = state.projects.findIndex(item => item.id === id)
      if (index === -1) throw new PlannerError('Project not found.', 'project_not_found', 404)
      const [project] = state.projects.splice(index, 1)
      const before = state.steps.length
      state.steps = state.steps.filter(step => step.projectId !== id)
      return { project, removedSteps: before - state.steps.length }
    })
  }

  async addSteps(projectId, inputs) {
    if (typeof projectId !== 'string' || projectId.length === 0) throw new PlannerError('projectId is required.')
    if (!Array.isArray(inputs) || inputs.length === 0) throw new PlannerError('steps must be a non-empty array.')
    if (inputs.length > 100) throw new PlannerError('Add at most 100 steps in one call.')
    const fields = ['title', 'note', 'stage', 'date', 'estimateMinutes', 'priority']
    const parsed = inputs.map((input, index) => {
      if (!isRecord(input)) throw new PlannerError(`steps[${index}] must be an object.`)
      allowedPatch(input, fields, `steps[${index}]`)
      let date = null
      if (input.date !== undefined && input.date !== null) date = requireDate(input.date, `steps[${index}].date`)
      return {
        title: cleanText(input.title, `steps[${index}].title`, { max: 240 }),
        note: cleanText(input.note, `steps[${index}].note`, { required: false, max: 4000 }),
        stage: cleanText(input.stage, `steps[${index}].stage`, { required: false, max: 60 }),
        date,
        estimateMinutes: cleanEstimate(input.estimateMinutes, 30),
        priority: cleanPriority(input.priority),
      }
    })
    return this.mutate(state => {
      if (!state.projects.some(project => project.id === projectId)) {
        throw new PlannerError('Project not found.', 'project_not_found', 404)
      }
      if (state.steps.length + parsed.length > MAX_STEPS) throw new PlannerError('The step limit has been reached.')
      let order = state.steps.filter(step => step.projectId === projectId).reduce((max, step) => Math.max(max, step.order), 0)
      const now = isoNow()
      const added = parsed.map(input => ({
        id: newId('stp'), projectId, ...input, done: false, completedAt: null, order: ++order, createdAt: now, updatedAt: now,
      }))
      state.steps.push(...added)
      return { projectId, steps: added }
    })
  }

  async updateStep(id, patch) {
    if (typeof id !== 'string' || id.length === 0) throw new PlannerError('stepId is required.')
    allowedPatch(patch, ['title', 'note', 'stage', 'date', 'estimateMinutes', 'priority', 'done'], 'step patch')
    return this.mutate(state => {
      const step = state.steps.find(item => item.id === id)
      if (step === undefined) throw new PlannerError('Step not found.', 'step_not_found', 404)
      const next = { ...step }
      if (patch.title !== undefined) next.title = cleanText(patch.title, 'title', { max: 240 })
      if (patch.note !== undefined) next.note = cleanText(patch.note, 'note', { required: false, max: 4000 })
      if (patch.stage !== undefined) next.stage = cleanText(patch.stage, 'stage', { required: false, max: 60 })
      if (patch.date !== undefined) next.date = patch.date === null ? null : requireDate(patch.date, 'date')
      if (patch.estimateMinutes !== undefined) next.estimateMinutes = cleanEstimate(patch.estimateMinutes, step.estimateMinutes)
      if (patch.priority !== undefined) next.priority = cleanPriority(patch.priority)
      if (patch.done !== undefined) {
        if (typeof patch.done !== 'boolean') throw new PlannerError('done must be a boolean.')
        if (patch.done && !step.done) next.completedAt = isoNow()
        if (!patch.done) next.completedAt = null
        next.done = patch.done
      }
      next.updatedAt = isoNow()
      Object.assign(step, next)
      return { step }
    })
  }

  async deleteStep(id) {
    if (typeof id !== 'string' || id.length === 0) throw new PlannerError('stepId is required.')
    return this.mutate(state => {
      const index = state.steps.findIndex(item => item.id === id)
      if (index === -1) throw new PlannerError('Step not found.', 'step_not_found', 404)
      const [step] = state.steps.splice(index, 1)
      return { deleted: step }
    })
  }

  async autoSchedule(projectId, options = {}) {
    if (typeof projectId !== 'string' || projectId.length === 0) throw new PlannerError('projectId is required.')
    if (!isRecord(options)) throw new PlannerError('schedule options must be an object.')
    allowedPatch(options, ['fromDate', 'dailyMinutes', 'skipWeekends', 'includeScheduled'], 'schedule options')
    if (options.fromDate !== undefined) requireDate(options.fromDate, 'fromDate')
    const requestedMinutes = options.dailyMinutes
    if (requestedMinutes !== undefined
      && (typeof requestedMinutes !== 'number' || !Number.isInteger(requestedMinutes) || requestedMinutes < 10 || requestedMinutes > 720)) {
      throw new PlannerError('dailyMinutes must be an integer between 10 and 720.')
    }
    const skipWeekends = cleanBoolean(options.skipWeekends, true, 'skipWeekends')
    const includeScheduled = cleanBoolean(options.includeScheduled, false, 'includeScheduled')
    return this.mutate(state => {
      const project = state.projects.find(item => item.id === projectId)
      if (project === undefined) throw new PlannerError('Project not found.', 'project_not_found', 404)
      const dailyMinutes = requestedMinutes ?? DEFAULT_DAILY_MINUTES
      const fromDate = options.fromDate ?? (localToday() > project.startDate ? localToday() : project.startDate)
      const targets = state.steps
        .filter(step => step.projectId === projectId && !step.done && (includeScheduled || step.date === null))
        .sort((a, b) => a.order - b.order)
      const meta = { projectId, updated: targets.length, stepIds: [], lastDate: null, overflow: 0, dailyMinutes, fromDate, skipWeekends, includeScheduled }
      if (targets.length === 0) return meta
      const targetIds = new Set(targets.map(step => step.id))
      const load = new Map()
      for (const step of state.steps) {
        if (step.projectId !== projectId || step.done || step.date === null || targetIds.has(step.id) || step.date < fromDate) continue
        load.set(step.date, Math.min(dailyMinutes, (load.get(step.date) ?? 0) + step.estimateMinutes))
      }
      let cursor = nextWorkday(fromDate, skipWeekends)
      const now = isoNow()
      for (const step of targets) {
        let placed = false
        for (;;) {
          cursor = nextWorkday(cursor, skipWeekends)
          const used = load.get(cursor) ?? 0
          const fits = used + step.estimateMinutes <= dailyMinutes
          const oversizedOnEmptyDay = used === 0 && step.estimateMinutes > dailyMinutes
          if (!fits && !oversizedOnEmptyDay) {
            cursor = nextWorkday(addDays(cursor, 1), skipWeekends)
            continue
          }
          step.date = cursor
          step.updatedAt = now
          load.set(cursor, Math.min(dailyMinutes, used + step.estimateMinutes))
          meta.stepIds.push(step.id)
          meta.lastDate = cursor
          if (step.date > project.deadline) meta.overflow++
          if ((load.get(cursor) ?? 0) >= dailyMinutes) cursor = nextWorkday(addDays(cursor, 1), skipWeekends)
          placed = true
          break
        }
        if (!placed) throw new PlannerError('Could not find a day for a step.')
      }
      return meta
    })
  }
}

async function dispatchHttp(planner, payload) {
  if (!isRecord(payload)) throw new PlannerError('Request body must be a JSON object.')
  if (typeof payload.method !== 'string') throw new PlannerError('method is required.')
  const args = payload.args === undefined ? {} : payload.args
  if (!isRecord(args)) throw new PlannerError('args must be an object.')
  switch (payload.method) {
    case 'getState': return planner.getState()
    case 'createProject': return planner.createProject(args)
    case 'updateProject': return planner.updateProject(args.id, args.patch)
    case 'deleteProject': return planner.deleteProject(args.id)
    case 'addSteps': return planner.addSteps(args.projectId, args.steps)
    case 'updateStep': return planner.updateStep(args.id, args.patch)
    case 'deleteStep': return planner.deleteStep(args.id)
    case 'autoSchedule': return planner.autoSchedule(args.projectId, args.options)
    default: throw new PlannerError(`Unknown method: ${payload.method}`, 'unknown_method', 404)
  }
}

function jsonResponse(data, status = 200) {
  return Response.json(data, { status, headers: { 'cache-control': 'no-store' } })
}

async function runTool(planner, args) {
  if (!isRecord(args)) throw new PlannerError('Arguments must be an object.')
  const { action } = args
  switch (action) {
    case 'get_state': {
      let state = await planner.getState()
      if (args.projectId !== undefined) {
        if (!state.projects.some(project => project.id === args.projectId)) {
          throw new PlannerError('Project not found.', 'project_not_found', 404)
        }
        state = { ...state, projects: state.projects.filter(project => project.id === args.projectId) }
      }
      let steps = state.steps
      if (args.projectId !== undefined) steps = steps.filter(step => step.projectId === args.projectId)
      if (args.fromDate !== undefined) {
        const from = requireDate(args.fromDate, 'fromDate')
        steps = steps.filter(step => step.date !== null && step.date >= from)
      }
      if (args.toDate !== undefined) {
        const to = requireDate(args.toDate, 'toDate')
        steps = steps.filter(step => step.date !== null && step.date <= to)
      }
      if (args.includeDone === false) steps = steps.filter(step => !step.done)
      steps.sort((a, b) => a.order - b.order)
      return { projects: state.projects, steps }
    }
    case 'create_project': {
      const input = { title: args.title }
      for (const key of ['goal', 'startDate', 'deadline', 'tone']) {
        if (args[key] !== undefined) input[key] = args[key]
      }
      return planner.createProject(input)
    }
    case 'update_project': {
      return planner.updateProject(args.projectId, args.patch)
    }
    case 'delete_project': {
      return planner.deleteProject(args.projectId)
    }
    case 'add_steps': {
      return planner.addSteps(args.projectId, args.steps)
    }
    case 'update_step': {
      return planner.updateStep(args.stepId, args.patch)
    }
    case 'delete_step': {
      return planner.deleteStep(args.stepId)
    }
    case 'auto_schedule': {
      const options = {}
      for (const key of ['fromDate', 'dailyMinutes', 'skipWeekends', 'includeScheduled']) {
        if (args[key] !== undefined) options[key] = args[key]
      }
      return planner.autoSchedule(args.projectId, options)
    }
    default:
      throw new PlannerError(`Unknown action: ${String(action)}`, 'unknown_action', 400)
  }
}

const TOOL_DESCRIPTION = [
  'Plan projects on the user\'s built-in Calendar planner calendar and daily to-do list.',
  'This is durable data shared with the "日历计划 / Calendar planner" page in the DSH sidebar; it is not an external system calendar.',
  'Use it when the user wants to manage a project, break a goal into concrete steps, schedule work, or track calendar to-dos.',
  'Typical workflow: create_project -> add_steps (write concrete, ordered, outcome-oriented steps with a short stage name and a realistic estimateMinutes) -> auto_schedule -> get_state.',
  'The returned ids are required for later operations. Dates are YYYY-MM-DD. Steps without a date are in the backlog; auto_schedule fills unscheduled incomplete steps in order onto workdays without exceeding dailyMinutes, and reports overflow past the project deadline.',
  'To change a single step (including marking it done or moving it to another date), use update_step. Use delete_project or delete_step only when the user clearly intends removal.',
].join(' ')

const TOOL_PARAMETERS = {
  type: 'object',
  additionalProperties: false,
  properties: {
    action: {
      type: 'string',
      enum: ['get_state', 'create_project', 'update_project', 'delete_project', 'add_steps', 'update_step', 'delete_step', 'auto_schedule'],
      description: 'Operation to perform.',
    },
    projectId: { type: 'string', description: 'Project id returned by create_project or get_state.' },
    stepId: { type: 'string', description: 'Step id returned by add_steps or get_state.' },
    title: { type: 'string', description: 'Project title (create_project). Keep it short and recognizable.' },
    goal: { type: 'string', description: 'Optional outcome or definition of done (create_project).' },
    startDate: { type: 'string', description: 'Project start date YYYY-MM-DD (create_project; defaults to today).' },
    deadline: { type: 'string', description: 'Project deadline YYYY-MM-DD (create_project; defaults to startDate + 30 days).' },
    tone: { type: 'string', enum: TONES, description: 'Optional project accent: blue, sage, amber, or coral.' },
    steps: {
      type: 'array',
      description: 'Ordered concrete steps to append (add_steps). Give each a specific deliverable and realistic minutes; use stage to group related steps. Leave date unset unless the user specified a date.',
      items: {
        type: 'object',
        additionalProperties: false,
        properties: {
          title: { type: 'string', description: 'A concrete, actionable step.' },
          note: { type: 'string', description: 'Optional detail, checklist, or output.' },
          stage: { type: 'string', description: 'Short phase name such as 准备, 执行, 收尾; omit for the default group.' },
          date: { type: ['string', 'null'], description: 'Optional YYYY-MM-DD, or null for the backlog.' },
          estimateMinutes: { type: 'integer', description: 'Estimated focus time in minutes (1-1440; usually 15-180).' },
          priority: { type: 'string', enum: PRIORITIES, description: 'low, medium, or high.' },
        },
        required: ['title'],
      },
    },
    patch: {
      type: 'object',
      description: 'Fields to change (update_project accepts title, goal, startDate, deadline, tone; update_step accepts title, note, stage, date, estimateMinutes, priority, done).',
      additionalProperties: true,
      properties: {
        title: { type: 'string' }, goal: { type: 'string' }, startDate: { type: 'string' }, deadline: { type: 'string' }, tone: { type: 'string', enum: TONES },
        note: { type: 'string' }, stage: { type: 'string' }, date: { type: ['string', 'null'] }, estimateMinutes: { type: 'integer' },
        priority: { type: 'string', enum: PRIORITIES }, done: { type: 'boolean' },
      },
    },
    fromDate: { type: 'string', description: 'auto_schedule: first candidate date YYYY-MM-DD (default today or project start, whichever is later). get_state: only dated steps on/after this date.' },
    toDate: { type: 'string', description: 'get_state only: last included date YYYY-MM-DD.' },
    dailyMinutes: { type: 'integer', description: 'auto_schedule: per-day capacity in minutes, 10-720 (default 60).' },
    skipWeekends: { type: 'boolean', description: 'auto_schedule: skip Saturday and Sunday (default true).' },
    includeScheduled: { type: 'boolean', description: 'auto_schedule: also move incomplete steps that already have a date (default false; completed steps never move).' },
    includeDone: { type: 'boolean', description: 'get_state: include completed steps (default true).' },
  },
  required: ['action'],
}

function renderToolValue(value) {
  return [{ type: 'text', text: JSON.stringify(value, null, 2) }]
}

/**
 * Register the persistence-backed operations, the browser RPC route, and the
 * agent tool together so every entry point unloads with this fiber.
 */
export function apply(ctx) {
  const planner = new CalendarPlanner(ctx)

  ctx.effect(() => () => planner.close(), 'calendar-planner: durable state')

  ctx.effect(() => ctx.connection.fetch.register({
    path: HTTP_PATH,
    methods: ['POST'],
    requestBody: 'buffered',
    fetch: async request => {
      if (request.method !== 'POST') {
        return jsonResponse({ ok: false, error: { code: 'method_not_allowed', message: 'Use POST.' } }, 405)
      }
      try {
        const text = await request.text()
        if (text.length > 1_500_000) {
          return jsonResponse({ ok: false, error: { code: 'payload_too_large', message: 'Request body is too large.' } }, 413)
        }
        let payload
        try { payload = JSON.parse(text) } catch {
          throw new PlannerError('Request body is not valid JSON.')
        }
        request.signal.throwIfAborted()
        const result = await dispatchHttp(planner, payload)
        const state = await planner.getState()
        return jsonResponse({ ok: true, state, result })
      } catch (error) {
        if (error instanceof PlannerError) {
          return jsonResponse({ ok: false, error: { code: error.code, message: error.message } }, error.status)
        }
        ctx.logger?.warn?.('calendar-planner route failed', error)
        return jsonResponse({ ok: false, error: { code: 'internal_error', message: error instanceof Error ? error.message : String(error) } }, 500)
      }
    },
  }), 'calendar-planner: browser route')

  ctx.effect(() => ctx.tools.register({
    name: 'calendar_planner',
    host: 'independent',
    description: TOOL_DESCRIPTION,
    parameters: TOOL_PARAMETERS,
    output: {
      schema: { type: 'object', additionalProperties: true },
      render: (_args, value) => renderToolValue(value),
    },
    presentCall(args) {
      const action = isRecord(args) && typeof args.action === 'string' ? args.action : 'operation'
      return { card: 'generic', title: `Calendar planner · ${action}`, kind: 'other', rawInput: args }
    },
    async execute(args, exec) {
      exec?.signal?.throwIfAborted?.()
      return runTool(planner, args)
    },
  }), 'calendar-planner: agent tool')
}

// Named exports keep the pure rules testable without mounting Cordis.
export {
  CalendarPlanner, PlannerError, addDays, allowedPatch, cleanBoolean, cleanEstimate, cleanPriority,
  cleanText, cleanTone, dispatchHttp, emptyState, isDate, isoNow, localToday, nextWorkday,
  runTool, stateDomain, stateSchema, weekday,
}
