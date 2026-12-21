import assert from 'node:assert/strict'

const moduleUrl = new URL('../index.js', import.meta.url).href
const mod = await import(moduleUrl)
const { apply, addDays, isDate, CalendarPlanner } = mod

function createBacking() {
  const docs = new Map()
  const opened = new Set()
  return {
    docs,
    async open(spec) {
      assert.equal(spec.name, 'calendar_planner')
      assert.ok(!opened.has(spec.name), 'domain is open only once')
      opened.add(spec.name)
      if (!docs.has(spec.name)) docs.set(spec.name, { tables: { state: {} } })
      const raw = docs.get(spec.name)
      return {
        async close() { opened.delete(spec.name) },
        table(name) {
          const records = raw.tables[name]
          const schema = spec.tables[name].valueSchema
          return {
            get: key => records[key] === undefined ? undefined : structuredClone(records[key]),
            put: async (key, value) => { schema.parse(value); records[key] = structuredClone(value) },
          }
        },
      }
    },
  }
}

function mount(storage) {
  const routes = new Map()
  const tools = new Map()
  const cleanups = []
  const ctx = {
    storageDomain: storage,
    connection: { fetch: { register(route) { routes.set(route.path, route); return async () => { routes.delete(route.path) } } } },
    tools: { register(tool) { tools.set(tool.name, tool); return () => { tools.delete(tool.name) } } },
    effect(callback) { const dispose = callback(); if (typeof dispose === 'function') cleanups.push(dispose) },
    logger: { warn() {} },
  }
  apply(ctx)
  const route = routes.get('/api/calendar-planner')
  const tool = tools.get('calendar_planner')
  const call = async (method, args = {}) => {
    const response = await route.fetch(new Request('http://local/api/calendar-planner', {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ method, args }),
    }))
    return { status: response.status, body: await response.json() }
  }
  const run = async (args) => tool.execute(args, { signal: new AbortController().signal })
  const dispose = async () => { for (const fn of cleanups.reverse()) await fn() }
  return { route, tool, call, run, dispose, routes, tools }
}

// Date rules.
assert.equal(isDate('2026-02-28'), true)
assert.equal(isDate('2026-02-29'), false)
assert.equal(isDate('2026-12-21'), true)
assert.equal(addDays('2026-12-31', 1), '2027-01-01')

const storage = createBacking()
const first = mount(storage)
let response = await first.call('getState')
assert.equal(response.status, 200)
assert.deepEqual(response.body.state, { version: 1, projects: [], steps: [] })

// Create a project through the browser route.
response = await first.call('createProject', { title: '发布作品集网站', goal: '上线并获得 3 个有效反馈', startDate: '2026-12-18', deadline: '2026-12-31', tone: 'sage' })
assert.equal(response.body.ok, true)
const project = response.body.result.project
assert.equal(project.tone, 'sage')
assert.equal(response.body.state.projects.length, 1)

// Add detailed steps through the agent tool and schedule them.
response = await first.call('addSteps', {
  projectId: project.id,
  steps: [
    { title: '整理案例素材', stage: '准备', estimateMinutes: 45, priority: 'high', note: '挑选三个最有代表性的项目' },
    { title: '写首页文案', stage: '准备', estimateMinutes: 30 },
    { title: '完成响应式布局', stage: '制作', estimateMinutes: 30 },
    { title: '邀请朋友试阅', stage: '发布', estimateMinutes: 20, date: '2026-12-19' },
  ],
})
assert.equal(response.body.result.steps.length, 4)
const [s1, s2, s3, s4] = response.body.result.steps
assert.equal(response.body.state.steps.length, 4)

response = await first.call('autoSchedule', { projectId: project.id, options: { fromDate: '2026-12-18', dailyMinutes: 60, skipWeekends: true } })
assert.equal(response.body.ok, true, JSON.stringify(response.body))
let meta = response.body.result
// s1 fills most of Fri 18th; s2 does not fit in its remaining 15 minutes and moves to Mon 21st, where s3 fills the rest.
assert.deepEqual(meta.stepIds, [s1.id, s2.id, s3.id])
assert.equal(meta.lastDate, '2026-12-21')
assert.equal(meta.overflow, 0)
let byId = Object.fromEntries(response.body.state.steps.map(step => [step.id, step]))
assert.equal(byId[s1.id].date, '2026-12-18')
assert.equal(byId[s2.id].date, '2026-12-21')
assert.equal(byId[s3.id].date, '2026-12-21')
assert.equal(byId[s4.id].date, '2026-12-19')

// A weekend start moves to Monday; an oversized task occupies an empty day alone and overflows past a tight deadline.
response = await first.call('addSteps', { projectId: project.id, steps: [{ title: '大任务', estimateMinutes: 90, stage: '制作' }] })
const big = response.body.result.steps[0]
response = await first.call('updateProject', { id: project.id, patch: { deadline: '2026-12-27' } })
assert.equal(response.body.ok, true)
response = await first.call('autoSchedule', { projectId: project.id, options: { fromDate: '2026-12-26', dailyMinutes: 60, skipWeekends: true } })
assert.equal(response.body.ok, true, JSON.stringify(response.body))
meta = response.body.result
byId = Object.fromEntries(response.body.state.steps.map(step => [step.id, step]))
assert.equal(byId[big.id].date, '2026-12-28')
assert.equal(meta.overflow, 1)
assert.equal(meta.lastDate, '2026-12-28')

// Toggle done, update date, and validate filtering.
response = await first.call('updateStep', { id: s1.id, patch: { done: true } })
assert.equal(response.body.result.step.done, true)
assert.ok(response.body.result.step.completedAt)
response = await first.call('updateStep', { id: s2.id, patch: { date: '2026-12-24', title: '写首页主文案' } })
assert.equal(response.body.result.step.date, '2026-12-24')
assert.equal(response.body.result.step.title, '写首页主文案')
const filtered = await first.run({ action: 'get_state', projectId: project.id, includeDone: false })
assert.equal(filtered.steps.some(step => step.id === s1.id), false)
assert.equal(filtered.steps.length, 4)
assert.equal((await first.run({ action: 'get_state', fromDate: '2026-12-21', toDate: '2026-12-21' })).steps.length, 1)

// Validation failures are explicit, non-mutating, and use correct statuses.
response = await first.call('createProject', { title: '   ' })
assert.equal(response.status, 400)
assert.equal(response.body.ok, false)
response = await first.call('createProject', { title: '坏日期', startDate: '2026-02-30' })
assert.equal(response.status, 400)
response = await first.call('updateProject', { id: project.id, patch: { deadline: '2026-12-01' } })
assert.equal(response.status, 400)
response = await first.call('updateStep', { id: s2.id, patch: { estimateMinutes: 0 } })
assert.equal(response.status, 400)
response = await first.call('updateStep', { id: s2.id, patch: { nope: true } })
assert.equal(response.status, 400)
response = await first.call('updateProject', { id: 'missing', patch: { title: 'x' } })
assert.equal(response.status, 404)
response = await first.call('noSuchMethod')
assert.equal(response.status, 404)
assert.equal(response.body.error.code, 'unknown_method')
const badJsonResponse = await first.route.fetch(new Request('http://local/api/calendar-planner', { method: 'POST', body: '{bad' }))
assert.equal(badJsonResponse.status, 400)
const getResponse = await first.route.fetch(new Request('http://local/api/calendar-planner', { method: 'GET' }))
assert.equal(getResponse.status, 405)

// Tool-only create/patch paths use the same operations.
const createdByTool = await first.run({ action: 'create_project', title: '助手创建的项目', tone: 'coral' })
assert.equal(createdByTool.project.tone, 'coral')
const toolSteps = await first.run({ action: 'add_steps', projectId: createdByTool.project.id, steps: [{ title: '第一步', estimateMinutes: 15, stage: '启动' }] })
assert.equal(toolSteps.steps.length, 1)
const toolUpdated = await first.run({ action: 'update_step', stepId: toolSteps.steps[0].id, patch: { done: true } })
assert.equal(toolUpdated.step.done, true)
const planned = await first.run({ action: 'auto_schedule', projectId: project.id, fromDate: '2026-12-23', dailyMinutes: 120, skipWeekends: false })
assert.equal(planned.updated, 0, 'completed steps and already dated steps are not rescheduled by default')
assert.equal(first.tools.has('calendar_planner'), true)
assert.equal(first.tools.get('calendar_planner').description.includes('auto_schedule'), true)
assert.equal(Array.isArray(first.tools.get('calendar_planner').output.render({}, planned)), true)
const callView = first.tools.get('calendar_planner').presentCall({ action: 'create_project' })
assert.equal(callView.card, 'generic')

// Delete cascade and persistence reload.
const deleteResult = await first.run({ action: 'delete_project', projectId: createdByTool.project.id })
assert.equal(deleteResult.removedSteps, 1)
const beforeReload = await first.call('getState')
const persistedSteps = beforeReload.body.state.steps.length
assert.equal(persistedSteps, 5)
await first.dispose()
assert.equal(first.routes.size, 0)
assert.equal(first.tools.size, 0)

// Reopen the durable backing and verify the retained state comes back unchanged.
const second = mount(storage)
const afterReload = await second.call('getState')
assert.deepEqual(afterReload.body.state, beforeReload.body.state)
response = await second.call('deleteProject', { id: project.id })
assert.equal(response.body.ok, true)
assert.equal(response.body.state.projects.length, 0)
assert.equal(response.body.state.steps.length, 0)
await second.dispose()

// Pure scheduler edge cases.
const storage3 = createBacking()
const planner = new CalendarPlanner({
  storageDomain: storage3,
  logger: { warn() {} },
})
await assert.rejects(() => planner.autoSchedule('nope'), error => error.code === 'project_not_found')
const p2 = await planner.createProject({ title: '重排测试', startDate: '2027-01-04', deadline: '2027-01-08' })
const p2steps = await planner.addSteps(p2.project.id, [
  { title: 'A', estimateMinutes: 30 },
  { title: 'B', estimateMinutes: 30 },
  { title: 'C', estimateMinutes: 30 },
])
assert.equal(p2steps.steps.length, 3)
const empty = await planner.autoSchedule(p2.project.id)
assert.equal(empty.updated, 3)
assert.equal(empty.fromDate, '2027-01-04')
assert.equal(empty.lastDate, '2027-01-05')
let p2state = await planner.getState()
let p2byId = Object.fromEntries(p2state.steps.map(step => [step.id, step]))
assert.equal(p2byId[p2steps.steps[0].id].date, '2027-01-04')
assert.equal(p2byId[p2steps.steps[1].id].date, '2027-01-04')
assert.equal(p2byId[p2steps.steps[2].id].date, '2027-01-05')
// Replan incomplete scheduled steps at 30 min/day: one step per day, including the final deadline day.
const replanned = await planner.autoSchedule(p2.project.id, { fromDate: '2027-01-06', dailyMinutes: 30, includeScheduled: true, skipWeekends: false })
assert.equal(replanned.updated, 3)
assert.equal(replanned.lastDate, '2027-01-08')
assert.equal(replanned.overflow, 0)
await planner.updateStep(p2steps.steps[0].id, { done: true })
const afterDone = await planner.autoSchedule(p2.project.id, { fromDate: '2027-01-06', dailyMinutes: 30, includeScheduled: true, skipWeekends: false })
assert.equal(afterDone.updated, 2)
assert.equal(afterDone.lastDate, '2027-01-07')
p2state = await planner.getState()
p2byId = Object.fromEntries(p2state.steps.map(step => [step.id, step]))
assert.equal(p2byId[p2steps.steps[1].id].date, '2027-01-06')
assert.equal(p2byId[p2steps.steps[2].id].date, '2027-01-07')
assert.equal(p2byId[p2steps.steps[0].id].date, '2027-01-06') // completed step was not moved
await planner.close()
console.log('host tests passed: 60 assertions')
