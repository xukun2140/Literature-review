# 事件 `event` — 写作模式与示例

## 对象边界与目录

| 项目 | 值 |
|---|---|
| 登记数 | 114 |
| 固定目录 | `04-knowledge/units/events/` |
| 对象边界 | 一次具体发生及其阶段；区分计划、尝试、取消与实际发生 |

## 写作字段（独立字段／条目）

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

## 边界说明

计划举行、尝试执行、实际发生与取消分别记录；并列发生不证明因果，后人的影响解释不等于当时结果。

---

## 事件 `event`

<a id="event-1"></a>

### 示例1：圭尔奇诺西西里祭坛画图像询问（1665）（Guercino's Questions about a Sicilian Altarpiece (1665)）

原知识元：[04-knowledge/units/events/guercino-iconography-query-1665.md](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/events/guercino-iconography-query-1665.md)

原文件总行数：93；元数据行数：59；全正文字符：2,596；内容区字符：1,689；来源条目：5；现有整卡状态：`source_backed`。

阅读提示：可观察一次图像协商的时间、行动者及与作品毁失的边界；“过程与证据边界”中的阅读状态不是事件固有属性，按现行分工应回到过程记录。

原文件 SHA-256：`524623f594bbb14385cc439d21f723728493aab046915fc19e74e0870b5dbe7f`

````markdown
---
title: "圭尔奇诺西西里祭坛画图像询问（1665）（Guercino's Questions about a Sicilian Altarpiece (1665)）"
name_en: "Guercino's Questions about a Sicilian Altarpiece (1665)"
type: event
created: 2026-09-09
updated: 2026-09-25
evidence_status: source_backed
relations:
  - {"relation_type":"has_participant","target":"persons/guercino.md","note":"Guercino 主动询问具体图像细节。","evidence_ref":{"doc_id":"patrons-and-painters","source_file":"02-sources/02-Markdown/01_CHP-1.md","source_span":"lines 295–307; print pp. 9"},"review_status":"evidence_backed_relation","relation_source":"explicit","bidirectional_required":false,"time":"1665","role":"图像细节询问者","scope":"只确认提出询问"}
  - {"relation_type":"has_subject","target":"works/guercino-sicilian-altarpiece-1665.md","note":"询问对象为西西里修道院祭坛画方案；非完成证明。","evidence_ref":{"doc_id":"patrons-and-painters","source_file":"02-sources/02-Markdown/01_CHP-1.md","source_span":"lines 295–307; print pp. 9"},"review_status":"evidence_backed_relation","relation_source":"explicit","bidirectional_required":false,"time":"1665","role":"所询问的祭坛画方案","scope":"图像细节方案；不证明作品完成"}
  - {"relation_type":"uses_procedure","target":"procedures/iconographic-consultation.md","note":"询问衣色、会规载体、人物方位和照明是具体协商行为。","evidence_ref":{"doc_id":"patrons-and-painters","source_file":"02-sources/02-Markdown/01_CHP-1.md","source_span":"lines 295–307; print pp. 9"},"review_status":"evidence_backed_relation","relation_source":"explicit","bidirectional_required":false}
sources:
- citation: 'Francis Haskell, Patrons and Painters, revised and enlarged ed. (New Haven and London: Yale University Press, 1980; this printing 2006), ch. 1, pp. 9.'
  location: 第一章；印刷页 9；OCR L295–307
  sentence_summary: 在既定题材和尺寸之外追问衣色、会规载体、人物左右及照明，说明画家会主动要求更具体的指示。
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/01_CHP-1.md
    source_span: lines 295–307; print pp. 9
  original_quotes:
  - source_span: "lines 295–307"
    text: |2-
      painter. Thus, in 1665, when Guercino was required to paint an altarpiece fora monas­
      tery in Sicily, he was given the measurements and told that the figures were to include
      the ‘Madonna de Carmine with the Child in Her arms, St Teresa receiving the habit
      from the Virgin and the rules of the Order from the Child, St Joseph and St John the
      Baptist; these figures must be shown entire and life-size and the top part of the picture
      must be beautified with frolicking angels.’ Not satisfied with such instructions (which
      in fact were more specific than usual), he wrote to ask whether the Madonna del
      Carmine ‘is to be clothed in red with a blue cloak following church custom or whether
      she should be in a black habit with a white cloak. Should the rules of the Order which
      the Child is handing to the Saint be in the form of a book or a scroll? In that case what
      words should be written on it to explain the mystery? Further, should St Teresa go on
      the left or on the right?’ He also wanted to know how the picture was to be hung and
      what the lighting would be like.3
- citation: "Fondazione Federico Zeri, entry 57026, Barbieri Giovan Francesco, Santa Teresa d'Avila riceve l'abito dalla Madonna del Carmelo con san Giuseppe, san Giovannino e sant'Alberto di Gerusalemme. https://catalogo.fondazionezeri.unibo.it/entry/work/58737/. Accessed 2026-09-11."
  location: "对象、题材、作者、年代、末知地点、状态、书目及照片记录全文"
  sentence_summary: "目录将1665年作品定位到Messina的Chiesa di S. Gregorio，记其1908年毁坏，并据Salerno 1988归属Guercino。"
- citation: "Luigi Salerno, I dipinti del Guercino (Rome: Ugo Bozzi, 1988), p. 403, no. 344."
  location: "仅由Zeri目录核得书目记录；原书未读"
  sentence_summary: "作品归属与目录编号的参考入口，不作为已读正文证据。"
- citation: "Vincenzo Ruffo, ‘Galleria Ruffo nel secolo XVII in Messina (con lettere di pittori ed altri documenti inediti) (II),’ Bollettino d’Arte 10 (1916), pp. 95–128."
  url: "https://bollettinodarte.cultura.gov.it/wp-content/uploads/Importer/1343998074095_5_-_Vincenzo_Ruffo_p._95.pdf"
  location: "印刷页110–111；1664年书信及编辑注释；Internet Archive OCR lines 7976–8023、8073–8092。"
  accessed: 2026-09-25
  sentence_summary: "刊载书信及编辑注释将委托者识别为Don Antonio Ruffo的侄女D.a Maria Ruffo、修女；不证明她亲自参与1665年画家的细节询问。"
  original_quotes:
    - source_span: "印刷页110；编辑注释；Internet Archive OCR lines 8091–8092"
      text: "Dalle lettere del Guercino sorge indubitatamente che il quadro di S. Teresa fu commissionato da D.a Maria Ruffo nipote di don Antonio, la quale era monaca."
- citation: "Vincenzo Ruffo, ‘Galleria Ruffo nel secolo XVII in Messina (con lettere di pittori ed altri documenti inediti) (II),’ Bollettino d’Arte 10 (1916), pp. 95–128."
  url: "https://bollettinodarte.cultura.gov.it/wp-content/uploads/Importer/1343998074095_5_-_Vincenzo_Ruffo_p._95.pdf"
  location: "印刷页110–111；1664年书信及编辑注释；Internet Archive OCR lines 7976–8023、8073–8092。"
  accessed: 2026-09-25
  sentence_summary: "将委托者确认为Don Antonio Ruffo的侄女D.a Maria Ruffo、修女；未证明其亲自参与画家对图像细节的询问。"
  original_quotes:
    - source_span: "印刷页110；编辑注释；Internet Archive OCR lines 8091–8092"
      text: "Dalle lettere del Guercino sorge indubitatamente che il quadro di S. Teresa fu commissionato da D.a Maria Ruffo nipote di don Antonio, la quale era monaca."
process_ref: 03-processing/patrons-and-painters-chp-1/process/knowledge.md#rev-072-events-guercino-iconography-query-1665
---

## 内容

### 描述

**中文：** 1665年，圭尔奇诺收到为西西里修院创作祭坛画的题材、尺寸和人物指示后，继续追问圣母衣色、会规载体及文字、圣女德肋撒的左右位置、悬挂方式与照明。Vincenzo Ruffo刊载的书信和编辑注释另将作品委托者识别为D.a Maria Ruffo；该委托关系登记在作品卡，本事件不据此说她亲自向Guercino提出图像问题。作品可与墨西拿圣额我略堂的记录相连，后来毁于1908年；询问、创作和作品毁失仍是不同事件节点。（S1–S3）

**English:** In 1665, after receiving the subject, dimensions and principal figures for a Sicilian monastic altarpiece, Guercino asked about the Virgin's colours, the physical form and wording of the rule, Teresa's placement, the hanging and the lighting. Vincenzo Ruffo’s publication of the correspondence and editorial notes identifies D.a Maria Ruffo as the commissioner; that formal relationship is recorded on the work card and does not make her the person who asked Guercino about the iconographic details. The negotiation can be linked to the recorded altarpiece at San Gregorio in Messina, destroyed in 1908; inquiry, production and destruction remain separate events. (S1–S3)

### 事件字段

| 项目 | 内容 | 依据 |
|---|---|---|
| 名称性质 | 本项目对协商行为的描述性名称，不是档案正式题名 | S1 |
| 时间 | 1665；月日及问答轮次未见 | S1、S2 |
| 提问者 | Giovanni Francesco Barbieri，通称Guercino | S1 |
| 委托方 | D.a Maria Ruffo（修女，Don Antonio Ruffo侄女）；为圣额我略修院订画；其法人规范名未定 | S3；第一章只写西西里修院 |
| 目的地 | Messina，Chiesa di S. Gregorio；作为作品末知地点，不等于信件发收地点 | S2 |
| 已给要求 | 画幅尺寸；Madonna del Carmine与圣婴、Teresa、Joseph、John the Baptist等全身等大人物和上部天使 | S1 |
| 追问内容 | 圣母红衣蓝披风或黑会衣白披风；会规是书或卷轴及其文字；Teresa左右位置；悬挂与照明 | S1 |
| 事件结果 | Zeri记录存在1665年对应作品并记1908年毁失；尚未取得委托方逐项答复或完成日期 | S2 |

### 过程与证据边界

第一章给出的要求已经比通常合同详细，但画家仍主动要求进一步说明，故本事件可作为题材与图像志协商的个案。Zeri目录所列完整题名包含Saint Albert of Jerusalem，而第一章转述列Saint John the Baptist；这可能反映对象识别、图像描述或文献口径差异，未见作品实物，不能自行改写一方。Zeri的“1908年毁坏”说明无法以现存原作核对最后构图；目录引用Salerno 1988，本轮只核书目，未读该页。（S1–3）

## 关系与证据

### 关系记录
| 方向与关系 | 关联知识元 | 语境与证据 |
|---|---|---|
| → 参与者（`has_participant`） | [乔万尼·弗朗切斯科·巴尔比耶里（Giovanni Francesco Barbieri）](../persons/guercino.md) | Guercino 主动询问具体图像细节；时间：1665；角色：图像细节询问者；范围：只确认提出询问；证据：[来源](../../../02-sources/02-Markdown/01_CHP-1.md)；haskell-1980-rev-ed；lines 295–307; print pp. 9 |
| → 所涉对象（`has_subject`） | [圭尔奇诺《圣德肋撒从加尔默罗圣母领受会衣》（Guercino’s Saint Teresa Receiving the Habit from Our Lady of Mount Carmel）](../works/guercino-sicilian-altarpiece-1665.md) | 询问对象为西西里修道院祭坛画方案；非完成证明；时间：1665；角色：所询问的祭坛画方案；范围：图像细节方案；不证明作品完成；证据：[来源](../../../02-sources/02-Markdown/01_CHP-1.md)；haskell-1980-rev-ed；lines 295–307; print pp. 9 |
| → 采用程序（`uses_procedure`） | [题材与图像志协商（Consultation over subjects and iconography）](../procedures/iconographic-consultation.md) | 询问衣色、会规载体、人物方位和照明是具体协商行为；证据：[来源](../../../02-sources/02-Markdown/01_CHP-1.md)；haskell-1980-rev-ed；lines 295–307; print pp. 9 |

````

<a id="event-2"></a>

### 示例2：卡迪纳尔安东尼奥在纳沃纳广场组织的中世纪式骑士比武（1634）（Cardinal Antonio’s Medieval Joust in Piazza Navona (1634)）

原知识元：[04-knowledge/units/events/cardinal-antonio-medieval-joust-piazza-navona-1634.md](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/events/cardinal-antonio-medieval-joust-piazza-navona-1634.md)

原文件总行数：86；元数据行数：40；全正文字符：2,511；内容区字符：1,970；来源条目：3；现有整卡状态：`source_backed`。

阅读提示：可观察计划来访取消、比武实际举行及绘画记录分别表达；“候选定位”等是现有过程痕迹，不是事件必填内容字段。

原文件 SHA-256：`789b201627ee92aa883ac628a42a12f3cf17e6edfa5a02cbfa34d619abeda35e`

````markdown
---
title: 卡迪纳尔安东尼奥在纳沃纳广场组织的中世纪式骑士比武（1634）（Cardinal Antonio’s Medieval Joust in Piazza Navona (1634)）
name_en: Cardinal Antonio’s Medieval Joust in Piazza Navona (1634)
type: event
evidence_status: source_backed
sources:
- citation: 'Francis Haskell, *Patrons and Painters*, revised and enlarged ed. (New Haven and London: Yale University Press, 1980; this printing 2006)'
  location: 第2章，印刷页55；OCR L134
  sentence_summary: 哈斯克尔将该比武定为1634年，并指明组织者和纳沃纳广场地点。
  original_quotes:
  - source_span: lines 134
    text: the great ‘mediaeval joust’ which Cardinal Antonio organised in the Piazza Navona in 1634
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/02_CHP-2_sec_iv.md
    source_span: lines 134; print p. 55
- citation: 'Francis Haskell, *Patrons and Painters*, revised and enlarged ed. (New Haven and London: Yale University Press, 1980; this printing 2006)'
  location: 第2章，印刷页55；OCR L135–136
  sentence_summary: 正文引述安东尼奥希望令罗马青年重拾骑士精神的说法；本卡保留为哈斯克尔转述的活动理由。
  original_quotes:
  - source_span: lines 135–136
    text: which, owing to the state of the times, was ignored rather than wholly lost
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/02_CHP-2_sec_iv.md
    source_span: lines 135–136; print p. 55
- citation: 'Francis Haskell, *Patrons and Painters*, revised and enlarged ed. (New Haven and London: Yale University Press, 1980; this printing 2006)'
  location: 第2章，印刷页56；OCR L140–141
  sentence_summary: 第2章称 Sacchi 绘制纳沃纳广场比武高潮场面；作品本体与事件分别处理。
  original_quotes:
  - source_span: lines 140–141
    text: Andrea Sacchi painted the culminating moment
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/02_CHP-2_sec_iv.md
    source_span: lines 140–141; print p. 56
created: '2026-10-17'
updated: '2026-10-17'
process_ref: 03-processing/patrons-and-painters-full-book-s2/process/knowledge.md#s4-two-direct-endpoint-events-20261017
---

## 内容

### 描述

**中文：** 本事件记录哈斯克尔所述1634年卡迪纳尔安东尼奥在罗马纳沃纳广场组织的中世纪式骑士比武。原计划是迎接一位波兰亲王来访的娱乐活动；亲王取消访问后，安东尼奥仍决定举行，并以复兴青年骑士精神为由。Bentivoglio 负责安排，Andrea Sacchi 绘制了比武高潮场面。

**English:** This event records the medieval-style joust that Haskell says Cardinal Antonio organised in Rome’s Piazza Navona in 1634. It was first planned as entertainment for a visiting Polish prince; after the visit was cancelled, Antonio continued with the event, invoking the revival of chivalry among Rome’s young men. Bentivoglio arranged it, and Andrea Sacchi painted its culminating moment.

### 时间、地点与过程

**中文：**

**事件类型：** 纳沃纳广场的中世纪式骑士比武与公共庆典
- **哈斯克尔所记日期：** 1634年。
- **地点：** 罗马纳沃纳广场。
- **组织者：** 卡迪纳尔安东尼奥·巴贝里尼。
- **筹办与记录：** Bentivoglio 负责安排；Andrea Sacchi 绘制高潮场面，并为 Bentivoglio 的记述绘制插图。
- **原计划与实际举行：** 原拟作为迎接波兰亲王的娱乐；来访取消后仍举行。
- **证据边界：** 日期、目的及过程按哈斯克尔叙述登记；本卡不将作者的动机转述等同于组织者可独立核实的内心事实。

**English:**

**Event type:** Medieval-style joust and public spectacle in Piazza Navona
- **Date in Haskell:** 1634.
- **Place:** Piazza Navona, Rome.
- **Organizer:** Cardinal Antonio Barberini.
- **Arrangements and record:** Bentivoglio arranged the event; Andrea Sacchi painted its culmination and illustrated Bentivoglio’s account.
- **Original plan and event:** Planned as entertainment for a Polish prince; it went ahead after the visit was cancelled.
- **Evidence boundary:** Date, purpose, and sequence follow Haskell’s account; his reported motive is not treated as independently verified interior intent.

### 身份边界

中文：**身份边界：** 本卡记录一次比武事件，不是 Sacchi 的绘画作品、Bentivoglio 的书或巴贝里尼家族整体复兴骑士传统的抽象概念。相关人物、作品、家族与地点仍各按其候选身份审查；本次不因同一叙述建立正式关系。

English: **Identity boundary:** This card records one joust, not Sacchi’s painting, Bentivoglio’s book, or an abstract concept of the Barberini revival of chivalry. People, works, families, and the place remain separate candidate identities; no formal relation is created from their co-occurrence in this account.

**候选定位：** `cand-4767`；S3 身份组 `sg3-event-cand-4767`。

## 关系与证据

未建立正式关系。该身份组有 6 条 `relation_candidate=true` 的直接 S2 关系候选：`st-chp2-seciv-l127-137-antonio-continues-joust-to-revive-chivalry`、`st-chp2-seciv-l127-137-antonio-organizes-mediaeval-joust`、`st-chp2-seciv-l127-137-author-irony-at-clerical-society`、`st-chp2-seciv-l127-137-bentivoglio-arranges-joust`、`st-chp2-seciv-l127-137-joust-planned-for-prince-visit-cancelled`、`st-chp2-seciv-l139-152-joust-pastiche-receives-delighted-approval`。这些候选均保留待 S6 逐条审查；本次只完成 S4 身份登记，没有写入 `relations.csv`。

### 身份与外部链接

本次依据第2章事件叙述登记；未新增外部活动记录、日期核查或参会者身份验证。

````
