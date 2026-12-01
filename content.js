// Qianyu Pan · Portfolio content (public site, C V2 seven-floor architecture — docs/founder-portfolio/12).
// Every entry comes from the founder-portfolio records. No contact details, no private files, no unlicensed research content.
// System status (what PANTERA does) is kept apart from personal capability (what Qianyu did).
window.PF = (() => {
  const t = (en, zh) => ({ en, zh });
  const S = { v: t('Verified', '已验证'), d: t('In development', '开发中'), p: t('Planned', '规划中'), i: t('In progress', '进行中') };
  return {
    S,
    name: t('Qianyu Pan', '潘芊钰'),
    roles: t('Research & User Insights · AI & Product · Marketing & Growth', '研究与用户洞察 · AI 与产品 · 营销与增长'),
    lede: t('Turning user insights into product decisions, powered by AI.', '以用户洞察驱动产品决策，以 AI 拓展研究与增长能力。'),
    sublede: t('Cross-cultural research training, content operations at Trip.com, and PANTERA — a personal AI workspace I lead as product owner.',
               '跨文化研究训练、携程内容运营实践，以及由我担任产品负责人的个人 AI 工作台 PANTERA。'),

    // 1F · About Founder
    about: {
      title: t('Cross-cultural research, applied to AI products.', '把跨文化研究，用在 AI 产品上。'),
      intro: t('I studied how media and institutions describe people — first in international communication, now in cultural heritage at UCL. I bring that habit of reading evidence carefully to product work: what users actually say, what a claim rests on, and what should not be concluded yet. PANTERA is where I practise it with AI.',
               '我研究媒体与机构如何叙述人：本科读国际传播，现在在 UCL 读文化遗产研究。我把“认真读证据”的习惯带进产品工作：用户真正说了什么、一个结论依据什么、哪些还不能下结论。PANTERA 是我用 AI 实践这件事的地方。'),
      value: t('Core value: decisions that can be traced back to evidence, with people — not models — making the final call.', '核心价值：每个决定都能追溯到证据，最终判断由人而不是模型做出。'),
      facts: [
        [t('MA, UCL', 'UCL 硕士'), t('Cultural Heritage Studies · Merit', '文化遗产研究 · Merit')],
        [t('BA (Hons), UNNC', '宁波诺丁汉大学 学士'), t('International Communication · 2:1', '国际传播学 · 二等一')],
        [t('Trip.com', '携程 Trip.com'), t('Content Operations Intern · 2026', '内容运营实习生 · 2026')],
        [t('Languages', '语言'), t('Chinese · English · French (DELF B1)', '中文 · 英语 · 法语（DELF B1）')],
      ],
      directions: [
        [t('Research & User Insights', '研究与用户洞察'), t('Discourse analysis, qualitative coding and corpus building from two dissertations; user-review research with explicit evidence tiers in PANTERA.', '两篇论文中的话语分析、质性编码与语料建设；PANTERA 中带证据分级的用户评论研究。')],
        [t('AI & Product', 'AI 与产品'), t('Product definition, requirements, governance rules and acceptance for an AI workspace built with AI coding tools.', '为一个由 AI 编程工具实现的 AI 工作台，负责产品定义、需求、治理规则与验收。')],
        [t('Marketing & Growth', '营销与增长'), t('Campaign planning, content strategy, community and influencer work, and funnel review at Trip.com; growth hypotheses tied to named metrics.', '携程的活动策划、内容策略、社区与达人运营、漏斗复盘；与明确指标挂钩的增长假设。')],
      ],
    },

    // 2F · Experience & Education
    education: [
      [t('University College London', '伦敦大学学院 UCL'), t('MA, Cultural Heritage Studies (Merit)', '文化遗产研究 硕士（Merit）'), 'Sep 2025 – Dec 2026',
        t('Critical Cultural Heritage Studies; Managing Archaeological Heritage in Asia; Critical Heritage Research Methods; Public Presentation and Communication of Cultural Heritage.', '文化遗产批判性研究、亚洲考古遗产管理、批判性遗产研究方法、文化遗产的公众展示与传播等。')],
      [t('University of Nottingham Ningbo China', '宁波诺丁汉大学'), t('BA (Hons), International Communication, 2:1', '国际传播学 荣誉学士（二等一）'), 'Sep 2021 – Jul 2025',
        t('Public Relations; Media and Society; New Media and Digital Culture; Research Methods; Advanced French. Semester exchange at the University of Nottingham (UK, 2023–24); Statistics summer course at Framingham State University (USA, 2024, grade A); Mobile Studies summer programme (2022).', '公共关系与宣传、媒介与社会、新媒体与数字文化、传播学研究方法、高级法语等。英国诺丁汉大学本部学期交换（2023–24）；美国弗雷明汉州立大学统计学暑期课程（2024，成绩 A）；移动媒介研究暑期项目（2022）。')],
    ],
    experience: [
      [t('Trip.com Group', '携程集团'), t('Content Operations Intern, Trip.com', 'Trip.com 内容运营实习生'), 'Jan – Mar 2026', [
        t('Spring “Sakura Season · Japan & Korea” campaign across warm-up, peak and long tail: 5 social platforms, a 3-tier content matrix and the influencer system, coordinated across four countries’ time zones. During the campaign, total bookings on the international platform grew 65% year on year (team result).', '参与“樱花季·日韩”春季大促全周期（预热、爆发、长尾）：5 大社媒平台、三层内容矩阵与达人体系，跨四国时区协同。大促期间国际站总预订同比增长 65%（团队成果）。'),
        t('Tokyo topic plan: 6 dimensions, 15+ topics ranked by search popularity and conversion potential; AI-assisted production raised individual output efficiency by 60%.', '东京选题规划：6 个维度、15+ 选题，按搜索热度与转化潜力排序；AI 辅助生产使个人产出效率提升 60%。'),
        t('AI drafting for guides, multilingual FAQs and social copy, with human fact-check, localisation and brand-tone review: guide first draft from ~4h to 1.5h; multilingual FAQ cycle from 3 days to 1.', '用 AI 起草攻略、多语言 FAQ 与社媒文案，人工完成事实核查、本地化与品牌调性审核：攻略初稿约 4 小时缩短到 1.5 小时；多语言 FAQ 周期从 3 天缩短到 1 天。'),
        t('Trip.Moments UGC incentive campaign with a tiered incentive mechanism (10,000+ topic submissions); review-operation rules; Trip.Best annual rankings.', 'Trip.Moments UGC 激励活动与分层激励机制（1 万+ 话题投稿）；评价运营规则；Trip.Best 年度榜单。'),
        t('Content-funnel review for four overseas markets: impressions, CTR, viewing time, booking conversion.', '四大海外市场内容漏斗复盘：曝光、点击率、浏览时长、预订转化。')]],
      [t('POWERCHINA Henan Electric Power Survey & Design Institute', '中国电建集团河南省电力勘测设计院'), t('Market Development Assistant', '市场开发助理'), 'Mar – Apr 2024', [
        t('Contract and bid document management (24 contract files); cross-department bid materials; about 11 expense settlements with full receipt compliance.', '合同与标书资料规范化管理（24 份合同文件）；跨部门投标材料；完成约 11 笔费用报销，票据合规率 100%。')]],
      [t('Luoyang Radio and Television Station', '洛阳广播电视台'), t('Project Intern, Broadcasting Media Centre', '广播传媒中心 项目实习生'), 'Jan – Feb 2024', [
        t('Qing dynasty export-art exhibition with Dongguan Museum: source research, curatorial copy, museum–station coordination; opened at Luoyang Museum with 3 sections and nearly 200 artefacts.', '与东莞市博物馆合作的清代外销文物展：资料统筹、策展文案、馆台协同；在洛阳博物馆开幕，3 个单元、近 200 件文物。')]],
      [t('Hunan Fengmang', '湖南风芒'), t('Overseas Social Media Intern', '海外社交媒体实习生'), 'Jul – Aug 2023', [
        t('Instagram content planning, English translation and localisation, editing; 50 posts.', 'Instagram 内容策划、英文译制与本地化、剪辑；产出 50 篇内容。')]],
    ],
    research: [
      [t('Heritagisation of Nüshu and institutional discourse', '女书文化遗产化与机构话语研究'), t('MA dissertation', '硕士毕业论文'), '2026',
        t('25 multi-institution texts (2020–2026) coded with the Discourse-Historical Approach across five dimensions, comparing how gender, inheritors’ authority and policy goals are linked.', '25 份多机构文本（2020–2026），以话语历史分析法按五个维度编码，比较性别表征、传承人诠释权与政策目标之间的关联。')],
      [t('Critical discourse analysis of sports fan culture', '体育粉丝文化批判话语分析'), t('BA dissertation · First-class mark (70)', '本科毕业论文 · 一等成绩（70）'), '2025',
        t('20 samples selected from 1,064 state-media reports (2021–2024), coded with Fairclough’s three-dimensional framework; written in English.', '从 1,064 篇央媒报道（2021–2024）中选取 20 个样本，以费尔克劳三维框架分层编码；英文撰写。')],
      [t('THE SCAR', '《THE SCAR》'), t('Independent documentary · director', '独立纪录片 · 导演'), '2024',
        t('5-minute documentary: topic, storyboard, single-camera shooting, edit and grade in Premiere; First-class mark (70).', '5 分钟纪录片：选题、分镜、单机位拍摄，Premiere 剪辑调色；一等成绩（70）。')],
    ],
    languages: t('Chinese (native) · English (working language) · French (DELF B1)', '中文（母语）· 英语（工作语言）· 法语（DELF B1）'),
    skills: t('Research design · discourse analysis · qualitative coding · content strategy · funnel review · AI-assisted drafting · Excel · Premiere · Photoshop · Canva',
              '研究设计 · 话语分析 · 质性编码 · 内容策略 · 漏斗复盘 · AI 辅助写作 · Excel · Premiere · Photoshop · Canva'),

    // 3F · AI Capability Lab — [name, system status, problem, mine, ai, practice, evidence, limit]
    labNote: t('Two separate things are shown for each capability: the system status (what PANTERA does today) and my role. A passing system test shows the system works — it does not show I could build it alone.',
               '每项能力分开展示两件事：系统状态（PANTERA 现在能做什么）与我的角色。系统测试通过说明系统可用，不代表我能独立实现。'),
    caps: [
      [t('Prompt Engineering', '提示词工程'), 'd', t('Employee replies must rest on evidence and never invent.', '员工回复必须基于证据、不能编造。'),
        t('Set the rules every prompt must follow (verbatim quotes, no fabrication, drafts are not approvals) and corrected outputs in acceptance.', '制定提示词必须遵守的规则（逐字引文、不虚构、草稿不等于批准），并在验收中纠正输出。'),
        t('Wrote the prompt text and the shared reply contract.', '撰写提示词正文与共用回复合同。'),
        t('One reply contract reused by six employees; only the role prompt differs.', '六位员工复用同一回复合同，只有角色提示不同。'),
        t('Automated conversation tests; recorded acceptance sessions.', '对话自动化测试；验收记录。'),
        t('The formal evaluation set is tiny and its results failed; it needs re-testing on an independent set.', '正式评测样本极少且结果未通过，需在独立测试集上重测。')],
      [t('Knowledge Base', '知识库'), 'd', t('Industry material must carry source and version, and be reviewed before use.', '行业资料要有来源与版本，并经审核才能引用。'),
        t('Decided that knowledge needs human review, and had 44 legacy items archived to separate shelves instead of bulk-approved.', '决定知识须经人工审核；要求 44 条历史资料分架归档，而非批量批准。'),
        t('Built import, version snapshots and classification.', '实现导入、版本快照与分类。'),
        t('Read-only source import with version hashes; reference, learning and test material kept apart from business knowledge.', '只读导入源文件并记录版本哈希；参考、学习、测试资料与业务资料分开。'),
        t('Governance audit records.', '治理审计记录。'),
        t('No reviewed business knowledge yet; not yet cited in a real case.', '尚无已审核的业务知识，尚未在真实案例中被引用。')],
      [t('RAG · retrieval on demand', 'RAG · 按需检索'), 'v', t('Employees could only see an index of their work, not the report itself.', '员工只能看到工作索引，看不到报告内容。'),
        t('Found the gap in real use, wrote the requirement and the acceptance questions, and later set the rule “latest approved version first”.', '在真实使用中发现问题，写出需求与验收问题，之后确定“最新批准版本优先”的规则。'),
        t('Implemented question-based retrieval within a fixed text budget.', '实现按问题检索，限定篇幅。'),
        t('No vector store: plain queries by question intent, with section-level reading and truncation flags.', '不引入向量库：按问题意图查询，支持按章节读取并标注截断。'),
        t('Retrieval tests; meeting acceptance where an employee reported on two projects.', '检索测试；员工汇报两个项目的会议验收。'),
        t('Rule-based intent, not autonomous multi-step retrieval; retrieval quality not yet measured.', '意图规则触发，不是模型自主多轮检索；检索质量尚未评测。')],
      [t('Skills', '技能体系'), 'd', t('Skills should load per task and trace to their source.', '技能应按任务加载、可追溯来源。'),
        t('Decided skills load on demand and new skill sources must be reported before installation.', '决定技能按需加载，新增技能来源须先汇报再安装。'),
        t('Built the registry and dispatch.', '实现注册表与调度。'),
        t('Registry separates lifecycle from execution; at most three skills load per task.', '注册表区分生命周期与执行接入；每项任务最多加载 3 项。'),
        t('Skill and pipeline tests.', '技能与流程测试。'),
        t('About 10 skills are actually executable by employees; developer resources are not employee abilities.', '员工实际可执行约 10 项；开发者资源不等于员工能力。')],
      [t('Agent configuration', 'Agent 配置'), 'v', t('Six roles need auditable definitions and permissions.', '六个岗位需要可审计的定义与权限。'),
        t('Defined the six roles, the rule that vacancies are shown honestly, and that employee abilities are never invented.', '确定六个岗位职责；空缺如实显示；员工能力不得虚构。'),
        t('Wrote role definitions and the employee service.', '编写岗位定义与员工服务。'),
        t('Definitions (written by people) kept apart from run records (produced by real work); levels derived from records.', '定义包（人工编写）与运行记录（真实产生）分离；等级由记录推导。'),
        t('Employee and department tests.', '员工与部门测试。'),
        t('All six employees are at level L0; only PNT-001 goes beyond a deterministic baseline.', '六位员工均为 L0；只有 PNT-001 超出确定性基线。')],
      [t('Workflow', '工作流'), 'v', t('Research has to go from task to report through steps a person can confirm and retry.', '研究要从任务走到报告，每一步都能由人确认、可重试。'),
        t('Defined the research loop and the “conversation first, form second” principle; returned, edited and approved the report.', '定义研究闭环与“对话优先、表单其次”原则；退回、编辑并批准报告。'),
        t('Built the workflow, versioned report and rework modules.', '实现工作流、版本化报告与返工模块。'),
        t('See the case below: a return is the rework authorisation.', '见下方案例：退回即返工授权。'),
        t('Report versions V1–V9 with review records; workflow and rework tests.', '报告 V1–V9 及审核记录；工作流与返工测试。'),
        t('Long model calls were interrupted on the live service; one rework run had to be completed in a maintenance process (recorded).', '正式服务中长时间模型调用曾中断，一次返工转到维护进程完成（已记录）。')],
      [t('Multi-Agent', '多 Agent 协作'), 'd', t('Department outputs need hand-offs, meetings and one integrated deliverable.', '部门成果需要交接、会议与综合交付。'),
        t('Asked for the meeting and integrated-report flow, and set the rule that meeting consensus is not fact.', '提出会议与综合交付需求，明确“会议共识不等于事实”。'),
        t('Built plans, hand-offs, meetings and the meeting-room interface.', '实现计划、交接、会议与会议室界面。'),
        t('Only reviewed outputs can be handed over; challenges must cite real work; no simulated speech.', '只有已审核成果可交接；质询须引用真实成果；不模拟员工发言。'),
        t('Isolated end-to-end acceptance (plan → meeting → decision → integrated report).', '隔离环境端到端验收（计划 → 会议 → 决策 → 综合报告）。'),
        t('Not yet run on live data; autonomous reporting and cross-questioning not built.', '尚未在正式数据上运行；员工自主汇报与交叉质询尚未实现。')],
      [t('Tools', '工具整合'), 'v', t('Employees need real local analysis tools, not descriptions of them.', '员工需要真正调用本地分析工具，而不是描述工具。'),
        t('Required the distinction installed / connected / called / accepted, and approved which open data may be used.', '要求区分“已安装 / 已接入 / 已调用 / 已验收”，批准可使用的开放数据。'),
        t('Built fixed local workers for pandas, scikit-learn and statsmodels.', '实现 pandas、scikit-learn、statsmodels 的固定本地工具。'),
        t('Fixed environment, no network, allow-list; every call is written into the deliverable.', '固定环境、无网络、白名单；每次调用写入交付物。'),
        t('Tool tests; tool calls recorded in real deliverables.', '工具测试；真实交付物中的调用记录。'),
        t('Models that need downloaded weights are not connected; the public data layer is still in development.', '需要下载权重的模型未接入；公开数据层仍在开发。')],
      [t('AI Coding', 'AI 编程'), 'v', t('Shipping a complete product with AI coding tools.', '用 AI 编程工具交付完整产品。'),
        t('Drove delivery with requirements, round-by-round acceptance and corrections; set the co-developer and module-claiming rules.', '以需求驱动交付，逐轮验收与纠偏；制定共同开发与模块认领规则。'),
        t('Wrote almost all front-end and back-end code (Codex, Claude Code).', '前后端代码几乎全部由 Codex、Claude Code 编写。'),
        t('Checkpoint branches, rollback backups and cross-review of shared modules.', '检查点分支、回滚备份与公共模块交叉审查。'),
        t('Commit history and automated tests.', '提交历史与自动化测试。'),
        t('This shows managing and accepting AI-written code — not independent programming.', '这体现的是管理与验收 AI 编写的代码，不是独立编程能力。')],
      [t('AI Evaluation', 'AI 输出评估'), 'd', t('Deciding when an AI output can be trusted.', '判断 AI 输出何时可信。'),
        t('Set the rules: human labels are not absolute truth, and same-model cross-checks are not independent verification; reviewed evidence and reports myself.', '确定规则：人工标注不是绝对标准，同模型交叉审核不算独立验证；亲自审核证据与报告。'),
        t('Built evaluation, quality review and tiered review.', '实现评测、质量治理与分级审核。'),
        t('Tiered review L1–L4 with strict status separation; sealed test set with locked prompts.', '分级审核 L1–L4，状态严格区分；封存测试集与锁定提示词。'),
        t('Evaluation and review-tier tests; real rule-based admissions and human rejections.', '评测与分级审核测试；真实的规则准入与人工驳回记录。'),
        t('Evaluation samples are very small and failed; L2 and L3 use the same model.', '评测样本极小且未通过；L2 与 L3 使用同一模型。')],
    ],
    workflowCase: {
      title: t('Workflow case · the report rework loop', '工作流案例 · 报告返工闭环'),
      problem: t('An AI employee’s report must never become a result by itself — and a returned report had no way back to the employee.', 'AI 员工的报告不能自动变成成果；而被退回的报告此前没有回到员工手里的路径。'),
      timeline: t([['V1–V2', 'Compiled from PNT-001 analysis'], ['V2', 'Returned · 11 sections flagged'], ['V3', 'Employee rework'], ['V4–V9', 'Edited by me'], ['V9', 'Approved · 29 Nov 2026']],
                  [['V1–V2', '由 PNT-001 分析编译'], ['V2', '退回 · 标记 11 章'], ['V3', '员工返工'], ['V4–V9', '本人编辑'], ['V9', '批准 · 2026-11-29']]),
      decisions: t(['A return is the rework authorisation, limited to the flagged sections.', 'Every change is a new version; nothing is overwritten.', 'Never auto-approved; drafts stay labelled drafts.', 'Model errors are retried a bounded number of times and recorded.'],
                   ['退回即返工授权，只限标记的章节。', '每次修改都生成新版本，不覆盖。', '从不自动批准；草稿始终标注为草稿。', '模型错误有限次重试并记录。']),
      limits: t('One real project has completed the loop; no external user has used it yet.', '目前只有一个真实项目走完闭环；尚无外部用户使用。'),
    },

    // 4F · Product Thinking — [theme, problem, decision, solution, validation, limit]
    thinking: [
      [t('User needs & problem identification', '用户需求与问题识别'), t('In a meeting, an employee could only report from an index of file names.', '会议中，员工只能凭文件索引汇报项目。'),
        t('Employees must read their saved work when asked — without re-running research.', '员工被问到时必须读取已保存成果，且不重新执行研究。'),
        t('Question-based retrieval within a fixed budget.', '按问题检索，限定篇幅。'), t('Accepted in a live meeting.', '已在真实会议中验收。'), t('Retrieval quality not measured.', '检索质量尚未评测。')],
      [t('Positioning & feature boundary', '产品定位与功能边界'), t('Scope kept growing with every new idea.', '每有新想法范围就扩大。'),
        t('Lock V1.0: a personal AI market-intelligence and growth platform — not commercial, not a general agent, nothing added because a competitor has it.', '锁定 V1.0：个人 AI 市场情报与增长平台——不商业化、不做通用 Agent、不因竞品而加功能。'),
        t('Acceptance defined by real cases, not feature count.', '以真实案例而非功能数量作为验收标准。'), t('Written into the project rules and applied to later requests.', '写入项目规则，并用于后续需求取舍。'), t('The boundary itself has no external validation.', '边界本身没有外部验证。')],
      [t('Prioritisation', '功能优先级'), t('Limited time and model budget, many open fronts.', '时间与模型额度有限，待办方向很多。'),
        t('Close the business loop before visual polish; hand the data layer to a co-developer; stop large-scale building once V1.0 is met.', '先闭环、后视觉；数据层交给共同开发者；V1.0 达标后停止大规模开发。'),
        t('A written gap list and an ordered queue.', '书面差距表与排序后的待办队列。'), t('The research loop reached an approved report first.', '研究闭环最先产出已批准报告。'), t('No quantitative prioritisation framework recorded.', '没有记录量化的优先级框架。')],
      [t('Information architecture & interaction', '信息架构与交互设计'), t('Every department page looked like the same admin template.', '每个部门页面都像同一个后台模板。'),
        t('Unify the brand, not the layout: each department gets its own structure; desktop-first; conversation first, form second.', '统一品牌而非布局：各部门有自己的结构；桌面优先；对话优先、表单其次。'),
        t('Distinct department views; not-yet-connected features shown as “not enabled”.', '各部门独立视图；未接通的能力标注“未启用”。'), t('Checked by recognising departments with names hidden.', '以“隐藏名称仍能认出部门”作为检验。'), t('No external usability test yet.', '尚未做外部可用性测试。')],
      [t('Evidence governance & human approval', '证据治理与人工审批'), t('AI can produce plausible text faster than anyone can check it.', 'AI 生成看似合理的文字，比人核查得快。'),
        t('Drafts are not approvals; rule-based admission is not human approval; a return is the rework authorisation; legacy material is archived, not bulk-approved.', '草稿不等于批准；规则准入不等于人工批准；退回即返工授权；历史资料归档而非批量批准。'),
        t('Tiered review L1–L4 and a founder review step before anything becomes a result.', '分级审核 L1–L4，成果须经创始人审阅。'), t('One report returned, reworked, edited and approved; an approvals badge reduced to real decisions.', '一份报告经退回、返工、编辑后批准；待审批数字只统计真实决策。'), t('Same-model review is not independent.', '同模型审核不独立。')],
      [t('Error handling & reliability', '错误处理与产品可靠性'), t('During acceptance, a failed model call showed an employee’s earlier reply as if it were new.', '验收中，一次失败的模型调用让员工的旧回复看起来像新回答。'),
        t('A failure must look like a failure; the latest approved version comes first.', '失败必须显示为失败；最新批准版本优先。'),
        t('Replies matched to the question; honest error with retry; bounded retries, no lowered security settings.', '回复与提问一一对应；如实报错并可重试；有限重试，不降低安全设置。'), t('Fixed and deployed; founder acceptance in progress.', '已修复并部署；创始人验收进行中。'), t('The underlying network interruptions depend on the local connection.', '底层网络中断取决于本地连接。')],
      [t('Cost & quality trade-offs', '成本与质量权衡'), t('Model calls cost budget and can fail mid-way.', '模型调用消耗额度，且可能中途失败。'),
        t('Local deterministic tools first; small batches; reuse saved review results instead of re-running.', '本地确定性工具优先；小批量调用；复用已保存的审核结果而不是重跑。'),
        t('Local analysis workers; recorded retries; reuse of saved work.', '本地分析工具；记录重试；复用已保存成果。'), t('Repeated large model runs avoided during acceptance.', '验收中避免了重复的大规模模型调用。'), t('No systematic cost dashboard.', '没有系统化的成本统计。')],
    ],

    // 5F · Selected Projects
    pantera: {
      what: t('A personal AI market-intelligence and growth workspace: a seven-floor headquarters you can walk through in real-time 3D, with a department workspace and digital employees behind each floor.',
              '个人 AI 市场情报与增长工作台：一座可实时 3D 漫游的七层总部，每层背后是一个部门工作台与数字员工。'),
      background: t('Built to sharpen my own research and growth practice on real public data — not as a commercial product.', '用于在真实公开数据上提升本人的研究与增长实践——不是商业产品。'),
      role: t('I lead product definition, requirements, rules, iteration and acceptance. Technical implementation is done with AI coding tools (Codex, Claude Code).', '产品定义、需求设计、规则制定、迭代与验收由我主导；技术实现由 AI 编程工具（Codex、Claude Code）辅助完成。'),
      floors: [['7F', t('Founder office', '创始人办公室'), 'v'], ['6F', t('Conference centre', '会议中心'), 'd'], ['5F', t('Content & marketing', '内容营销部'), 'd'], ['4F', t('Growth & analytics', '增长与数据部'), 'd'], ['3F', t('Market intelligence', '市场与舆情部'), 'd'], ['2F', t('User research', '用户研究办公室'), 'v'], ['1F', t('Reception', '接待大厅'), 'v']],
      employees: t('Six digital employees (PNT-001 to PNT-006): one user-research analyst in daily use; the others are deterministic baselines at level L0.', '六位数字员工（PNT-001 至 PNT-006）：用户研究分析员一位日常使用，其余为 L0 级确定性基线。'),
      built: t(['Real-time 3D headquarters with first-person walk-through', 'User-research loop with versioned reports and founder review', 'Evidence review with rule tiers L1–L4', 'One conversation runtime shared by six employees', 'Local analysis tools'],
               ['实时 3D 总部与第一人称漫游', '用户研究闭环：版本化报告与创始人审阅', '证据分级审核 L1–L4', '六位员工共用的对话运行时', '本地分析工具']),
      building: t(['Multi-employee plans, hand-offs and meetings (isolated acceptance only)', 'Professional depth for PNT-002 to PNT-006', 'Public data access layer'], ['多员工计划、交接与会议（仅隔离验收）', 'PNT-002 至 006 的专业能力', '公开数据接入层']),
      limits: t('One complete real case so far; no external users; most employees are baselines.', '目前只有一个完整真实案例；没有外部用户；多数员工仍是基线。'),
    },
    korean: {
      name: t('하루한글 · Daily Korean', '하루한글 · 每日韩语'),
      what: t('A Korean-learning product.', '韩语学习产品。'),
      scope: t(['User needs', 'Course design', 'Interactive practice', 'Wrong-answer review'], ['用户需求', '课程设计', '交互练习', '错题复习机制']),
      note: t('Project details, results and screenshots will be added once confirmed.', '项目细节、成果与截图确认后补充。'),
    },

    // 6F · Business Case Studies — [label, text]
    cases: [
      { status: 'v', title: t('Wink · Korean user research', 'Wink · 韩国用户研究'), rows: [
        [t('Business context', '业务背景'), t('An AI video-restoration app in the Korean market.', '韩国市场的一款 AI 视频画质修复应用。')],
        [t('Research question', '研究问题'), t('What blocks Korean users, judged only from public App Store reviews?', '仅凭 App Store 公开评论，韩国用户卡在哪里？')],
        [t('Methodology', '研究方法'), t('Public reviews → human evidence review → qualitative coding, need cards, journey, opportunities and growth hypotheses, each with a system-computed evidence tier and a counter-evidence search.', '公开评论 → 人工证据审核 → 质性编码、需求卡、用户旅程、产品机会与增长假设；证据等级由系统计算，并搜寻反例。')],
        [t('Research workflow', '研究流程'), t('Plan confirmed → evidence approved → analysis → 12-section report → returned → reworked → edited → approved (V9).', '确认计划 → 批准证据 → 分析 → 12 节报告 → 退回 → 返工 → 编辑 → 批准（V9）。')],
        [t('Evidence & limitations', '证据与局限'), t('Small, single-platform, self-selected sample. Statistics, findings and review text are not shown here until the source-use licence is confirmed.', '小样本、单平台、自选样本。来源使用许可确认前，此处不展示统计、结论与评论原文。')],
        [t('Business implications', '业务启示'), t('Withheld until source use is confirmed.', '来源使用确认前暂不公开。')],
        [t('Next-step validation', '后续验证'), t('User interviews and prototype tests; product data only with company authorisation.', '用户访谈与原型测试；产品数据须经企业授权。')]] },
      { status: 'i', title: t('Duolingo · mainland China', '多邻国 · 中国大陆'), rows: [
        [t('Business context', '业务背景'), t('Duolingo’s English course for learners in mainland China.', '多邻国面向中国大陆学习者的英语课程。')],
        [t('Research question', '研究问题'), t('User experience, learning goals and growth opportunities — and whether routine evidence review can be delegated to rules while every exception still reaches a person.', '用户体验、学习目标与增长机会；以及常规证据审核能否交给规则，而所有例外仍交到人手里。')],
        [t('Methodology', '研究方法'), t('Rule-tiered evidence review: automatic checks, model-assisted review, a founder-authorised admission rule, spot checks and human decisions on exceptions.', '规则分级证据审核：自动校验、模型辅助审核、创始人授权的准入规则、抽样复核与例外人工裁定。')],
        [t('Research workflow', '研究流程'), t('Collection → tiered review → (analysis and report not started).', '采集 → 分级审核 →（分析与报告尚未开始）。')],
        [t('Evidence & limitations', '证据与局限'), t('No report yet. Rule-based admission is not human approval. Statistics are not shown until confirmed.', '尚无报告。规则准入不等于人工批准。统计确认前不展示。')],
        [t('Business implications', '业务启示'), t('None yet.', '暂无。')],
        [t('Next-step validation', '后续验证'), t('Complete the review, then analysis and a reviewed report.', '完成审核，再做分析与经审阅的报告。')]] },
      { status: 'v', title: t('Trip.com · spring campaign & AI content workflow', '携程 · 春季大促与 AI 内容生产流程'), rows: [
        [t('Business context', '业务背景'), t('Trip.com’s international platform, Japan and Korea spring travel season (internship, Jan – Mar 2026).', '携程国际站，日韩春季出行旺季（实习，2026 年 1–3 月）。')],
        [t('Question', '要解决的问题'), t('How to run one campaign across five platforms and four markets, and produce localised content faster without losing accuracy.', '如何在五个平台、四个市场协同一场大促，并在不牺牲准确性的前提下更快产出本地化内容。')],
        [t('Methodology', '方法'), t('Full-cycle campaign plan (warm-up, peak, long tail); a 3-tier content matrix and 3-tier influencer system; topics ranked by search popularity and conversion potential; AI drafting with human fact-check and localisation.', '全周期大促规划（预热、爆发、长尾）；三层内容矩阵与三层达人体系；按搜索热度与转化潜力排序选题；AI 起草 + 人工核查与本地化。')],
        [t('Workflow', '流程'), t('Topic plan → AI first draft → fact and brand-tone review → localisation → scheduling across time zones → funnel review.', '选题 → AI 初稿 → 事实与品牌调性审核 → 本地化 → 跨时区排期 → 漏斗复盘。')],
        [t('Results & limits', '结果与局限'), t('Bookings on the international platform +65% YoY during the campaign (team result); guide first draft ~4h → 1.5h; FAQ cycle 3 days → 1; 10,000+ UGC submissions. Figures as recorded in my résumé.', '大促期间国际站总预订同比 +65%（团队成果）；攻略初稿约 4 小时 → 1.5 小时；FAQ 周期 3 天 → 1 天；1 万+ UGC 投稿。数字来自本人简历记录。')],
        [t('My takeaway', '我的体会'), t('AI drafting pays off when review and localisation stay human; campaign content should be tiered by platform role.', 'AI 起草要配合人工审核与本地化才有价值；大促内容应按平台角色分层。')],
        [t('Next-step validation', '后续验证'), t('Measure conversion per content tier and per market, not only volume.', '按内容层级与市场衡量转化，而不只看产量。')]] },
      { status: 'i', title: t('AI Agent industry research', 'AI Agent 行业研究'), rows: [
        [t('Business context', '业务背景'), t('The AI agent product landscape.', 'AI Agent 产品格局。')],
        [t('Research question', '研究问题'), t('To be confirmed.', '待确认。')],
        [t('Methodology', '研究方法'), t('Public-source collection through the data access layer, which is still in development.', '通过仍在开发中的数据接入层采集公开来源。')],
        [t('Evidence & limitations', '证据与局限'), t('Preparation only; no findings.', '仅处于准备阶段，没有结论。')]] },
    ],

    // 7F · Vision & Roadmap
    vision: {
      direction: t('Roles where research, AI products and growth meet: AI product operations, overseas growth, user research and business operations.', '研究、AI 产品与增长交汇的岗位：AI 产品运营、海外增长、用户研究与商业运营。'),
      belief: t('AI products should widen what a person can investigate, while people keep the decisions — every claim traceable, every draft clearly a draft.', 'AI 产品应拓宽一个人能研究的范围，同时把决定权留给人：每个结论可追溯，每份草稿都清楚标明是草稿。'),
      roadmap: [
        [t('Now', '现在'), t('Use PANTERA on real public data and finish complete, reviewable cases.', '在真实公开数据上使用 PANTERA，完成可审阅的完整案例。')],
        [t('Next', '下一步'), t('Deepen experiment design and metrics, and cross-market research for overseas growth.', '深化实验设计与指标能力，以及面向海外增长的跨市场研究。')],
        [t('Later', '之后'), t('Bring the same evidence-first practice into an AI product or growth team.', '把同样的“证据优先”方法带进 AI 产品或增长团队。')],
      ],
    },
  };
})();
window.PF_lang = (() => { const q = new URLSearchParams(location.search).get('lang'); if (q === 'en' || q === 'zh') return q; try { return localStorage.getItem('pf-lang') || ((navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en'); } catch (e) { return 'en'; } })();
window.PF_set = l => { try { localStorage.setItem('pf-lang', l); } catch (e) {} window.PF_lang = l; document.documentElement.lang = l === 'zh' ? 'zh-CN' : 'en'; window.PF_render && window.PF_render(l); };
window.L = (o, l = window.PF_lang) => (o && typeof o === 'object' && 'en' in o ? o[l] : o);
