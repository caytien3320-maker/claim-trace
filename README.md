# claim-trace

把论文、实验记录、README、基准说明或智能体报告里的关键主张，逐条追溯到引用、代码和结果证据，并给出可核对的判定。

`claim-trace` is an agent skill for AI, research, and code work. It audits whether load-bearing claims are established by accessible citations, implementation, and result artifacts.

## 用处

写论文、做实验、复现代码、让智能体起草报告时，最常见的问题不是“文字不够顺”，而是主张和证据对不上：

- 引用看起来完整，原文其实不支持这句话
- 论文写了某个方法、数据划分或超参数，代码里是另一套
- 摘要或表格里的数字，在日志和结果文件中找不到，或对不上
- 结论写得很满，前提主张本身站不住
- 分数很高，但实现读了标签、改了指标，或没有遵守任务规则

`claim-trace` 用来做这件事：先抽出可核对的主张，再去找证据，最后给出判定。它面向三类工作：

| 方向 | 典型材料 | 要回答的问题 |
| --- | --- | --- |
| AI | 模型卡、评测报告、智能体实验记录、基准提交说明 | 分数、对比和“解决了任务”是否被日志、评测协议和代码支撑 |
| 科研 | 论文、开题/实验笔记、补充材料、数据与代码附件 | 方法、数据、数字、引用和结论是否互相一致 |
| 代码 | README、设计说明、复现实验脚本、配置与结果目录 | 文档承诺的行为、参数和结果，是否能在仓库里定位到 |

它默认只读现有材料。不改论文，不改代码，不重跑实验。静态核对只能说明“现有文本、代码和结果是否一致”；一次真正的复现，需要另做授权运行。

## 它会检查什么

每条保留下来的主张会被标成下面五类之一：

| 类型 | 主张在说什么 | 至少要看到的证据 |
| --- | --- | --- |
| `citation` | 引用的文献存在，并且支撑原句 | 可检索记录，以及支撑该句的原文位置 |
| `method` | 用了某个数据集、模型、算法、超参数、划分或流程 | 代码、配置、启动命令或实验记录，并带定位 |
| `number` | 报告了某个数值、计数、百分比或区间 | 结果文件、日志、表格、笔记本输出，或可由源数据复算 |
| `conclusion` | 比较、因果或贡献判断 | 它所依赖的前提主张，且条件一致 |
| `spec` | 遵守了任务规则、指标定义或评测约束 | 规则原文，以及应当遵守该规则的代码或输出 |

审计时优先处理摘要、标题数字和贡献主张，然后是方法、数据和评测协议，最后才是次要比对、机器环境和图的来源。

## 判定怎么读

| 判定 | 含义 |
| --- | --- |
| `supported` | 现有证据足以确立该主张里每一个可核对事实 |
| `partial` | 只支撑更窄的事实、更弱的表述，或只支撑其中一部分 |
| `contradicted` | 在相同数据集、划分、指标、版本和协议下，证据与主张冲突 |
| `missing` | 主张可以核对，应当存放证据的材料也在范围内，但证据不存在 |
| `unverifiable` | 材料不可访问、条件对不上，或两种合理解读会得出不同结论 |
| `not_auditable` | 句子太空，或它本身不是经验性、技术性主张 |

读报告时记住四条：

1. `missing` 不是 `contradicted`。找不到证据，不等于已经证明主张为假。
2. `unverifiable` 不是假。网络失败、全文打不开、只有摘要，都先记为无法核验。
3. DOI 或链接能打开，只说明检索成功，不说明原文支撑了这句话。
4. 论文和代码写得一致，不等于数字已经被重新跑出来。

## 安装

本仓库根目录就是技能目录，里面有 `SKILL.md` 和 `references/`。

### Grok

用户级安装后，所有项目都能用：

```powershell
New-Item -ItemType Directory -Force -Path "$env:USERPROFILE\.grok\skills\claim-trace\references" | Out-Null
Copy-Item .\SKILL.md "$env:USERPROFILE\.grok\skills\claim-trace\SKILL.md" -Force
Copy-Item .\references\* "$env:USERPROFILE\.grok\skills\claim-trace\references\" -Force
```

如果只想在某一个项目里使用，把同样的文件放到该项目的 `.grok/skills/claim-trace/`。

安装后可用下面任一方式确认：

```powershell
grok inspect
```

技能列表里应出现 `claim-trace`。

### Claude Code、Cursor、Codex 和其他兼容 Agent Skills 的环境

把整个仓库内容放到对应技能目录，保持 `SKILL.md` 与 `references/` 的相对位置不变：

| 环境 | 用户级目录 | 项目级目录 |
| --- | --- | --- |
| Grok | `~/.grok/skills/claim-trace/` | `.grok/skills/claim-trace/` |
| Claude Code | `~/.claude/skills/claim-trace/` | `.claude/skills/claim-trace/` |
| Cursor | `~/.cursor/skills/claim-trace/` 或 `~/.agents/skills/claim-trace/` | `.cursor/skills/claim-trace/` 或 `.agents/skills/claim-trace/` |
| Codex | `~/.codex/skills/claim-trace/` 或 `~/.agents/skills/claim-trace/` | `.agents/skills/claim-trace/` |

如果本机已安装 Node.js 和 `npx`，也可以用技能安装器：

```bash
npx skills add caytien3320-maker/claim-trace -g
```

## 怎么用

在支持斜杠命令的环境中：

```text
/claim-trace
/claim-trace papers/method.pdf
/claim-trace 核对摘要里的主结果是否能在 results/ 里找到
```

也可以直接用自然语言，不必先输入命令。下面这些说法通常会触发该技能：

- 核验这篇论文的主张
- 对照论文和代码
- 这个数字日志里有没有
- 引用是否支撑原句
- 方法是否真的被实现
- 检查智能体报告里的分数和结论
- claim audit / paper vs code / method-code alignment

建议一次把材料和范围说清楚：

```text
用 claim-trace 审计这篇论文。
论文：D:\work\paper.pdf
代码：D:\work\repo
结果：D:\work\repo\results
范围：只核摘要、表 2 和结论，不要扩成新的文献综述。
报告写到 D:\work\claim-trace-report.md
```

如果只想查一条主张：

```text
/claim-trace 论文第 5 页写“我们在测试集上达到 92.1 F1”。请对照 eval 日志和指标代码。
```

## 一次审计会做什么

1. **确定范围**  
   找出主张来源、当前能拿到的证据、这次审计要服务的决定，以及深度：一条主张、一节、标题结果，还是全文。

2. **拆出原子主张**  
   把复合句拆成可独立核对的断言，并保留数据集、划分、版本、单位、基线和条件。太空的句子标为 `not_auditable`。

3. **追溯证据**  
   引用要解析到可检索记录，并阅读可能支撑原句的段落。方法要顺着真实执行路径，记录生效值，而不是只看默认值。数字要先定位原文，再对日志、结果文件或复算。结论要回看前提。任务规则要对照代码和输出。

4. **给出判定**  
   每条主张只给一个判定。每条证据都要有定位：文件和行号、表格单元格、页码或章节、DOI / arXiv 号，或 URL 加段落位置。

5. **写出报告**  
   默认写到主张来源旁边的 `claim-trace-report.md`。如果来源是粘贴文本，就写到当前工作目录。用户指定了路径时，写到指定路径。

## 报告里有什么

报告使用用户的语言，但判定词和主张编号保持英文记号，便于前后对照。

- **结论**：哪些标题主张成立，哪些不成立，这对当前决定意味着什么
- **计数**：六种判定各有多少条
- **关键发现**：先列 `contradicted` 和 `missing` 的标题主张
- **台账**：每条主张的类型、原文、判定和证据定位
- **来源缺陷**：文献不存在、DOI 指向另一篇、作者年份不符、文献已撤稿
- **未检查项**：没拿到的材料、失败的检索、超出本次范围的主张
- **静态审计边界**：文本和代码一致，不等于已经复现出数字

## 使用时请准备这些材料

材料越齐，判定越硬。缺材料时技能仍会继续，但会把相应主张标成 `unverifiable` 或 `missing`。

| 你想核对的内容 | 最好同时提供 |
| --- | --- |
| 引用是否真实、是否支撑原句 | 论文或草稿，以及参考文献列表 |
| 方法是否被实现 | 论文方法节、代码仓库、配置和启动脚本 |
| 数字是否站得住 | 表格或摘要中的原句、结果文件、日志、指标代码 |
| 对比结论是否成立 | 双方数字、指标方向、数据集、划分和评测协议 |
| 基准分数是否按规则得到 | 任务说明、评测脚本、提交代码和输出 |

## 边界

- 它审计已有材料，不代替同行评审，也不自动改稿。
- 它不把“代码能跑”当成“论文数字正确”。
- 它不从记忆里补全参考文献。检索失败就记为无法核验。
- 灰色文献、学位论文、标准和部分非英文文献可能不在 Crossref 或 OpenAlex 里，这时会继续查出版社、存储库或官方页面。
- 只有曲线图、没有数值标签时，不能支撑一个精确数字。
- 关联关系不能直接写成因果关系；单一工作负载上的结果，不能支撑“所有负载都更好”。

## 仓库结构

```text
claim-trace/
├── README.md
├── LICENSE
├── SKILL.md
└── references/
    ├── verdicts.md
    ├── tracing.md
    └── report.md
```

| 文件 | 作用 |
| --- | --- |
| `SKILL.md` | 技能入口。写明何时启用，以及审计的五个步骤 |
| `references/verdicts.md` | 主张类型、判定含义、引用规则和数字比较规则 |
| `references/tracing.md` | 如何定位引用、代码、结果和任务规则证据 |
| `references/report.md` | 台账字段和报告结构 |

## 维护检查

仓库结构、技能名和文内相对链接可以用下面的命令核对。GitHub Actions 也会跑同一项检查。

```bash
node scripts/check.mjs
```

## 许可证

MIT
