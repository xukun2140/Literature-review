# 九类知识元写作格式、字段与现有示例

整理日期：2026-11-03。本文按当前仓库的类型登记、字段契约与正文模板汇编，供阅读和写作查阅；权威规则仍在原文件，本说明不另立规范，也不改变知识元、关系或研究阶段的验收状态。

本说明覆盖 person、family、institution、place、work、archive、term、procedure、event 九类。建筑与内部空间属于 place 的 building 子类；claim、evidence 不另列为知识元类型；topic、theme、dimension、domain 是后续涌现结构，不作为本次实体模板。

## 1. 先确定三部分分别写什么

| 部分 | 存储与表达 | 应写内容 | 不应混入的内容 |
|---|---|---|---|
| 元数据 | 同一 Markdown 文件顶部的 YAML frontmatter | 双语标题、类型、实际日期、来源及来源定位、证据状态 | 不把九类对象的全部内容属性另造一套 YAML 表头 |
| 内容 | `## 内容` 下的双语描述、字段表、重复条目与散文 | 名称、类型专有属性、历史记录、本书具体语境；每项事实注明证据 | 不以字段齐全代替事实成立；不复制第二份语言文件或属性清单 |
| 关系与证据 | `## 关系与证据` 下的身份入口和关系展示 | 已核对的同粒度身份记录、正式关系及必要语境／证据；待证关系明确区分 | 不把共现、内容链接、候选边或旧 frontmatter.relations 自动当作正式关系 |

字段表行的事实与证据由 `04-knowledge/tables/enrichment.jsonl` 保存并渲染；散文原位维护。正式关系以 `04-knowledge/tables/relations.csv` 为权威。卡片只呈现相应内容，不另手工维护机器数据副本。详细阅读、核验、候选排除、裁决理由、缺口与完成声明记在 `03-processing/`。

## 2. 九类共用的元数据字段

### 2.1 最小字段及来源子字段

下表中的“最小”指现行成稿结构；每项值均须有真实依据。来源字段随载体使用：有原书直接出处才保存原书引文，外部网页不虚构本地文件与行号。

| 字段路径 | 形式／多值方式 | 写作要求 |
|---|---|---|
| `title` | 字符串，单值 | `中文名（English name）`。人物有据全名优先；无通行译名时采用忠实暂译并在内容注明；书信可用双语描述性题名 |
| `name_en` | 字符串，单值 | 与 title 中的英文名指向同一对象；英文惯用名与意大利语等原语名分清 |
| `type` | 受控字符串 | `person` / `family` / `institution` / `place` / `work` / `archive` / `term` / `procedure` / `event` |
| `evidence_status` | 受控字符串 | 依真实支持情况填写；整卡状态不代替逐事实的证据范围 |
| `sources` | 对象列表，允许多条 | 登记实际采用的来源；不同非连续页段分别定位，或逐段说明对应关系 |
| `sources[].citation` | 字符串 | 来源书目信息，默认 Chicago 17；详见第8节 |
| `sources[].location` | 字符串 | 书籍明写章节、印刷页、必要的 PDF 页及行段；网页用实际小节／属性／记录位置 |
| `sources[].sentence_summary` | 字符串 | 对支持本卡内容的句意作简短转述；不是逐字引文，也不是整本书的泛泛介绍 |
| `sources[].original_quotes` | 对象列表，按原书出处启用 | 保存实际原书摘录；无原书直接出处的来源不造空引文占位 |
| `sources[].original_quotes[].source_span` | 字符串 | 每条摘录自己的精确定位；不连续位置分条 |
| `sources[].original_quotes[].text` | 原语言字符串，可用块标量 | 保留实际原文和断行；不把句意摘要反译为引文，不把 OCR 冒称扫描页逐字校勘 |
| `sources[].evidence_ref` | 定位对象 | 用于本地可追溯来源的原始定位；外部网页按实际 URL、访问日期、记录／版本定位，不伪填下列本地路径 |
| `sources[].evidence_ref.doc_id` | 字符串 | 实际来源标识，须能与来源登记／过程证据对应 |
| `sources[].evidence_ref.source_file` | 路径字符串 | 实际来源文件路径；不得填不存在的假路径 |
| `sources[].evidence_ref.source_span` | 字符串 | 具体行范围及适用的印刷页、PDF 页；来源版本指纹可引用登记和过程，不在每卡重复全清单 |
| `created` | `YYYY-MM-DD` | 对应实际创建日期 |
| `updated` | `YYYY-MM-DD` | 对应实际更新日期；不能代替验证日期 |

### 2.2 按实际情况启用的字段

| 字段 | 值／用途 | 启用与边界 |
|---|---|---|
| `sub_type` | 具体子类字符串 | 如建筑、书信、文献载体等有实际区分需要时使用；不因此增加第十类知识元 |
| `tags` | 标签 | 按实际内容选用；标签不自动成为知识关系或发现层级 |
| `process_ref` | 必要过程定位 | 连接既有阅读、对齐或裁决记录；不复制过程正文进卡 |
| `confidence` | `low` / `medium` / `high` | 有判断依据才赋值；不默认全库同一值 |
| `consensus` | `tentative` / `disputed` / `confirmed` | 记录实际共识状态；来源多不自动等于 confirmed |
| `verification_level` | 既有接口兼容的 `L1–L7` | 仅在实际核验后填写；本说明不另解释或重定义各级 |
| `last_verified` | 实际验证日期 | 只有实际验证事件发生后才填写 |
| `review_due` | 明确复查安排 | 无复查安排不制造日期 |
| `source_count` | 去重来源数 | 如存储，必须与实际来源绑定一致；也可派生 |
| `version` | 既有机器接口兼容字段 | 普通文档不强制填初稿版本；Git 和过程记录追溯修改 |
| `topic_memberships`、`primary_theme`、`primary_dimension`、`primary_domain` | 已形成结构的归属 | 仅在相关涌现结构实际形成后使用；目前不为格式完整而填写 |
| `relations` | 历史兼容字段 | 现有 frontmatter.relations 只作迁移对照，不是新写正式关系的入口 |
| `weak_associations` | 弱关联的历史兼容表达 | 不自动转正；共现与正文链接同样不自动成为正式边 |

`evidence_status` 的受控值为 `unverified`、`source_backed`、`partially_verified`、`externally_verified`、`model_supported`。`source_backed` 不能作为一切新对象的默认值，模型判断也不能冒充独立来源。当前状态由事实、证据与核验范围决定，不是“字段填满后自动晋级”。

原语名、别名等主要在类型正文中逐项表达。本说明不新增 `title_zh`、`title_en`、`description` 等与现行字段重复的表头；个别旧卡出现的顶层定位或合并字段也不自动进入最小契约。

### 2.3 元数据写作骨架

这是结构占位稿，尖括号内容必须换成真实资料，不能直接作为一张成稿登记。示意的 `unverified` 不替代实际证据判断。

```yaml
---
title: "<中文名>（<English name>）"
name_en: "<English name>"
type: "<九类之一>"
evidence_status: unverified
sources:
  - citation: "<实际采用的来源书目信息>"
    location: "<章节、印刷页／PDF页、行段或网页小节>"
    sentence_summary: "<支持相关事实的句意摘要>"
    original_quotes:  # 仅有原书直接出处时启用
      - source_span: "<这条摘录的实际行段>"
        text: |-
          <原语言摘录；保持真实句界与断行>
    evidence_ref:     # 本地来源按实际文件定位；网页不要照填假路径
      doc_id: "<实际来源标识>"
      source_file: "<实际来源文件路径>"
      source_span: "<行段；印刷页；必要的PDF页>"
created: "<实际创建日期>"
updated: "<实际更新日期>"
---
```

## 3. 正文共用骨架及重复条目格式

```markdown
## 内容

### 描述
**中文：** 对象定义、范围、本书语境与必要限定。
**English:** A semantically equivalent description with the same qualifications.

### 名称
| 字段 | 值 | 证据 |
|---|---|---|
| 按类型选用的独立名称字段 | 有据名称 | S1，具体章页／行段 |

### 基本信息
| 字段 | 值 | 证据 |
|---|---|---|
| 按类型选用的独立属性 | 有据值与必要限定 | S1，具体位置 |

### 按类型选用的条目组
多名人物、多件作品、多次任职、多个版本分别成条；每条给证据。

### 本章相关内容
保留原文活动、条件、例外与作者论证，区分书内记载和外部补充。

## 关系与证据

### 身份与外部链接
| 字段 | 值／链接 | 状态与范围 |
|---|---|---|
| 实际核对的权威记录 | 记录名、稳定标识与可点击链接 | 身份／版本／馆藏／事实支持范围 |

### 关系记录
| 关系与方向 | 关联知识元 | 语境与证据 |
|---|---|---|
| 实际正式关系的可读含义 | 名称链接到已有KU固定路径 | 时间、角色、范围及具体证据 |
```

单值属性每行一个；多值逐条；时间保留约年、范围、历法及不确定性，不能把只有年份的日期补成1月1日。尺寸分别记录测量对象、项目、数值和单位；金额记录币种、时期和约定／实付性质。表中分号分隔的名称代表独立字段，不是一个合并字段名。中英文描述要求语义对应，不要求把完整表格重复成两套语言。

未知、未查、资料未载、不适用与待补要求分清；不以空表或大批“暂无”制造完整性。影响事实的限定仍须留在卡内，详细待办进入过程。S1、S2 等是本卡 sources 的引用顺序，在卡内证据语境中不能误读成项目阶段编号。

### 3.1 通用重复条目要素

以下各类型的专门表格会引用这些条目。每条信息附证据，缺少的时间或角色不自行补齐。履历按时间组织，同一活动只维护一次。

<!-- GENERATED-CONTENT -->

| 条目组 | 每条记录的要素 |
|---|---|
| 履历／沿革 | 时间或起止时间；活动类型；活动内容；关联人物／机构；地点；证据 |
| 历史名称 | 适用时间；名称；语言；适用范围；证据 |
| 参与者／成员 | 人物／机构／家族或已有实体引用；具体角色；适用时间；证据 |
| 所有权变迁 | 时间；所有者；权利范围；取得／转移方式；关联对象；证据 |
| 管理／使用／存放 | 时间；管理者／使用者／保管机构（按角色分条）；地点；对象范围；证据 |
| 作品清单 | 作品名称或已有实体引用；本实体的角色；时间；完成／存世／归属状态；证据 |
| 评价 | 评价者；时间；所评方面；评价内容；原话或转述；出处与定位 |
| 研究文献 | 文献题名或已有 archive 引用；作者／编者责任；年份；出版信息；相关性；已读／仅书目线索；证据 |

履历按时间先后组织；单次事件、时间区间、持续任职分别表达。地点变动记录起点和终点，任职记录机构和职位，购置记录对象和权利，不仅保留一个年份。教育与职业履历分组时，同一学习条目只维护一次。其他类型同理：总年表引用专门沿革记录，不重复维护完整事实。


## 4. 九类分别怎么写

以下字段分组及紧随其后的边界说明摘录自当前正文模板。它们规定需要审视的表达范围，不要求每张卡全部填满。表内多项属性须拆为独立字段，多值和多次活动分别成条。每类均沿用第2、3节的共用元数据、双语描述、字段证据和关系部分。

| 类型 | 登记数 | 固定目录 | 对象边界 |
|---|---:|---|---|
| `person`（人物） | 1,262 | `04-knowledge/units/persons/` | 具体人物；亲缘、师承、职务和称号分别表达 |
| `family`（家族） | 98 | `04-knowledge/units/families/` | 有据家族／支系；不以同姓或受雇推定成员 |
| `institution`（机构与政治实体） | 208 | `04-knowledge/units/institutions/` | 组织及政治实体；不同于同名建筑和城市 |
| `place`（地点及建筑空间） | 328 | `04-knowledge/units/places/` | 地理与建筑空间；不与政治行动主体或内部作品合并 |
| `work`（艺术作品与设计对象） | 537 | `04-knowledge/units/works/` | 独立艺术／设计对象；区分原作、复制、草图、方案及构件 |
| `archive`（文献与档案） | 584 | `04-knowledge/units/archives/` | 档案及学术文献；区分原件、抄本、版本、刊录及转引 |
| `term`（概念与术语） | 196 | `04-knowledge/units/terms/` | 概念、词义和用法；不同于具体实例或一次事件 |
| `procedure`（程序、机制与惯例） | 40 | `04-knowledge/units/procedures/` | 一般程序、机制或惯例；不从单一个案制造通则 |
| `event`（事件） | 114 | `04-knowledge/units/events/` | 一次具体发生及其阶段；区分计划、尝试、取消与实际发生 |

登记总数为 **3,367**。登记数仅用于确定选样范围，不表示所有卡已通过语义接收。

### 4.1 人物 `person`

依据：[正文模板：人物 person](C:/Users/001/Desktop/PNP-Final-DATA/.agents/skills/ingest/references/body-template.md:76)。

| 分组 | 独立字段／条目 |
|---|---|
| 姓名 | 全名；惯用名；别名；昵称；原语拼写。人物规范展示名以有据全名为主，不变更稳定路径 |
| 称号与头衔 | 荣誉称号、贵族头衔、其他称谓分别成条：名称；性质；授予者；授予／适用时间；证据 |
| 基本信息 | 性别；出生日期；死亡日期；出生地；去世地；国籍或历史政治归属；文化归属 |
| 身份 | 画家、素描家、赞助人等分别成条：身份标签；必要的活动时期／语境；证据。示例不是每人必有的身份 |
| 亲缘 | 父亲；母亲；配偶；女儿；儿子；姐妹；兄弟；其他亲属。各关系分别记录对象、关系性质、必要时间及证据；配偶、子女等允许多条 |
| 家族归属 | 家族；支系；归属方式；时间；证据 |
| 教育与师承 | 时间；教师或机构；学习内容；地点；证据 |
| 职业与生平履历 | 依通用履历格式逐条记录工作、迁居、任职、委托、购置等活动 |
| 作品 | 依作品清单格式；本人著述／书信另列 archive 引用，不混入研究该人物的文献 |
| 评价与研究 | 分别依通用评价、研究文献格式记录 |

父母存在生物亲缘、收养或继亲等不同性质时分别说明，不能强制压成唯一无条件父／母。称谓不能推定性别或亲缘；师承、同事、赞助不放入亲缘。历史画家不硬套现代学位。Principe 等机构职务记录在任职条目，不自动当贵族头衔；国籍、文化归属与出生地不是同一属性，多值按时期及来源保留。

人物作品清单必须标明本次覆盖来源和范围。已在采用来源中具名、可独立识别并作为创作、委托、安置、存放或所有权事实端点的作品，应链接已有 work KU，或回 ingest 建立对应 work KU；版本、委托对象、方案、复制品和存世实物须分别判断。暂不能消歧的名称保留为待决端点，不把少量代表作或组合题名写成完整作品清单。

**本类总行数最多的两例：**

| 顺位 | 现有知识元 | 总行数 | 元数据行数 | 全正文字符数 | 内容区字符数 | 来源条目 |
|---|---|---:|---:|---:|---:|---:|
| 1 | [弗朗西斯·詹姆斯·赫伯特·哈斯克尔](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/persons/francis-haskell.md) | 521 | 428 | 9,787 | 1,153 | 8 |
| 2 | [卡拉瓦乔](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/persons/caravaggio.md) | 412 | 214 | 35,551 | 10,789 | 9 |

- 示例1：可观察规范名、亲缘、教育与研究记录；521行中428行为元数据，内容区仅约1,153字符。它不能说明人物履历已经充分展开；旧 relations 仅兼容。
- 示例2：内容区包含训练、职业履历及作品评价，适合观察人物多条记录。title仍用惯用名；现行规范要求有据全名优先。仍有混合分组及“本轮”等过程措辞，不能整卡照抄为标准。

完整原始源稿见[18篇全文示例附件](C:/Users/001/Desktop/PNP-Final-DATA/05-outputs/results/knowledge-unit-writing-guide/examples.md)中本类型的第1、2例；现有卡片以本表原路径为唯一维护入口。

### 4.2 家族 `family`

依据：[正文模板：家族 family](C:/Users/001/Desktop/PNP-Final-DATA/.agents/skills/ingest/references/body-template.md:95)。

| 分组 | 独立字段／条目 |
|---|---|
| 名称 | 中文规范名；英文规范名；原语名；别名；历史名称条目 |
| 基本信息 | 家族／支系性质；起源地点；最早有据活动时间；终止时间（若有证据）；主要活动地域 |
| 起源与支系 | 起源叙述及性质（史料记载／传说／研究判断）；上属家族；支系。每条记录所指对象、时期、依据 |
| 成员 | 按成员格式：人物；成员角色；所属支系；活动时期；归属依据 |
| 联姻 | 时间；婚姻双方人物；相关家族／支系；证据，不仅列两个家族名 |
| 称号与继承 | 称号；实际持有人；适用时期；继承前后对象；继承方式；证据 |
| 赞助活动 | 时间；行动者；受助者／受托者；作品或项目；行为；地点；证据 |
| 财产与收藏 | 宅邸、地产、作品／收藏分别登记对象；所有权变迁、管理与存放依通用格式 |
| 家族沿革 | 迁徙、分支、继承等事件按时间逐条；已在专门列表详记者仅引用 |
| 评价与研究 | 依通用格式 |

不预设始祖、完整族谱或世代连续性；同姓不证明同族，联姻不合并两个家族。个人财产、个人委托不自动成为家族集体所有或赞助。家户雇员不因服务关系成为家族成员，家族身份配对不验证全部成员及财产链。

**本类总行数最多的两例：**

| 顺位 | 现有知识元 | 总行数 | 元数据行数 | 全正文字符数 | 内容区字符数 | 来源条目 |
|---|---|---:|---:|---:|---:|---:|
| 1 | [阿尔多布兰迪尼家族](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/families/aldobrandini-family.md) | 118 | 48 | 3,537 | 2,645 | 8 |
| 2 | [博尔盖塞家族](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/families/borghese-family.md) | 109 | 60 | 3,267 | 2,171 | 8 |

- 示例1：可观察成员、联姻、收藏流转及个人与家族边界；现有“尚未核定”等待补表项不代表现行模板要求每卡列空项。
- 示例2：可观察分期活动及所有权限定；“性质与地域”等合并字段、WD rank与采集状态说明仍混在内容中，现行写作应按独立字段和过程分工处理。

完整原始源稿见[18篇全文示例附件](C:/Users/001/Desktop/PNP-Final-DATA/05-outputs/results/knowledge-unit-writing-guide/examples.md)中本类型的第1、2例；现有卡片以本表原路径为唯一维护入口。

### 4.3 机构与政治实体 `institution`

依据：[正文模板：机构 institution](C:/Users/001/Desktop/PNP-Final-DATA/.agents/skills/ingest/references/body-template.md:112)。

| 分组 | 独立字段／条目 |
|---|---|
| 名称 | 中文规范名；英文规范名；原语名；简称；别名；历史名称条目 |
| 基本信息 | 机构性质；成立时间；终止时间；职能；有据管辖范围 |
| 地点 | 所在地；机构地址；迁址记录。按时期区分总部、分支及活动场所 |
| 创设与组织 | 创设者；上属机构；下属组织；前身；继承机构；各项附时间、关系性质与证据 |
| 负责人 | 人物；职位；任职开始；任职结束；职责；证据 |
| 成员 | 人物／机构；成员身份；加入时间；退出时间；证据 |
| 活动与变更 | 成立、合并、拆分、制度调整、项目等依时间逐条 |
| 赞助与收藏 | 赞助对象、项目、收藏对象及行动角色；财产所有权与管理权分条 |
| 评价与研究 | 依通用格式 |

国家、共和国、政府等政治实体使用此类；其领土、都城与城市实体分开。任职、成员身份、临时受雇不是同义关系，机构与同名建筑不得合并。

**本类总行数最多的两例：**

| 顺位 | 现有知识元 | 总行数 | 元数据行数 | 全正文字符数 | 内容区字符数 | 来源条目 |
|---|---|---:|---:|---:|---:|---:|
| 1 | [圣路加学院](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/institutions/accademia-di-san-luca.md) | 209 | 131 | 10,067 | 2,149 | 11 |
| 2 | [科雷尔博物馆](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/institutions/museo-correr.md) | 146 | 69 | 5,046 | 1,542 | 5 |

- 示例1：可观察设院授权与实际组织／教学时间的区分、成员与沿革。部分数据库 rank 等核验细节仍留在正文；它不是内容区写作的必备字段。
- 示例2：可观察机构创立、馆藏目录对应及同名对象界限；不能由某件馆藏的目录匹配推定整个机构内容已独立验证。

完整原始源稿见[18篇全文示例附件](C:/Users/001/Desktop/PNP-Final-DATA/05-outputs/results/knowledge-unit-writing-guide/examples.md)中本类型的第1、2例；现有卡片以本表原路径为唯一维护入口。

### 4.4 地点及建筑空间 `place`

依据：[正文模板：地点 place](C:/Users/001/Desktop/PNP-Final-DATA/.agents/skills/ingest/references/body-template.md:128)。

| 分组 | 独立字段／条目 |
|---|---|
| 名称 | 中文地名；英文地名；原语地名；别名；历史名称条目 |
| 基本信息 | 地点性质；地理位置；坐标；必要的空间范围说明 |
| 分期归属 | 时间；行政／政治归属对象；归属层级或性质；证据 |
| 历史角色 | 时间；城市／地区的功能或地位；关联政权／机构；证据 |
| 空间沿革 | 建置、范围变动、功能变化依时间逐条 |
| 相关活动 | 本章事件；活动时间；参与者；具体场所；证据 |
| 评价与研究 | 依通用格式 |

坐标、面积及人口如确与任务相关，分别记录统计时间、单位和空间边界；不将城市、都会区、遗产核心区及缓冲区并作一个值，不为字段齐全补现代实时统计。

#### 建筑与内部空间（place 的 building 子类）

沿用地点名称、位置及分期表达，增加下列专用组，不另建建筑类型或复制另一份地点卡。

| 分组 | 独立字段／条目 |
|---|---|
| 建筑基本信息 | 建筑类型；用途；建造开始；建造完成；现存状态及其观察／来源日期 |
| 营建参与者 | 设计师；建造者；委托人；赞助人。各角色逐条注明人物／机构、参与时间及范围 |
| 营建沿革 | 时间；新建／扩建／改建／修复／毁损；具体部位；参与者；证据 |
| 所有权 | 按通用所有权格式，明确时期、所有者及取得／转移方式 |
| 管理与使用 | 管理者、使用者分别成条，记录时期、用途及范围 |
| 内部空间与作品 | 空间或作品引用；具体部位；安置／迁出时间；证据；空间归 place、独立作品归 work |

历史名称、所有者不被当前值覆盖；所有、管理、占用、出资营建分别表达。年代缺漏或阶段重叠照实保留，不补成无缝年表。

**本类总行数最多的两例：**

| 顺位 | 现有知识元 | 总行数 | 元数据行数 | 全正文字符数 | 内容区字符数 | 来源条目 |
|---|---|---:|---:|---:|---:|---:|
| 1 | [罗马](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/places/rome.md) | 697 | 557 | 17,942 | 4,269 | 30 |
| 2 | [威尼斯](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/places/venice.md) | 356 | 221 | 14,447 | 4,427 | 20 |

- 示例1：可观察城市、教廷和政权的区分，历史与遗产范围分开；697行中557行为元数据，不把这一体量理解为完整城市史。
- 示例2：可观察地理位置、分期历史及本章出版／旅行语境；有些核验细节仍留在内容中。城市卡不作为威尼斯共和国的政治行为主体。

完整原始源稿见[18篇全文示例附件](C:/Users/001/Desktop/PNP-Final-DATA/05-outputs/results/knowledge-unit-writing-guide/examples.md)中本类型的第1、2例；现有卡片以本表原路径为唯一维护入口。

### 4.5 艺术作品与设计对象 `work`

依据：[正文模板：作品 work](C:/Users/001/Desktop/PNP-Final-DATA/.agents/skills/ingest/references/body-template.md:157)。

| 分组 | 独立字段／条目 |
|---|---|
| 题名 | 中文题名；英文题名；原题名；别题；题名性质（原题／后拟／描述性暂题） |
| 基本信息 | 作品类型；媒介；材质；技法；主题／题材；作品描述 |
| 尺寸 | 尺寸项目；数值；单位；测量范围（画面／载体／带框等）；证据，每项分开 |
| 创作者 | 人物／作坊；创作角色；具体部位；参与时期；归属状态；证据 |
| 委托与赞助 | 委托人；赞助人；付款人；委托条件分别记录，角色不互相推定 |
| 创作过程 | 委托时间；创作开始；创作完成；创作地点；草图、方案、修改等按时间成条 |
| 版本与存世 | 原作／复制／草图等版本性质；相关版本引用；完成状态；存世状态及状态日期 |
| 所有权与流传 | 依通用所有权变迁格式，不把中介、借展机构视为所有者 |
| 保管与存放 | 时间；保管机构；实际存放地点；馆藏编号；对象范围；证据 |
| 评价与研究 | 依通用格式 |

一件作品可有多位创作者及分期参与；作者未明、旧归属、作坊制作分别记录。草图、委托方案不等于完成作品；创作地点不从现藏地或委托人住址推定。作品清单只注明已覆盖范围，不把少量条目叫全集。

作品卡中的创作者、委托／赞助、创作地、原定安置地、历次安置、所有者、保管机构和实际存放地点，凡端点已有或可在当前范围内建立 KU，均应进入关系审查。所有权、保管和物理位置不是同一关系；教堂作为建筑地点、管理教堂的机构及其中安置的作品也分别建模。

**本类总行数最多的两例：**

| 顺位 | 现有知识元 | 总行数 | 元数据行数 | 全正文字符数 | 内容区字符数 | 来源条目 |
|---|---|---:|---:|---:|---:|---:|
| 1 | [乔瓦尼·佩萨罗总督纪念碑](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/works/monument-to-doge-giovanni-pesaro.md) | 279 | 208 | 4,635 | 1,555 | 7 |
| 2 | [圭多·本蒂沃利奥枢机肖像](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/works/van-dyck-cardinal-bentivoglio.md) | 276 | 189 | 6,300 | 1,672 | 4 |

- 示例1：可观察委托人与遗嘱资助者分开、整体与局部创作者分开。现有“身份与外部链接”放在内容区末尾；现行骨架将其集中在“关系与证据”部分。
- 示例2：可观察创作日期、尺寸与返还年份的来源异文，以及所有、保管、物理安置的区别；其复合尺寸表达不是将尺寸项目混成一个通用字段的依据。

完整原始源稿见[18篇全文示例附件](C:/Users/001/Desktop/PNP-Final-DATA/05-outputs/results/knowledge-unit-writing-guide/examples.md)中本类型的第1、2例；现有卡片以本表原路径为唯一维护入口。

### 4.6 文献与档案 `archive`

依据：[正文模板：文献 archive](C:/Users/001/Desktop/PNP-Final-DATA/.agents/skills/ingest/references/body-template.md:176)。

| 分组 | 独立字段／条目 |
|---|---|
| 题名 | 中文题名；英文题名；原题名；别题；原题／自拟题性质 |
| 基本信息 | 文献类型；语言；载体；内容摘要；涉及对象或已有实体引用 |
| 责任者 | 作者；编者；译者；抄写者分别成条，注明责任范围与时期 |
| 通信对象 | 发信人；收信人；抄送人等按实际文献分别记录，不套用到非通信文献 |
| 成文 | 成文时间；成文地点；签署时间；寄发时间；寄发地点，按实际情况选用 |
| 版本 | 版本名称／版次；日期；与其他版本的关系；对应文献引用；证据 |
| 出版 | 出版者；出版地；出版年；期刊名；卷；期；页码；DOI／ISBN 等各自独立，限定具体版本 |
| 保管 | 保管机构；馆藏／档案系列；索书号；卷册；叶码／页码；馆藏记录日期 |
| 刊录与转引 | 刊录／引用文献；对应版本；引用位置；全文／节录／转述性质；证据 |
| 相关研究 | 相关研究文献依通用格式；实际阅读版本、范围与核验过程记03 |

archive 包含档案和学术文献；未出版不妨碍登记。原件、抄本、刊本、转引分清，读刊引不等于读手稿。正文这些页码属于该文献本身；sources 中的章节、页行用于定位支持本卡的来源，二者不混用。不因查到一条书目就创建新的文献卡；按任务及同一性判断，已有 archive 只引用。

**本类总行数最多的两例：**

| 顺位 | 现有知识元 | 总行数 | 元数据行数 | 全正文字符数 | 内容区字符数 | 来源条目 |
|---|---|---:|---:|---:|---:|---:|
| 1 | [《赞助人与画家》](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/archives/patrons-and-painters.md) | 1,337 | 872 | 196,466 | 2,115 | 18 |
| 2 | [罗马法国学院主管与王室建筑总监通信集](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/archives/montaiglon-academy-correspondence.md) | 167 | 95 | 4,459 | 1,360 | 4 |

- 示例1：可观察责任者、修订版与印刷本、编目号的区分。篇幅很大主要受来源与关系展示影响；其内容区仅约2,115字符，不能当作千行文献概述。
- 示例2：可观察丛书整体、第三卷、刊录信件的不同粒度，以及编者、出版者和成文者的区分；刊本定位不等于读到信件手稿。

完整原始源稿见[18篇全文示例附件](C:/Users/001/Desktop/PNP-Final-DATA/05-outputs/results/knowledge-unit-writing-guide/examples.md)中本类型的第1、2例；现有卡片以本表原路径为唯一维护入口。

### 4.7 概念与术语 `term`

依据：[正文模板：概念 term](C:/Users/001/Desktop/PNP-Final-DATA/.agents/skills/ingest/references/body-template.md:193)。

| 分组 | 独立字段／条目 |
|---|---|
| 名称 | 中文名称；英文名称；原语词形；变体；缩略语 |
| 基本信息 | 定义；适用范围；不适用边界；必要的时代／地域限定 |
| 释义 | 每种有据释义单列：定义者／来源；定义内容；时间；语境；证据 |
| 历史用法 | 时间；使用者；文献／活动语境；具体含义；证据 |
| 概念辨析 | 相关概念；相同点；差别；可否替换及条件；证据 |
| 来源实例 | 来源对象；具体用例；章页／段落；所体现的含义 |
| 评价与研究 | 依通用格式 |

不预设术语一定有唯一提出者或首次使用日期；同词不同义分别说明，不把译名相似当作概念等同。

**本类总行数最多的两例：**

| 顺位 | 现有知识元 | 总行数 | 元数据行数 | 全正文字符数 | 内容区字符数 | 来源条目 |
|---|---|---:|---:|---:|---:|---:|
| 1 | [祭坛画](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/terms/altarpiece.md) | 186 | 129 | 2,298 | 1,992 | 10 |
| 2 | [定金](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/terms/caparra.md) | 151 | 116 | 1,181 | 1,135 | 9 |

- 示例1：可观察定义、词形、结构辨析及本章用例；term卡不能承担具体祭坛画实例的作品身份。研究线索与实际已读来源分开。
- 示例2：可观察历史词义、金额比例的范围与现代法律概念的边界；不能把个案比例写成固定惯例，或从译名推定现代法效力。

完整原始源稿见[18篇全文示例附件](C:/Users/001/Desktop/PNP-Final-DATA/05-outputs/results/knowledge-unit-writing-guide/examples.md)中本类型的第1、2例；现有卡片以本表原路径为唯一维护入口。

### 4.8 程序、机制与惯例 `procedure`

依据：[正文模板：程序 procedure](C:/Users/001/Desktop/PNP-Final-DATA/.agents/skills/ingest/references/body-template.md:207)。

| 分组 | 独立字段／条目 |
|---|---|
| 名称 | 中文名称；英文名称；原语称谓；别名 |
| 基本信息 | 目的；适用条件；适用范围；输入；预期输出，各自独立 |
| 参与角色 | 角色名称；职责；参与环节；证据，不与特定案例人物混写 |
| 步骤 | 顺序；触发条件；行动；执行角色；输入；输出／后续环节；证据，每步一条 |
| 规则与例外 | 规则或条件；适用情境；允许的变体／例外；证据 |
| 历史变化 | 时间；改变的环节／规则；地域或制度语境；证据 |
| 实施案例 | 时间；实际参与者；地点；作品／文献引用；实施过程；实际结果；证据 |
| 评价与研究 | 依通用格式 |

程序表达一般做法，事件表达一次具体发生。顺序或固定规则只有在材料支持时才列，不将一次个案推广为所有画家的惯例；预期输出与实际结果分开。

**本类总行数最多的两例：**

| 顺位 | 现有知识元 | 总行数 | 元数据行数 | 全正文字符数 | 内容区字符数 | 来源条目 |
|---|---|---:|---:|---:|---:|---:|
| 1 | [委托合同订立惯例](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/procedures/commission-contracting.md) | 295 | 257 | 1,119 | 1,073 | 5 |
| 2 | [定金、进度款与结算](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/procedures/commission-payment.md) | 136 | 104 | 1,143 | 1,097 | 3 |

- 示例1：可观察参与角色、输入、协商事项与例外；295行中257行为元数据，内容区约1,073字符。不要按这一总行数推断程序步骤最齐全。
- 示例2：可观察约定、下令、实付／入账及结清的区分；现有“先读取……核实……”混有研究操作口吻，不能据此把历史付款程序写成项目核验流程。

完整原始源稿见[18篇全文示例附件](C:/Users/001/Desktop/PNP-Final-DATA/05-outputs/results/knowledge-unit-writing-guide/examples.md)中本类型的第1、2例；现有卡片以本表原路径为唯一维护入口。

### 4.9 事件 `event`

依据：[正文模板：事件 event](C:/Users/001/Desktop/PNP-Final-DATA/.agents/skills/ingest/references/body-template.md:222)。

| 分组 | 独立字段／条目 |
|---|---|
| 名称 | 中文名称；英文名称；原称／别称；题名性质 |
| 基本信息 | 事件性质；开始时间；结束时间；地点；事件描述 |
| 参与者 | 人物／机构／家族；具体角色；参与阶段；证据 |
| 背景与缘起 | 条件；相关先行事件；来源归因。事实背景和因果解释分开 |
| 经过 | 时间；阶段；行动者；行动；地点；直接结果；证据，每项行动成条 |
| 结果与后续 | 实际结果；发生时间；涉及对象；来源解释的后续影响及其判断主体 |
| 相关对象 | 作品；文献；地点；程序等已有实体引用及其与事件的具体联系 |
| 不同叙述与研究 | 各来源叙述的主体和范围；字段保留异文值，裁决理由记03，研究文献依通用格式 |

计划举行、尝试执行、实际发生与取消分别记录；并列发生不证明因果，后人的影响解释不等于当时结果。

**本类总行数最多的两例：**

| 顺位 | 现有知识元 | 总行数 | 元数据行数 | 全正文字符数 | 内容区字符数 | 来源条目 |
|---|---|---:|---:|---:|---:|---:|
| 1 | [圭尔奇诺西西里祭坛画图像询问](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/events/guercino-iconography-query-1665.md) | 93 | 59 | 2,596 | 1,689 | 5 |
| 2 | [卡迪纳尔安东尼奥在纳沃纳广场组织的中世纪式骑士比武](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/events/cardinal-antonio-medieval-joust-piazza-navona-1634.md) | 86 | 40 | 2,511 | 1,970 | 3 |

- 示例1：可观察一次图像协商的时间、行动者及与作品毁失的边界；“过程与证据边界”中的阅读状态不是事件固有属性，按现行分工应回到过程记录。
- 示例2：可观察计划来访取消、比武实际举行及绘画记录分别表达；“候选定位”等是现有过程痕迹，不是事件必填内容字段。

完整原始源稿见[18篇全文示例附件](C:/Users/001/Desktop/PNP-Final-DATA/05-outputs/results/knowledge-unit-writing-guide/examples.md)中本类型的第1、2例；现有卡片以本表原路径为唯一维护入口。

## 5. “行数最多”与“内容最多”的选样口径

本次18篇完整示例按**总行数降序**选取每类前两名；总行数相同才按全正文字符数降序、路径升序稳定排序。总行数包括 frontmatter、来源、引文、关系展示和空行。范围为 `ku-manifest.csv` 登记的3,367张卡，不把临时文件、备份或未登记 Markdown 混入排名。

“全正文字符数”排除 frontmatter，包含内容与关系展示；“内容区字符数”取 frontmatter 后、`## 关系与证据` 前的文本，包含第二部分描述、字段表、叙述及 Markdown 标记，排除第三部分。两种字符数都按文本字符统计，不是中文词数或事实条数；统一换行为LF后计数。个别旧卡把身份入口放在内容区，该区间统计仍按原位置保留，不借统计任务重写卡片。

**这两个最大值往往不一致。** 为同时满足对正文内容体量的观察，下面另外列出每类内容区字符最多的两张卡，提供原路径供比较；它们不替换按行数选出的18篇全文示例，也不自动成为已验收标准卡。

| 类型 | 内容区最多：第1名 | 内容区字符／总行数 | 内容区最多：第2名 | 内容区字符／总行数 |
|---|---|---:|---|---:|
| 人物 `person` | [卡拉瓦乔](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/persons/caravaggio.md) | 10,789／412 | [科雷乔](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/persons/correggio.md) | 6,067／162 |
| 家族 `family` | [阿尔多布兰迪尼家族](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/families/aldobrandini-family.md) | 2,645／118 | [佩雷蒂家族](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/families/peretti-family.md) | 2,396／99 |
| 机构与政治实体 `institution` | [西班牙政治实体](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/institutions/spain-polity.md) | 4,448／120 | [多明我会](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/institutions/dominicans.md) | 4,384／115 |
| 地点及建筑空间 `place` | [威尼斯](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/places/venice.md) | 4,427／356 | [罗马](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/places/rome.md) | 4,269／697 |
| 艺术作品与设计对象 `work` | [耶稣堂穹顶与拱顶装饰委托](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/works/gaulli-gesu-dome-and-vault-decoration-commission.md) | 3,617／137 | [麦克斯温尼英国名人寓意墓葬绘画组](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/works/mcswiny-allegorical-tomb-paintings-british-worthies.md) | 3,500／130 |
| 文献与档案 `archive` | [《马萨林宫珍藏》](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/archives/les-richesses-du-palais-mazarin-1885.md) | 4,039／82 | [1661年马萨林身后清单](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/archives/mazarin-inventory-1661-de-cosnac-item-1240.md) | 3,069／80 |
| 概念与术语 `term` | [威尼斯绘画传统](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/terms/venetian-painting-tradition.md) | 3,511／131 | [圣马可 Procuratore 职位](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/terms/procuratore-di-san-marco-office.md) | 2,769／88 |
| 程序、机制与惯例 `procedure` | [展览售画与自我宣传](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/procedures/exhibition-self-promotion.md) | 1,550／106 | [保护与职业引介程序](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/procedures/patronage-introduction.md) | 1,444／111 |
| 事件 `event` | [奎里纳尔山圣安德烈初学院教堂重建工程](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/events/s-andrea-al-quirinale-rebuilding-project.md) | 2,595／78 | [圣萨尔瓦托雷因劳罗教堂常规画展](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/events/s-salvatore-in-lauro-picture-exhibition-series.md) | 2,280／73 |

## 6. 身份入口、正式关系及字段证据

### 6.1 身份与外部链接

集中写在第三部分，按实际对象选择人物规范记录、机构记录、馆藏号、档号、索书号、书目号、数字化 item、适用的QID及百科页。每条写清记录名、稳定标识、可点击链接，以及用于身份、版本、馆藏、书目还是事实支持。只有同粒度准确条目才采用；不把作者、机构或相似对象的QID给本对象，没有QID不构成缺陷。目录页、OCR、扫描图、实际已读页与核验范围分别说明，链接存在不等于全文已读。

### 6.2 正式关系记录的字段

下表是现有 `relations.csv` 的全部列，是关系层记录，不是要求在每卡 YAML 中再复制一次。正文关系表由正式记录渲染。谓词的具体 domain、range、方向及适用限制须回查关系契约。

| 字段 | 写作／记录含义 |
|---|---|
| `relation_id` | 稳定关系记录ID |
| `subject_ku_id` | 明确的主语KU端点 |
| `object_ku_id` | 明确的宾语KU端点 |
| `predicate` | 受控谓词；应表达真实角色并满足端点类型限制 |
| `time` | 实际适用时间、约年或区间，不从一端对象日期推导 |
| `role` | 具体参与角色、创作职责或其他有据角色 |
| `scope` | 关系适用的作品、版本、部位、活动或事实范围 |
| `origin` | 区分原书记载、外部来源等现有来源类型 |
| `status` | 当前表采用 `formal`、`pending`、`rejected`；待证或被否定项不能按正式事实展示 |
| `source_id` | 支持此关系的实际来源ID |
| `source_span` | 具体页段、行段或记录位置 |
| `source_file` | 实际证据文件或所采用的来源定位 |
| `note` | 必要的事实限定与说明；详细裁决理由仍在过程 |

反向投影供阅读，不手工增加一条新事实。字段中的姓名、作品或机构已有准确KU时可链接固定路径；没有KU或同一性未定时保留有据名称，不造路径。正文有据事实如果缺端点或缺可用正式边，应保持相应待证状态，不能只因现有边都合规就说S6完整。

### 6.3 内容表行的机器记录

`enrichment.jsonl` 保存表行及证据，其核心记录包含 `enrichment_id`、`ku_id`、`field`、`value`、`origin`、来源标识／引用与定位、`evidence`、`evidence_status`、必要的 `dispute`。现有渲染记录还包含 `occurrence_id`、`table_id`、`table_section`、`has_header`、`table_header`、`row_index`、`cells`、`unit_evidence_status` 等定位信息。这些是辅助保存与渲染的机器字段，不是要在每类卡片正文再新增同名小节。

## 7. 现有示例应怎样使用

18篇是实际卡片的篇幅样本，完整文本保存在同一成果目录的附件中，原路径仍是唯一维护位置。附件仅作本次阅读快照，不登记为新的KU。全部例子保留原有字段、来源、限定及旧结构，不因被选中而修正其事实、格式或验收状态。原卡后来更新时，附件不会自动代表更新后的版本。

本次检查了登记范围、类型、排名、行数和字符数、共同结构、明显的格式差异，以及附件文本一致性；没有重新核验全部事实、双语等值、身份或正式关系。因此“文件最长”“存在 evidence_status”均不能当作内容最完整或正式接收。

优先采用第2—4节的现行格式；观察示例的字段拆分、重复记录、语境和证据组织，不照搬旧 frontmatter.relations、数据库采集细节、候选号、待补清单或混合属性。

## 8. 引用与格式来源

默认 Chicago 17。`sources.citation` 可用简化 note 格式：书籍为“名 姓, *书名* (城市: 出版社, 年份), 页码”；论文为 `名 姓, "文章标题," 期刊名 卷, no. 期 (年份): 页码`，其中期刊名排为斜体。研究文献清单采用相应完整书目格式；网络资料记录实际条目、URL、访问日期或版本。实际出版信息缺失时不补造。引用格式不决定验证等级，也不要求给每卡增设第四个顶层参考文献部分。

- [项目规则与三部分边界](C:/Users/001/Desktop/PNP-Final-DATA/AGENTS.md)
- [九类对象定义与类型边界](C:/Users/001/Desktop/PNP-Final-DATA/01-domain/taxonomy-registry.md)
- [S4成稿与双语表达](C:/Users/001/Desktop/PNP-Final-DATA/.agents/skills/ingest/SKILL.md)
- [共用元数据与来源字段](C:/Users/001/Desktop/PNP-Final-DATA/.agents/skills/ingest/references/knowledge-unit-field-contract.md)
- [正文结构、九类字段及重复条目](C:/Users/001/Desktop/PNP-Final-DATA/.agents/skills/ingest/references/body-template.md)
- [引用格式](C:/Users/001/Desktop/PNP-Final-DATA/.agents/skills/ingest/references/citation.md)
- [目录、slug与同一性](C:/Users/001/Desktop/PNP-Final-DATA/.agents/skills/ingest/references/taxonomy.md)
- [正式谓词、端点及方向](C:/Users/001/Desktop/PNP-Final-DATA/.agents/skills/ingest/references/relation-types.md)

本次实际统计依据：[KU登记清单](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/tables/ku-manifest.csv)。选样快照指纹、统计方法和验证记录见[本次整理过程](C:/Users/001/Desktop/PNP-Final-DATA/05-outputs/process/knowledge-unit-writing-guide.md)。
