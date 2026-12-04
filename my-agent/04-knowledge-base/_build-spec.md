# 专题知识库构建规范 · 包豪斯与现代主义设计的全球传播（1919–1945）

> 本文件是给建卡 agent 的唯一权威规范。所有 agent 必须严格遵守，不得自行增删实体或谓词。
> 底本 schema：`../01-类型与准入.md`（15 类）、`../05-成稿格式与适配规则.md`（成稿格式）、`../08-关系.md`（关系门禁）、`../03-各类内容字段.md`（字段字典）。

## 0. 专题范围

以**包豪斯（Bauhaus, 1919–1933）**为核心节点，覆盖：
1. 前史与师承（第 17 章：德意志制造联盟、贝伦斯、穆特休斯、凡·德·维尔德）；
2. 包豪斯本体（第 21 章：魏玛—德绍—柏林三阶段、人物、观念、作品、事件、出版物）；
3. 苏联平行（第 20 章：呼捷玛斯 Vkhutemas、构成主义、罗德琴科、塔特林）；
4. 流亡与北美接收（第 28 章：黑山学院、新包豪斯芝加哥、克兰布鲁克、MoMA）；
5. 欧洲扩散（第 22/23/26 章：法国柯布西耶、英国 Isokon、斯堪的纳维亚功能主义）。

**硬边界**：只收「有名字且有实质陈述」的对象；纯战争/政治与设计无关的内容不收；不做道德评判，只做中性学术陈述。

## 1. 成稿格式（每张卡严格照此）

每张卡一个 Markdown 文件，路径 `units/<类型复数>/<slug>.md`。类型复数映射见 §3。

```markdown
---
title: <中文规范名（English name）>
name_en: <English name>
type: <15 类之一>
sub_type: <受控子类，无则留空>
aliases: [<异名1, 异名2>]
sources:
  - citation: <来源章节书目信息>
    location: <章/行段，如 第21章 L107–L168>
    doc_id: <ch21 / ch17 / ch20 / ch28 / ch22 / ch23 / ch26>
created: 2026-12-04
updated: 2026-12-04
status: active
conflicts:
links:
location: <粗粒度所在地，无则留空>
---

## 描述

**中文：** <一两句：对象定义 + 在本专题中的角色。>
**English:** <一句话对应。>

## 知识主体

<按 §2 各类型字段，一条一行，每条句末带 [S序号，L行号] 证据；无支撑的字段不写>

## 来源语境

<本来源的语境、条件、例外；可略。>

## 关系

<按宾语类型分组，每条一行：谓词：[对方卡标题](../units/<类型复数>/<slug>.md)。[S序号，L行号]>
```

**证据标注规则（铁律）**：
- 证据格式 `[S1，L111]`：`S1` 指 frontmatter `sources` 列表里第 1 条来源，`L111` 指该来源（对应 `02-sources/` 章节文件）的行号。
- **行号必须逐字核对源文件**，不得凭笔记猜。笔记里的行号只作索引参考，写卡前必须回到 `02-sources/` 源文件确认该行确实有对应陈述。
- 引文逐字；OCR 明显错乱处标注「原文疑 OCR 错乱」但不臆改。
- 拿不准的事实写「未核 / 未载」，**绝不编造日期、生卒、数字、关系**。

## 2. 各类型「知识主体」字段要点（精简版）

- **person 人物**：身份标签（设计师/建筑师/平面设计师/教育者，附时期）；生卒（有据才写）；教育/师承；职业履历（任职、迁居）；主要贡献；代表作品（链接作品卡）；关联机构（任职/创立/就读）。
- **institution 机构**：基本信息（性质+成立/终止时间）；地点（迁址）；创设与组织（创设者、前身、继承机构）；负责人/成员；活动沿革。
- **culture 文化**：性质与弥散范围；特征实践/形制；构成术语/观念（链接）；代表人物/作品/机构。
- **concept 观念**：内涵主张；构成术语；语境；演变；代表人物/机构。
- **term 术语**：定义；适用范围/边界；历史用法；概念辨析；来源实例。
- **work 作品**：类型/材质；创作者；创作时间；版本与批量（工业产品写型号/量产）；设计特征。
- **building 建筑**：类型/用途；建造时间；营建参与者（设计师）；风格/设计特征。
- **event 事件**：性质+起止时间+地点；参与者；背景缘起；经过；结果与后续。
- **publication 出版物**：出版身份；责任者（作者/编者）；出版项（出版者/年）；核心主张；影响。
- **place 地点**：性质；分期归属；历史角色（设计中心等）。

## 3. 关系谓词表（唯一合法谓词，不得使用表外谓词）

| 谓词 | 中文 | domain → range | 说明/示例 |
|---|---|---|---|
| `trained_by` | 师从 | person → person | 学生→教师。Albers 师从 Itten |
| `influenced` | 影响 | person → person / concept / culture | 直接影响。凡·杜斯堡 影响 包豪斯方向 |
| `collaborated_with` | 合作 | person → person | 双向合作 |
| `founder_of` | 创立 | person → institution | 格罗皮乌斯 创立 包豪斯 |
| `directed` | 主持/领导 | person → institution | 格罗皮乌斯 主持 包豪斯 |
| `taught_at` | 任教于 | person → institution | 克利 任教于 包豪斯 |
| `studied_at` | 就读于 | person → institution | 布兰德 就读于 包豪斯 |
| `member_of` | 任职/隶属 | person → institution | 穆特休斯 任职于 制造联盟 |
| `evolved_from` | 演变自/继承自 | institution → institution 或 concept → concept | 新包豪斯芝加哥 继承自 包豪斯 |
| `successor_of` | 继任 | person → person | 迈耶 继任 格罗皮乌斯 |
| `parallel_to` | 平行对照 | institution → institution | 呼捷玛斯 平行对照 包豪斯 |
| `proposed` | 提出 | person → concept / term | 奇肖尔德 提出 新版式 |
| `elaborated` | 阐释/发展 | person → concept / term | 格罗皮乌斯 阐释 艺术与技术结合 |
| `creator_of` | 创作者 | person → work / building | 布劳耶 创作 瓦西里椅 |
| `author_of` | 著/编 | person → publication | 奇肖尔德 著 《新版式》 |
| `manufactured_by` | 制造 | work → institution | （有据才用） |
| `published_by` | 出版 | publication → institution | 《风格》 出版于 … |
| `participated_in` | 参与 | person → event | 格罗皮乌斯 参与 魏森霍夫展 |
| `organized_by` | 举办/策展 | event → person / institution | 1932 国际风格展 举办于 MoMA |
| `exhibited_in` | 展出 | work → event | 巴塞罗那椅 展出 魏森霍夫展 |
| `criticized` | 批评/压制 | person / institution → concept / work / institution | 纳粹 批评 国际现代主义 |
| `located_in` | 位于 | institution / building → place | 包豪斯 位于 魏玛（后德绍、柏林） |

**门禁**：只许用上表谓词；`related_to`、`associated_with` 等泛关联一律禁止；domain/range 不符的边不建。

## 4. 实体总清单与归属（每个 agent 只建自己名下实体）

> slug 即文件名；title 用「中文（English）」；type 已定，不得改。未列出的对象不建卡。

### Agent A — 包豪斯核心·人物与机构（读 02-sources 第17章、第21章、第28章）

人物（type: person，均 sub_type 空）：
- walter-gropius 沃尔特·格罗皮乌斯（Walter Gropius）
- hannes-meyer 汉内斯·迈耶（Hannes Meyer）
- mies-van-der-rohe 米斯·凡·德·罗（Mies van der Rohe）
- johannes-itten 约翰内斯·伊顿（Johannes Itten）
- laszlo-moholy-nagy 拉兹洛·莫霍利-纳吉（László Moholy-Nagy）
- josef-albers 约瑟夫·阿尔伯斯（Josef Albers）
- marcel-breuer 马塞尔·布劳耶（Marcel Breuer）
- herbert-bayer 赫伯特·拜尔（Herbert Bayer）
- wassily-kandinsky 瓦西里·康定斯基（Wassily Kandinsky）
- paul-klee 保罗·克利（Paul Klee）
- lyonel-feininger 里奥奈尔·费宁格（Lyonel Feininger）
- oskar-schlemmer 奥斯卡·施莱默（Oskar Schlemmer）
- marianne-brandt 玛丽安·布兰德（Marianne Brandt）
- wilhelm-wagenfeld 威廉·瓦根费尔德（Wilhelm Wagenfeld）
- gunta-stolzl 根塔·斯托尔策（Gunta Stötzl）
- lucia-moholy 露西娅·莫霍利（Lucia Moholy）
- jan-tschichold 扬·奇肖尔德（Jan Tschichold）
- theo-van-doesburg 西奥·凡·杜斯堡（Theo van Doesburg）
- el-lissitzky 埃尔·利西茨基（El Lissitzky）
- hermann-muthesius 赫尔曼·穆特休斯（Hermann Muthesius）
- henry-van-de-velde 亨利·凡·德·维尔德（Henry van de Velde）
- peter-behrens 彼得·贝伦斯（Peter Behrens）
- bruno-taut 布鲁诺·陶特（Bruno Taut）

机构（type: institution）：
- bauhaus 包豪斯（Bauhaus）sub_type: school
- deutscher-werkbund 德意志制造联盟（Deutscher Werkbund）sub_type: society
- aeg 德国通用电气公司（AEG）sub_type: firm
- arbeitsrat-fur-kunst 艺术委员会（Arbeitsrat für Kunst）sub_type: society
- novembergruppe 十一月学社（Novembergruppe）sub_type: society

### Agent B — 包豪斯本体·观念/术语/作品/建筑/事件/出版物/地点（读 02-sources 第21章）

观念（type: concept）：
- functionalism 功能主义（Functionalism）
- art-and-technology-unity 艺术与技术的结合
- socialist-cathedral 社会主义大教堂（包豪斯宣言理想）
- standardization-debate 标准化之争
- die-neue-typographie-concept 新版式（观念）（The New Typography）
- neue-sachlichkeit 新写实主义（Neue Sachlichkeit）

术语（type: term）：
- standardization 标准化
- din 德国工业标准（DIN）
- sans-serif 无衬线字体
- cantilever-chair 悬臂椅
- montage 蒙太奇
- rationalization 合理化
- fraktur 德国黑体字母（Fraktur）
- vorkurs 基础课程（Vorkurs）

作品（type: work）：
- wassily-chair 瓦西里椅（Wassily Chair）
- mt8-lamp MT8台灯（Wagenfeld Lamp）
- barcelona-chair 巴塞罗那椅（Barcelona Chair）

建筑（type: building）：
- bauhaus-dessau-building 德绍包豪斯校舍
- haus-am-horn 霍恩街住宅（Haus am Horn）
- barcelona-pavilion 巴塞罗那德国馆

事件（type: event）：
- bauhaus-founding 包豪斯成立（1919）
- bauhaus-exhibition-1923 1923年包豪斯展
- bauhaus-move-to-dessau 包豪斯迁德绍（1925）
- weissenhof-exhibition 魏森霍夫国际建筑展（1927）
- bauhaus-closure 包豪斯关闭（1933）

出版物（type: publication）：
- bauhaus-manifesto 包豪斯宣言（Bauhaus Manifesto, 1919）
- die-neue-typographie-book 《新版式》（Die Neue Typographie, 1928）
- bauhausbucher 包豪斯丛书（Bauhausbücher）
- de-stijl-journal 《风格》（De Stijl, 期刊）
- gebrauchsgraphik 《国际广告艺术》（Gebrauchsgraphik）

地点（type: place）：
- weimar 魏玛（Weimar）
- dessau 德绍（Dessau）
- berlin 柏林（Berlin）

### Agent C — 苏联平行（读 02-sources 第20章）

人物（person）：
- alexander-rodchenko 亚历山大·罗德琴科（Alexander Rodchenko）
- vladimir-tatlin 弗拉基米尔·塔特林（Vladimir Tatlin）
- kazimir-malevich 卡西米尔·马列维奇（Kazimir Malevich）
- varvara-stepanova 瓦尔瓦拉·斯捷潘诺娃（Varvara Stepanova）

机构（institution）：
- vkhutemas 莫斯科高等艺术暨技术学院（Vkhutemas）sub_type: school

文化（culture）：
- constructivism 构成主义（Constructivism）
- suprematism 至上主义（Suprematism）

观念（concept）：
- production-art 生产艺术（Production Art）

作品（work）：
- third-international-monument 第三国际纪念塔（Tatlin's Tower）
- black-square 《黑方块》（Black Square）

地点（place）：
- moscow 莫斯科（Moscow）

### Agent D — 流亡与北美接收（读 02-sources 第28章）

人物（person）：
- anni-albers 安妮·阿尔伯斯（Anni Albers）
- philip-johnson 菲利普·约翰逊（Philip Johnson）
- alfred-h-barr 小阿尔弗雷德·H·巴尔（Alfred H. Barr Jr.）

机构（institution）：
- black-mountain-college 黑山学院（Black Mountain College）sub_type: school
- new-bauhaus-chicago 新包豪斯/芝加哥设计学校（New Bauhaus / Institute of Design）sub_type: school
- cranbrook-academy 克兰布鲁克学院（Cranbrook Academy of Art）sub_type: school
- moma 现代艺术博物馆（MoMA）sub_type: museum

事件（event）：
- moma-international-style-1932 1932年MoMA国际风格展
- moma-bauhaus-1938 1938年MoMA包豪斯展

地点（place）：
- chicago 芝加哥（Chicago）

### Agent E — 欧洲扩散（读 02-sources 第22章、第23章、第26章；先读对应 03-processing 通读笔记定实体）

人物（person）：
- le-corbusier 勒·柯布西耶（Le Corbusier）

机构（institution）：
- isokon 伊索康（Isokon）

观念（concept）：
- international-style 国际主义风格（International Style）

文化（culture）：
- scandinavian-modern 斯堪的纳维亚现代（Scandinavian Modern）

> Agent E 的实体是「建议清单」：读源文件后，若某实体在源里无实质陈述（只有名字、无断言），则不建卡，并在提交时说明。反之，若源里出现「包豪斯/现代主义传播」高度相关、且本清单遗漏的对象，可自行判断建卡，但**必须**用 §3 谓词表内谓词、并保证类型正确，且在提交清单里显式列出新增实体。

## 5. 骨架关系（每个 agent 必须覆盖的底线关系，行号以源文件为准）

- Agent A：`behrens trained_by gropius`（若源确证格罗皮乌斯曾任职贝伦斯事务所）；`gropius founder_of bauhaus`；`gropius directed bauhaus`；`meyer successor_of gropius`；`mies successor_of meyer`；`itten taught_at bauhaus`；`moholy-nagy taught_at bauhaus`；`klee/kandinsky/feininger/schlemmer taught_at bauhaus`；`albers studied_at bauhaus`；`albers taught_at bauhaus`；`breuer studied_at bauhaus`；`bayer studied_at bauhaus`；`brandt studied_at bauhaus`；`wagenfeld studied_at bauhaus`；`stolzl directed bauhaus`（纺织工作坊，若源确证）；`van-doesburg influenced bauhaus`；`lissitzky influenced bauhaus`；`muthesius member_of werkbund`；`van-de-velde member_of werkbund`；`behrens member_of werkbund`；`van-de-velde evolved_from`（魏玛工艺美校→包豪斯，若源确证，此边 institution→institution 由 bauhaus 卡写）。
- Agent B：`gropius proposed art-and-technology-unity`；`gropius proposed socialist-cathedral`；`tschichold proposed die-neue-typographie-concept`；`tschichold author_of die-neue-typographie-book`；`breuer creator_of wassily-chair`；`wagenfeld creator_of mt8-lamp`；`mies creator_of barcelona-chair`；`mies creator_of barcelona-pavilion`；`gropius creator_of bauhaus-dessau-building`；`bauhaus-move-to-dessau located_in dessau`；`bauhaus-founding located_in weimar`；`weissenhof-exhibition exhibited_in barcelona-chair`（若源确证）；`bauhaus-closure criticized bauhaus`（纳粹关闭，写进事件卡）。
- Agent C：`rodchenko taught_at vkhutemas`；`rodchenko proposed production-art`（若源确证）；`tatlin creator_of third-international-monument`；`malevich proposed suprematism`；`vkhutemas parallel_to bauhaus`；`constructivism influenced bauhaus`（由 lissitzky/构成主义边体现，也可在 constructivism 卡写 influenced）。
- Agent D：`josef-albers taught_at black-mountain-college`（此边由 black-mountain-college 卡写，指向 Agent A 建的 albers 卡）；`anni-albers taught_at black-mountain-college`；`moholy-nagy founder_of new-bauhaus-chicago`；`new-bauhaus-chicago evolved_from bauhaus`；`moma organized_by moma-international-style-1932`；`philip-johnson organized_by moma-international-style-1932`（若源确证）；`moma organized_by moma-bauhaus-1938`；`gropius taught_at harvard`（仅当源确证哈佛，否则略）。
- Agent E：`le-corbusier proposed international-style`（若源确证，否则由 MoMA/约翰逊边体现）；`gropius collaborated_with isokon`（英国流亡期，若源确证）。

## 6. 提交物（每个 agent 完成后必须产出）

1. 每张卡一个 `.md`，写入 `d:\知识库\my-agent\04-knowledge-base\units\<类型复数>\<slug>.md`。
2. 一个关系清单 `d:\知识库\my-agent\04-knowledge-base\units\_relations-<agent代号>.txt`，每行一条：
   `subject-slug | predicate | object-slug | S序号:L行号`
   （只列你写进卡里的边；跨 agent 的边也要列，object 用对方 slug。）
3. 在最终回复里报告：建成卡数、关系条数、未能确证的骨架关系（附原因）、OCR/译名问题。

类型复数映射：person→persons；institution→institutions；culture→cultures；concept→concepts；term→terms；work→works；building→buildings；event→events；publication→publications；place→places。
