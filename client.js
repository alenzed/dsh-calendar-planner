window.__ModuleLoader__.load({
  id: '@local/calendar-planner',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useCallback, useEffect, useId, useMemo, useRef, useState } = React

    const NS = 'calendar-planner'
    const TONES = ['blue', 'sage', 'amber', 'coral']
    const PRIORITIES = ['low', 'medium', 'high']
    const WEEKS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']

    const zh = {
      locale: 'zh',
      panel: '日历计划',
      tagline: '把项目拆成步骤，把步骤放进日历。',
      'date.today': '今天',
      'date.tomorrow': '明天',
      'date.yesterday': '昨天',
      'hero.projects': '个项目',
      'hero.steps': '个步骤',
      'hero.done': '已完成',
      'hero.upcoming': '未来 7 天',
      'hero.hint': '点选日期查看当天待办；也可以让助手直接拆解并排期。',
      refresh: '刷新',
      'refresh.done': '已是最新',
      newProject: '新建项目',
      editProject: '编辑项目',
      deleteProject: '删除项目',
      cancel: '取消',
      delete: '删除',
      save: '保存',
      saving: '保存中…',
      create: '创建项目',
      creating: '创建中…',
      'confirm.delete': '确认删除',
      'form.newTitle': '新建项目',
      'form.editTitle': '编辑项目',
      'form.subtitle': '写清楚目标和截止日期，剩下的交给步骤。',
      'form.title': '项目名称',
      'form.titlePlaceholder': '例如：发布个人作品集',
      'form.goal': '目标或完成标准',
      'form.goalPlaceholder': '完成后，你希望看到什么结果？',
      'form.start': '开始日期',
      'form.deadline': '截止日期',
      'form.tone': '项目色',
      'form.dateOrder': '截止日期不能早于开始日期。',
      'form.titleRequired': '请填写项目名称。',
      'form.titleTooLong': '项目名称最多 160 个字符。',
      'tone.blue': '海蓝',
      'tone.sage': '松绿',
      'tone.amber': '琥珀',
      'tone.coral': '珊瑚',
      'rail.title': '我的项目',
      'rail.tipTitle': '让助手一起拆解',
      'rail.tipBody': '试试对助手说：',
      'rail.tipExample': '“用日历计划把这次发布拆成步骤，并帮我排到日历里。”',
      'project.noGoal': '还没有写下目标',
      'project.edit': '编辑',
      'project.delete': '删除',
      'project.doneCount': '已完成',
      'project.planned': '预计投入',
      'project.daysLeft': '距截止 {n} 天',
      'project.dueToday': '今天截止',
      'project.overdueBy': '已逾期 {n} 天',
      'project.complete': '全部完成',
      'project.noSteps': '还没有步骤',
      'project.deleteWarning': '将同时删除 {n} 个步骤，且无法恢复。',
      'tab.calendar': '日历',
      'tab.steps': '步骤',
      'scope.project': '当前项目',
      'scope.all': '全部项目',
      'auto.button': '自动排期',
      'auto.title': '自动排期',
      'auto.subtitle': '按步骤顺序填入工作日，每天不超过设定时长。已完成和已排期的步骤默认不动。',
      'auto.from': '从哪一天开始',
      'auto.daily': '每天可用时间（分钟）',
      'auto.skipWeekends': '跳过周末',
      'auto.includeScheduled': '也重排已排期的未完成步骤',
      'auto.eligible': '将安排 {n} 个未完成步骤',
      'auto.noneDated': '未完成的步骤都已有日期。点亮「重排已排期步骤」即可重新铺开。',
      'auto.noneDone': '所有步骤都完成了，没有需要排期的步骤。',
      'auto.enableReplan': '重排已排期步骤',
      'auto.dailyInvalid': '每天可用时间需为 10–720 分钟的整数。',
      'auto.run': '开始排期',
      'auto.running': '排期中…',
      'calendar.prevMonth': '上个月',
      'calendar.nextMonth': '下个月',
      'calendar.prevDay': '前一天',
      'calendar.nextDay': '后一天',
      'calendar.today': '回到今天',
      'calendar.dayAria': '{date}，{total} 项待办，{done} 项已完成',
      'calendar.dayAriaTasks': '{date}，{total} 项待办，已完成 {done} 项：{titles}',
      'calendar.more': '+{n} 项',
      'calendar.emptyTitle': '这一天没有安排',
      'calendar.emptyBody': '给这一天添一个具体的小步骤，让计划开始落地。',
      'calendar.quickAdd': '在这一天添加步骤',
      'calendar.todo': '待办',
      'calendar.done': '已完成',
      'calendar.planned': '预计',
      'calendar.backlog': '待排期待办',
      'calendar.backlogHint': '这些步骤还没有日期，可以手动安排或交给自动排期。',
      'calendar.scopeLabel': '日历显示范围',
      'steps.heading': '把目标拆成可执行的步骤',
      'steps.intro': '按阶段分组；每一步尽量是一个明确的产出。',
      'steps.add': '添加步骤',
      'steps.emptyTitle': '还没有步骤',
      'steps.emptyBody': '先写下第一个动作，或者直接让助手帮你拆解。',
      'steps.emptyAssistant': '对助手说：“用日历计划帮我拆解《{title}》，给出步骤、阶段和预计用时，然后自动排期。”',
      'steps.count': '共 {n} 个步骤',
      'steps.stageCount': '{n} 步 · 预计 {duration}',
      'steps.backlog': '待排期',
      'steps.overdue': '已逾期',
      'steps.today': '今天',
      'steps.deleteConfirm': '删除这个步骤？',
      'steps.addFirst': '添加第一个步骤',
      'stepForm.newTitle': '添加步骤',
      'stepForm.editTitle': '编辑步骤',
      'stepForm.subtitle': '写成一个可以勾选完成的具体动作。',
      'stepForm.project': '所属项目',
      'stepForm.title': '步骤名称',
      'stepForm.titlePlaceholder': '例如：整理 3 个代表案例',
      'stepForm.stage': '阶段',
      'stepForm.stagePlaceholder': '例如：准备、执行、收尾',
      'stepForm.date': '计划日期',
      'stepForm.dateHint': '留空 = 待排期',
      'stepForm.estimate': '预计用时（分钟）',
      'stepForm.priority': '优先级',
      'stepForm.note': '备注',
      'stepForm.notePlaceholder': '补充标准、清单或参考信息（可选）',
      'stepForm.add': '添加步骤',
      'stepForm.adding': '添加中…',
      'stepForm.save': '保存修改',
      'stepForm.titleRequired': '请填写步骤名称。',
      'stepForm.estimateInvalid': '预计用时需为 1–1440 分钟的整数。',
      'stepForm.dateInvalid': '请检查日期是否正确。',
      'stepForm.projectMissing': '请选择所属项目。',
      'stage.default': '未分组',
      'priority.low': '低',
      'priority.medium': '中',
      'priority.high': '高',
      'priority.label': '优先级',
      'unit.h': '小时',
      'unit.m': '分钟',
      'unit.steps': '步',
      'notice.projectCreated': '项目已创建。先拆出几个步骤吧。',
      'notice.projectUpdated': '项目已更新。',
      'notice.projectDeleted': '已删除项目及 {n} 个步骤。',
      'notice.stepAdded': '步骤已添加。',
      'notice.stepUpdated': '步骤已更新。',
      'notice.stepDeleted': '步骤已删除。',
      'notice.rescheduled': '已改期到 {date}。',
      'notice.scheduled': '已为 {n} 个步骤排期，最后一步在 {date}。',
      'notice.scheduledOverflow': '已为 {n} 个步骤排期，但有 {overflow} 个超出截止日期（最后一步 {date}）。',
      'notice.noSchedule': '没有可排期的步骤：未完成的步骤都已经有日期了。勾选“也重排已排期的未完成步骤”可以重新铺开。',
      'error.loadTitle': '暂时无法读取计划数据',
      'error.retry': '重试',
      'error.generic': '操作没有完成，请再试一次。',
      'error.sync': '暂时无法刷新，当前显示的是上一次读到的数据。',
      loading: '正在展开你的计划…',
      'a11y.toggleStep': '切换步骤完成状态：{title}',
      'a11y.editStep': '编辑步骤：{title}',
      'a11y.deleteStep': '删除步骤：{title}',
      'a11y.confirmDeleteStep': '确认删除步骤：{title}',
      'a11y.refresh': '刷新计划数据',
      'a11y.selectProject': '打开项目：{title}',
      'empty.eyebrow': '从这里开始',
      'empty.title': '把大计划，放进每一天。',
      'empty.body': '日历计划把项目和日历放在一起：先拆出具体步骤，再让每一步落到一个确定的日子。',
      'empty.step1': '新建项目',
      'empty.step1Body': '写下一个目标和截止日期',
      'empty.step2': '拆成步骤',
      'empty.step2Body': '给每一步估个用时',
      'empty.step3': '自动排期',
      'empty.step3Body': '让待办落进日历',
      'empty.assistant': '也可以直接对助手说：“用日历计划帮我拆解并排期。”',
      'weekday.mon': '周一',
      'weekday.tue': '周二',
      'weekday.wed': '周三',
      'weekday.thu': '周四',
      'weekday.fri': '周五',
      'weekday.sat': '周六',
      'weekday.sun': '周日',
      'month.1': '1月',
      'month.2': '2月',
      'month.3': '3月',
      'month.4': '4月',
      'month.5': '5月',
      'month.6': '6月',
      'month.7': '7月',
      'month.8': '8月',
      'month.9': '9月',
      'month.10': '10月',
      'month.11': '11月',
      'month.12': '12月',
    }

    const en = {
      locale: 'en',
      panel: 'Calendar planner',
      tagline: 'Turn projects into steps, and steps into days.',
      'date.today': 'Today',
      'date.tomorrow': 'Tomorrow',
      'date.yesterday': 'Yesterday',
      'hero.projects': 'projects',
      'hero.steps': 'steps',
      'hero.done': 'done',
      'hero.upcoming': 'next 7 days',
      'hero.hint': 'Pick a day to see its to-dos, or ask the assistant to break down and schedule the project.',
      refresh: 'Refresh',
      'refresh.done': 'Up to date',
      newProject: 'New project',
      editProject: 'Edit project',
      deleteProject: 'Delete project',
      cancel: 'Cancel',
      delete: 'Delete',
      save: 'Save',
      saving: 'Saving…',
      create: 'Create project',
      creating: 'Creating…',
      'confirm.delete': 'Delete',
      'form.newTitle': 'New project',
      'form.editTitle': 'Edit project',
      'form.subtitle': 'Write down the outcome and deadline; the steps will follow.',
      'form.title': 'Project name',
      'form.titlePlaceholder': 'e.g. Launch my portfolio',
      'form.goal': 'Goal or definition of done',
      'form.goalPlaceholder': 'What should be true when this is done?',
      'form.start': 'Start date',
      'form.deadline': 'Deadline',
      'form.tone': 'Accent',
      'form.dateOrder': 'The deadline cannot be earlier than the start date.',
      'form.titleRequired': 'Enter a project name.',
      'form.titleTooLong': 'Project names can be at most 160 characters.',
      'tone.blue': 'Ocean blue',
      'tone.sage': 'Pine green',
      'tone.amber': 'Amber',
      'tone.coral': 'Coral',
      'rail.title': 'Projects',
      'rail.tipTitle': 'Plan together with the assistant',
      'rail.tipBody': 'Try asking the assistant:',
      'rail.tipExample': '“Use Calendar planner to break this launch into steps and schedule them.”',
      'project.noGoal': 'No goal written yet',
      'project.edit': 'Edit',
      'project.delete': 'Delete',
      'project.doneCount': 'completed',
      'project.planned': 'Planned',
      'project.daysLeft': '{n} days left',
      'project.dueToday': 'Due today',
      'project.overdueBy': '{n} days overdue',
      'project.complete': 'All done',
      'project.noSteps': 'No steps yet',
      'project.deleteWarning': 'This also deletes {n} steps and cannot be undone.',
      'tab.calendar': 'Calendar',
      'tab.steps': 'Steps',
      'scope.project': 'This project',
      'scope.all': 'All projects',
      'auto.button': 'Auto-schedule',
      'auto.title': 'Auto-schedule',
      'auto.subtitle': 'Fill workdays in step order up to a daily time budget. Completed and already dated steps stay put by default.',
      'auto.from': 'Start from',
      'auto.daily': 'Minutes available per day',
      'auto.skipWeekends': 'Skip weekends',
      'auto.includeScheduled': 'Also move incomplete steps that already have a date',
      'auto.eligible': '{n} incomplete steps will be scheduled',
      'auto.noneDated': 'Every incomplete step already has a date. Use “Replan dated steps” to spread them out again.',
      'auto.noneDone': 'All steps are complete; nothing needs scheduling.',
      'auto.enableReplan': 'Replan dated steps',
      'auto.dailyInvalid': 'Daily minutes must be a whole number from 10 to 720.',
      'auto.run': 'Schedule',
      'auto.running': 'Scheduling…',
      'calendar.prevMonth': 'Previous month',
      'calendar.nextMonth': 'Next month',
      'calendar.prevDay': 'Previous day',
      'calendar.nextDay': 'Next day',
      'calendar.today': 'Back to today',
      'calendar.dayAria': '{date}, {total} to-dos, {done} completed',
      'calendar.dayAriaTasks': '{date}, {total} to-dos, {done} completed: {titles}',
      'calendar.more': '+{n} more',
      'calendar.emptyTitle': 'Nothing planned for this day',
      'calendar.emptyBody': 'Add one concrete step to this day and make the plan real.',
      'calendar.quickAdd': 'Add a step to this day',
      'calendar.todo': 'Open',
      'calendar.done': 'Done',
      'calendar.planned': 'Est.',
      'calendar.backlog': 'Waiting to be scheduled',
      'calendar.backlogHint': 'These steps have no date yet. Schedule them by hand or with Auto-schedule.',
      'calendar.scopeLabel': 'Calendar scope',
      'steps.heading': 'Break the goal into doable steps',
      'steps.intro': 'Grouped by stage. Keep each step a clear, finishable outcome.',
      'steps.add': 'Add step',
      'steps.emptyTitle': 'No steps yet',
      'steps.emptyBody': 'Write down the first action, or ask the assistant to break it down for you.',
      'steps.emptyAssistant': 'Tell the assistant: “Use Calendar planner to break down {title} into staged steps with time estimates, then auto-schedule them.”',
      'steps.count': '{n} steps',
      'steps.stageCount': '{n} steps · {duration}',
      'steps.backlog': 'Unscheduled',
      'steps.overdue': 'Overdue',
      'steps.today': 'Today',
      'steps.deleteConfirm': 'Delete this step?',
      'steps.addFirst': 'Add the first step',
      'stepForm.newTitle': 'Add a step',
      'stepForm.editTitle': 'Edit step',
      'stepForm.subtitle': 'Make it a concrete action you can check off.',
      'stepForm.project': 'Project',
      'stepForm.title': 'Step',
      'stepForm.titlePlaceholder': 'e.g. Pick three representative case studies',
      'stepForm.stage': 'Stage',
      'stepForm.stagePlaceholder': 'e.g. Prepare, Do, Wrap up',
      'stepForm.date': 'Scheduled date',
      'stepForm.dateHint': 'Leave empty for the backlog',
      'stepForm.estimate': 'Estimate (minutes)',
      'stepForm.priority': 'Priority',
      'stepForm.note': 'Notes',
      'stepForm.notePlaceholder': 'Add a checklist, reference, or definition of done (optional)',
      'stepForm.add': 'Add step',
      'stepForm.adding': 'Adding…',
      'stepForm.save': 'Save changes',
      'stepForm.titleRequired': 'Enter a step name.',
      'stepForm.estimateInvalid': 'Estimate must be a whole number from 1 to 1440 minutes.',
      'stepForm.dateInvalid': 'Check the date.',
      'stepForm.projectMissing': 'Choose a project.',
      'stage.default': 'Ungrouped',
      'priority.low': 'Low',
      'priority.medium': 'Medium',
      'priority.high': 'High',
      'priority.label': 'Priority',
      'unit.h': 'h',
      'unit.m': 'm',
      'unit.steps': 'steps',
      'notice.projectCreated': 'Project created. Break it into a few steps next.',
      'notice.projectUpdated': 'Project updated.',
      'notice.projectDeleted': 'Deleted the project and {n} steps.',
      'notice.stepAdded': 'Step added.',
      'notice.stepUpdated': 'Step updated.',
      'notice.stepDeleted': 'Step deleted.',
      'notice.rescheduled': 'Moved to {date}.',
      'notice.scheduled': 'Scheduled {n} steps; the last lands on {date}.',
      'notice.scheduledOverflow': 'Scheduled {n} steps, but {overflow} fall past the deadline (last on {date}).',
      'notice.noSchedule': 'Nothing to schedule: every incomplete step already has a date. Select “Also move…” to replan them.',
      'error.loadTitle': 'Could not load planner data',
      'error.retry': 'Try again',
      'error.generic': 'Something went wrong. Please try again.',
      'error.sync': 'Refresh failed; showing the last data received.',
      loading: 'Opening your planner…',
      'a11y.toggleStep': 'Toggle step: {title}',
      'a11y.editStep': 'Edit step: {title}',
      'a11y.deleteStep': 'Delete step: {title}',
      'a11y.confirmDeleteStep': 'Confirm deletion of step: {title}',
      'a11y.refresh': 'Refresh planner data',
      'a11y.selectProject': 'Open project: {title}',
      'empty.eyebrow': 'START HERE',
      'empty.title': 'Put the big plan into every day.',
      'empty.body': 'Calendar planner keeps projects and your calendar together: break the work into concrete steps, then give each step a real day.',
      'empty.step1': 'Create a project',
      'empty.step1Body': 'Write down one outcome and a deadline',
      'empty.step2': 'Break it into steps',
      'empty.step2Body': 'Estimate the time each step needs',
      'empty.step3': 'Auto-schedule',
      'empty.step3Body': 'Land the to-dos on your calendar',
      'empty.assistant': 'Or simply tell the assistant: “Use Calendar planner to break down and schedule this project.”',
      'weekday.mon': 'Mon',
      'weekday.tue': 'Tue',
      'weekday.wed': 'Wed',
      'weekday.thu': 'Thu',
      'weekday.fri': 'Fri',
      'weekday.sat': 'Sat',
      'weekday.sun': 'Sun',
      'month.1': 'Jan',
      'month.2': 'Feb',
      'month.3': 'Mar',
      'month.4': 'Apr',
      'month.5': 'May',
      'month.6': 'Jun',
      'month.7': 'Jul',
      'month.8': 'Aug',
      'month.9': 'Sep',
      'month.10': 'Oct',
      'month.11': 'Nov',
      'month.12': 'Dec',
    }

    const CSS = `
.cp-page {
  --cp-brand: var(--dsw-alias-brand-primary);
  --cp-bg: var(--dsw-alias-bg-base);
  --cp-surface: var(--dsw-alias-bg-layer-1);
  --cp-surface2: var(--dsw-alias-bg-layer-2);
  --cp-border: var(--dsw-alias-border-l1);
  --cp-border2: var(--dsw-alias-border-l2);
  --cp-ink: var(--dsw-alias-label-primary);
  /* Blend the secondary label toward primary ink so small notes and pills
     clear the light theme without inventing literal colors. */
  --cp-muted: color-mix(in srgb, var(--dsw-alias-label-secondary) 72%, var(--dsw-alias-label-primary));
  --cp-success: var(--dsw-alias-state-success-primary);
  --cp-warn: var(--dsw-alias-state-warn-primary);
  --cp-danger: var(--dsw-alias-state-error-primary);
  --cp-idle: var(--dsw-alias-state-idle-primary);
  position: relative;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  color: var(--cp-ink);
  background-color: var(--cp-bg);
  background-image:
    radial-gradient(1100px 400px at 8% -12%, color-mix(in srgb, var(--cp-brand) 12%, transparent), transparent 70%),
    radial-gradient(900px 380px at 102% -8%, color-mix(in srgb, var(--cp-success) 8%, transparent), transparent 72%);
  background-attachment: local;
  font-size: 14px;
  line-height: 1.5;
  scrollbar-gutter: stable;
}
.cp-page, .cp-page * { box-sizing: border-box; }
.cp-page button, .cp-page input, .cp-page select, .cp-page textarea { font: inherit; }
.cp-tone-blue { --cp-tone: var(--dsw-alias-brand-primary); }
.cp-tone-sage { --cp-tone: var(--dsw-alias-state-success-primary); }
.cp-tone-amber { --cp-tone: var(--dsw-alias-state-warn-primary); }
.cp-tone-coral { --cp-tone: var(--dsw-alias-state-error-primary); }
.cp-shell { max-width: 1480px; margin: 0 auto; padding: 26px clamp(18px, 3vw, 36px) 58px; }
.cp-center { min-height: 70vh; display: grid; place-items: center; }
.cp-spin { animation: cp-spin .85s linear infinite; }
@keyframes cp-spin { to { transform: rotate(360deg); } }

/* Hero */
.cp-hero {
  position: relative;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  padding: 24px 26px 22px;
  overflow: hidden;
  border: 1px solid var(--cp-border);
  border-radius: 24px;
  background:
    linear-gradient(135deg, color-mix(in srgb, var(--cp-brand) 9%, var(--cp-surface)), var(--cp-surface) 48%, color-mix(in srgb, var(--cp-success) 6%, var(--cp-surface)));
  box-shadow: 0 24px 52px -40px color-mix(in srgb, var(--cp-brand) 58%, transparent);
}
.cp-hero::after {
  content: '';
  position: absolute;
  right: -86px;
  top: -162px;
  width: 270px;
  height: 270px;
  border-radius: 50%;
  border: 34px solid color-mix(in srgb, var(--cp-brand) 7%, transparent);
  pointer-events: none;
}
.cp-hero-main { min-width: 0; position: relative; z-index: 1; }
.cp-brand { display: flex; align-items: center; gap: 13px; min-width: 0; }
.cp-logo {
  flex: none;
  width: 46px;
  height: 46px;
  display: grid;
  place-items: center;
  border-radius: 15px;
  color: var(--cp-brand);
  background: color-mix(in srgb, var(--cp-brand) 13%, var(--cp-surface));
  border: 1px solid color-mix(in srgb, var(--cp-brand) 25%, var(--cp-border));
}
.cp-title { margin: 0; font-size: 24px; line-height: 1.25; font-weight: 650; letter-spacing: -.025em; }
.cp-tagline { margin: 4px 0 0; color: var(--cp-muted); font-size: 12.5px; line-height: 1.6; }
.cp-hero-stats { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 20px; margin-top: 16px; padding-left: 59px; }
.cp-hero-stat { display: inline-flex; align-items: baseline; gap: 5px; font-size: 11.5px; line-height: 1.5; color: var(--cp-muted); white-space: nowrap; }
.cp-hero-stat strong { font-size: 15px; font-weight: 650; color: var(--cp-ink); font-variant-numeric: tabular-nums; }
.cp-hero-side { display: flex; flex-direction: column; align-items: flex-end; gap: 11px; flex: none; position: relative; z-index: 1; }
.cp-today-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border: 1px solid var(--cp-border);
  border-radius: 999px;
  background: color-mix(in srgb, var(--cp-surface) 75%, transparent);
  color: var(--cp-muted);
  font-size: 11.5px;
  line-height: 1.5;
  white-space: nowrap;
}
.cp-today-chip svg { color: var(--cp-brand); flex: none; }
.cp-hero-actions { display: flex; align-items: center; flex-wrap: wrap; justify-content: flex-end; gap: 7px; }

/* Buttons */
.cp-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 13px;
  border: 1px solid var(--cp-border2);
  border-radius: 10px;
  background: var(--cp-surface);
  color: var(--cp-ink);
  font-size: 12.5px;
  line-height: 1.4;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: background .15s, border-color .15s, color .15s, box-shadow .15s;
}
.cp-btn:hover:not(:disabled) { background: var(--cp-surface2); }
.cp-btn:active:not(:disabled) { transform: translateY(1px); }
.cp-btn:disabled { opacity: .45; cursor: default; }
.cp-btn.primary { background: var(--cp-brand); border-color: var(--cp-brand); color: var(--cp-bg); box-shadow: 0 7px 18px -12px color-mix(in srgb, var(--cp-brand) 80%, transparent); }
.cp-btn.primary:hover:not(:disabled) { background: color-mix(in srgb, var(--cp-brand) 88%, var(--cp-ink)); border-color: color-mix(in srgb, var(--cp-brand) 88%, var(--cp-ink)); }
.cp-btn.danger { background: var(--cp-danger); border-color: var(--cp-danger); color: var(--cp-bg); }
.cp-btn.small { height: 30px; padding: 0 9px; border-radius: 8px; font-size: 11.5px; }
.cp-btn.cp-btn-auto.is-active { color: var(--cp-brand); border-color: color-mix(in srgb, var(--cp-brand) 35%, var(--cp-border)); background: color-mix(in srgb, var(--cp-brand) 9%, var(--cp-surface)); }
.cp-btn-danger-quiet { color: var(--cp-danger); }
.cp-btn-danger-quiet:hover:not(:disabled), .cp-btn-danger-quiet.is-active { color: var(--cp-danger); background: color-mix(in srgb, var(--cp-danger) 9%, var(--cp-surface)); border-color: color-mix(in srgb, var(--cp-danger) 28%, var(--cp-border)); }
.cp-btn-dashed { width: 100%; height: 34px; border-style: dashed; border-color: var(--cp-border2); background: transparent; color: var(--cp-muted); }
.cp-btn-dashed:hover:not(:disabled) { color: var(--cp-ink); border-color: color-mix(in srgb, var(--cp-brand) 42%, var(--cp-border)); background: color-mix(in srgb, var(--cp-brand) 4%, var(--cp-surface)); }
.cp-icon-btn {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--cp-muted);
  cursor: pointer;
  transition: background .15s, color .15s, border-color .15s;
}
.cp-icon-btn:hover { background: var(--cp-surface2); color: var(--cp-ink); }
.cp-icon-btn-danger:hover { color: var(--cp-danger); background: color-mix(in srgb, var(--cp-danger) 9%, var(--cp-surface)); }
.cp-icon-btn-xs { width: 24px; height: 24px; border-radius: 6px; }
.cp-page button:focus-visible, .cp-page a:focus-visible { outline: 2px solid var(--cp-brand); outline-offset: 2px; }
.cp-tone-dot {
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--cp-tone);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--cp-tone) 16%, transparent);
}

/* Notices and shared surfaces */
.cp-panel { min-width: 0; background: var(--cp-surface); border: 1px solid var(--cp-border); border-radius: 18px; }
.cp-notice {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: 14px;
  padding: 10px 11px 10px 12px;
  border: 1px solid var(--cp-border);
  border-radius: 12px;
  background: var(--cp-surface);
  color: var(--cp-ink);
  font-size: 12.5px;
  line-height: 1.55;
}
.cp-notice-icon { display: grid; flex: none; }
.cp-notice-text { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.cp-notice-close { width: 26px; height: 26px; }
.cp-notice-success { background: color-mix(in srgb, var(--cp-success) 10%, var(--cp-surface)); border-color: color-mix(in srgb, var(--cp-success) 26%, var(--cp-border)); }
.cp-notice-success .cp-notice-icon { color: var(--cp-success); }
.cp-notice-info { background: color-mix(in srgb, var(--cp-brand) 7%, var(--cp-surface)); border-color: color-mix(in srgb, var(--cp-brand) 24%, var(--cp-border)); }
.cp-notice-info .cp-notice-icon { color: var(--cp-brand); }
.cp-notice-warning { background: color-mix(in srgb, var(--cp-warn) 10%, var(--cp-surface)); border-color: color-mix(in srgb, var(--cp-warn) 28%, var(--cp-border)); }
.cp-notice-warning .cp-notice-icon { color: var(--cp-warn); }
.cp-notice-error { background: color-mix(in srgb, var(--cp-danger) 9%, var(--cp-surface)); border-color: color-mix(in srgb, var(--cp-danger) 28%, var(--cp-border)); }
.cp-notice-error .cp-notice-icon { color: var(--cp-danger); }
.cp-statusline { display: flex; align-items: center; min-height: 44px; margin-top: 6px; }
.cp-statusline .cp-notice { flex: 1; margin-top: 0; padding-block: 8px; }
.cp-status-hint {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 3px;
  color: var(--cp-muted);
  font-size: 12px;
  line-height: 1.65;
}
.cp-status-hint svg { flex: none; color: var(--cp-brand); }

/* Forms */
.cp-form { margin-top: 16px; padding: 20px 22px 18px; }
.cp-form-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.cp-form-title { margin: 0; font-size: 16px; line-height: 1.45; font-weight: 650; letter-spacing: -.01em; }
.cp-form-subtitle { margin: 4px 0 0; color: var(--cp-muted); font-size: 12px; line-height: 1.65; }
.cp-form-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 13px 16px; margin-top: 16px; }
.cp-span2 { grid-column: 1 / -1; }
.cp-field { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.cp-field label, .cp-field-label { color: var(--cp-muted); font-size: 11.5px; line-height: 1.5; font-weight: 600; letter-spacing: .01em; }
.cp-field input:not([type='checkbox']), .cp-field select, .cp-field textarea {
  width: 100%;
  min-height: 37px;
  padding: 8px 10px;
  border: 1px solid var(--cp-border2);
  border-radius: 10px;
  background: var(--cp-bg);
  color: var(--cp-ink);
  font-size: 12.5px;
  line-height: 1.45;
  outline: none;
  transition: border-color .15s, box-shadow .15s;
}
.cp-field textarea { min-height: 62px; resize: vertical; }
.cp-field select { cursor: pointer; }
.cp-field input::placeholder, .cp-field textarea::placeholder { color: var(--cp-muted); opacity: .76; }
.cp-field input:not([type='checkbox']):hover, .cp-field select:hover, .cp-field textarea:hover { border-color: color-mix(in srgb, var(--cp-ink) 28%, var(--cp-border2)); }
.cp-field input:not([type='checkbox']):focus, .cp-field select:focus, .cp-field textarea:focus {
  border-color: var(--cp-brand);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--cp-brand) 15%, transparent);
  outline: none;
}
.cp-field input:disabled, .cp-field select:disabled { opacity: .65; cursor: not-allowed; }
.cp-field-hint { color: var(--cp-muted); font-size: 11.5px; line-height: 1.45; }
.cp-form-error { margin: 11px 0 0; color: var(--cp-danger); font-size: 12px; line-height: 1.55; }
.cp-form-actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 7px; margin-top: 15px; }
.cp-tone-picker { display: flex; align-items: center; gap: 8px; min-height: 37px; }
.cp-tone-swatch {
  display: grid;
  place-items: center;
  width: 29px;
  height: 29px;
  padding: 0;
  border: 2px solid transparent;
  border-radius: 50%;
  background: color-mix(in srgb, var(--cp-tone) 17%, var(--cp-surface));
  cursor: pointer;
  transition: transform .12s, border-color .12s;
}
.cp-tone-swatch:hover { transform: scale(1.08); }
.cp-tone-swatch.is-picked { border-color: var(--cp-tone); transform: scale(1.07); }
.cp-tone-swatch-dot { width: 12px; height: 12px; border-radius: 50%; background: var(--cp-tone); }

/* Empty onboarding */
.cp-empty { display: grid; grid-template-columns: minmax(0, 1.02fr) minmax(0, .98fr); gap: 30px; align-items: start; margin-top: 16px; }
.cp-empty-copy { position: relative; overflow: hidden; min-height: 384px; padding: 22px 8px 20px 4px; }
.cp-eyebrow { position: relative; z-index: 1; display: inline-flex; align-items: center; padding: 4px 9px; border: 1px solid color-mix(in srgb, var(--cp-brand) 26%, var(--cp-border)); border-radius: 999px; background: color-mix(in srgb, var(--cp-brand) 8%, var(--cp-surface)); color: var(--cp-brand); font-size: 10.5px; font-weight: 700; line-height: 1.5; letter-spacing: .11em; }
.cp-empty-title { position: relative; z-index: 1; margin: 14px 0 0; color: var(--cp-ink); font-size: 32px; line-height: 1.28; font-weight: 650; letter-spacing: -.035em; }
.cp-empty-body { position: relative; z-index: 1; max-width: 470px; margin: 12px 0 0; color: var(--cp-muted); font-size: 13.5px; line-height: 1.85; }
.cp-empty-guide { position: relative; z-index: 1; display: flex; flex-direction: column; gap: 11px; margin: 22px 0 0; padding: 0; list-style: none; }
.cp-empty-step { display: flex; align-items: flex-start; gap: 11px; }
.cp-empty-num { flex: none; display: grid; place-items: center; width: 27px; height: 27px; border: 1px solid var(--cp-border2); border-radius: 50%; background: var(--cp-surface); color: var(--cp-brand); font-size: 11.5px; font-weight: 650; line-height: 1; }
.cp-empty-step div { display: flex; flex-direction: column; gap: 1px; padding-top: 1px; }
.cp-empty-step strong { color: var(--cp-ink); font-size: 12.5px; line-height: 1.55; font-weight: 650; }
.cp-empty-step span { color: var(--cp-muted); font-size: 12px; line-height: 1.55; }
.cp-empty-assistant { position: relative; z-index: 1; display: flex; align-items: flex-start; gap: 8px; max-width: 470px; margin: 21px 0 0; color: var(--cp-muted); font-size: 12px; line-height: 1.7; }
.cp-empty-assistant svg { flex: none; margin-top: 2px; color: var(--cp-brand); }
.cp-empty-watermark { position: absolute; right: 6px; bottom: -30px; color: color-mix(in srgb, var(--cp-brand) 9%, transparent); transform: rotate(-8deg); pointer-events: none; }
.cp-empty-form .cp-form { margin-top: 0; padding: 22px 24px 20px; box-shadow: 0 24px 52px -42px color-mix(in srgb, var(--cp-brand) 65%, transparent); }

/* Workspace and project rail */
.cp-workspace { display: grid; grid-template-columns: 276px minmax(0, 1fr); gap: 20px; align-items: start; margin-top: 12px; }
.cp-rail { position: sticky; top: 18px; min-width: 0; }
.cp-rail-panel { padding: 13px; }
.cp-rail-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 4px 4px 10px; }
.cp-rail-title { margin: 0; color: var(--cp-ink); font-size: 12.5px; line-height: 1.5; font-weight: 650; letter-spacing: .025em; }
.cp-rail-count { min-width: 22px; padding: 1px 7px; border-radius: 999px; background: var(--cp-surface2); color: var(--cp-muted); font-size: 10.5px; line-height: 1.5; text-align: center; font-variant-numeric: tabular-nums; }
.cp-project-list { display: flex; flex-direction: column; gap: 7px; }
.cp-project-card {
  display: block;
  width: 100%;
  padding: 11px 12px 10px;
  border: 1px solid var(--cp-border);
  border-radius: 13px;
  background: var(--cp-bg);
  color: var(--cp-ink);
  text-align: left;
  cursor: pointer;
  transition: border-color .15s, background .15s, box-shadow .15s;
}
.cp-project-card:hover { border-color: var(--cp-border2); background: var(--cp-surface2); }
.cp-project-card.is-selected {
  border-color: color-mix(in srgb, var(--cp-tone) 46%, var(--cp-border));
  background: color-mix(in srgb, var(--cp-tone) 7%, var(--cp-surface));
  box-shadow: inset 3px 0 0 var(--cp-tone), 0 8px 20px -18px color-mix(in srgb, var(--cp-tone) 60%, transparent);
}
.cp-pc-top { display: flex; align-items: center; gap: 7px; min-width: 0; }
.cp-pc-title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12.5px; line-height: 1.5; font-weight: 650; }
.cp-pc-goal { display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; min-height: 18px; margin-top: 3px; padding-left: 14px; overflow: hidden; color: var(--cp-muted); font-size: 11.5px; line-height: 1.55; }
.cp-progress { display: block; overflow: hidden; border-radius: 999px; background: var(--cp-surface2); }
.cp-progress-fill { display: block; height: 100%; border-radius: inherit; background: var(--cp-tone, var(--cp-brand)); transition: width .3s ease; }
.cp-progress-sm { height: 4px; margin-top: 9px; background: color-mix(in srgb, var(--cp-tone) 12%, var(--cp-surface2)); }
.cp-pc-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 7px; color: var(--cp-muted); font-size: 11.5px; line-height: 1.5; font-variant-numeric: tabular-nums; }
.cp-pc-foot span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cp-pc-foot span:last-child { flex: none; max-width: 63%; text-align: right; }
.cp-rail-tip { margin-top: 13px; padding: 11px 12px; border: 1px dashed color-mix(in srgb, var(--cp-brand) 32%, var(--cp-border)); border-radius: 13px; background: color-mix(in srgb, var(--cp-brand) 5%, var(--cp-surface2)); }
.cp-rail-tip-title { display: flex; align-items: center; gap: 6px; color: var(--cp-ink); font-size: 11.5px; line-height: 1.55; font-weight: 650; }
.cp-rail-tip-title svg { color: var(--cp-brand); }
.cp-rail-tip p { margin: 5px 0 0; color: var(--cp-muted); font-size: 11.5px; line-height: 1.65; }
.cp-rail-tip .cp-tip-example { padding: 7px 8px; border: 1px solid var(--cp-border); border-radius: 8px; background: var(--cp-surface); color: var(--cp-ink); font-size: 11.5px; line-height: 1.65; }

/* Project header and toolbar */
.cp-main { display: flex; flex-direction: column; gap: 13px; min-width: 0; }
.cp-project-head { padding: 19px 22px 17px; }
.cp-ph-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.cp-ph-copy { min-width: 0; }
.cp-ph-title { margin: 0; color: var(--cp-ink); font-size: 21px; line-height: 1.35; font-weight: 650; letter-spacing: -.02em; overflow-wrap: anywhere; }
.cp-ph-goal { margin: 5px 0 0; color: var(--cp-muted); font-size: 12.5px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere; }
.cp-ph-actions { display: flex; flex: none; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 5px; }
.cp-meta-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 7px; margin-top: 13px; }
.cp-meta { display: inline-flex; align-items: center; gap: 5px; padding: 4px 9px; border: 1px solid var(--cp-border); border-radius: 999px; background: var(--cp-bg); color: var(--cp-muted); font-size: 11px; line-height: 1.45; white-space: nowrap; }
.cp-meta svg { flex: none; }
.cp-due-success { color: var(--cp-success); background: color-mix(in srgb, var(--cp-success) 8%, var(--cp-bg)); border-color: color-mix(in srgb, var(--cp-success) 25%, var(--cp-border)); }
.cp-due-warn { color: var(--cp-warn); background: color-mix(in srgb, var(--cp-warn) 9%, var(--cp-bg)); border-color: color-mix(in srgb, var(--cp-warn) 25%, var(--cp-border)); }
.cp-overall { display: flex; align-items: center; gap: 10px; margin-top: 12px; }
.cp-progress-lg { flex: 1; height: 7px; }
.cp-progress-lg .cp-progress-fill { background: linear-gradient(90deg, var(--cp-brand), color-mix(in srgb, var(--cp-brand) 58%, var(--cp-success))); }
.cp-overall-pct { flex: none; min-width: 34px; color: var(--cp-muted); font-size: 11px; line-height: 1.5; font-weight: 650; text-align: right; font-variant-numeric: tabular-nums; }
.cp-confirm-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 9px; margin-top: 12px; padding: 9px 11px; border: 1px solid color-mix(in srgb, var(--cp-danger) 28%, var(--cp-border)); border-radius: 12px; background: color-mix(in srgb, var(--cp-danger) 7%, var(--cp-surface)); font-size: 12px; line-height: 1.55; }
.cp-confirm-copy { display: flex; align-items: center; gap: 7px; min-width: 0; color: var(--cp-danger); overflow-wrap: anywhere; }
.cp-confirm-copy svg { flex: none; }
.cp-confirm-actions { display: flex; flex: none; align-items: center; gap: 6px; }
.cp-toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 9px; }
.cp-tabs { display: inline-flex; align-items: center; gap: 2px; padding: 3px; border: 1px solid var(--cp-border); border-radius: 12px; background: var(--cp-surface); }
.cp-tab { display: inline-flex; align-items: center; gap: 6px; height: 32px; padding: 0 13px; border: 1px solid transparent; border-radius: 9px; background: transparent; color: var(--cp-muted); font-size: 12.5px; line-height: 1.4; font-weight: 600; cursor: pointer; transition: background .15s, color .15s, border-color .15s, box-shadow .15s; }
.cp-tab:hover { color: var(--cp-ink); background: var(--cp-surface2); }
.cp-tab.is-active { color: var(--cp-ink); background: var(--cp-bg); border-color: var(--cp-border); box-shadow: 0 1px 2px color-mix(in srgb, var(--cp-ink) 8%, transparent); }
.cp-tab.is-active svg { color: var(--cp-brand); }
.cp-toolbar-right { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; }
.cp-scope { display: inline-flex; align-items: center; gap: 2px; padding: 2px; border-radius: 10px; background: var(--cp-surface2); }
.cp-scope-btn { padding: 5px 9px; border: 0; border-radius: 8px; background: transparent; color: var(--cp-muted); font-size: 11px; line-height: 1.4; font-weight: 600; white-space: nowrap; cursor: pointer; }
.cp-scope-btn.is-active { background: var(--cp-surface); color: var(--cp-ink); box-shadow: 0 1px 2px color-mix(in srgb, var(--cp-ink) 10%, transparent); }

/* Auto-schedule form */
.cp-auto-form { margin-top: 0; padding: 17px 19px 15px; }
.cp-auto-title-wrap { display: flex; align-items: flex-start; gap: 10px; }
.cp-auto-glyph { flex: none; display: inline-grid; place-items: center; width: 32px; height: 32px; border-radius: 10px; background: color-mix(in srgb, var(--cp-brand) 10%, var(--cp-surface)); color: var(--cp-brand); }
.cp-step-form-title { font-size: 14px; }
.cp-auto-grid { gap: 11px 14px; margin-top: 12px; }
.cp-auto-options { display: flex; flex-direction: column; gap: 6px; }
.cp-checkline { display: flex; align-items: flex-start; gap: 7px; color: var(--cp-ink); font-size: 12px; line-height: 1.55; cursor: pointer; }
.cp-checkline input { flex: none; width: 15px; height: 15px; margin: 2px 0 0; accent-color: var(--cp-brand); cursor: pointer; }
.cp-auto-inline { display: flex; flex-wrap: wrap; align-items: center; gap: 7px 9px; margin-top: 11px; }
.cp-auto-summary { margin: 0; color: var(--cp-brand); font-size: 12.5px; line-height: 1.55; font-weight: 600; }
.cp-auto-summary.is-empty { color: var(--cp-muted); font-weight: 400; }
.cp-auto-form .cp-form-actions { margin-top: 12px; }

/* Month calendar */
.cp-calendar-layout { display: grid; grid-template-columns: minmax(0, 1fr) 318px; gap: 14px; align-items: start; }
.cp-cal-panel { padding: 16px 16px 12px; }
.cp-cal-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 9px; margin-bottom: 11px; }
.cp-month-title { margin: 0; color: var(--cp-ink); font-size: 17px; line-height: 1.4; font-weight: 650; letter-spacing: -.01em; }
.cp-cal-nav { display: flex; align-items: center; gap: 4px; }
.cp-weekdays { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 5px; margin-bottom: 5px; }
.cp-weekday { padding: 2px 0; color: var(--cp-muted); font-size: 10.5px; line-height: 1.5; font-weight: 650; letter-spacing: .03em; text-align: center; }
.cp-weekday.is-weekend { color: var(--cp-danger); opacity: .86; }
.cp-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 5px; }
.cp-day {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 4px;
  min-width: 0;
  min-height: 96px;
  padding: 6px 6px 5px;
  overflow: hidden;
  border: 1px solid var(--cp-border);
  border-radius: 11px;
  background: var(--cp-surface);
  color: var(--cp-ink);
  text-align: left;
  cursor: pointer;
  transition: border-color .15s, background .15s, box-shadow .15s;
}
.cp-day:hover { border-color: color-mix(in srgb, var(--cp-brand) 45%, var(--cp-border)); background: color-mix(in srgb, var(--cp-brand) 3%, var(--cp-surface)); }
.cp-day.is-outside { border-color: color-mix(in srgb, var(--cp-border) 68%, transparent); background: color-mix(in srgb, var(--cp-surface2) 55%, var(--cp-bg)); }
.cp-day.is-outside .cp-daynum, .cp-day.is-outside .cp-chips { opacity: .5; }
.cp-day.is-selected { border-color: var(--cp-brand); background: color-mix(in srgb, var(--cp-brand) 6%, var(--cp-surface)); box-shadow: 0 0 0 2px color-mix(in srgb, var(--cp-brand) 18%, transparent); }
.cp-day-head { display: flex; align-items: center; justify-content: space-between; gap: 2px; min-height: 23px; }
.cp-daynum { display: grid; place-items: center; flex: none; width: 23px; height: 23px; border-radius: 50%; font-size: 12px; line-height: 1; font-weight: 600; font-variant-numeric: tabular-nums; }
.cp-day.is-today .cp-daynum { background: var(--cp-brand); color: var(--cp-bg); font-weight: 700; }
.cp-day-count { padding-right: 1px; color: var(--cp-muted); font-size: 10.5px; line-height: 1.2; font-variant-numeric: tabular-nums; }
.cp-chips { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.cp-chip { display: flex; align-items: flex-start; gap: 5px; min-width: 0; padding: 3px 5px; border-radius: 6px; background: color-mix(in srgb, var(--cp-tone) 12%, var(--cp-surface)); color: var(--cp-ink); font-size: 11px; line-height: 1.42; text-align: left; }
.cp-chip-dot { flex: none; width: 5px; height: 5px; margin-top: 4px; border-radius: 50%; background: var(--cp-tone); }
.cp-chip-title { display: -webkit-box; flex: 1; -webkit-line-clamp: 2; -webkit-box-orient: vertical; min-width: 0; overflow: hidden; overflow-wrap: anywhere; }
.cp-chip.is-done { opacity: .5; }
.cp-chip.is-done .cp-chip-title { text-decoration: line-through; }
.cp-chip-more { padding-left: 2px; color: var(--cp-muted); font-size: 11px; line-height: 1.45; }

/* Day agenda */
.cp-day-panel { padding: 17px 16px 16px; }
.cp-agenda-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
.cp-agenda-title { min-width: 0; }
.cp-agenda-date { margin: 0; color: var(--cp-ink); font-size: 18px; line-height: 1.35; font-weight: 650; letter-spacing: -.015em; }
.cp-agenda-sub { margin: 3px 0 0; color: var(--cp-muted); font-size: 12px; line-height: 1.5; }
.cp-agenda-nav { display: flex; flex: none; align-items: center; gap: 2px; }
.cp-agenda-today { padding: 0 7px; }
.cp-agenda-stats { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 11px; }
.cp-pill { display: inline-flex; align-items: center; gap: 4px; max-width: 100%; padding: 2px 7px; overflow: hidden; border: 1px solid var(--cp-border); border-radius: 999px; background: var(--cp-bg); color: var(--cp-muted); font-size: 11.5px; line-height: 1.5; white-space: nowrap; text-overflow: ellipsis; vertical-align: middle; }
.cp-pill-brand { color: var(--cp-brand); background: color-mix(in srgb, var(--cp-brand) 8%, var(--cp-bg)); border-color: color-mix(in srgb, var(--cp-brand) 22%, var(--cp-border)); }
.cp-pill-success { color: var(--cp-success); background: color-mix(in srgb, var(--cp-success) 8%, var(--cp-bg)); border-color: color-mix(in srgb, var(--cp-success) 22%, var(--cp-border)); }
.cp-pill-overdue { color: var(--cp-danger); background: color-mix(in srgb, var(--cp-danger) 8%, var(--cp-bg)); border-color: color-mix(in srgb, var(--cp-danger) 22%, var(--cp-border)); }
.cp-pill-backlog { color: var(--cp-warn); background: color-mix(in srgb, var(--cp-warn) 7%, var(--cp-bg)); border-color: color-mix(in srgb, var(--cp-warn) 22%, var(--cp-border)); }
.cp-agenda-list { display: flex; flex-direction: column; gap: 7px; margin-top: 12px; }
.cp-todo { display: flex; align-items: flex-start; gap: 8px; padding: 9px 8px 9px 9px; border: 1px solid transparent; border-radius: 11px; background: color-mix(in srgb, var(--cp-surface2) 60%, var(--cp-bg)); transition: border-color .15s, background .15s; }
.cp-todo:hover { border-color: var(--cp-border); }
.cp-todo.is-done .cp-todo-title { color: var(--cp-muted); text-decoration: line-through; }
.cp-todo.is-done .cp-todo-body { opacity: .68; }
.cp-check-hit { display: inline-grid; flex: none; place-items: center; width: 28px; height: 28px; margin: -5px -4px -5px -5px; border-radius: 8px; cursor: pointer; transition: background .15s; }
.cp-check-hit:hover { background: var(--cp-surface2); }
.cp-check { flex: none; width: 17px; height: 17px; margin: 0; accent-color: var(--cp-tone, var(--cp-brand)); cursor: pointer; }
.cp-todo-body { flex: 1; min-width: 0; }
.cp-todo-title { color: var(--cp-ink); font-size: 12.5px; line-height: 1.55; font-weight: 600; overflow-wrap: anywhere; }
.cp-todo-meta { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 5px; }
.cp-todo-meta .cp-pill { padding: 2px 6px; font-size: 11px; }
.cp-todo-note { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; margin: 5px 0 0; overflow: hidden; color: var(--cp-muted); font-size: 12px; line-height: 1.6; white-space: pre-wrap; overflow-wrap: anywhere; }
.cp-todo-actions { display: flex; flex: none; align-items: center; gap: 0; }
.cp-inline-confirm { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 4px; }
.cp-inline-confirm-text { max-width: 180px; color: var(--cp-muted); font-size: 11.5px; line-height: 1.5; }
.cp-todo.is-confirming { flex-wrap: wrap; border-color: color-mix(in srgb, var(--cp-danger) 28%, var(--cp-border)); background: color-mix(in srgb, var(--cp-danger) 4%, var(--cp-surface)); }
.cp-todo.is-confirming .cp-todo-actions { flex: 1 0 100%; justify-content: flex-start; padding-left: 20px; }
.cp-todo.is-confirming .cp-inline-confirm { justify-content: flex-start; width: 100%; }
.cp-step-row.is-confirming { flex-wrap: wrap; }
.cp-step-row.is-confirming .cp-step-actions { flex: 1 0 100%; justify-content: flex-start; padding-left: 27px; }
.cp-step-row.is-confirming .cp-inline-confirm { justify-content: flex-start; }
.cp-add-day-btn { width: 100%; margin-top: 9px; }
.cp-empty-day { margin-top: 13px; padding: 22px 14px 20px; border: 1px dashed var(--cp-border2); border-radius: 13px; background: color-mix(in srgb, var(--cp-surface2) 38%, var(--cp-bg)); text-align: center; }
.cp-empty-day-icon { display: inline-grid; place-items: center; width: 48px; height: 48px; margin-bottom: 9px; border-radius: 15px; background: color-mix(in srgb, var(--cp-brand) 9%, var(--cp-surface)); color: var(--cp-brand); }
.cp-empty-day-title { margin: 0; color: var(--cp-ink); font-size: 13px; line-height: 1.5; font-weight: 650; }
.cp-empty-day-body { max-width: 228px; margin: 5px auto 12px; color: var(--cp-muted); font-size: 12px; line-height: 1.65; }
.cp-day-panel .cp-form { margin-top: 12px; padding: 13px 12px 12px; border-radius: 13px; background: color-mix(in srgb, var(--cp-surface2) 38%, var(--cp-bg)); }
.cp-day-panel .cp-form-grid { grid-template-columns: minmax(0, 1fr); gap: 9px; margin-top: 10px; }
.cp-day-panel .cp-span2 { grid-column: auto; }
.cp-day-panel .cp-form-title { font-size: 13px; }
.cp-day-panel .cp-form-subtitle { font-size: 11px; }
.cp-day-panel .cp-form-actions { margin-top: 11px; }
.cp-unscheduled { margin-top: 15px; padding-top: 13px; border-top: 1px solid var(--cp-border); }
.cp-subhead { display: flex; align-items: center; justify-content: space-between; gap: 8px; color: var(--cp-ink); font-size: 12px; line-height: 1.5; font-weight: 650; }
.cp-subhead > span:first-child { display: inline-flex; align-items: center; gap: 6px; }
.cp-subhead svg { color: var(--cp-warn); }
.cp-count { padding: 1px 7px; border-radius: 999px; background: var(--cp-surface2); color: var(--cp-muted); font-size: 11.5px; line-height: 1.5; font-weight: 600; }
.cp-subhint { margin: 5px 0 0; color: var(--cp-muted); font-size: 11.5px; line-height: 1.6; }
.cp-backlog-list { display: flex; flex-direction: column; gap: 4px; margin-top: 7px; }
.cp-backlog-item { display: flex; align-items: center; gap: 6px; padding: 5px 5px 5px 7px; border-radius: 8px; background: color-mix(in srgb, var(--cp-surface2) 55%, var(--cp-bg)); }
.cp-backlog-title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--cp-ink); font-size: 12px; line-height: 1.5; }
.cp-more-hint { padding-left: 13px; }

/* Steps view */
.cp-steps-view { display: flex; flex-direction: column; gap: 12px; }
.cp-steps-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 3px 2px 0; }
.cp-steps-heading { margin: 0; color: var(--cp-ink); font-size: 16px; line-height: 1.45; font-weight: 650; letter-spacing: -.01em; }
.cp-steps-intro { margin: 4px 0 0; color: var(--cp-muted); font-size: 12px; line-height: 1.6; }
.cp-steps-view > .cp-form { margin-top: 0; }
.cp-stage { padding: 15px 18px 7px; }
.cp-stage-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding-bottom: 8px; }
.cp-stage-title { display: flex; align-items: center; gap: 7px; min-width: 0; margin: 0; color: var(--cp-ink); font-size: 13.5px; line-height: 1.5; font-weight: 650; overflow-wrap: anywhere; }
.cp-stage-title::before { content: ''; flex: none; width: 4px; height: 14px; border-radius: 99px; background: var(--cp-brand); }
.cp-stage-meta { flex: none; color: var(--cp-muted); font-size: 11.5px; line-height: 1.5; white-space: nowrap; font-variant-numeric: tabular-nums; }
.cp-stage-list { display: flex; flex-direction: column; }
.cp-step-row { display: flex; align-items: flex-start; gap: 9px; padding: 11px 2px; border-top: 1px solid var(--cp-border); }
.cp-step-row .cp-check { --cp-tone: var(--cp-brand); }
.cp-step-main { flex: 1; min-width: 0; }
.cp-step-title { color: var(--cp-ink); font-size: 13px; line-height: 1.55; font-weight: 600; overflow-wrap: anywhere; }
.cp-step-row.is-done .cp-step-title { color: var(--cp-muted); text-decoration: line-through; }
.cp-step-row.is-done .cp-step-main { opacity: .68; }
.cp-step-note { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; margin: 4px 0 0; overflow: hidden; color: var(--cp-muted); font-size: 12px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere; }
.cp-step-meta { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 7px; }
.cp-step-meta .cp-pill { padding: 2px 7px; font-size: 11.5px; }
.cp-step-actions { display: flex; flex: none; align-items: center; gap: 1px; }
.cp-pri-high { color: var(--cp-danger); background: color-mix(in srgb, var(--cp-danger) 7%, var(--cp-bg)); border-color: color-mix(in srgb, var(--cp-danger) 25%, var(--cp-border)); }
.cp-pri-medium { color: var(--cp-warn); background: color-mix(in srgb, var(--cp-warn) 7%, var(--cp-bg)); border-color: color-mix(in srgb, var(--cp-warn) 25%, var(--cp-border)); }
.cp-pri-low { color: var(--cp-muted); }
.cp-empty-steps { margin-top: 0; padding: 34px 22px 30px; border-style: dashed; background: color-mix(in srgb, var(--cp-surface2) 32%, var(--cp-surface)); text-align: center; }
.cp-empty-steps-icon { display: inline-grid; place-items: center; width: 54px; height: 54px; margin-bottom: 10px; border-radius: 16px; background: color-mix(in srgb, var(--cp-brand) 10%, var(--cp-surface)); color: var(--cp-brand); }
.cp-empty-steps h3 { margin: 0; color: var(--cp-ink); font-size: 16px; line-height: 1.5; font-weight: 650; }
.cp-empty-steps > p:not(.cp-assistant-hint) { max-width: 400px; margin: 6px auto 14px; color: var(--cp-muted); font-size: 12.5px; line-height: 1.7; }
.cp-assistant-hint { display: flex; align-items: flex-start; gap: 8px; max-width: 570px; margin: 20px auto 0; padding: 11px 13px; border: 1px dashed color-mix(in srgb, var(--cp-brand) 30%, var(--cp-border)); border-radius: 12px; background: color-mix(in srgb, var(--cp-brand) 5%, var(--cp-bg)); color: var(--cp-muted); font-size: 12px; line-height: 1.7; text-align: left; }
.cp-assistant-hint svg { flex: none; margin-top: 2px; color: var(--cp-brand); }

/* Loading and error */
.cp-loading { display: flex; align-items: center; gap: 10px; color: var(--cp-muted); font-size: 13px; }
.cp-spinner { width: 22px; height: 22px; border: 2px solid var(--cp-border2); border-top-color: var(--cp-brand); border-radius: 50%; animation: cp-spin .8s linear infinite; }
.cp-error { max-width: 430px; padding: 28px 28px 26px; text-align: center; }
.cp-error-icon { display: inline-grid; place-items: center; width: 56px; height: 56px; margin-bottom: 12px; border-radius: 17px; background: color-mix(in srgb, var(--cp-danger) 10%, var(--cp-surface)); color: var(--cp-danger); }
.cp-error h2 { margin: 0; color: var(--cp-ink); font-size: 18px; line-height: 1.5; font-weight: 650; }
.cp-error p { margin: 8px 0 16px; color: var(--cp-muted); font-size: 12.5px; line-height: 1.7; overflow-wrap: anywhere; }

/* Responsive */
@media (max-width: 1520px) {
  .cp-calendar-layout { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 1080px) {
  .cp-workspace { grid-template-columns: minmax(0, 1fr); }
  .cp-rail { position: static; }
  .cp-project-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
  .cp-rail-tip { display: none; }
  .cp-rail-panel { padding: 12px; }
}
@media (max-width: 900px) {
  .cp-empty { grid-template-columns: minmax(0, 1fr); gap: 18px; margin-top: 18px; }
  .cp-empty-copy { min-height: 0; padding-bottom: 4px; }
  .cp-empty-watermark { display: none; }
  .cp-empty-title { font-size: 27px; }
  .cp-hero { flex-direction: column; align-items: stretch; gap: 16px; }
  .cp-hero-side { flex-direction: row; flex-wrap: wrap; align-items: center; justify-content: space-between; }
  .cp-hero-actions { justify-content: flex-start; }
  .cp-hero-stats { padding-left: 0; }
}
@media (max-width: 720px) {
  .cp-shell { padding: 15px 13px 42px; }
  .cp-hero { padding: 18px 17px 16px; border-radius: 20px; }
  .cp-title { font-size: 21px; }
  .cp-logo { width: 41px; height: 41px; border-radius: 13px; }
  .cp-hero-stats { margin-top: 13px; gap: 5px 14px; }
  .cp-form { padding: 16px 15px 15px; border-radius: 15px; }
  .cp-empty-form .cp-form { padding: 18px 16px 16px; }
  .cp-form-grid { grid-template-columns: minmax(0, 1fr); gap: 11px; margin-top: 13px; }
  .cp-span2 { grid-column: auto; }
  .cp-project-head { padding: 15px 15px 14px; border-radius: 15px; }
  .cp-ph-title { font-size: 19px; }
  .cp-toolbar { align-items: flex-start; }
  .cp-toolbar-right { width: 100%; justify-content: space-between; }
  .cp-cal-panel { padding: 13px 10px 10px; border-radius: 15px; }
  .cp-day-panel { padding: 15px 13px 14px; border-radius: 15px; }
  .cp-cal-head { padding: 0 3px; }
  .cp-weekdays { gap: 3px; }
  .cp-grid { gap: 3px; }
  .cp-day { min-height: 80px; padding: 4px 4px 3px; gap: 3px; border-radius: 9px; }
  .cp-daynum { width: 21px; height: 21px; font-size: 11px; }
  .cp-day-count { display: none; }
  .cp-chip { gap: 4px; padding: 2px 4px; border-radius: 5px; font-size: 10.5px; }
  .cp-chip-dot { width: 3px; height: 3px; }
  .cp-chip-more { font-size: 10.5px; }
  .cp-stage { padding: 13px 13px 6px; border-radius: 15px; }
  .cp-step-row { gap: 7px; padding: 10px 0; }
  .cp-step-actions { flex-direction: column; }
  .cp-step-row.is-confirming .cp-step-actions { flex-direction: row; }
  .cp-steps-head { padding-inline: 2px; }
  .cp-notice { align-items: flex-start; }
  .cp-notice-close { margin-top: -2px; }
}
@media (max-width: 480px) {
  .cp-shell { padding-inline: 10px; }
  .cp-hero { border-radius: 17px; padding: 15px 14px 14px; }
  .cp-tagline { font-size: 12px; }
  .cp-btn { height: 34px; padding: 0 10px; font-size: 12px; }
  .cp-today-chip { white-space: normal; }
  .cp-tab { padding: 0 11px; }
  .cp-scope-btn { padding: 5px 7px; font-size: 10.5px; }
  .cp-cal-panel { padding-inline: 7px; }
  .cp-day { min-height: 71px; padding: 3px 3px 2px; border-radius: 8px; }
  .cp-daynum { width: 19px; height: 19px; font-size: 10.5px; }
  .cp-chip { padding: 2px 3px; gap: 3px; font-size: 10px; }
  .cp-chip-dot { display: none; }
  .cp-weekday { font-size: 10.5px; }
  .cp-ph-actions .cp-btn { padding: 0 7px; }
  .cp-empty-title { font-size: 25px; }
  .cp-empty-body { font-size: 13px; }
  .cp-agenda-date { font-size: 17px; }
}
@media (prefers-reduced-motion: reduce) {
  .cp-page *, .cp-page *::before, .cp-page *::after { animation-duration: .001ms !important; animation-iteration-count: 1 !important; transition-duration: .001ms !important; }
}
`

    const ICONS = {
      calendarCheck: [
        ['rect', { x: 3, y: 5, width: 18, height: 16, rx: 3 }],
        ['path', { d: 'M8 3v4M16 3v4M3 10h18' }],
        ['path', { d: 'M8.5 15l2.4 2.4L16 12.5' }],
      ],
      list: [
        ['path', { d: 'M8 6h13M8 12h13M8 18h13' }],
        ['path', { d: 'M3 6h.01M3 12h.01M3 18h.01', strokeWidth: 2.4 }],
      ],
      plus: [['path', { d: 'M12 5v14M5 12h14' }]],
      chevronLeft: [['path', { d: 'M15 18l-6-6 6-6' }]],
      chevronRight: [['path', { d: 'M9 18l6-6-6-6' }]],
      refresh: [['path', { d: 'M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4' }]],
      edit: [['path', { d: 'M12 20h9' }], ['path', { d: 'M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z' }]],
      trash: [['path', { d: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6' }]],
      clock: [['circle', { cx: 12, cy: 12, r: 9 }], ['path', { d: 'M12 7v5l3 2' }]],
      sparkles: [['path', { d: 'M12 3l1.4 3.6L17 8l-3.6 1.4L12 13l-1.4-3.6L7 8l3.6-1.4L12 3ZM19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14ZM5 14l.7 1.8L7.5 16.5l-1.8.7L5 19l-.7-1.8L2.5 16.5l1.8-.7L5 14Z' }]],
      close: [['path', { d: 'M6 6l12 12M18 6L6 18' }]],
      arrowRight: [['path', { d: 'M5 12h14M13 6l6 6-6 6' }]],
      alertCircle: [['circle', { cx: 12, cy: 12, r: 9 }], ['path', { d: 'M12 8v5M12 16h.01' }]],
      info: [['circle', { cx: 12, cy: 12, r: 9 }], ['path', { d: 'M12 11v6M12 7h.01' }]],
      flag: [['path', { d: 'M5 21V4M5 4h11l-2 4 2 4H5' }]],
      inbox: [['path', { d: 'M4 5h16v14H4zM4 14h4l2 2h4l2-2h4' }]],
      check: [['path', { d: 'M5 12.5l4.5 4.5L19 7.5' }]],
      target: [['circle', { cx: 12, cy: 12, r: 9 }], ['circle', { cx: 12, cy: 12, r: 5 }], ['circle', { cx: 12, cy: 12, r: 1, fill: 'currentColor', stroke: 'none' }]],
    }

    function Icon({ name, size = 18, className }) {
      const children = (ICONS[name] || []).map(([tag, attrs], index) => h(tag, { ...attrs, key: index }))
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round',
        'aria-hidden': 'true', focusable: 'false', className,
      }, ...children)
    }

    function SidebarIcon({ size }) {
      return h(Icon, { name: 'calendarCheck', size: size || 18 })
    }

    function cx(...values) {
      return values.filter(Boolean).join(' ')
    }

    function tf(t, key, values = {}) {
      return String(t(key)).replace(/\{(\w+)\}/g, (_, name) => values[name] === undefined ? `{${name}}` : String(values[name]))
    }

    function pad2(value) {
      return String(value).padStart(2, '0')
    }

    function localDate(date = new Date()) {
      return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`
    }

    function parseDate(date) {
      return new Date(`${date}T00:00:00.000Z`)
    }

    function dateIsValid(date) {
      if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false
      return parseDate(date).toISOString().slice(0, 10) === date
    }

    function addDays(date, days) {
      const value = parseDate(date)
      value.setUTCDate(value.getUTCDate() + days)
      return value.toISOString().slice(0, 10)
    }

    function daysBetween(from, to) {
      return Math.round((parseDate(to).getTime() - parseDate(from).getTime()) / 86400000)
    }

    function weekdayIndex(date) {
      return (parseDate(date).getUTCDay() + 6) % 7
    }

    function monthStart(date) {
      return `${date.slice(0, 8)}01`
    }

    function daysInMonth(cursor) {
      return new Date(Date.UTC(Number(cursor.slice(0, 4)), Number(cursor.slice(5, 7)), 0)).getUTCDate()
    }

    function shiftMonth(cursor, delta) {
      const date = new Date(Date.UTC(Number(cursor.slice(0, 4)), Number(cursor.slice(5, 7)) - 1 + delta, 1))
      return date.toISOString().slice(0, 10)
    }

    function calendarDays(cursor) {
      const offset = weekdayIndex(cursor)
      const count = Math.ceil((offset + daysInMonth(cursor)) / 7) * 7
      const start = addDays(cursor, -offset)
      return Array.from({ length: count }, (_, index) => addDays(start, index))
    }

    function shortDate(date, t) {
      const month = Number(date.slice(5, 7))
      const day = Number(date.slice(8, 10))
      return t('locale') === 'en' ? `${t(`month.${month}`)} ${day}` : `${month}月${day}日`
    }

    function monthTitle(cursor, t) {
      const year = cursor.slice(0, 4)
      const month = Number(cursor.slice(5, 7))
      return t('locale') === 'en' ? `${t(`month.${month}`)} ${year}` : `${year}年 ${month}月`
    }

    function dateHeading(date, t) {
      const month = Number(date.slice(5, 7))
      const day = Number(date.slice(8, 10))
      const weekday = t(`weekday.${WEEKS[weekdayIndex(date)]}`)
      return t('locale') === 'en' ? `${weekday} · ${t(`month.${month}`)} ${day}` : `${month}月${day}日 · ${weekday}`
    }

    function relativeDate(date, today, t) {
      if (date === today) return t('date.today')
      if (date === addDays(today, 1)) return t('date.tomorrow')
      if (date === addDays(today, -1)) return t('date.yesterday')
      return shortDate(date, t)
    }

    function formatDuration(minutes, t) {
      const hours = Math.floor(minutes / 60)
      const rest = minutes % 60
      if (hours > 0 && rest > 0) return `${hours}${t('unit.h')} ${rest}${t('unit.m')}`
      if (hours > 0) return `${hours}${t('unit.h')}`
      return `${rest}${t('unit.m')}`
    }

    function stageName(step, t) {
      return step.stage || t('stage.default')
    }

    class ApiError extends Error {
      constructor(message, code, status) {
        super(message)
        this.name = 'ApiError'
        this.code = code
        this.status = status
      }
    }

    async function api(method, args = {}) {
      let response
      try {
        response = await fetch('/api/calendar-planner', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ method, args }),
        })
      } catch (error) {
        throw new ApiError(error && error.message ? error.message : 'Network error', 'network', 0)
      }
      let data
      try {
        data = await response.json()
      } catch {
        throw new ApiError(`Unexpected response (${response.status})`, 'bad_response', response.status)
      }
      if (!response.ok || !data || data.ok !== true) {
        const error = data && data.error ? data.error : {}
        throw new ApiError(error.message || `Request failed (${response.status})`, error.code || 'request_failed', response.status)
      }
      return data
    }

    function sortSteps(steps) {
      return [...steps].sort((a, b) => {
        if (a.done !== b.done) return a.done ? 1 : -1
        return a.order - b.order
      })
    }

    function projectStats(project, steps, today, t) {
      const total = steps.length
      const done = steps.filter(step => step.done).length
      const planned = steps.reduce((sum, step) => sum + step.estimateMinutes, 0)
      const percent = total === 0 ? 0 : Math.round((done / total) * 100)
      const left = daysBetween(today, project.deadline)
      let dueText
      let dueTone = 'normal'
      if (total > 0 && done === total) {
        dueText = t('project.complete')
        dueTone = 'success'
      } else if (left < 0) {
        dueText = tf(t, 'project.overdueBy', { n: -left })
        dueTone = 'warn'
      } else if (left === 0) {
        dueText = t('project.dueToday')
        dueTone = 'warn'
      } else {
        dueText = tf(t, 'project.daysLeft', { n: left })
        dueTone = 'normal'
      }
      return { total, done, planned, percent, dueText, dueTone }
    }

    function Notice({ notice, onClose, t }) {
      if (!notice) return null
      const icon = notice.kind === 'error' || notice.kind === 'warning' ? 'alertCircle' : notice.kind === 'info' ? 'info' : 'check'
      return h('div', {
        className: `cp-notice cp-notice-${notice.kind || 'success'}`,
        role: notice.kind === 'error' ? 'alert' : 'status',
        'aria-live': notice.kind === 'error' ? 'assertive' : 'polite',
      },
        h('span', { className: 'cp-notice-icon' }, h(Icon, { name: icon, size: 17 })),
        h('span', { className: 'cp-notice-text' }, notice.text),
        h('button', { type: 'button', className: 'cp-icon-btn cp-notice-close', onClick: onClose, 'aria-label': t('cancel'), title: t('cancel') }, h(Icon, { name: 'close', size: 15 })),
      )
    }

    function TonePicker({ value, onChange, t }) {
      return h('div', { className: 'cp-tone-picker', role: 'group', 'aria-label': t('form.tone') },
        ...TONES.map(tone => h('button', {
          key: tone, type: 'button', title: t(`tone.${tone}`), 'aria-label': t(`tone.${tone}`), 'aria-pressed': value === tone,
          className: cx('cp-tone-swatch', `cp-tone-${tone}`, value === tone && 'is-picked'), onClick: () => onChange(tone),
        }, h('span', { className: 'cp-tone-swatch-dot' }))),
      )
    }

    function ProjectForm({ mode, initial, t, onSubmit, onCancel, busy }) {
      const uid = useId()
      const [form, setForm] = useState(() => ({
        title: initial.title || '', goal: initial.goal || '', startDate: initial.startDate || '', deadline: initial.deadline || '', tone: initial.tone || 'blue',
      }))
      const [error, setError] = useState('')
      const set = (key, value) => setForm(current => ({ ...current, [key]: value }))
      const submit = event => {
        event.preventDefault()
        const title = form.title.trim()
        if (!title) return setError(t('form.titleRequired'))
        if (title.length > 160) return setError(t('form.titleTooLong'))
        if (!dateIsValid(form.startDate) || !dateIsValid(form.deadline)) return setError(t('form.dateOrder'))
        if (form.deadline < form.startDate) return setError(t('form.dateOrder'))
        setError('')
        onSubmit({ title, goal: form.goal.trim(), startDate: form.startDate, deadline: form.deadline, tone: form.tone })
      }
      return h('form', { className: 'cp-panel cp-form', onSubmit: submit, noValidate: true },
        h('div', { className: 'cp-form-head' },
          h('div', null,
            h('h2', { className: 'cp-form-title' }, t(mode === 'edit' ? 'form.editTitle' : 'form.newTitle')),
            h('p', { className: 'cp-form-subtitle' }, t('form.subtitle')),
          ),
        ),
        h('div', { className: 'cp-form-grid' },
          h('div', { className: 'cp-field cp-span2' },
            h('label', { htmlFor: `${uid}-title` }, t('form.title')),
            h('input', { id: `${uid}-title`, value: form.title, onChange: event => set('title', event.target.value), placeholder: t('form.titlePlaceholder'), maxLength: 160, autoFocus: mode !== 'edit', autoComplete: 'off' }),
          ),
          h('div', { className: 'cp-field cp-span2' },
            h('label', { htmlFor: `${uid}-goal` }, t('form.goal')),
            h('textarea', { id: `${uid}-goal`, rows: 2, value: form.goal, onChange: event => set('goal', event.target.value), placeholder: t('form.goalPlaceholder'), maxLength: 2000 }),
          ),
          h('div', { className: 'cp-field' },
            h('label', { htmlFor: `${uid}-start` }, t('form.start')),
            h('input', { id: `${uid}-start`, type: 'date', value: form.startDate, onChange: event => set('startDate', event.target.value), required: true }),
          ),
          h('div', { className: 'cp-field' },
            h('label', { htmlFor: `${uid}-deadline` }, t('form.deadline')),
            h('input', { id: `${uid}-deadline`, type: 'date', value: form.deadline, min: form.startDate || undefined, onChange: event => set('deadline', event.target.value), required: true }),
          ),
          h('div', { className: 'cp-field cp-span2' },
            h('span', { className: 'cp-field-label' }, t('form.tone')),
            h(TonePicker, { value: form.tone, onChange: value => set('tone', value), t }),
          ),
        ),
        error ? h('p', { className: 'cp-form-error', role: 'alert' }, error) : null,
        h('div', { className: 'cp-form-actions' },
          onCancel ? h('button', { type: 'button', className: 'cp-btn', onClick: onCancel, disabled: Boolean(busy) }, t('cancel')) : null,
          h('button', { type: 'submit', className: 'cp-btn primary', disabled: Boolean(busy) },
            busy ? t('creating') : t(mode === 'edit' ? 'save' : 'create'),
          ),
        ),
      )
    }

    function StepForm({ mode, initial, projects, allSteps, t, onSubmit, onCancel, busy }) {
      const uid = useId()
      const [form, setForm] = useState(() => ({
        projectId: initial.projectId || (projects[0] && projects[0].id) || '',
        title: initial.title || '', note: initial.note || '', stage: initial.stage || '',
        date: initial.date || '', estimateMinutes: String(initial.estimateMinutes || 30), priority: initial.priority || 'medium',
      }))
      const [error, setError] = useState('')
      const set = (key, value) => setForm(current => ({ ...current, [key]: value }))
      const stageOptions = useMemo(() => [...new Set(allSteps.filter(step => step.projectId === form.projectId && step.stage).map(step => step.stage))], [allSteps, form.projectId])
      const datalistId = `${uid}-stages`
      const submit = event => {
        event.preventDefault()
        if (!form.projectId) return setError(t('stepForm.projectMissing'))
        const title = form.title.trim()
        if (!title) return setError(t('stepForm.titleRequired'))
        if (title.length > 240) return setError(t('stepForm.titleRequired'))
        if (form.date && !dateIsValid(form.date)) return setError(t('stepForm.dateInvalid'))
        const estimate = Number(form.estimateMinutes)
        if (!Number.isInteger(estimate) || estimate < 1 || estimate > 1440) return setError(t('stepForm.estimateInvalid'))
        setError('')
        onSubmit({
          projectId: form.projectId, title, note: form.note.trim(), stage: form.stage.trim(),
          date: form.date || null, estimateMinutes: estimate, priority: form.priority,
        })
      }
      return h('form', { className: 'cp-panel cp-form cp-step-form', onSubmit: submit, noValidate: true },
        h('div', { className: 'cp-form-head' },
          h('div', null,
            h('h3', { className: 'cp-form-title cp-step-form-title' }, t(mode === 'edit' ? 'stepForm.editTitle' : 'stepForm.newTitle')),
            h('p', { className: 'cp-form-subtitle' }, t('stepForm.subtitle')),
          ),
        ),
        h('div', { className: 'cp-form-grid' },
          h('div', { className: 'cp-field' },
            h('label', { htmlFor: `${uid}-project` }, t('stepForm.project')),
            h('select', { id: `${uid}-project`, value: form.projectId, disabled: mode === 'edit', onChange: event => set('projectId', event.target.value) },
              ...projects.map(project => h('option', { key: project.id, value: project.id }, project.title)),
            ),
          ),
          h('div', { className: 'cp-field' },
            h('label', { htmlFor: `${uid}-stage` }, t('stepForm.stage')),
            h('input', { id: `${uid}-stage`, list: datalistId, value: form.stage, onChange: event => set('stage', event.target.value), placeholder: t('stepForm.stagePlaceholder'), maxLength: 60, autoComplete: 'off' }),
            h('datalist', { id: datalistId }, ...stageOptions.map(stage => h('option', { key: stage, value: stage }))),
          ),
          h('div', { className: 'cp-field cp-span2' },
            h('label', { htmlFor: `${uid}-title` }, t('stepForm.title')),
            h('input', { id: `${uid}-title`, value: form.title, onChange: event => set('title', event.target.value), placeholder: t('stepForm.titlePlaceholder'), maxLength: 240, autoFocus: true, autoComplete: 'off' }),
          ),
          h('div', { className: 'cp-field' },
            h('label', { htmlFor: `${uid}-date` }, t('stepForm.date')),
            h('input', { id: `${uid}-date`, type: 'date', value: form.date, onChange: event => set('date', event.target.value) }),
            h('span', { className: 'cp-field-hint' }, t('stepForm.dateHint')),
          ),
          h('div', { className: 'cp-field' },
            h('label', { htmlFor: `${uid}-estimate` }, t('stepForm.estimate')),
            h('input', { id: `${uid}-estimate`, type: 'number', inputMode: 'numeric', min: 1, max: 1440, step: 5, value: form.estimateMinutes, onChange: event => set('estimateMinutes', event.target.value) }),
          ),
          h('div', { className: 'cp-field' },
            h('label', { htmlFor: `${uid}-priority` }, t('stepForm.priority')),
            h('select', { id: `${uid}-priority`, value: form.priority, onChange: event => set('priority', event.target.value) },
              ...PRIORITIES.map(priority => h('option', { key: priority, value: priority }, t(`priority.${priority}`))),
            ),
          ),
          h('div', { className: 'cp-field cp-span2' },
            h('label', { htmlFor: `${uid}-note` }, t('stepForm.note')),
            h('textarea', { id: `${uid}-note`, rows: 2, value: form.note, onChange: event => set('note', event.target.value), placeholder: t('stepForm.notePlaceholder'), maxLength: 4000 }),
          ),
        ),
        error ? h('p', { className: 'cp-form-error', role: 'alert' }, error) : null,
        h('div', { className: 'cp-form-actions' },
          h('button', { type: 'button', className: 'cp-btn', onClick: onCancel, disabled: Boolean(busy) }, t('cancel')),
          h('button', { type: 'submit', className: 'cp-btn primary', disabled: Boolean(busy) },
            busy ? t(mode === 'edit' ? 'saving' : 'stepForm.adding') : t(mode === 'edit' ? 'stepForm.save' : 'stepForm.add'),
          ),
        ),
      )
    }

    function AutoScheduleForm({ project, steps, today, t, onSubmit, onCancel, busy }) {
      const uid = useId()
      const [form, setForm] = useState(() => ({
        fromDate: today > project.startDate ? today : project.startDate,
        dailyMinutes: '60', skipWeekends: true, includeScheduled: false,
      }))
      const [error, setError] = useState('')
      const eligible = steps.filter(step => !step.done && (form.includeScheduled || step.date === null)).length
      const openCount = steps.filter(step => !step.done).length
      const noneMessage = openCount === 0 ? t('auto.noneDone') : t('auto.noneDated')
      const submit = event => {
        event.preventDefault()
        const dailyMinutes = Number(form.dailyMinutes)
        if (!dateIsValid(form.fromDate)) return setError(t('stepForm.dateInvalid'))
        if (!Number.isInteger(dailyMinutes) || dailyMinutes < 10 || dailyMinutes > 720) return setError(t('auto.dailyInvalid'))
        setError('')
        onSubmit({ fromDate: form.fromDate, dailyMinutes, skipWeekends: form.skipWeekends, includeScheduled: form.includeScheduled })
      }
      return h('form', { className: 'cp-panel cp-form cp-auto-form', onSubmit: submit, noValidate: true },
        h('div', { className: 'cp-form-head cp-auto-head' },
          h('div', { className: 'cp-auto-title-wrap' },
            h('span', { className: 'cp-auto-glyph' }, h(Icon, { name: 'sparkles', size: 18 })),
            h('div', null,
              h('h3', { className: 'cp-form-title cp-step-form-title' }, t('auto.title')),
              h('p', { className: 'cp-form-subtitle' }, t('auto.subtitle')),
            ),
          ),
        ),
        h('div', { className: 'cp-form-grid cp-auto-grid' },
          h('div', { className: 'cp-field' },
            h('label', { htmlFor: `${uid}-from` }, t('auto.from')),
            h('input', { id: `${uid}-from`, type: 'date', value: form.fromDate, onChange: event => setForm(current => ({ ...current, fromDate: event.target.value })) }),
          ),
          h('div', { className: 'cp-field' },
            h('label', { htmlFor: `${uid}-daily` }, t('auto.daily')),
            h('input', { id: `${uid}-daily`, type: 'number', min: 10, max: 720, step: 5, value: form.dailyMinutes, onChange: event => setForm(current => ({ ...current, dailyMinutes: event.target.value })) }),
          ),
          h('div', { className: 'cp-auto-options cp-span2' },
            h('label', { className: 'cp-checkline' },
              h('input', { type: 'checkbox', checked: form.skipWeekends, onChange: event => setForm(current => ({ ...current, skipWeekends: event.target.checked })) }),
              h('span', null, t('auto.skipWeekends')),
            ),
            h('label', { className: 'cp-checkline' },
              h('input', { type: 'checkbox', checked: form.includeScheduled, onChange: event => setForm(current => ({ ...current, includeScheduled: event.target.checked })) }),
              h('span', null, t('auto.includeScheduled')),
            ),
          ),
        ),
        h('div', { className: 'cp-auto-inline', 'aria-live': 'polite' },
          h('p', { className: cx('cp-auto-summary', eligible === 0 && 'is-empty') }, eligible === 0 ? noneMessage : tf(t, 'auto.eligible', { n: eligible })),
          eligible === 0 && openCount > 0 ? h('button', {
            type: 'button', className: 'cp-btn small',
            onClick: () => setForm(current => ({ ...current, includeScheduled: true })),
          }, t('auto.enableReplan')) : null,
        ),
        error ? h('p', { className: 'cp-form-error', role: 'alert' }, error) : null,
        h('div', { className: 'cp-form-actions' },
          h('button', { type: 'button', className: 'cp-btn', onClick: onCancel, disabled: Boolean(busy) }, t('cancel')),
          h('button', { type: 'submit', className: 'cp-btn primary', disabled: Boolean(busy) || eligible === 0 },
            busy ? t('auto.running') : t('auto.run'),
          ),
        ),
      )
    }

    function ProjectCard({ project, steps, selected, today, t, onSelect }) {
      const stats = projectStats(project, steps, today, t)
      return h('button', {
        type: 'button',
        className: cx('cp-project-card', `cp-tone-${project.tone}`, selected && 'is-selected'),
        onClick: onSelect,
        'aria-pressed': selected,
        title: tf(t, 'a11y.selectProject', { title: project.title }),
      },
        h('span', { className: 'cp-pc-top' },
          h('span', { className: 'cp-tone-dot' }),
          h('span', { className: 'cp-pc-title' }, project.title),
        ),
        h('span', { className: 'cp-pc-goal' }, project.goal || t('project.noGoal')),
        h('span', { className: 'cp-progress cp-progress-sm', 'aria-hidden': 'true' },
          h('span', { className: 'cp-progress-fill', style: { width: `${stats.percent}%` } }),
        ),
        h('span', { className: 'cp-pc-foot' },
          h('span', null, `${stats.done}/${stats.total} ${t('unit.steps')}`),
          h('span', null, `${shortDate(project.deadline, t)} · ${stats.dueText}`),
        ),
      )
    }

    function DayCell({
      date, monthCursor, selected, today, steps, projectMap, t, tabIndex, onSelectDate, onDayKeys, buttonRef,
    }) {
      const outside = date.slice(0, 7) !== monthCursor.slice(0, 7)
      const ordered = [...steps].sort((a, b) => Number(a.done) - Number(b.done) || a.order - b.order)
      const done = steps.filter(step => step.done).length
      const visible = ordered.slice(0, 3)
      const more = ordered.length - visible.length
      const label = steps.length > 0
        ? tf(t, 'calendar.dayAriaTasks', {
          date: dateHeading(date, t), total: steps.length, done,
          titles: ordered.map(step => step.title).join(t('locale') === 'en' ? ', ' : '、'),
        })
        : tf(t, 'calendar.dayAria', { date: dateHeading(date, t), total: 0, done: 0 })
      return h('button', {
        type: 'button', ref: buttonRef, tabIndex, 'data-date': date, 'aria-pressed': selected, 'aria-label': label,
        className: cx('cp-day', outside && 'is-outside', selected && 'is-selected', date === today && 'is-today'),
        onClick: () => onSelectDate(date),
        onKeyDown: event => onDayKeys(event, date),
      },
        h('span', { className: 'cp-day-head' },
          h('span', { className: 'cp-daynum' }, String(Number(date.slice(8, 10)))),
          steps.length > 0 ? h('span', { className: 'cp-day-count' }, `${done}/${steps.length}`) : null,
        ),
        h('span', { className: 'cp-chips' },
          ...visible.map(step => {
            const project = projectMap.get(step.projectId)
            return h('span', {
              key: step.id,
              className: cx('cp-chip', `cp-tone-${project ? project.tone : 'blue'}`, step.done && 'is-done'),
              title: step.title,
            }, h('span', { className: 'cp-chip-dot' }), h('span', { className: 'cp-chip-title' }, step.title))
          }),
          more > 0 ? h('span', { className: 'cp-chip-more' }, tf(t, 'calendar.more', { n: more })) : null,
        ),
      )
    }

    function InlineDelete({ t, title, onConfirm, onCancel, disabled, busy }) {
      const confirmRef = useRef(null)
      useEffect(() => {
        const previous = document.activeElement
        if (confirmRef.current) confirmRef.current.focus()
        return () => {
          if (previous && previous.isConnected && typeof previous.focus === 'function') previous.focus()
        }
      }, [])
      const onKeyDown = event => {
        if (event.key !== 'Escape') return
        event.preventDefault()
        event.stopPropagation()
        if (!disabled) onCancel()
      }
      return h('span', { className: 'cp-inline-confirm', role: 'group', 'aria-label': t('steps.deleteConfirm'), onKeyDown },
        h('span', { className: 'cp-inline-confirm-text' }, t('steps.deleteConfirm')),
        h('button', {
          ref: confirmRef, type: 'button', className: 'cp-btn small danger', onClick: onConfirm, disabled: Boolean(busy),
          'aria-label': tf(t, 'a11y.confirmDeleteStep', { title: title || '' }),
        }, busy ? t('saving') : t('confirm.delete')),
        h('button', { type: 'button', className: 'cp-btn small', onClick: onCancel, disabled: Boolean(busy) }, t('cancel')),
      )
    }

    function AgendaPanel({
      selectedDate, today, steps, undated, projects, projectMap, allSteps, t,
      stepForm, busy, confirmStepDelete, onAskAdd, onCancelStep, onSaveStep,
      onShiftDay, onGoToday, onToggle, onEdit, onRequestDelete, onCancelDelete, onDelete,
    }) {
      const openCount = steps.filter(step => !step.done).length
      const doneCount = steps.length - openCount
      const planned = steps.reduce((sum, step) => sum + step.estimateMinutes, 0)
      return h('aside', { className: 'cp-panel cp-day-panel' },
        h('div', { className: 'cp-agenda-head' },
          h('div', { className: 'cp-agenda-title' },
            h('h3', { className: 'cp-agenda-date' }, dateHeading(selectedDate, t)),
            h('p', { className: 'cp-agenda-sub' }, `${selectedDate.slice(0, 4)} · ${relativeDate(selectedDate, today, t)}`),
          ),
          h('div', { className: 'cp-agenda-nav' },
            h('button', { type: 'button', className: 'cp-icon-btn', onClick: () => onShiftDay(-1), title: t('calendar.prevDay'), 'aria-label': t('calendar.prevDay') }, h(Icon, { name: 'chevronLeft', size: 17 })),
            h('button', { type: 'button', className: 'cp-btn small cp-agenda-today', onClick: onGoToday }, t('date.today')),
            h('button', { type: 'button', className: 'cp-icon-btn', onClick: () => onShiftDay(1), title: t('calendar.nextDay'), 'aria-label': t('calendar.nextDay') }, h(Icon, { name: 'chevronRight', size: 17 })),
          ),
        ),
        h('div', { className: 'cp-agenda-stats' },
          h('span', { className: 'cp-pill cp-pill-brand' }, `${openCount} ${t('calendar.todo')}`),
          h('span', { className: 'cp-pill cp-pill-success' }, `${doneCount} ${t('calendar.done')}`),
          steps.length > 0 ? h('span', { className: 'cp-pill' }, `${t('calendar.planned')} ${formatDuration(planned, t)}`) : null,
        ),
        stepForm ? h(StepForm, {
          key: stepForm.key, mode: stepForm.mode, initial: stepForm.initial, projects, allSteps, t,
          onSubmit: onSaveStep, onCancel: onCancelStep, busy: busy === 'step-form',
        }) : null,
        steps.length > 0
          ? h('div', { className: 'cp-agenda-list' }, ...steps.map(step => {
            const project = projectMap.get(step.projectId)
            const overdue = step.date !== null && step.date < today && !step.done
            return h('div', { key: step.id, className: cx('cp-todo', `cp-tone-${project ? project.tone : 'blue'}`, step.done && 'is-done', confirmStepDelete === step.id && 'is-confirming') },
              h('label', { className: 'cp-check-hit' },
                h('input', {
                  type: 'checkbox', className: 'cp-check', checked: step.done, onChange: () => onToggle(step),
                  'aria-label': tf(t, 'a11y.toggleStep', { title: step.title }),
                }),
              ),
              h('div', { className: 'cp-todo-body' },
                h('div', { className: 'cp-todo-title' }, step.title),
                h('div', { className: 'cp-todo-meta' },
                  project ? h('span', { className: 'cp-pill' }, project.title) : null,
                  step.stage ? h('span', { className: 'cp-pill' }, step.stage) : null,
                  h('span', { className: 'cp-pill' }, formatDuration(step.estimateMinutes, t)),
                  step.priority === 'high' ? h('span', { className: 'cp-pill cp-pri cp-pri-high' }, `${t('priority.label')} · ${t('priority.high')}`) : null,
                  overdue ? h('span', { className: 'cp-pill cp-pill-overdue' }, t('steps.overdue')) : null,
                ),
                step.note ? h('p', { className: 'cp-todo-note', title: step.note }, step.note) : null,
              ),
              h('div', { className: 'cp-todo-actions' },
                confirmStepDelete === step.id
                  ? h(InlineDelete, {
                    t, title: step.title, disabled: busy === `delete:${step.id}`, busy: busy === `delete:${step.id}`,
                    onConfirm: () => onDelete(step), onCancel: onCancelDelete,
                  })
                  : [
                    h('button', { key: 'edit', type: 'button', className: 'cp-icon-btn', onClick: () => onEdit(step), title: tf(t, 'a11y.editStep', { title: step.title }), 'aria-label': tf(t, 'a11y.editStep', { title: step.title }) }, h(Icon, { name: 'edit', size: 15 })),
                    h('button', { key: 'delete', type: 'button', className: 'cp-icon-btn cp-icon-btn-danger', onClick: () => onRequestDelete(step.id), title: tf(t, 'a11y.deleteStep', { title: step.title }), 'aria-label': tf(t, 'a11y.deleteStep', { title: step.title }) }, h(Icon, { name: 'trash', size: 15 })),
                  ],
              ),
            )
          }))
          : (stepForm ? null : h('div', { className: 'cp-empty-day' },
            h('span', { className: 'cp-empty-day-icon' }, h(Icon, { name: 'calendarCheck', size: 26 })),
            h('p', { className: 'cp-empty-day-title' }, t('calendar.emptyTitle')),
            h('p', { className: 'cp-empty-day-body' }, t('calendar.emptyBody')),
            h('button', { type: 'button', className: 'cp-btn small primary', onClick: onAskAdd }, h(Icon, { name: 'plus', size: 14 }), t('calendar.quickAdd')),
          )),
        steps.length > 0 && !stepForm ? h('button', { type: 'button', className: 'cp-btn cp-btn-dashed cp-add-day-btn', onClick: onAskAdd }, h(Icon, { name: 'plus', size: 15 }), t('calendar.quickAdd')) : null,
        undated.length > 0 ? h('section', { className: 'cp-unscheduled' },
          h('div', { className: 'cp-subhead' },
            h('span', null, h(Icon, { name: 'inbox', size: 14 }), t('calendar.backlog')),
            h('span', { className: 'cp-count' }, undated.length),
          ),
          h('p', { className: 'cp-subhint' }, t('calendar.backlogHint')),
          h('div', { className: 'cp-backlog-list' }, ...undated.slice(0, 8).map(step => {
            const project = projectMap.get(step.projectId)
            return h('div', { key: step.id, className: `cp-backlog-item cp-tone-${project ? project.tone : 'blue'}` },
              h('span', { className: 'cp-tone-dot' }),
              h('span', { className: 'cp-backlog-title' }, step.title),
              h('button', { type: 'button', className: 'cp-icon-btn cp-icon-btn-xs', onClick: () => onEdit(step), title: tf(t, 'a11y.editStep', { title: step.title }), 'aria-label': tf(t, 'a11y.editStep', { title: step.title }) }, h(Icon, { name: 'edit', size: 13 })),
            )
          })),
          undated.length > 8 ? h('p', { className: 'cp-subhint cp-more-hint' }, tf(t, 'calendar.more', { n: undated.length - 8 })) : null,
        ) : null,
      )
    }

    function StepsPanel({
      project, steps, allSteps, projects, today, t, stepForm, busy, confirmStepDelete,
      onAskAdd, onCancelStep, onSaveStep, onToggle, onEdit, onRequestDelete, onCancelDelete, onDelete,
    }) {
      const groups = []
      const byStage = new Map()
      for (const step of [...steps].sort((a, b) => a.order - b.order)) {
        const key = step.stage
        if (!byStage.has(key)) {
          const group = { key, name: stageName(step, t), steps: [] }
          byStage.set(key, group)
          groups.push(group)
        }
        byStage.get(key).steps.push(step)
      }
      return h('div', { className: 'cp-steps-view', role: 'tabpanel', id: 'cp-panel-steps', 'aria-labelledby': 'cp-tab-steps' },
        h('div', { className: 'cp-steps-head' },
          h('div', null,
            h('h3', { className: 'cp-steps-heading' }, t('steps.heading')),
            h('p', { className: 'cp-steps-intro' }, t('steps.intro')),
          ),
          h('button', { type: 'button', className: 'cp-btn primary', onClick: onAskAdd }, h(Icon, { name: 'plus', size: 16 }), t('steps.add')),
        ),
        stepForm ? h(StepForm, {
          key: stepForm.key, mode: stepForm.mode, initial: stepForm.initial, projects, allSteps, t,
          onSubmit: onSaveStep, onCancel: onCancelStep, busy: busy === 'step-form',
        }) : null,
        steps.length === 0 && !stepForm ? h('div', { className: 'cp-panel cp-empty-steps' },
          h('span', { className: 'cp-empty-steps-icon' }, h(Icon, { name: 'list', size: 28 })),
          h('h3', null, t('steps.emptyTitle')),
          h('p', null, t('steps.emptyBody')),
          h('button', { type: 'button', className: 'cp-btn primary', onClick: onAskAdd }, h(Icon, { name: 'plus', size: 16 }), t('steps.addFirst')),
          h('p', { className: 'cp-assistant-hint' }, h(Icon, { name: 'sparkles', size: 15 }), h('span', null, tf(t, 'steps.emptyAssistant', { title: project.title }))),
        ) : null,
        groups.map(group => {
          const items = sortSteps(group.steps)
          const minutes = group.steps.reduce((sum, step) => sum + step.estimateMinutes, 0)
          return h('section', { key: group.key || '__ungrouped__', className: 'cp-panel cp-stage' },
            h('div', { className: 'cp-stage-head' },
              h('h3', { className: 'cp-stage-title' }, group.name),
              h('span', { className: 'cp-stage-meta' }, tf(t, 'steps.stageCount', { n: group.steps.length, duration: formatDuration(minutes, t) })),
            ),
            h('div', { className: 'cp-stage-list' }, ...items.map(step => {
              const overdue = step.date !== null && step.date < today && !step.done
              return h('div', { key: step.id, className: cx('cp-step-row', step.done && 'is-done', confirmStepDelete === step.id && 'is-confirming') },
                h('label', { className: 'cp-check-hit' },
                  h('input', {
                    type: 'checkbox', className: 'cp-check', checked: step.done, onChange: () => onToggle(step),
                    'aria-label': tf(t, 'a11y.toggleStep', { title: step.title }),
                  }),
                ),
                h('div', { className: 'cp-step-main' },
                  h('div', { className: 'cp-step-title' }, step.title),
                  step.note ? h('p', { className: 'cp-step-note', title: step.note }, step.note) : null,
                  h('div', { className: 'cp-step-meta' },
                    h('span', { className: cx('cp-pill', !step.date && 'cp-pill-backlog', overdue && 'cp-pill-overdue', step.date === today && 'cp-pill-brand') },
                      h(Icon, { name: 'calendarCheck', size: 12 }),
                      !step.date ? t('steps.backlog') : `${step.date === today ? `${t('steps.today')} · ` : ''}${shortDate(step.date, t)}${overdue ? ` · ${t('steps.overdue')}` : ''}`,
                    ),
                    h('span', { className: 'cp-pill' }, h(Icon, { name: 'clock', size: 12 }), formatDuration(step.estimateMinutes, t)),
                    h('span', { className: cx('cp-pill cp-pri', `cp-pri-${step.priority}`) }, `${t('priority.label')} · ${t(`priority.${step.priority}`)}`),
                  ),
                ),
                h('div', { className: 'cp-step-actions' },
                  confirmStepDelete === step.id
                    ? h(InlineDelete, {
                      t, title: step.title, disabled: busy === `delete:${step.id}`, busy: busy === `delete:${step.id}`,
                      onConfirm: () => onDelete(step), onCancel: onCancelDelete,
                    })
                    : [
                      h('button', { key: 'edit', type: 'button', className: 'cp-icon-btn', onClick: () => onEdit(step), title: tf(t, 'a11y.editStep', { title: step.title }), 'aria-label': tf(t, 'a11y.editStep', { title: step.title }) }, h(Icon, { name: 'edit', size: 15 })),
                      h('button', { key: 'delete', type: 'button', className: 'cp-icon-btn cp-icon-btn-danger', onClick: () => onRequestDelete(step.id), title: tf(t, 'a11y.deleteStep', { title: step.title }), 'aria-label': tf(t, 'a11y.deleteStep', { title: step.title }) }, h(Icon, { name: 'trash', size: 15 })),
                    ],
                ),
              )
            })),
          )
        }),
      )
    }

    function PlannerPage(props) {
      const t = typeof props.t === 'function' ? props.t : key => key
      const today = useRef(localDate()).current
      const [snap, setSnap] = useState(null)
      const [loading, setLoading] = useState(true)
      const [loadError, setLoadError] = useState('')
      const [selectedId, setSelectedId] = useState(null)
      const [view, setView] = useState('calendar')
      const [scope, setScope] = useState('project')
      const [cursor, setCursor] = useState(() => monthStart(today))
      const [selectedDate, setSelectedDate] = useState(today)
      const [projectForm, setProjectForm] = useState(null)
      const [stepForm, setStepForm] = useState(null)
      const [autoOpen, setAutoOpen] = useState(false)
      const [confirmProjectDelete, setConfirmProjectDelete] = useState(false)
      const [confirmStepDelete, setConfirmStepDelete] = useState(null)
      const [busy, setBusy] = useState('')
      const [notice, setNotice] = useState(null)
      const [refreshing, setRefreshing] = useState(false)
      const [focusDate, setFocusDate] = useState(null)
      const dayRefs = useRef(new Map())

      const showNotice = useCallback((kind, text) => setNotice({ kind, text, id: Date.now() + Math.random() }), [])
      useEffect(() => {
        if (!notice) return undefined
        const timer = window.setTimeout(() => setNotice(null), notice.kind === 'error' ? 9000 : 5600)
        return () => window.clearTimeout(timer)
      }, [notice])

      const load = useCallback(async initial => {
        if (initial) setLoading(true)
        try {
          const response = await api('getState')
          setSnap(response.state)
          setLoadError('')
        } catch (error) {
          setLoadError(error && error.message ? error.message : '')
        } finally {
          if (initial) setLoading(false)
        }
      }, [])

      useEffect(() => {
        load(true)
        const onFocus = () => { load(false) }
        const onVisibility = () => { if (document.visibilityState === 'visible') load(false) }
        window.addEventListener('focus', onFocus)
        document.addEventListener('visibilitychange', onVisibility)
        const timer = window.setInterval(() => { if (document.visibilityState === 'visible') load(false) }, 15000)
        return () => {
          window.removeEventListener('focus', onFocus)
          document.removeEventListener('visibilitychange', onVisibility)
          window.clearInterval(timer)
        }
      }, [load])

      useEffect(() => {
        if (!focusDate) return
        const node = dayRefs.current.get(focusDate)
        if (node) node.focus()
        setFocusDate(null)
      }, [focusDate, cursor])

      const projects = snap ? snap.projects : []
      const allSteps = snap ? snap.steps : []
      const selectedProject = projects.find(project => project.id === selectedId) || null
      const projectMap = useMemo(() => new Map(projects.map(project => [project.id, project])), [projects, snap])
      const selectedSteps = useMemo(() => allSteps.filter(step => step.projectId === selectedId), [allSteps, selectedId])
      const visibleSteps = useMemo(() => scope === 'all' ? allSteps : selectedSteps, [scope, allSteps, selectedSteps])
      const stepsByDate = useMemo(() => {
        const map = new Map()
        for (const step of visibleSteps) {
          if (!step.date) continue
          if (!map.has(step.date)) map.set(step.date, [])
          map.get(step.date).push(step)
        }
        return map
      }, [visibleSteps])
      const cursorDays = useMemo(() => calendarDays(cursor), [cursor])
      const agendaSteps = useMemo(() => sortSteps(visibleSteps.filter(step => step.date === selectedDate)), [visibleSteps, selectedDate])
      const undated = useMemo(() => visibleSteps.filter(step => !step.done && step.date === null).sort((a, b) => a.order - b.order), [visibleSteps])
      const selectedStats = useMemo(() => selectedProject ? projectStats(selectedProject, selectedSteps, today, t) : null, [selectedProject, selectedSteps, today, t])
      const emptyInitial = useMemo(() => ({ title: '', goal: '', startDate: today, deadline: addDays(today, 30), tone: 'blue' }), [today])
      const hasProjects = projects.length > 0

      useEffect(() => {
        if (!snap) return
        if (selectedId && projects.some(project => project.id === selectedId)) return
        setSelectedId(projects.length > 0 ? projects[0].id : null)
      }, [snap, selectedId])

      const focusProject = useCallback(project => {
        const anchor = today >= project.startDate && today <= project.deadline ? today : project.startDate
        setCursor(monthStart(anchor))
        setSelectedDate(anchor)
        setScope('project')
      }, [today])

      const manualRefresh = async () => {
        setRefreshing(true)
        await load(false)
        setRefreshing(false)
      }

      const openCreateProject = () => {
        setProjectForm(current => current && current.mode === 'create' ? null : {
          key: `new-${Date.now()}`, mode: 'create', initial: { title: '', goal: '', startDate: today, deadline: addDays(today, 30), tone: 'blue' },
        })
        setStepForm(null)
        setConfirmProjectDelete(false)
        setAutoOpen(false)
        setConfirmStepDelete(null)
      }

      const openEditProject = () => {
        if (!selectedProject) return
        setProjectForm({
          key: `edit-${selectedProject.id}-${Date.now()}`, mode: 'edit', id: selectedProject.id,
          initial: { title: selectedProject.title, goal: selectedProject.goal, startDate: selectedProject.startDate, deadline: selectedProject.deadline, tone: selectedProject.tone },
        })
        setStepForm(null)
        setAutoOpen(false)
        setConfirmProjectDelete(false)
      }

      const handleSaveProject = async values => {
        setBusy('project')
        try {
          let response
          if (projectForm && projectForm.mode === 'edit') {
            response = await api('updateProject', { id: projectForm.id, patch: values })
            showNotice('success', t('notice.projectUpdated'))
          } else {
            response = await api('createProject', values)
            const created = response.result.project
            setSelectedId(created.id)
            focusProject(created)
            setView('steps')
            showNotice('success', t('notice.projectCreated'))
          }
          setSnap(response.state)
          setProjectForm(null)
        } catch (error) {
          showNotice('error', error.message || t('error.generic'))
        } finally {
          setBusy('')
        }
      }

      const handleDeleteProject = async () => {
        if (!selectedProject) return
        setBusy('delete-project')
        try {
          const response = await api('deleteProject', { id: selectedProject.id })
          setSnap(response.state)
          setConfirmProjectDelete(false)
          setProjectForm(null)
          setStepForm(null)
          setAutoOpen(false)
          setConfirmStepDelete(null)
          showNotice('success', tf(t, 'notice.projectDeleted', { n: response.result.removedSteps }))
          if (response.state.projects.length === 0) {
            setSelectedId(null)
            setView('calendar')
            setScope('project')
            setCursor(monthStart(today))
            setSelectedDate(today)
          }
        } catch (error) {
          showNotice('error', error.message || t('error.generic'))
        } finally {
          setBusy('')
        }
      }

      const selectProject = project => {
        setSelectedId(project.id)
        focusProject(project)
        setProjectForm(null)
        setStepForm(null)
        setAutoOpen(false)
        setConfirmProjectDelete(false)
        setConfirmStepDelete(null)
      }

      const changeView = next => {
        setView(next)
        setStepForm(null)
        setConfirmStepDelete(null)
        setAutoOpen(false)
      }

      const changeMonth = delta => {
        const next = shiftMonth(cursor, delta)
        const day = Math.min(Number(selectedDate.slice(8, 10)), daysInMonth(next))
        setCursor(next)
        setSelectedDate(`${next.slice(0, 7)}-${pad2(day)}`)
      }

      const goToday = () => {
        setCursor(monthStart(today))
        setSelectedDate(today)
      }

      const selectDate = date => {
        setSelectedDate(date)
        if (date.slice(0, 7) !== cursor.slice(0, 7)) setCursor(monthStart(date))
        setConfirmStepDelete(null)
      }

      const shiftDay = delta => {
        const next = addDays(selectedDate, delta)
        setSelectedDate(next)
        if (next.slice(0, 7) !== cursor.slice(0, 7)) setCursor(monthStart(next))
        setConfirmStepDelete(null)
      }

      const focusDay = date => {
        setSelectedDate(date)
        if (date.slice(0, 7) !== cursor.slice(0, 7)) setCursor(monthStart(date))
        setConfirmStepDelete(null)
        setFocusDate(date)
      }

      const handleDayKeys = (event, date) => {
        let target
        switch (event.key) {
          case 'ArrowLeft': target = addDays(date, -1); break
          case 'ArrowRight': target = addDays(date, 1); break
          case 'ArrowUp': target = addDays(date, -7); break
          case 'ArrowDown': target = addDays(date, 7); break
          case 'Home': target = addDays(date, -weekdayIndex(date)); break
          case 'End': target = addDays(date, 6 - weekdayIndex(date)); break
          case 'PageUp':
          case 'PageDown': {
            const nextMonth = shiftMonth(monthStart(date), event.key === 'PageUp' ? -1 : 1)
            const day = Math.min(Number(date.slice(8, 10)), daysInMonth(nextMonth))
            target = `${nextMonth.slice(0, 7)}-${pad2(day)}`
            break
          }
          default: return
        }
        event.preventDefault()
        focusDay(target)
      }

      const registerDayRef = useCallback((date, node) => {
        if (node) dayRefs.current.set(date, node)
        else dayRefs.current.delete(date)
      }, [])

      const openAddForDay = date => {
        const projectId = selectedId || (projects[0] && projects[0].id) || ''
        setStepForm({
          key: `create-${Date.now()}`, mode: 'create',
          initial: { projectId, title: '', note: '', stage: '', date: date || '', estimateMinutes: 30, priority: 'medium' },
        })
        setConfirmStepDelete(null)
        setAutoOpen(false)
      }

      const openEditStep = step => {
        setStepForm({
          key: `edit-${step.id}-${Date.now()}`, mode: 'edit', id: step.id,
          initial: {
            projectId: step.projectId, title: step.title, note: step.note, stage: step.stage,
            date: step.date || '', estimateMinutes: step.estimateMinutes, priority: step.priority,
          },
        })
        setConfirmStepDelete(null)
        setAutoOpen(false)
      }

      const handleSaveStep = async values => {
        setBusy('step-form')
        try {
          if (stepForm && stepForm.mode === 'edit') {
            const patch = {
              title: values.title, note: values.note, stage: values.stage, date: values.date,
              estimateMinutes: values.estimateMinutes, priority: values.priority,
            }
            const response = await api('updateStep', { id: stepForm.id, patch })
            setSnap(response.state)
            showNotice('success', t('notice.stepUpdated'))
          } else {
            const input = {
              title: values.title, note: values.note, stage: values.stage, date: values.date,
              estimateMinutes: values.estimateMinutes, priority: values.priority,
            }
            const response = await api('addSteps', { projectId: values.projectId, steps: [input] })
            setSnap(response.state)
            setSelectedId(values.projectId)
            if (values.date) {
              setSelectedDate(values.date)
              setCursor(monthStart(values.date))
            }
            showNotice('success', t('notice.stepAdded'))
          }
          setStepForm(null)
        } catch (error) {
          showNotice('error', error.message || t('error.generic'))
        } finally {
          setBusy('')
        }
      }

      const toggleStep = async step => {
        try {
          const response = await api('updateStep', { id: step.id, patch: { done: !step.done } })
          setSnap(response.state)
        } catch (error) {
          showNotice('error', error.message || t('error.generic'))
        }
      }

      const deleteStep = async step => {
        setBusy(`delete:${step.id}`)
        try {
          const response = await api('deleteStep', { id: step.id })
          setSnap(response.state)
          setConfirmStepDelete(null)
          showNotice('success', t('notice.stepDeleted'))
        } catch (error) {
          showNotice('error', error.message || t('error.generic'))
        } finally {
          setBusy('')
        }
      }

      const runAutoSchedule = async options => {
        if (!selectedProject) return
        setBusy('auto')
        try {
          const response = await api('autoSchedule', { projectId: selectedProject.id, options })
          setSnap(response.state)
          setAutoOpen(false)
          const info = response.result
          if (info.updated === 0) {
            showNotice('info', t('notice.noSchedule'))
          } else {
            const first = response.state.steps.find(step => step.id === info.stepIds[0])
            if (first && first.date) {
              setView('calendar')
              setScope('project')
              setCursor(monthStart(first.date))
              setSelectedDate(first.date)
            }
            if (info.overflow > 0) {
              showNotice('warning', tf(t, 'notice.scheduledOverflow', { n: info.updated, overflow: info.overflow, date: shortDate(info.lastDate, t) }))
            } else {
              showNotice('success', tf(t, 'notice.scheduled', { n: info.updated, date: shortDate(info.lastDate, t) }))
            }
          }
        } catch (error) {
          showNotice('error', error.message || t('error.generic'))
        } finally {
          setBusy('')
        }
      }

      if (loading && !snap) {
        return h('div', { className: 'cp-page' },
          h('div', { className: 'cp-shell cp-center' },
            h('div', { className: 'cp-loading' }, h('span', { className: 'cp-spinner' }), h('span', null, t('loading'))),
          ),
        )
      }

      if (!snap) {
        return h('div', { className: 'cp-page' },
          h('div', { className: 'cp-shell cp-center' },
            h('div', { className: 'cp-panel cp-error' },
              h('span', { className: 'cp-error-icon' }, h(Icon, { name: 'alertCircle', size: 28 })),
              h('h2', null, t('error.loadTitle')),
              h('p', null, loadError || t('error.generic')),
              h('button', { type: 'button', className: 'cp-btn primary', onClick: () => load(true) }, h(Icon, { name: 'refresh', size: 15 }), t('error.retry')),
            ),
          ),
        )
      }

      const heroStats = [
        [projects.length, t('hero.projects')],
        [allSteps.length, t('hero.steps')],
        [allSteps.filter(step => step.done).length, t('hero.done')],
        [allSteps.filter(step => !step.done && step.date !== null && step.date >= today && step.date <= addDays(today, 6)).length, t('hero.upcoming')],
      ]

      const hero = h('header', { className: 'cp-hero' },
        h('div', { className: 'cp-hero-main' },
          h('div', { className: 'cp-brand' },
            h('span', { className: 'cp-logo' }, h(Icon, { name: 'calendarCheck', size: 25 })),
            h('div', null,
              h('h1', { className: 'cp-title' }, t('panel')),
              h('p', { className: 'cp-tagline' }, t('tagline')),
            ),
          ),
          h('div', { className: 'cp-hero-stats' }, ...heroStats.map(([value, label], index) => h('span', { key: index, className: 'cp-hero-stat' }, h('strong', null, value), h('span', null, label)))),
        ),
        h('div', { className: 'cp-hero-side' },
          h('span', { className: 'cp-today-chip' }, h(Icon, { name: 'calendarCheck', size: 15 }), h('span', null, `${t('date.today')} · ${dateHeading(today, t)}`)),
          h('div', { className: 'cp-hero-actions' },
            h('button', { type: 'button', className: 'cp-btn', onClick: manualRefresh, disabled: refreshing, title: t('a11y.refresh'), 'aria-label': t('a11y.refresh') },
              h(Icon, { name: 'refresh', size: 15, className: refreshing ? 'cp-spin' : '' }), h('span', { className: 'cp-btn-label' }, t('refresh')),
            ),
            hasProjects ? h('button', { type: 'button', className: 'cp-btn primary', onClick: openCreateProject, 'aria-expanded': Boolean(projectForm) },
              h(Icon, { name: 'plus', size: 16 }), t('newProject'),
            ) : null,
          ),
        ),
      )

      let body
      if (!hasProjects) {
        body = h('section', { className: 'cp-empty' },
          h('div', { className: 'cp-empty-copy' },
            h('span', { className: 'cp-eyebrow' }, t('empty.eyebrow')),
            h('h2', { className: 'cp-empty-title' }, t('empty.title')),
            h('p', { className: 'cp-empty-body' }, t('empty.body')),
            h('ol', { className: 'cp-empty-guide' },
              ...[1, 2, 3].map(number => h('li', { key: number, className: 'cp-empty-step' },
                h('span', { className: 'cp-empty-num' }, String(number)),
                h('div', null,
                  h('strong', null, t(`empty.step${number}`)),
                  h('span', null, t(`empty.step${number}Body`)),
                ),
              )),
            ),
            h('p', { className: 'cp-empty-assistant' }, h(Icon, { name: 'sparkles', size: 15 }), h('span', null, t('empty.assistant'))),
            h('span', { className: 'cp-empty-watermark', 'aria-hidden': 'true' }, h(Icon, { name: 'calendarCheck', size: 220 })),
          ),
          h('div', { className: 'cp-empty-form' },
            h(ProjectForm, { mode: 'create', initial: emptyInitial, t, onSubmit: handleSaveProject, busy: busy === 'project' }),
          ),
        )
      } else if (selectedProject) {
        const stats = selectedStats
        const projectsPanel = h('aside', { className: 'cp-rail' },
          h('section', { className: 'cp-panel cp-rail-panel' },
            h('div', { className: 'cp-rail-head' },
              h('h2', { className: 'cp-rail-title' }, t('rail.title')),
              h('span', { className: 'cp-rail-count' }, projects.length),
            ),
            h('div', { className: 'cp-project-list' }, ...projects.map(project => h(ProjectCard, {
              key: project.id, project, steps: allSteps.filter(step => step.projectId === project.id),
              selected: project.id === selectedProject.id, today, t, onSelect: () => selectProject(project),
            }))),
            h('div', { className: 'cp-rail-tip' },
              h('div', { className: 'cp-rail-tip-title' }, h(Icon, { name: 'sparkles', size: 15 }), h('span', null, t('rail.tipTitle'))),
              h('p', null, t('rail.tipBody')),
              h('p', { className: 'cp-tip-example' }, t('rail.tipExample')),
            ),
          ),
        )

        const projectHead = h('section', { className: 'cp-panel cp-project-head' },
          h('div', { className: 'cp-ph-top' },
            h('div', { className: 'cp-ph-copy' },
              h('h2', { className: 'cp-ph-title' }, selectedProject.title),
              selectedProject.goal ? h('p', { className: 'cp-ph-goal' }, selectedProject.goal) : null,
            ),
            h('div', { className: 'cp-ph-actions' },
              h('button', { type: 'button', className: 'cp-btn small', onClick: openEditProject, disabled: Boolean(busy) }, h(Icon, { name: 'edit', size: 14 }), t('project.edit')),
              h('button', { type: 'button', className: cx('cp-btn small cp-btn-danger-quiet', confirmProjectDelete && 'is-active'), onClick: () => setConfirmProjectDelete(true), disabled: Boolean(busy) }, h(Icon, { name: 'trash', size: 14 }), t('project.delete')),
            ),
          ),
          h('div', { className: 'cp-meta-row' },
            h('span', { className: 'cp-meta' }, h(Icon, { name: 'calendarCheck', size: 14 }), `${shortDate(selectedProject.startDate, t)} → ${shortDate(selectedProject.deadline, t)}`),
            h('span', { className: 'cp-meta' }, h(Icon, { name: 'check', size: 14 }), `${stats.done}/${stats.total} ${t('unit.steps')}`),
            stats.planned > 0 ? h('span', { className: 'cp-meta' }, h(Icon, { name: 'clock', size: 14 }), `${t('project.planned')} ${formatDuration(stats.planned, t)}`) : null,
            h('span', { className: cx('cp-meta cp-due', `cp-due-${stats.dueTone}`) }, stats.dueText),
          ),
          h('div', { className: 'cp-overall' },
            h('span', { className: 'cp-progress cp-progress-lg', role: 'progressbar', 'aria-label': t('project.doneCount'), 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': stats.percent },
              h('span', { className: 'cp-progress-fill', style: { width: `${stats.percent}%` } }),
            ),
            h('span', { className: 'cp-overall-pct' }, `${stats.percent}%`),
          ),
          confirmProjectDelete ? h('div', { className: 'cp-confirm-bar', role: 'alert' },
            h('span', { className: 'cp-confirm-copy' }, h(Icon, { name: 'alertCircle', size: 15 }), tf(t, 'project.deleteWarning', { n: selectedSteps.length })),
            h('span', { className: 'cp-confirm-actions' },
              h('button', { type: 'button', className: 'cp-btn small', onClick: () => setConfirmProjectDelete(false), disabled: busy === 'delete-project' }, t('cancel')),
              h('button', { type: 'button', className: 'cp-btn small danger', onClick: handleDeleteProject, disabled: busy === 'delete-project' }, busy === 'delete-project' ? t('saving') : t('confirm.delete')),
            ),
          ) : null,
        )

        const tabs = h('div', { className: 'cp-tabs', role: 'tablist', 'aria-label': t('panel') },
          ...[['calendar', 'calendarCheck', 'tab.calendar'], ['steps', 'list', 'tab.steps']].map(([key, icon, label]) => h('button', {
            key, type: 'button', role: 'tab', 'aria-selected': view === key, 'aria-controls': `cp-panel-${key}`, id: `cp-tab-${key}`,
            className: cx('cp-tab', view === key && 'is-active'), onClick: () => changeView(key),
          }, h(Icon, { name: icon, size: 15 }), t(label))),
        )

        const toolbar = h('div', { className: 'cp-toolbar' },
          tabs,
          h('div', { className: 'cp-toolbar-right' },
            view === 'calendar' ? h('div', { className: 'cp-scope', role: 'group', 'aria-label': t('calendar.scopeLabel') },
              ...[['project', 'scope.project'], ['all', 'scope.all']].map(([key, label]) => h('button', {
                key, type: 'button', className: cx('cp-scope-btn', scope === key && 'is-active'), 'aria-pressed': scope === key,
                onClick: () => { setScope(key); setStepForm(null); setConfirmStepDelete(null) },
              }, t(label))),
            ) : null,
            h('button', {
              type: 'button', className: cx('cp-btn cp-btn-auto', autoOpen && 'is-active'), 'aria-expanded': autoOpen,
              onClick: () => { setAutoOpen(open => !open); setStepForm(null); setConfirmProjectDelete(false); setConfirmStepDelete(null) },
            }, h(Icon, { name: 'sparkles', size: 16 }), t('auto.button')),
          ),
        )

        const autoForm = autoOpen ? h(AutoScheduleForm, {
          key: `${selectedProject.id}-${autoOpen}`, project: selectedProject, steps: selectedSteps, today, t,
          onSubmit: runAutoSchedule, onCancel: () => setAutoOpen(false), busy: busy === 'auto',
        }) : null

        let content
        if (view === 'calendar') {
          const calPanel = h('section', { className: 'cp-panel cp-cal-panel', role: 'tabpanel', id: 'cp-panel-calendar', 'aria-labelledby': 'cp-tab-calendar' },
            h('div', { className: 'cp-cal-head' },
              h('h3', { className: 'cp-month-title' }, monthTitle(cursor, t)),
              h('div', { className: 'cp-cal-nav' },
                h('button', { type: 'button', className: 'cp-icon-btn', onClick: () => changeMonth(-1), title: t('calendar.prevMonth'), 'aria-label': t('calendar.prevMonth') }, h(Icon, { name: 'chevronLeft', size: 17 })),
                h('button', { type: 'button', className: 'cp-btn small', onClick: goToday }, t('calendar.today')),
                h('button', { type: 'button', className: 'cp-icon-btn', onClick: () => changeMonth(1), title: t('calendar.nextMonth'), 'aria-label': t('calendar.nextMonth') }, h(Icon, { name: 'chevronRight', size: 17 })),
              ),
            ),
            h('div', { className: 'cp-weekdays', 'aria-hidden': 'true' }, ...WEEKS.map((weekday, index) => h('span', {
              key: weekday, className: cx('cp-weekday', index >= 5 && 'is-weekend'),
            }, t(`weekday.${weekday}`)))),
            h('div', { className: 'cp-grid', role: 'group', 'aria-label': monthTitle(cursor, t) }, ...cursorDays.map(date => h(DayCell, {
              key: date, date, monthCursor: cursor, selected: date === selectedDate, today,
              tabIndex: date === (cursorDays.includes(selectedDate) ? selectedDate : cursorDays[0]) ? 0 : -1,
              steps: stepsByDate.get(date) || [], projectMap, t, onSelectDate: selectDate, onDayKeys: handleDayKeys,
              buttonRef: node => registerDayRef(date, node),
            }))),
          )

          const dayPanel = h(AgendaPanel, {
            selectedDate, today, steps: agendaSteps, undated, projects, projectMap, allSteps, t,
            stepForm, busy, confirmStepDelete, onAskAdd: () => openAddForDay(selectedDate),
            onCancelStep: () => setStepForm(null), onSaveStep: handleSaveStep,
            onShiftDay: shiftDay, onGoToday: goToday, onToggle: toggleStep, onEdit: openEditStep,
            onRequestDelete: setConfirmStepDelete, onCancelDelete: () => setConfirmStepDelete(null), onDelete: deleteStep,
          })
          content = h('div', { className: 'cp-calendar-layout' }, calPanel, dayPanel)
        } else {
          content = h(StepsPanel, {
            project: selectedProject, steps: selectedSteps, allSteps, projects, today, t, stepForm, busy, confirmStepDelete,
            onAskAdd: () => openAddForDay(''), onCancelStep: () => setStepForm(null), onSaveStep: handleSaveStep,
            onToggle: toggleStep, onEdit: openEditStep, onRequestDelete: setConfirmStepDelete,
            onCancelDelete: () => setConfirmStepDelete(null), onDelete: deleteStep,
          })
        }

        body = h('div', { className: 'cp-workspace' },
          projectsPanel,
          h('main', { className: 'cp-main' }, projectHead, toolbar, autoForm, content),
        )
      } else {
        body = null
      }

      const currentProjectForm = projectForm && hasProjects ? h(ProjectForm, {
        key: projectForm.key, mode: projectForm.mode, initial: projectForm.initial, t,
        onSubmit: handleSaveProject, onCancel: () => setProjectForm(null), busy: busy === 'project',
      }) : null

      return h('div', { className: 'cp-page' },
        h('div', { className: 'cp-shell' },
          hero,
          loadError ? h('div', { className: 'cp-notice cp-notice-warning', role: 'status' },
            h('span', { className: 'cp-notice-icon' }, h(Icon, { name: 'alertCircle', size: 17 })),
            h('span', { className: 'cp-notice-text' }, `${t('error.sync')} ${loadError}`),
            h('button', { type: 'button', className: 'cp-btn small', onClick: manualRefresh }, t('error.retry')),
          ) : null,
          h('div', { className: 'cp-statusline' },
            notice
              ? h(Notice, { notice, onClose: () => setNotice(null), t })
              : h('span', { className: 'cp-status-hint' }, h(Icon, { name: 'sparkles', size: 14 }), t('hero.hint')),
          ),
          currentProjectForm,
          body,
        ),
      )
    }

    function apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'calendar-planner: dictionaries')
      const t = ctx.locale.bind(NS)
      ctx.effect(() => {
        const style = document.createElement('style')
        style.setAttribute('data-plugin', '@local/calendar-planner')
        style.textContent = CSS
        document.head.appendChild(style)
        return () => style.remove()
      }, 'calendar-planner: styles')
      ctx.slots.inject('main', () => ctx.slots.register({
        name: 'main', key: 'calendar-planner', locale: NS,
      }, PlannerPage))
      ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
        name: 'sidebar.panellist', id: 'calendar-planner', order: 20, locale: NS,
        label: () => t('panel'),
      }, SidebarIcon))
    }

    return { inject: ['slots', 'locale'], apply }
  },
})
