# 人物 `person` — 写作模式与示例

## 对象边界与目录

| 项目 | 值 |
|---|---|
| 登记数 | 1,262 |
| 固定目录 | `04-knowledge/units/persons/` |
| 对象边界 | 具体人物；亲缘、师承、职务和称号分别表达 |

## 写作字段（独立字段／条目）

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

## 边界说明

父母存在生物亲缘、收养或继亲等不同性质时分别说明，不能强制压成唯一无条件父／母。称谓不能推定性别或亲缘；师承、同事、赞助不放入亲缘。历史画家不硬套现代学位。Principe 等机构职务记录在任职条目，不自动当贵族头衔；国籍、文化归属与出生地不是同一属性，多值按时期及来源保留。

人物作品清单必须标明本次覆盖来源和范围。已在采用来源中具名、可独立识别并作为创作、委托、安置、存放或所有权事实端点的作品，应链接已有 work KU，或回 ingest 建立对应 work KU；版本、委托对象、方案、复制品和存世实物须分别判断。暂不能消歧的名称保留为待决端点，不把少量代表作或组合题名写成完整作品清单。

---

## 人物 `person`

<a id="person-1"></a>

### 示例1：弗朗西斯·詹姆斯·赫伯特·哈斯克尔（Francis James Herbert Haskell）

原知识元：[04-knowledge/units/persons/francis-haskell.md](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/persons/francis-haskell.md)

原文件总行数：521；元数据行数：428；全正文字符：9,787；内容区字符：1,153；来源条目：8；现有整卡状态：`source_backed`。

阅读提示：可观察规范名、亲缘、教育与研究记录；521行中428行为元数据，内容区仅约1,153字符。它不能说明人物履历已经充分展开；旧 relations 仅兼容。

原文件 SHA-256：`3a52427620dfe308b0a25068c1a4a0d00144582f2ffbccc4ac2e4abe4930d836`

````markdown
---
title: 弗朗西斯·詹姆斯·赫伯特·哈斯克尔（Francis James Herbert Haskell）
name_en: Francis James Herbert Haskell
type: person
evidence_status: source_backed
sources:
- citation: Francis Haskell, Patrons and Painters, revised and enlarged edition (Yale University Press, 1980; this
    printing 2006).
  location: 章前：书名与版权页；未编号；PDF 1–2；OCR L3–29
  sentence_summary: 本书作者；编目姓名Haskell, Francis，1928–2000。
  original_quotes:
  - source_span: lines 3–29
    text: 'PATRONS AND

      PAINTERS

      -SEGALS SSL—

      A Study in the Relations

      Between Italian Art and Society in the Age of the Baroque

      REVISED AND ENLARGED EDITION

      FRANCIS HASKELL

      YALE UNIVERSITY PRESS

      NEW HAVEN AND LONDON

      1980


      [Page 2]

      For Larissa and my friends in Italy

      Copyright © 1980 by Yale University.

      This Printing 2006

      All rights reserved. This book may not be reproduced, in whole or in part, in any form (beyond that copying
      permitted by Sections 107 and 108 of the U.S. Copyright Law and except by reviewers for the public press),
      without written permission from the publishers.

      Printed in China

      Library of Congress Cataloging in Publication Data

      Haskell, Francis, 1928-2000

      Patrons and painters.

      Bibliography: p.

      Includes index.

      I. Art, Italian. 2. Art, Baroque—Italy.

      3. Art patrons. 4. Art and society. I. Title.

      N6916.H37 1980 709.45 80-5213

      ISBN 0-300-02537-8

      ISBN 0-300-02540-8 (pbk.)'
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_01_Title_Copyright.md
    source_span: lines 3–29; 章前：书名与版权页；未编号；PDF 1–2
- citation: Charles Hope, Francis James Herbert Haskell, 1928–2000, Proceedings of the British Academy 115 (2002),
    pp.227–242. https://www.thebritishacademy.ac.uk/documents/366/115p227.pdf. Accessed 2026-09-14.
  location: 实际读取PDF2–3、7–8、10、15–17；本轮采用印刷pp.227–228、232–233、242
  sentence_summary: 全名Francis James Herbert Haskell，1928-04-07生于伦敦，2000-01-18去世；1948年入King’s College，1951年Pevsner同意指导研究，1962年由Bettagno介绍认识Larissa
    Salmina，1965年结婚；Larissa时任Hermitage威尼斯素描策展人。非整篇全文阅读。
- citation: Francis Haskell, Patrons and Painters, revised and enlarged edition (Yale University Press, 1980; this
    printing 2006).
  location: 章前：第一版序言；印刷页ix；PDF 7；OCR L21–22
  sentence_summary: 作者致谢的研究图书馆，位于伦敦。
  original_quotes:
  - source_span: lines 21–22
    text: 'All the libraries and archives which are referred to on a later page have received me with great kindness,
      and to these I would like to add especially the library of the

      Warburg Institute in London where I have always received so much encouragement and advice from everyone concerned
      with that great organisation. I am also deeply indebted to the Provost and Fellows of my own College who have
      made it possible for me to undertake and continue this book over a very much longer period than they originally
      bargained for. Mr A. N. L. Munby, the librarian, has solved countless problems for me and Mr G. H. W. Rylands
      has read much of the typescript and the whole book in proof and made many suggestions and corrections. I would
      like, too, to thank Mrs Elizabeth Oma for the trouble she took in compiling a full and necessarily rather
      complicated Index; and Messrs T. and A. Constable Ltd., the printers of the book, for their great care in
      setting and checking my text.'
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_03_Preface_1st_Ed.md
    source_span: lines 21–22; 章前：第一版序言；印刷页ix；PDF 7
- citation: Francis Haskell, Patrons and Painters, revised and enlarged edition (Yale University Press, 1980; this
    printing 2006).
  location: 章前：第一版序言；印刷页ix；PDF 7；OCR L23–23
  sentence_summary: 哈斯克尔在威尼斯进行研究所使用的图书馆。
  original_quotes:
  - source_span: lines 23–23
    text: I have benefited from conversations with so many people that it is impossible to thank them all and I
      apologise to all who have been inadvertently omitted. In Italy I would like to single out especially Dr Terisio
      Pignatti, who has given me such marvellous facilities for working in the Correr Library in Venice, Dr Alessandro
      Bettagno,
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_03_Preface_1st_Ed.md
    source_span: lines 23–23; 章前：第一版序言；印刷页ix；PDF 7
- citation: Francis Haskell, Patrons and Painters, revised and enlarged edition (Yale University Press, 1980; this
    printing 2006).
  location: 章前：第一版序言；印刷页ix；PDF 7；OCR L24–24
  sentence_summary: 与哈斯克尔讨论书中研究。
  original_quotes:
  - source_span: lines 24–24
    text: Dr Gianfranco Torcellan, Professors Franco Venturi and Gaetano Cozzi, and—above all—Professor Alessandro,Marabottini
      Marabotti, in whose company I have seen so many of the works discussed and whose repeated hospitality has
      made the writing of this book such a pleasure. In England I am especially grateful to Professor Ellis Waterhouse,
      Mr Denis Mahon and Mr Peter Calvocoressi, all of whom have read the typescript and greatly improved it, to
      Professor Nikolaus Pevsner, who first interested me in the subject of art patronage, and to Sir Anthony Blunt
      and Mr Michael Levey, with whom I have had so many stimulating discussions. But my greatest debt of all is
      to
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_03_Preface_1st_Ed.md
    source_span: lines 24–24; 章前：第一版序言；印刷页ix；PDF 7
- citation: Francis Haskell, Patrons and Painters, revised and enlarged edition (Yale University Press, 1980; this
    printing 2006).
  location: 章前：第一版序言；印刷页ix；PDF 7；OCR L22–22
  sentence_summary: 图书馆员，为哈斯克尔解决了许多研究问题。
  original_quotes:
  - source_span: lines 22–22
    text: Warburg Institute in London where I have always received so much encouragement and advice from everyone
      concerned with that great organisation. I am also deeply indebted to the Provost and Fellows of my own College
      who have made it possible for me to undertake and continue this book over a very much longer period than they
      originally bargained for. Mr A. N. L. Munby, the librarian, has solved countless problems for me and Mr G.
      H. W. Rylands has read much of the typescript and the whole book in proof and made many suggestions and corrections.
      I would like, too, to thank Mrs Elizabeth Oma for the trouble she took in compiling a full and necessarily
      rather complicated Index; and Messrs T. and A. Constable Ltd., the printers of the book, for their great care
      in setting and checking my text.
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_03_Preface_1st_Ed.md
    source_span: lines 22–22; 章前：第一版序言；印刷页ix；PDF 7
- citation: Francis Haskell, Patrons and Painters, revised and enlarged edition (Yale University Press, 1980; this
    printing 2006).
  location: 章前：第一版序言；印刷页ix；PDF 7；OCR L23–24
  sentence_summary: 哈斯克尔在意大利特别致谢的讨论和帮助者之一。
  original_quotes:
  - source_span: lines 23–24
    text: 'I have benefited from conversations with so many people that it is impossible to thank them all and I
      apologise to all who have been inadvertently omitted. In Italy I would like to single out especially Dr Terisio
      Pignatti, who has given me such marvellous facilities for working in the Correr Library in Venice, Dr Alessandro
      Bettagno,

      Dr Gianfranco Torcellan, Professors Franco Venturi and Gaetano Cozzi, and—above all—Professor Alessandro,Marabottini
      Marabotti, in whose company I have seen so many of the works discussed and whose repeated hospitality has
      made the writing of this book such a pleasure. In England I am especially grateful to Professor Ellis Waterhouse,
      Mr Denis Mahon and Mr Peter Calvocoressi, all of whom have read the typescript and greatly improved it, to
      Professor Nikolaus Pevsner, who first interested me in the subject of art patronage, and to Sir Anthony Blunt
      and Mr Michael Levey, with whom I have had so many stimulating discussions. But my greatest debt of all is
      to'
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_03_Preface_1st_Ed.md
    source_span: lines 23–24; 章前：第一版序言；印刷页ix；PDF 7
- citation: Francis Haskell, Patrons and Painters, revised and enlarged edition (Yale University Press, 1980; this
    printing 2006).
  location: 章前：第二版序言；印刷页vi；PDF 4；OCR L14–15
  sentence_summary: Tim Munby与Ben Nicolson为作者亲近朋友和咨询者，写序时已去世。
  original_quotes:
  - source_span: lines 14–15
    text: 'One special cause of sadness has marred my satisfaction in preparing this new edition: the deaths of
      Tim Munby and Ben Nicolson, two very close friends to whom

      I turned so often for advice when writing this book, and the lack of whose assistance will certainly make
      itself felt in the present version.'
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_02_Preface_2nd_Ed.md
    source_span: lines 14–15; 章前：第二版序言；印刷页vi；PDF 4
created: '2026-09-14'
updated: '2026-09-15'
process_ref: 03-processing/patrons-and-painters-front-matter/process/knowledge.md#机构沿革出版责任与研究支持定稿
relations:
- relation_type: supported_by
  target: institutions/warburg-institute-library.md
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_03_Preface_1st_Ed.md
    source_span: lines 21–22; 章前：第一版序言；印刷页ix；PDF 7
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  scope: 第一版序言对图书馆及机构相关人员的集体致谢；不虚构具体顾问
  role: 研究使用、鼓励与建议
- relation_type: supported_by
  target: persons/terisio-pignatti.md
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_03_Preface_1st_Ed.md
    source_span: lines 23–23; 章前：第一版序言；印刷页ix；PDF 7
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  scope: 在威尼斯科雷尔图书馆研究时获得的便利；不据此推定Pignatti当时任职
  role: 提供研究便利
- relation_type: supported_by
  target: persons/anthony-blunt.md
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_03_Preface_1st_Ed.md
    source_span: lines 24–24; 章前：第一版序言；印刷页ix；PDF 7
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  scope: 第一版序言明确的研究讨论；不推定师承或共同著作
  role: 研究讨论
- relation_type: supported_by
  target: persons/a-n-l-munby.md
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_03_Preface_1st_Ed.md
    source_span: lines 22–22; 章前：第一版序言；印刷页ix；PDF 7
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  scope: 第一版序言点名致谢；不外推共同著作、任职或资助合同
  role: 解决研究问题
- relation_type: supported_by
  target: persons/alessandro-bettagno.md
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_03_Preface_1st_Ed.md
    source_span: lines 23–24; 章前：第一版序言；印刷页ix；PDF 7
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  scope: 第一版序言点名致谢；不外推共同著作、任职或资助合同
  role: 研究讨论与帮助
- relation_type: supported_by
  target: persons/gianfranco-torcellan.md
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_03_Preface_1st_Ed.md
    source_span: lines 23–24; 章前：第一版序言；印刷页ix；PDF 7
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  scope: 第一版序言点名致谢；不外推共同著作、任职或资助合同
  role: 研究讨论与帮助
- relation_type: supported_by
  target: persons/franco-venturi.md
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_03_Preface_1st_Ed.md
    source_span: lines 23–24; 章前：第一版序言；印刷页ix；PDF 7
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  scope: 第一版序言点名致谢；不外推共同著作、任职或资助合同
  role: 研究讨论与帮助
- relation_type: supported_by
  target: persons/gaetano-cozzi.md
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_03_Preface_1st_Ed.md
    source_span: lines 23–24; 章前：第一版序言；印刷页ix；PDF 7
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  scope: 第一版序言点名致谢；不外推共同著作、任职或资助合同
  role: 研究讨论与帮助
- relation_type: supported_by
  target: persons/alessandro-marabottini-marabotti.md
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_03_Preface_1st_Ed.md
    source_span: lines 24–24; 章前：第一版序言；印刷页ix；PDF 7
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  scope: 第一版序言点名致谢；不外推共同著作、任职或资助合同
  role: 陪同观看作品与多次款待
- relation_type: supported_by
  target: persons/michael-levey.md
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_03_Preface_1st_Ed.md
    source_span: lines 24–24; 章前：第一版序言；印刷页ix；PDF 7
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  scope: 第一版序言点名致谢；不外推共同著作、任职或资助合同
  role: 启发性的研究讨论
- relation_type: influenced_by
  target: persons/nikolaus-pevsner.md
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_03_Preface_1st_Ed.md
    source_span: lines 24–24; 章前：第一版序言；印刷页ix；PDF 7
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  scope: 只指最初引发对艺术赞助研究的兴趣，不代替具体师承
  role: 研究兴趣启发
- relation_type: friend_of
  target: persons/a-n-l-munby.md
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_02_Preface_2nd_Ed.md
    source_span: lines 14–15; 章前：第二版序言；印刷页vi；PDF 4
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  scope: 第二版序言明确very close friends，写序时两人已故
  role: 亲近朋友
  time: 1979年序言回顾
- relation_type: advised_by
  target: persons/a-n-l-munby.md
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_02_Preface_2nd_Ed.md
    source_span: lines 14–15; 章前：第二版序言；印刷页vi；PDF 4
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  scope: 第二版序言称写作时经常求教，不指定未载的具体建议
  role: 写作咨询
  time: 写作期间
- relation_type: friend_of
  target: persons/benedict-nicolson.md
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_02_Preface_2nd_Ed.md
    source_span: lines 14–15; 章前：第二版序言；印刷页vi；PDF 4
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  scope: 第二版序言明确very close friends，写序时两人已故
  role: 亲近朋友
  time: 1979年序言回顾
- relation_type: advised_by
  target: persons/benedict-nicolson.md
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_02_Preface_2nd_Ed.md
    source_span: lines 14–15; 章前：第二版序言；印刷页vi；PDF 4
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  scope: 第二版序言称写作时经常求教，不指定未载的具体建议
  role: 写作咨询
  time: 写作期间
- relation_type: trained_by
  target: persons/nikolaus-pevsner.md
  evidence_ref:
    doc_id: persons-francis-haskell
    source_file: https://www.thebritishacademy.ac.uk/documents/366/115p227.pdf
    source_span: 印刷p.228，Pevsner agreed to act as supervisor
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  scope: 1951年为学院Fellowship论文寻求研究指导；不称为博士导师
  role: 研究指导
  time: 1951年同意指导
- relation_type: spouse_of
  target: persons/larissa-dedicatee.md
  evidence_ref:
    doc_id: persons-francis-haskell
    source_file: https://www.thebritishacademy.ac.uk/documents/366/115p227.pdf
    source_span: 印刷p.232
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  scope: 1965年获准结婚；不由1962相识倒推婚姻
  role: 配偶
  time: 1965年结婚
- relation_type: introduced_by
  target: persons/alessandro-bettagno.md
  evidence_ref:
    doc_id: persons-francis-haskell
    source_file: https://www.thebritishacademy.ac.uk/documents/366/115p227.pdf
    source_span: 印刷p.232
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  scope: 1962年在威尼斯介绍认识Larissa Salmina；非引介进入职务
  role: 相识介绍人
  time: '1962'
- relation_type: friend_of
  target: persons/alessandro-bettagno.md
  evidence_ref:
    doc_id: persons-francis-haskell
    source_file: https://www.thebritishacademy.ac.uk/documents/366/115p227.pdf
    source_span: 印刷p.232
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  scope: 传记明称Francis’s friend Alessandro Bettagno
  role: 朋友
  time: 1962年相识段
- relation_type: located_at
  target: places/london.md
  evidence_ref:
    doc_id: persons-francis-haskell
    source_file: https://www.thebritishacademy.ac.uk/documents/366/115p227.pdf
    source_span: 印刷p.227
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  scope: 出生地
  role: 出生
  time: '1928-04-07'
- relation_type: educated_at
  target: institutions/kings-college-cambridge.md
  evidence_ref:
    doc_id: persons-francis-haskell
    source_file: https://www.thebritishacademy.ac.uk/documents/366/115p227.pdf
    source_span: 实际读取PDF2–3、7–8、10、15–17；本轮采用印刷pp.227–228、232–233、242
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  scope: 就读机构；不混为受雇、组织院士或个人师承
  role: 本科：前两年历史，末年英语
  time: 1948年入学
---


## 内容

### 描述

**中文：** 艺术史学家、《赞助人与画家》的作者，研究曾受尼古拉斯·佩夫斯纳指导。

**English:** An art historian and the author of Patrons and Painters, whose research was supervised by Nikolaus Pevsner.

### 名称

| 字段 | 值 | 证据 |
|---|---|---|
| 惯用名 | Francis Haskell | S1 |
| 中文名性质 | 项目工作译名 | 项目命名 |
| 全名 | Francis James Herbert Haskell／弗朗西斯·詹姆斯·赫伯特·哈斯克尔 | S2，p.227 |

### 作品与活动记录

| 字段 | 值 | 证据 |
|---|---|---|
| 出生日期 | 1928-04-07 | S2，p.227；S1载1928 |
| 死亡日期 | 2000-01-18 | S2，p.242；S1载2000 |
| 著述 | [赞助人与画家](../archives/patrons-and-painters.md) | S1 |

### 基本信息

| 字段 | 值 | 证据 |
|---|---|---|
| 身份 | 艺术史学家／Art historian | S2 |
| 出生地 | [伦敦](../places/london.md) | S2，p.227 |

### 教育与研究

| 字段 | 值 | 证据 |
|---|---|---|
| 1948年入学 | [剑桥大学国王学院](../institutions/kings-college-cambridge.md) | S2，p.228 |
| 本科前两年专业 | 历史／History | S2，p.228 |
| 本科末年专业 | 英语／English | S2，p.228 |
| 1951年研究指导者 | [尼古拉斯·佩夫斯纳](nikolaus-pevsner.md) | S2，p.228 |

### 亲缘

| 字段 | 值 | 证据 |
|---|---|---|
| 配偶 | [拉里萨·萨尔米娜](larissa-dedicatee.md)；1965年结婚 | S2，p.232 |

### 本书相关交往

| 字段 | 值 | 证据 |
|---|---|---|
| 1962年介绍相识 | [亚历山德罗·贝塔尼奥](alessandro-bettagno.md)介绍其认识[拉里萨·萨尔米娜](larissa-dedicatee.md) | S2，p.232 |

## 关系与证据

### 身份与外部链接

[British Academy传记pp.227–242](https://www.thebritishacademy.ac.uk/documents/366/115p227.pdf)（S2，全名、研究指导及婚姻；本轮实际页段见来源元数据）。

### 关系记录
| 方向与关系 | 关联知识元 | 语境与证据 |
|---|---|---|
| → supported_by（`supported_by`） | [瓦尔堡研究院图书馆（Library of the Warburg Institute）](../institutions/warburg-institute-library.md) | 角色：研究使用、鼓励与建议；范围：第一版序言对图书馆及机构相关人员的集体致谢；不虚构具体顾问；证据：[来源](../../../02-sources/02-Markdown/00_03_Preface_1st_Ed.md)；haskell-1980-rev-ed；lines 21–22; 章前：第一版序言；印刷页ix；PDF 7 |
| → supported_by（`supported_by`） | [泰里西奥·皮尼亚蒂（Terisio Pignatti）](terisio-pignatti.md) | 角色：提供研究便利；范围：在威尼斯科雷尔图书馆研究时获得的便利；不据此推定Pignatti当时任职；证据：[来源](../../../02-sources/02-Markdown/00_03_Preface_1st_Ed.md)；haskell-1980-rev-ed；lines 23–23; 章前：第一版序言；印刷页ix；PDF 7 |
| → supported_by（`supported_by`） | [安东尼·弗雷德里克·布伦特（Anthony Frederick Blunt）](anthony-blunt.md) | 角色：研究讨论；范围：第一版序言明确的研究讨论；不推定师承或共同著作；证据：[来源](../../../02-sources/02-Markdown/00_03_Preface_1st_Ed.md)；haskell-1980-rev-ed；lines 24–24; 章前：第一版序言；印刷页ix；PDF 7 |
| → supported_by（`supported_by`） | [艾伦·诺埃尔·拉蒂默·芒比（Alan Noel Latimer Munby）](a-n-l-munby.md) | 角色：解决研究问题；范围：第一版序言点名致谢；不外推共同著作、任职或资助合同；证据：[来源](../../../02-sources/02-Markdown/00_03_Preface_1st_Ed.md)；haskell-1980-rev-ed；lines 22–22; 章前：第一版序言；印刷页ix；PDF 7 |
| → supported_by（`supported_by`） | [亚历山德罗·贝塔尼奥（Alessandro Bettagno）](alessandro-bettagno.md) | 角色：研究讨论与帮助；范围：第一版序言点名致谢；不外推共同著作、任职或资助合同；证据：[来源](../../../02-sources/02-Markdown/00_03_Preface_1st_Ed.md)；haskell-1980-rev-ed；lines 23–24; 章前：第一版序言；印刷页ix；PDF 7 |
| → supported_by（`supported_by`） | [詹弗兰科·托尔切兰（Gianfranco Torcellan）](gianfranco-torcellan.md) | 角色：研究讨论与帮助；范围：第一版序言点名致谢；不外推共同著作、任职或资助合同；证据：[来源](../../../02-sources/02-Markdown/00_03_Preface_1st_Ed.md)；haskell-1980-rev-ed；lines 23–24; 章前：第一版序言；印刷页ix；PDF 7 |
| → supported_by（`supported_by`） | [弗兰科·文图里（Franco Venturi）](franco-venturi.md) | 角色：研究讨论与帮助；范围：第一版序言点名致谢；不外推共同著作、任职或资助合同；证据：[来源](../../../02-sources/02-Markdown/00_03_Preface_1st_Ed.md)；haskell-1980-rev-ed；lines 23–24; 章前：第一版序言；印刷页ix；PDF 7 |
| → supported_by（`supported_by`） | [加埃塔诺·科齐（Gaetano Cozzi）](gaetano-cozzi.md) | 角色：研究讨论与帮助；范围：第一版序言点名致谢；不外推共同著作、任职或资助合同；证据：[来源](../../../02-sources/02-Markdown/00_03_Preface_1st_Ed.md)；haskell-1980-rev-ed；lines 23–24; 章前：第一版序言；印刷页ix；PDF 7 |
| → supported_by（`supported_by`） | [亚历山德罗·马拉博蒂尼·马拉博蒂（Alessandro Marabottini Marabotti）](alessandro-marabottini-marabotti.md) | 角色：陪同观看作品与多次款待；范围：第一版序言点名致谢；不外推共同著作、任职或资助合同；证据：[来源](../../../02-sources/02-Markdown/00_03_Preface_1st_Ed.md)；haskell-1980-rev-ed；lines 24–24; 章前：第一版序言；印刷页ix；PDF 7 |
| → supported_by（`supported_by`） | [迈克尔·利维（Michael Levey）](michael-levey.md) | 角色：启发性的研究讨论；范围：第一版序言点名致谢；不外推共同著作、任职或资助合同；证据：[来源](../../../02-sources/02-Markdown/00_03_Preface_1st_Ed.md)；haskell-1980-rev-ed；lines 24–24; 章前：第一版序言；印刷页ix；PDF 7 |
| → influenced_by（`influenced_by`） | [尼古拉斯·佩夫斯纳（Nikolaus Pevsner）](nikolaus-pevsner.md) | 角色：研究兴趣启发；范围：只指最初引发对艺术赞助研究的兴趣，不代替具体师承；证据：[来源](../../../02-sources/02-Markdown/00_03_Preface_1st_Ed.md)；haskell-1980-rev-ed；lines 24–24; 章前：第一版序言；印刷页ix；PDF 7 |
| → 朋友（`friend_of`） | [艾伦·诺埃尔·拉蒂默·芒比（Alan Noel Latimer Munby）](a-n-l-munby.md) | 时间：1979年序言回顾；角色：亲近朋友；范围：第二版序言明确very close friends，写序时两人已故；证据：[来源](../../../02-sources/02-Markdown/00_02_Preface_2nd_Ed.md)；haskell-1980-rev-ed；lines 14–15; 章前：第二版序言；印刷页vi；PDF 4 |
| → 获其建议（`advised_by`） | [艾伦·诺埃尔·拉蒂默·芒比（Alan Noel Latimer Munby）](a-n-l-munby.md) | 时间：写作期间；角色：写作咨询；范围：第二版序言称写作时经常求教，不指定未载的具体建议；证据：[来源](../../../02-sources/02-Markdown/00_02_Preface_2nd_Ed.md)；haskell-1980-rev-ed；lines 14–15; 章前：第二版序言；印刷页vi；PDF 4 |
| → 朋友（`friend_of`） | [莱昂内尔·本尼迪克特·尼科尔森（Lionel Benedict Nicolson）](benedict-nicolson.md) | 时间：1979年序言回顾；角色：亲近朋友；范围：第二版序言明确very close friends，写序时两人已故；证据：[来源](../../../02-sources/02-Markdown/00_02_Preface_2nd_Ed.md)；haskell-1980-rev-ed；lines 14–15; 章前：第二版序言；印刷页vi；PDF 4 |
| → 获其建议（`advised_by`） | [莱昂内尔·本尼迪克特·尼科尔森（Lionel Benedict Nicolson）](benedict-nicolson.md) | 时间：写作期间；角色：写作咨询；范围：第二版序言称写作时经常求教，不指定未载的具体建议；证据：[来源](../../../02-sources/02-Markdown/00_02_Preface_2nd_Ed.md)；haskell-1980-rev-ed；lines 14–15; 章前：第二版序言；印刷页vi；PDF 4 |
| → 师从／受训于（`trained_by`） | [尼古拉斯·佩夫斯纳（Nikolaus Pevsner）](nikolaus-pevsner.md) | 时间：1951年同意指导；角色：研究指导；范围：1951年为学院Fellowship论文寻求研究指导；不称为博士导师；证据：[来源](https://www.thebritishacademy.ac.uk/documents/366/115p227.pdf)；src-82db5ffb1f42b5b4；印刷p.228，Pevsner agreed to act as supervisor |
| → 配偶（`spouse_of`） | [拉里萨·萨尔米娜（Larissa Salmina）](larissa-dedicatee.md) | 时间：1965年结婚；角色：配偶；范围：1965年获准结婚；不由1962相识倒推婚姻；证据：[来源](https://www.thebritishacademy.ac.uk/documents/366/115p227.pdf)；src-82db5ffb1f42b5b4；印刷p.232 |
| → introduced_by（`introduced_by`） | [亚历山德罗·贝塔尼奥（Alessandro Bettagno）](alessandro-bettagno.md) | 时间：1962；角色：相识介绍人；范围：1962年在威尼斯介绍认识Larissa Salmina；非引介进入职务；证据：[来源](https://www.thebritishacademy.ac.uk/documents/366/115p227.pdf)；src-82db5ffb1f42b5b4；印刷p.232 |
| → 朋友（`friend_of`） | [亚历山德罗·贝塔尼奥（Alessandro Bettagno）](alessandro-bettagno.md) | 时间：1962年相识段；角色：朋友；范围：传记明称Francis’s friend Alessandro Bettagno；证据：[来源](https://www.thebritishacademy.ac.uk/documents/366/115p227.pdf)；src-82db5ffb1f42b5b4；印刷p.232 |
| → 位于（`located_at`） | [伦敦（London）](../places/london.md) | 时间：1928-04-07；角色：出生；范围：出生地；证据：[来源](https://www.thebritishacademy.ac.uk/documents/366/115p227.pdf)；src-82db5ffb1f42b5b4；印刷p.227 |
| → 就读于（`educated_at`） | [剑桥国王学院（King's College, Cambridge）](../institutions/kings-college-cambridge.md) | 时间：1948年入学；角色：本科：前两年历史，末年英语；范围：就读机构；不混为受雇、组织院士或个人师承；证据：[来源](https://www.thebritishacademy.ac.uk/documents/366/115p227.pdf)；src-82db5ffb1f42b5b4；实际读取PDF2–3、7–8、10、15–17；本轮采用印刷pp.227–228、232–233、242 |
| ← 所著文献（`author_of`，反向投影） | [《赞助人与画家》（Patrons and Painters）](../archives/patrons-and-painters.md) | 角色：作者；范围：本书作者；修订扩充版书名页；原断言与证据见发出端卡片“《赞助人与画家》（Patrons and Painters）”：[来源](../../../02-sources/02-Markdown/00_01_Title_Copyright.md)；haskell-1980-rev-ed；lines 3–17; unnumbered title and copyright pages |
| ← 所著文献（`author_of`，反向投影） | [《十八世纪佛罗伦萨与威尼斯之间的艺术联系札记》（A Note on Artistic Contacts between Florence and Venice in the 18th Century）](../archives/haskell-artistic-contacts-florence-venice-1960.md) | 时间：1960；角色：书目所列作者；范围：Haskell 书目列出 F. Haskell 为作者；关系依据书目归属，文章未独立查阅。；原断言与证据见发出端卡片“《十八世纪佛罗伦萨与威尼斯之间的艺术联系札记》（A Note on Artistic Contacts between Florence and Venice in the 18th Century）”：[来源](../../../02-sources/02-Markdown/21_CHP-21Bibliography.md)；haskell-1980-rev-ed；lines 588–589; printed p.425; st-chp21-bib-l577-614-haskell-author |
| ← 所著文献（`author_of`，反向投影） | [《赞助人与画家》初版（First edition of Patrons and Painters）](../archives/patrons-and-painters-first-edition.md) | The postscript identifies the edition as the first edition of Haskell’s book; the current source title page names Francis Haskell. No first-edition publication date or imprint is inferred.；角色：author；范围：First edition referred to as “this book” by the author of the current revised edition; first-edition imprint remains unknown.；原断言与证据见发出端卡片“《赞助人与画家》初版（First edition of Patrons and Painters）”：[来源](../../../02-sources/02-Markdown/20_CHP-20Postscript.md)；haskell-1980-rev-ed；line 11; printed p.396 (“first edition of this book”); current source title page lines 3–12 identifies Francis Haskell |
| ← 所著文献（`author_of`，反向投影） | [《斯特凡诺·孔蒂：卡纳莱托等人的赞助人》（1956年）（F. Haskell, Stefano Conti, patron of Canaletto and others (1956)）](../archives/stefano-conti-patron-canaletto-haskell-1956.md) | Bibliographic authorship only; the person endpoint reuses the existing Francis Haskell KU.；时间：1956；角色：bibliographic author；范围：Chapter 21 bibliography L581 lists F. Haskell as author of the article, pp.296-300. The article was not independently consulted.；原断言与证据见发出端卡片“《斯特凡诺·孔蒂：卡纳莱托等人的赞助人》（1956年）（F. Haskell, Stefano Conti, patron of Canaletto and others (1956)）”：[来源](../../../02-sources/02-Markdown/21_CHP-21Bibliography.md)；haskell-1980-rev-ed；Chapter 21, printed p.425, L581; statement=st-chp21-bib-haskell-1956-authored-by |
| ← 所著文献（`author_of`，反向投影） | [弗朗西斯·哈斯克尔《17世纪罗马的艺术展览》（F. Haskell, Art exhibitions in Seventeenth century Rome）](../archives/haskell-art-exhibitions-seventeenth-century-rome-1960.md) | S6 formal: Chapter 21 bibliography, printed p.425, L586–587; author form as listed. Source attribution is limited to Haskell’s book; cited works and pages were not independently consulted.；范围：Chapter 21 bibliography, printed p.425, L586–587; author form as listed.；原断言与证据见发出端卡片“弗朗西斯·哈斯克尔《17世纪罗马的艺术展览》（F. Haskell, Art exhibitions in Seventeenth century Rome）”：[来源](../../../02-sources/02-Markdown/21_CHP-21Bibliography.md)；haskell-1980-rev-ed；S2 statement: st-chp21-bib-pub-author-haskell-1960 |

### 关系候选入口

[章前原文关系候选与端点映射](../../../03-processing/patrons-and-painters-front-matter/process/knowledge.md#候选登记映射)

````

<a id="person-2"></a>

### 示例2：卡拉瓦乔（Caravaggio）

原知识元：[04-knowledge/units/persons/caravaggio.md](C:/Users/001/Desktop/PNP-Final-DATA/04-knowledge/units/persons/caravaggio.md)

原文件总行数：412；元数据行数：214；全正文字符：35,551；内容区字符：10,789；来源条目：9；现有整卡状态：`source_backed`。

阅读提示：内容区包含训练、职业履历及作品评价，适合观察人物多条记录。title仍用惯用名；现行规范要求有据全名优先。仍有混合分组及“本轮”等过程措辞，不能整卡照抄为标准。

原文件 SHA-256：`29555e459b60b2ff6487afa1bdae4347f6c6fab92b911c6d2898bbb672526fd4`

````markdown
---
title: 卡拉瓦乔（Caravaggio）
name_en: Caravaggio
type: person
created: 2026-09-09
updated: 2026-09-14
evidence_status: source_backed
relations:
- relation_type: creator_of
  target: works/caravaggio-conversion-saint-paul.md
  note: 1600年合同指定卡拉瓦乔完成该题材；本边连接委托对象，不把第一版与礼拜堂版合并。
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/01_CHP-1.md
    source_span: lines 397–401; print pp. 11
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  time: 1600起
  role: 合同指定画家
  scope: 连接委托对象；不同实物版本仍分开
- relation_type: creator_of
  target: works/caravaggio-martyrdom-saint-peter.md
  note: 1600年合同指定卡拉瓦乔完成该题材并提交设计；本边不把原约、早期版本与现存布面版合并。
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/01_CHP-1.md
    source_span: lines 397–401; print pp. 11
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  time: 1600起
  role: 合同指定画家
  scope: 连接委托对象；现存版本与原约底材仍分开
- relation_type: trained_by
  target: persons/simone-peterzano.md
  note: 1584年起在彼得扎诺工作室完成四年学徒期；彼得扎诺自称提香学生不构成卡拉瓦乔直接师从提香。
  evidence_ref:
    doc_id: trained-by-persons-simone-peterzano-md
    source_file: https://en.wikipedia.org/wiki/Caravaggio
    source_span: Biography / Early life段
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  time: 1584–约1588
  role: 学徒
  scope: 米兰工作室训练
- relation_type: employed_by
  target: persons/giuseppe-cesari.md
  note: 罗马早期在朱塞佩·切萨里工作室绘制花果等部分。
  evidence_ref:
    doc_id: employed-by-persons-giuseppe-cesari-md
    source_file: https://en.wikipedia.org/wiki/Caravaggio
    source_span: Beginnings in Rome段
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  time: 1590年代早期
  role: 工作室画家／助手
  scope: 花果及次要部分；不等于长期师承
- relation_type: friend_of
  target: persons/prospero-orsi.md
  note: 页面将奥尔西列为朋友，并记其帮助卡拉瓦乔进入收藏与赞助网络。
  evidence_ref:
    doc_id: friend-of-persons-prospero-orsi-md
    source_file: https://en.wikipedia.org/wiki/Caravaggio
    source_span: Beginnings in Rome与相关生平段
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  time: 1590年代起
  role: 朋友与市场引介者
  scope: 不由此推定共同创作
- relation_type: friend_of
  target: persons/onorio-longhi.md
  note: 生平及1603年诽谤案语境将隆吉列入卡拉瓦乔朋友圈。
  evidence_ref:
    doc_id: friend-of-persons-onorio-longhi-md
    source_file: https://en.wikipedia.org/wiki/Caravaggio
    source_span: Rome生平与诽谤案段
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  role: 朋友
  scope: 不由共同涉案推定艺术合作
- relation_type: friend_of
  target: persons/mario-minnitti.md
  note: 页面将明尼蒂列为朋友、同住者或模特的相关叙述；本边只采用朋友关系。
  evidence_ref:
    doc_id: friend-of-persons-mario-minnitti-md
    source_file: https://en.wikipedia.org/wiki/Caravaggio
    source_span: Beginnings in Rome与Models段
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  time: 1590年代
  role: 朋友
  scope: 模特身份逐件作品另判
- relation_type: patronized_by
  target: persons/francesco-maria-del-monte.md
  note: 德尔·蒙特购藏早期作品、提供住处并使卡拉瓦乔进入委托网络。
  evidence_ref:
    doc_id: patronized-by-persons-francesco-maria-del-monte-md
    source_file: https://en.wikipedia.org/wiki/Caravaggio
    source_span: Beginnings in Rome与Patrons字段
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  time: 约1595起
  role: 主要赞助人／保护人
  scope: 具体作品委托另逐件登记
- relation_type: patronized_by
  target: persons/alof-de-wignacourt.md
  note: 马耳他时期维尼亚库尔支持卡拉瓦乔并推动其获骑士身份。
  evidence_ref:
    doc_id: patronized-by-persons-alof-de-wignacourt-md
    source_file: https://en.wikipedia.org/wiki/Caravaggio
    source_span: Malta段与Patrons字段
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  time: 1607–1608
  role: 保护人
  scope: 骑士身份与肖像作品分别建模
- relation_type: patronized_by
  target: families/colonna-family.md
  note: 科隆纳家族网络在卡拉瓦乔逃离罗马后提供保护；本边不表示家族委托全部作品。
  evidence_ref:
    doc_id: patronized-by-families-colonna-family-md
    source_file: https://en.wikipedia.org/wiki/Caravaggio
    source_span: Early life及Naples exile相关段
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  time: 1606后
  role: 保护网络
  scope: 逃亡期保护；非具体作品委托
- relation_type: member_of
  target: institutions/knights-hospitaller.md
  note: 1608年获医院骑士团骑士身份，同年被拘、逃离后遭逐；成员关系有终止限定。
  evidence_ref:
    doc_id: member-of-institutions-knights-hospitaller-md
    source_file: https://en.wikipedia.org/wiki/Caravaggio
    source_span: Malta段
  review_status: evidence_backed_relation
  relation_source: explicit
  bidirectional_required: false
  time: 1608年内
  role: 骑士，后被逐
  scope: 非终身未撤销头衔
sources:
- citation: 'Francis Haskell, Patrons and Painters, revised and enlarged ed. (New Haven and London: Yale University Press, 1980; this printing 2006), ch. 1, pp. 10.'
  location: 第一章；印刷页 10；OCR L349–353
  sentence_summary: Giustiniani 购入被原位置拒收的祭坛画；本处未具名。
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/01_CHP-1.md
    source_span: lines 349–353; print pp. 10
  original_quotes:
  - source_span: "lines 349–353"
    text: |2-
      very beginning of the century the Marchese Giustiniani, whose taste is discussed in a
      later chapter, was such a wholehearted admirer of Caravaggio that, when an altarpiece
      by that artist had been rejected as unsuitable for its intended location, he acquired it for
      his gallery and hung it among a series of pictures which had been assembled far more
      for their affinities of style than for any consistency of subject-matter.2 And some ninety
- citation: 'Francis Haskell, Patrons and Painters, revised and enlarged ed. (New Haven and London: Yale University Press, 1980; this printing 2006), ch. 1, pp. 11.'
  location: 第一章；印刷页 11；OCR L397–401
  sentence_summary: 1600 年圣保罗与圣彼得委托合同要求提交设计。
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/01_CHP-1.md
    source_span: lines 397–401; print pp. 11
  original_quotes:
  - source_span: "lines 397–401"
    text: |2-
      It is true that in 1600 Caravaggio agreed with his patron, before executing his
      altarpieces of The Conversion of St Paul and The Martyrdom of St Peter, that he would
      ‘submit specimens and designs of the figures and other objects with which according to
      ’ his invention and genius he intends to beautify the said mystery and martyrdom’,4 but
      tliis was exceptional, and Caravaggio was already notorious as a difficult character.
- citation: Wikipedia (en), Caravaggio, revision 1372526492. https://en.wikipedia.org/wiki/Caravaggio. Accessed 2026-09-10.
  location: 导言身份段；REV-034 初步对齐，非全文补足
  sentence_summary: Michelangelo Merisi da Caravaggio，十六至十七世纪罗马画家；不把所有退画与 Cerasi 委托合并。
- citation: Wikidata, Q42207, revision 2541730229. https://www.wikidata.org/wiki/Q42207. Accessed 2026-09-10.
  location: labels／descriptions／P31／适用身份字段及 enwiki sitelink；判断范围见正文
  sentence_summary: Michelangelo Merisi da Caravaggio，十六至十七世纪罗马画家；不把所有退画与 Cerasi 委托合并。
- citation: Wikipedia (en), Caravaggio, revision 1372526492. https://en.wikipedia.org/wiki/Caravaggio. Accessed 2026-09-11.
  location: 全文语义阅读：正文、信息框、图注及注释／书目；不包含全部外链
  sentence_summary: 补名称、训练及迁居、赞助与作品、受评价史和书目线索；争议生平、死因及混写版本不直接采纳。
- citation: Wikidata Q42207, revision 2541730229. https://www.wikidata.org/wiki/Q42207. Accessed 2026-09-11.
  location: 双向 sitelink／pageprops 与适用字段；含 rank、限定词、时间精度、单位及引用状态
  sentence_summary: 米兰为出生地优选值；1573生年为弃用值；卒日优选1610-07-18，时间精度及历法不同；父亲关联项实时英文标签异常，不采该QID。
- citation: Getty ULAN 500115312, Caravaggio, Michelangelo Merisi da. https://www.getty.edu/vow/ULANFullDisplay?find=&nation=&page=1&role=&subjectid=500115312. Accessed 2026-09-11.
  location: 已读身份、名称、角色及关联区；未声称读完全部索引名称与来源清单
  sentence_summary: 采常用名、Peterzano学徒及Cesari工作室；Amerighi为旧误加名；出生地、到罗马年份、学生和职业标签存在内部或跨来源冲突。
- citation: National Gallery, Michelangelo Merisi da Caravaggio (1571–1610). https://www.nationalgallery.org.uk/artists/michelangelo-merisi-da-caravaggio. Accessed 2026-09-11.
  location: 传记四节全文及页面作品入口摘要；作品独立页未读
  sentence_summary: 馆方说明Del Monte支持、直接作画与戏剧性明暗、1606后南迁及马耳他骑士身份；1592赴罗马及死亡叙述为馆方版本，不作为全部异文的裁决。
- citation: Francis Haskell, Patrons and Painters, revised and enlarged edition (Yale University Press, 1980; this
    printing 2006).
  location: 章前：图版目录；印刷页xii；OCR L36–37
  sentence_summary: 图版02a将其列为《马费奥·巴贝里尼肖像》的归属候选者。
  original_quotes:
  - source_span: lines 36–37
    text: '2 a Attributed to Caravaggio: Maffeo Barberini (Private Collection,

      Florence)'
  evidence_ref:
    doc_id: patrons-and-painters
    source_file: 02-sources/02-Markdown/00_05_List_of_Plates.md
    source_span: lines 36–37; 章前：图版目录；印刷页xii
process_ref: 03-processing/patrons-and-painters-chp-1/process/knowledge.md#rev-072-persons-caravaggio
---

## 内容

### 描述

**中文：** 米开朗基罗·梅里西，通称卡拉瓦乔，是活跃于罗马、那不勒斯、马耳他及西西里的意大利画家。本章以其切拉西礼拜堂合同和朱斯蒂尼亚尼购买退画，讨论预备设计、委托要求与收藏市场；不同工程及不同版本分别登记。（S1–S2、S5–S8）

**English:** Michelangelo Merisi, known as Caravaggio, was an Italian painter active in Rome, Naples, Malta and Sicily. This chapter uses the Cerasi Chapel contract and Giustiniani’s purchase of a rejected altarpiece to discuss preparatory designs, commissions and collecting. The commissions and their versions are recorded separately. (S1–S2, S5–S8)

### 姓名与身份

| 字段 | 内容 | 依据 |
|---|---|---|
| 全名 | 米开朗基罗·梅里西·达·卡拉瓦乔／Michelangelo Merisi da Caravaggio | S5–S8；WD原名Michelangelo Merisi |
| 通用名 | 卡拉瓦乔／Caravaggio；法语Caravage | S5、S7 |
| 名称异文 | Merigi为记录中的异写；Amerighi／Amerigi在Getty中标为过去误加，不作正式全名 | S7 |
| 身份标签 | 画家／painter；宗教画、风俗画作者 | S5–S8；不把Getty无具体作品支持的engraver自动采为职业 |
| 荣衔 | 1608年获马耳他圣约翰骑士团身份，同年被逐；不作为终身未撤销头衔 | S5、S8 |

### 基本信息与亲缘

| 字段 | 内容 | 依据 |
|---|---|---|
| 性别 | 男／male | S6–S7 |
| 生年／常见生日 | 1571；常见记录1571-09-29 | S5–S6；WD生日值采用儒略历模型，不自行作公历换算 |
| 卒年／常见卒日 | 1610-07-18 | S5–S6；WD优选、日精度，年精度1610不另造1月1日 |
| 出生地 | 米兰／Milan，历史上属米兰公国 | S5–S6优选；Getty仍记Caravaggio，[异文记录](../../../03-processing/patrons-and-painters-chp-1/process/knowledge.md#rev-072-persons-caravaggio) |
| 去世地 | 埃尔科莱港／Porto Ercole | S5–S8 |
| 文化／政治归属 | 意大利画家；出生时米兰公国处西班牙统治下，不写现代意大利共和国国籍 | S5–S6 |
| 父亲 | Fermo Merisi，传记提及家庭管事及建筑装饰工作 | S5；WD父亲链接Q86697327实时标签为Felipe duram，未采用该链接或将其视为已验证亲缘 |
| 母亲 | Lucia Aratori | S6 P25及所指Q86697616实际标签；该断言无引用，姓名仅作待外证字段 |
| 配偶／子女 | 所读英文页称未婚、无已知子女；不足以证明从未有配偶或子女 | S5；WD空值不补造姓名 |

### 训练及职业履历

- **1584起：** 在米兰进入Simone Peterzano工作室，英文页记四年学徒期；Peterzano自称提香学生不等于卡拉瓦乔直接师从提香。（S5、S7）
- **1590年代：** 赴罗马，在Giuseppe Cesari工作室画花果，随后获Francesco Maria del Monte支持。到达年份S5/S8采用1592，S7旧记约1588，暂不将其写成唯一确定年份。（S5、S7–S8）
- **1599–1602：** 为法国圣路易堂Contarelli礼拜堂作圣马太系列；两侧画与后来祭坛画不是同一次完成。（S5；具体退画见作品卡）
- **1600：** 签订切拉西礼拜堂圣保罗、圣彼得两题合同，须先提交设计；约定不证明相应草图现存。（S2）
- **1606：** 罗马斗殴致Ranuccio Tomassoni死亡后离城，到那不勒斯；具体日及动机未在本轮裁定。（S5、S8）
- **1607–1608：** 在马耳他活动，1608获骑士身份、被拘后逃离并被逐。（S5；S8叙述顺序未给全部精确日期）
- **1608–1609：** 西西里活动，后回那不勒斯；1610返罗马途中去世。赦免进程、最后行程及死因叙述存在争议。（S5、S8）

### 作品与评价

**覆盖说明：** REV-052原表只抽取5个代表性作品／工程组。REV-062–065重新逐段反查S5正文、信息框、图注及Oeuvre／Theft段，按两幅同名《书写中的圣哲罗姆》分开等对象边界，整理为下列57条具名作品、版本或归属争议对象。页面本身说明卡拉瓦乔作品总数有40至80件等不同意见，因此这仍只是“页面具名对象清单”，不是卡拉瓦乔全集。

下列清单按S5页面实际出现顺序整理。REV-067把57个原清单行裁决为61个可独立识别的作品／版本对象：其中60个有独立作品卡，第一版《圣马太与天使》复用既有卡；第57项《圣罗萨里奥》仍因对象同一性不足暂缓。两张1600年合同委托卡继续作为委托对象存在，不冒充三件具体实物。

| 原清单序号与题名 | 对象裁决与知识元 | 对齐／关系状态 |
|---|---|---|
| 1. 《果篮》 | [《果篮》／Basket of Fruit](../works/caravaggio-basket-of-fruit.md) | 身份配对通过；确定作者边 |
| 2. 《纸牌作弊者》 | [《纸牌作弊者》（金贝尔版本）／The Cardsharps (Kimbell version)](../works/caravaggio-cardsharps-kimbell.md) | 身份配对通过；确定作者边 |
| 3. 《音乐家们》 | [《音乐家们》／The Musicians](../works/caravaggio-musicians.md) | 身份配对通过；确定作者边 |
| 4. 《削水果的男孩》 | [《削水果的男孩》（皇家收藏版本）／Boy Peeling Fruit (Royal Collection version)](../works/caravaggio-boy-peeling-fruit-royal.md) | 身份配对通过；确定作者边 |
| 5. 《提果篮的男孩》 | [《提果篮的男孩》／Boy with a Basket of Fruit](../works/caravaggio-boy-with-basket-fruit.md) | 身份配对通过；确定作者边 |
| 6. 《生病的巴克斯》 | [《生病的巴克斯》／Young Sick Bacchus](../works/caravaggio-young-sick-bacchus.md) | 身份配对通过；确定作者边 |
| 7. 《圣方济各入神》 | [《圣方济各入神》／Saint Francis of Assisi in Ecstasy](../works/caravaggio-saint-francis-ecstasy.md) | 身份配对通过；确定作者边 |
| 8. 《算命者》 | [《算命者》（卡比托利欧第一版）／The Fortune Teller (Capitoline first version)](../works/caravaggio-fortune-teller-capitoline.md)；[《算命者》（卢浮宫第二版）／The Fortune Teller (Louvre second version)](../works/caravaggio-fortune-teller-louvre.md) | 身份配对通过；确定作者边；身份配对通过；确定作者边 |
| 9. 《鲁特琴演奏者》 | [《鲁特琴演奏者》（艾尔米塔什版本）／The Lute Player (Hermitage version)](../works/caravaggio-lute-player-hermitage.md) | 身份配对通过；确定作者边 |
| 10. 《巴克斯》 | [《巴克斯》／Bacchus](../works/caravaggio-bacchus-uffizi.md) | 身份配对通过；确定作者边 |
| 11. 《被蜥蜴咬伤的男孩》 | [《被蜥蜴咬伤的男孩》（伦敦版本）／Boy Bitten by a Lizard (London version)](../works/caravaggio-boy-bitten-lizard-london.md) | 身份配对通过；确定作者边 |
| 12. 《悔罪的抹大拉》 | [《悔罪的抹大拉》／Penitent Magdalene](../works/caravaggio-penitent-magdalene.md) | 身份配对通过；确定作者边 |
| 13. 《圣凯瑟琳》 | [《亚历山大的圣凯瑟琳》／Saint Catherine of Alexandria](../works/caravaggio-saint-catherine-alexandria.md) | 身份配对通过；确定作者边 |
| 14. 《马大与抹大拉的马利亚》 | [《马大与抹大拉的马利亚》／Martha and Mary Magdalene](../works/caravaggio-martha-mary-magdalene.md) | 身份配对通过；确定作者边 |
| 15. 《朱迪斯斩杀赫罗弗尼斯》 | [《朱迪斯斩杀赫罗弗尼斯》（巴贝里尼宫版本）／Judith Beheading Holofernes (Palazzo Barberini version)](../works/caravaggio-judith-barberini.md) | 身份配对通过；确定作者边 |
| 16. 《以撒献祭》 | [《以撒献祭》（乌菲齐版本）／Sacrifice of Isaac (Uffizi version)](../works/caravaggio-sacrifice-isaac-uffizi.md)；[《以撒献祭》（原普林斯顿旧藏版本）／Sacrifice of Isaac (former Princeton version)](../works/caravaggio-sacrifice-isaac-princeton.md) | 身份配对通过；确定作者边；身份配对通过；争议／复制边界保留 |
| 17. 《逃往埃及途中的休息》 | [《逃往埃及途中的休息》／Rest on the Flight into Egypt](../works/caravaggio-rest-flight-egypt.md) | 身份配对通过；确定作者边 |
| 18. 《美杜莎》 | [《美杜莎》（乌菲齐版本）／Medusa (Uffizi version)](../works/caravaggio-medusa-uffizi.md)；[《美杜莎》（穆尔托拉版本）／Medusa Murtola](../works/caravaggio-medusa-murtola.md) | 身份配对通过；确定作者边；身份配对通过；确定作者边 |
| 19. 《水仙》 | [《水仙》／Narcissus](../works/caravaggio-narcissus.md) | 身份配对通过；争议／复制边界保留 |
| 20. 《以马忤斯的晚餐》 | [《以马忤斯的晚餐》（伦敦版本）／Supper at Emmaus (London version)](../works/caravaggio-supper-emmaus-london.md) | 身份配对通过；确定作者边 |
| 21. 《圣马太殉难》 | [《圣马太殉难》／The Martyrdom of Saint Matthew](../works/caravaggio-martyrdom-saint-matthew.md) | 身份配对通过；确定作者边 |
| 22. 《圣马太蒙召》 | [《圣马太蒙召》／The Calling of Saint Matthew](../works/caravaggio-calling-saint-matthew.md) | 身份配对通过；确定作者边 |
| 23. 《多疑的圣多马》 | [《多疑的圣多马》（无忧宫版本）／The Incredulity of Saint Thomas (Sanssouci version)](../works/caravaggio-incredulity-thomas-sanssouci.md)；[《多疑的圣多马》（所谓“教会版本”）／The Incredulity of Saint Thomas (so-called Ecclesiastical version)](../works/caravaggio-incredulity-thomas-ecclesiastical.md) | 身份配对通过；确定作者边；无同粒度QID；争议／复制边界保留 |
| 24. 《逮捕基督》 | [《逮捕基督》（都柏林版本）／The Taking of Christ (Dublin version)](../works/caravaggio-taking-christ-dublin.md)；[《逮捕基督》（敖德萨复制品）／The Taking of Christ (Odesa copy)](../works/caravaggio-taking-christ-odesa.md) | 身份配对通过；确定作者边；身份配对通过；争议／复制边界保留 |
| 25. 《圣马太与天使》第一版 | [《圣马太与天使》（第一版）／Saint Matthew and the Angel (first version)](../works/caravaggio-giustiniani-rejected-altarpiece.md) | 既有对象已补原定地点及历史保管关系 |
| 26. 《圣马太的启示》 | [《圣马太的启示》／The Inspiration of Saint Matthew](../works/caravaggio-inspiration-saint-matthew.md) | 身份配对通过；确定作者边 |
| 27. 《圣保罗归化》第一版 | [《圣保罗归化》（第一版）／The Conversion of Saint Paul (first version)](../works/caravaggio-conversion-saint-paul-first.md) | 身份配对通过；确定作者边 |
| 28. 《大马士革路上的归化》 | [《大马士革路上的归化》／Conversion on the Way to Damascus](../works/caravaggio-conversion-damascus-cerasi.md) | 身份配对通过；确定作者边 |
| 29. 《圣彼得受难》 | [《圣彼得钉十字架》／Crucifixion of Saint Peter](../works/caravaggio-crucifixion-saint-peter.md) | 身份配对通过；确定作者边 |
| 30. 《施洗者约翰与公羊》 | [《施洗者约翰与公羊》／Young Saint John the Baptist with a Ram](../works/caravaggio-john-baptist-ram-capitoline.md) | 身份配对通过；确定作者边 |
| 31. 《基督下葬》 | [《基督下葬》／The Entombment of Christ](../works/caravaggio-entombment-christ.md) | 身份配对通过；确定作者边 |
| 32. 《洛雷托圣母》 | [《洛雷托圣母》／Madonna di Loreto](../works/caravaggio-madonna-loreto.md) | 身份配对通过；确定作者边 |
| 33. 《马夫圣母》 | [《马夫圣母》／Madonna and Child with Saint Anne (Madonna dei Palafrenieri)](../works/caravaggio-madonna-palafrenieri.md) | 身份配对通过；确定作者边 |
| 34. 《圣母之死》 | [《圣母之死》／Death of the Virgin](../works/caravaggio-death-virgin.md) | 身份配对通过；确定作者边 |
| 35. 《爱神战胜一切》 | [《爱神战胜一切》／Amor Vincit Omnia](../works/caravaggio-amor-vincit-omnia.md) | 身份配对通过；确定作者边 |
| 36. 《书写中的圣哲罗姆》（博尔盖塞） | [《书写中的圣哲罗姆》（博尔盖塞版本）／Saint Jerome Writing (Borghese version)](../works/caravaggio-saint-jerome-borghese.md) | 身份配对通过；确定作者边 |
| 37. 《玫瑰经圣母》 | [《玫瑰经圣母》／Madonna of the Rosary](../works/caravaggio-madonna-rosary.md) | 身份配对通过；确定作者边 |
| 38. 《七件善事》 | [《七件善事》／The Seven Works of Mercy](../works/caravaggio-seven-works-mercy.md) | 身份配对通过；确定作者边 |
| 39. 《施洗者圣约翰斩首》 | [《施洗者圣约翰斩首》／The Beheading of Saint John the Baptist](../works/caravaggio-beheading-john-baptist.md) | 身份配对通过；确定作者边 |
| 40. 《书写中的圣哲罗姆》（瓦莱塔） | [《书写中的圣哲罗姆》（瓦莱塔版本）／Saint Jerome Writing (Valletta version)](../works/caravaggio-saint-jerome-valletta.md) | 身份配对通过；确定作者边 |
| 41. 《阿洛夫·德·维尼亚库尔与侍从肖像》 | [《阿洛夫·德·维尼亚库尔与侍从肖像》／Portrait of Alof de Wignacourt and his Page](../works/caravaggio-portrait-wignacourt.md) | 身份配对通过；确定作者边 |
| 42. 《圣露西下葬》 | [《圣露西下葬》／The Burial of Saint Lucy](../works/caravaggio-burial-saint-lucy.md) | 身份配对通过；确定作者边 |
| 43. 《拉撒路复活》 | [《拉撒路复活》／The Raising of Lazarus](../works/caravaggio-raising-lazarus.md) | 身份配对通过；确定作者边 |
| 44. 《牧羊人朝拜》 | [《牧羊人朝拜》／Adoration of the Shepherds](../works/caravaggio-adoration-shepherds.md) | 身份配对通过；确定作者边 |
| 45. 《莎乐美与施洗者圣约翰之首》（马德里） | [《莎乐美与施洗者圣约翰之首》（马德里版本）／Salome with the Head of John the Baptist (Madrid version)](../works/caravaggio-salome-madrid.md) | 身份配对通过；确定作者边 |
| 46. 《圣彼得不认主》 | [《圣彼得不认主》／The Denial of Saint Peter](../works/caravaggio-denial-saint-peter.md) | 身份配对通过；确定作者边 |
| 47. 《施洗者约翰》（博尔盖塞） | [《施洗者约翰》（博尔盖塞版本）／Saint John the Baptist (Borghese version)](../works/caravaggio-john-baptist-borghese.md) | 身份配对通过；确定作者边 |
| 48. 《圣乌尔苏拉殉难》 | [《圣乌尔苏拉殉难》／The Martyrdom of Saint Ursula](../works/caravaggio-martyrdom-saint-ursula.md) | 身份配对通过；确定作者边 |
| 49. 《大卫与歌利亚之首》 | [《大卫与歌利亚之首》（博尔盖塞版本）／David with the Head of Goliath (Borghese version)](../works/caravaggio-david-goliath-borghese.md) | 身份配对通过；确定作者边 |
| 50. 《圣彼得与圣安德烈蒙召》 | [《圣彼得与圣安德烈蒙召》／The Calling of Saints Peter and Andrew](../works/caravaggio-calling-peter-andrew.md) | 身份配对通过；确定作者边 |
| 51. 《圣奥古斯丁》 | [《圣奥古斯丁》（2011年公布对象）／Saint Augustine (object announced in 2011)](../works/caravaggio-saint-augustine-disputed.md) | 无同粒度QID；争议／复制边界保留 |
| 52. 《朱迪斯斩杀赫罗弗尼斯》（图卢兹） | [《朱迪斯斩杀赫罗弗尼斯》（图卢兹对象）／Judith Beheading Holofernes (Toulouse object)](../works/caravaggio-judith-toulouse.md) | 身份配对通过；争议／复制边界保留 |
| 53. 《看这个人》（马德里） | [《看这个人》（马德里对象）／Ecce Homo (Madrid object)](../works/caravaggio-ecce-homo-madrid.md) | 身份配对通过；确定作者边 |
| 54. 《圣方济各与圣劳伦斯在场的耶稣诞生》 | [《圣方济各与圣劳伦斯在场的耶稣诞生》／Nativity with Saint Francis and Saint Lawrence](../works/caravaggio-nativity-palermo.md) | 身份配对通过；确定作者边 |
| 55. 《菲利德·梅兰德罗尼肖像》 | [《菲利德·梅兰德罗尼肖像》／Portrait of Fillide Melandroni](../works/caravaggio-portrait-fillide.md) | 身份配对通过；确定作者边 |
| 56. 《橄榄山上的基督》 | [《橄榄山上的基督》／Christ on the Mount of Olives](../works/caravaggio-christ-mount-olives.md) | 身份配对通过；争议／复制边界保留 |
| 57. 《圣罗萨里奥》 | 暂不建KU：Burton所述对象的存世、位置及其与《玫瑰经圣母》的同一性均未解决 | 未对齐；不造QID或关系 |

- **画法：** 戏剧性明暗、贴近观者空间及直接面对模特的作画方式，是所读馆方和百科对其画法的概括；“少量准备”不能改写成从不画稿，尤其不能取消本章合同条款。（S2、S5、S8）
- **评价者：** Mancini、Baglione、Bellori各有立场；后世Longhi等重新评价。批评中的失礼或艺术史中的影响叙述按作者归属，不自动生成师承关系。（S5）
- **研究书目线索：** Walter Friedlaender, *Caravaggio Studies*（1955）；Howard Hibbard, *Caravaggio*（1983）；Catherine Puglisi, *Caravaggio*（1998）；Helen Langdon, *Caravaggio: A Life*（1998）。本轮从百科注释／书目获得线索，未声称通读这些著作。（S5）


### 章前材料中的记录

| 字段 | 值 | 证据 |
|---|---|---|
| 图版02a角色 | 归属候选 | S9 |
| 图版02a相关对象 | [马费奥·巴贝里尼肖像](../works/caravaggio-maffeo-barberini.md)；归属候选 | S9 |

## 关系与证据

### 关系记录
| 方向与关系 | 关联知识元 | 语境与证据 |
|---|---|---|
| → 所创作对象（`creator_of`） | [卡拉瓦乔《圣保罗归化》委托（Caravaggio’s Conversion of Saint Paul commission）](../works/caravaggio-conversion-saint-paul.md) | 1600年合同指定卡拉瓦乔完成该题材；本边连接委托对象，不把第一版与礼拜堂版合并；时间：1600起；角色：合同指定画家；范围：连接委托对象；不同实物版本仍分开；证据：[来源](../../../02-sources/02-Markdown/01_CHP-1.md)；haskell-1980-rev-ed；lines 397–401; print pp. 11 |
| → 所创作对象（`creator_of`） | [卡拉瓦乔《圣彼得殉难》委托（Caravaggio’s Martyrdom of Saint Peter commission）](../works/caravaggio-martyrdom-saint-peter.md) | 1600年合同指定卡拉瓦乔完成该题材并提交设计；本边不把原约、早期版本与现存布面版合并；时间：1600起；角色：合同指定画家；范围：连接委托对象；现存版本与原约底材仍分开；证据：[来源](../../../02-sources/02-Markdown/01_CHP-1.md)；haskell-1980-rev-ed；lines 397–401; print pp. 11 |
| → 师从／受训于（`trained_by`） | [西莫内·彼得扎诺（Simone Peterzano）](simone-peterzano.md) | 1584年起在彼得扎诺工作室完成四年学徒期；彼得扎诺自称提香学生不构成卡拉瓦乔直接师从提香；时间：1584–约1588；角色：学徒；范围：米兰工作室训练；证据：[来源](https://en.wikipedia.org/wiki/Caravaggio)；Biography / Early life段 |
| → 受雇于（`employed_by`） | [朱塞佩·切萨里（Giuseppe Cesari）](giuseppe-cesari.md) | 罗马早期在朱塞佩·切萨里工作室绘制花果等部分；时间：1590年代早期；角色：工作室画家／助手；范围：花果及次要部分；不等于长期师承；证据：[来源](https://en.wikipedia.org/wiki/Caravaggio)；Beginnings in Rome段 |
| → 朋友（`friend_of`） | [普罗斯佩罗·奥尔西（Prospero Orsi）](prospero-orsi.md) | 页面将奥尔西列为朋友，并记其帮助卡拉瓦乔进入收藏与赞助网络；时间：1590年代起；角色：朋友与市场引介者；范围：不由此推定共同创作；证据：[来源](https://en.wikipedia.org/wiki/Caravaggio)；Beginnings in Rome与相关生平段 |
| → 朋友（`friend_of`） | [奥诺里奥·隆吉（Onorio Longhi）](onorio-longhi.md) | 生平及1603年诽谤案语境将隆吉列入卡拉瓦乔朋友圈；角色：朋友；范围：不由共同涉案推定艺术合作；证据：[来源](https://en.wikipedia.org/wiki/Caravaggio)；Rome生平与诽谤案段 |
| → 朋友（`friend_of`） | [马里奥·明尼蒂（Mario Minniti）](mario-minnitti.md) | 页面将明尼蒂列为朋友、同住者或模特的相关叙述；本边只采用朋友关系；时间：1590年代；角色：朋友；范围：模特身份逐件作品另判；证据：[来源](https://en.wikipedia.org/wiki/Caravaggio)；Beginnings in Rome与Models段 |
| → 受其赞助／保护（`patronized_by`） | [弗朗切斯科·玛丽亚·德尔·蒙特（Francesco Maria del Monte）](francesco-maria-del-monte.md) | 德尔·蒙特购藏早期作品、提供住处并使卡拉瓦乔进入委托网络；时间：约1595起；角色：主要赞助人／保护人；范围：具体作品委托另逐件登记；证据：[来源](https://en.wikipedia.org/wiki/Caravaggio)；Beginnings in Rome与Patrons字段 |
| → 受其赞助／保护（`patronized_by`） | [阿洛夫·德·维尼亚库尔（Alof de Wignacourt）](alof-de-wignacourt.md) | 马耳他时期维尼亚库尔支持卡拉瓦乔并推动其获骑士身份；时间：1607–1608；角色：保护人；范围：骑士身份与肖像作品分别建模；证据：[来源](https://en.wikipedia.org/wiki/Caravaggio)；Malta段与Patrons字段 |
| → 受其赞助／保护（`patronized_by`） | [科隆纳家族（Colonna Family）](../families/colonna-family.md) | 科隆纳家族网络在卡拉瓦乔逃离罗马后提供保护；本边不表示家族委托全部作品；时间：1606后；角色：保护网络；范围：逃亡期保护；非具体作品委托；证据：[来源](https://en.wikipedia.org/wiki/Caravaggio)；Early life及Naples exile相关段 |
| → 隶属／任职于（`member_of`） | [医院骑士团／马耳他骑士团（Knights Hospitaller）](../institutions/knights-hospitaller.md) | 1608年获医院骑士团骑士身份，同年被拘、逃离后遭逐；成员关系有终止限定；时间：1608年内；角色：骑士，后被逐；范围：非终身未撤销头衔；证据：[来源](https://en.wikipedia.org/wiki/Caravaggio)；Malta段 |
| ← influenced（`influenced`，反向投影） | [奥拉齐奥·真蒂莱斯基（Orazio Gentileschi）](orazio-gentileschi.md) | 时间：约1600起；角色：绘画风格影响来源；范围：短暂吸收自然主义；不等同正式师承；原断言与证据见发出端卡片“奥拉齐奥·真蒂莱斯基（Orazio Gentileschi）”：[来源](https://www.nationalgallery.org.uk/artists/orazio-gentileschi)；src-5c3ed9bb3c020370；生于Pisa、子女训练、Caravaggio影响与分期生涯段 |
| ← 所创作对象（`creator_of`，反向投影） | [《牧羊人朝拜》（Adoration of the Shepherds）](../works/caravaggio-adoration-shepherds.md) | 具体对象页将Adoration of the Shepherds归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：为墨西拿天使圣母教堂的嘉布遣会而作；现藏博物馆。；原断言与证据见发出端卡片“《牧羊人朝拜》（Adoration of the Shepherds）”：[来源](https://en.wikipedia.org/wiki/Adoration_of_the_Shepherds_(Caravaggio))；src-4f239ae64ea97bbc；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《爱神战胜一切》（Amor Vincit Omnia）](../works/caravaggio-amor-vincit-omnia.md) | 具体对象页将Amor Vincit Omnia归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：为文琴佐·朱斯蒂尼亚尼而作，现藏柏林；与巴廖内同题回应作品分开。；原断言与证据见发出端卡片“《爱神战胜一切》（Amor Vincit Omnia）”：[来源](https://id.smb.museum/object/862322)；src-62b8f42b89265c6e；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《巴克斯》（Bacchus）](../works/caravaggio-bacchus-uffizi.md) | 具体对象页将Bacchus归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：与《生病的巴克斯》及其他同题对象分开。；原断言与证据见发出端卡片“《巴克斯》（Bacchus）”：[来源](https://www.uffizi.it/en/artworks/bacchus)；src-c0df265a9d989f8d；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《果篮》（Basket of Fruit）](../works/caravaggio-basket-of-fruit.md) | 具体对象页将Basket of Fruit归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：年代在研究中有1596至1601等不同判断，本卡不压成无争议精确年。；原断言与证据见发出端卡片“《果篮》（Basket of Fruit）”：[来源](https://www.ambrosiana.it/en/opere/basket-of-fruit/)；src-686b416aa7663314；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《施洗者圣约翰斩首》（The Beheading of Saint John the Baptist）](../works/caravaggio-beheading-john-baptist.md) | 具体对象页将The Beheading of Saint John the Baptist归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：卡拉瓦乔最大尺幅且有签名的作品；与两幅莎乐美及其他施洗者题材分开。；原断言与证据见发出端卡片“《施洗者圣约翰斩首》（The Beheading of Saint John the Baptist）”：[来源](https://www.stjohnscocathedral.com/the-co-cathedral/caravaggio/)；src-8a1bb85e3ad9ab86；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《被蜥蜴咬伤的男孩》（伦敦版本）（Boy Bitten by a Lizard (London version)）](../works/caravaggio-boy-bitten-lizard-london.md) | 具体对象页将Boy Bitten by a Lizard (London version)归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：页面确认至少两件被认为真迹的版本；本卡只指NG6504。；原断言与证据见发出端卡片“《被蜥蜴咬伤的男孩》（伦敦版本）（Boy Bitten by a Lizard (London version)）”：[来源](https://www.nationalgallery.org.uk/paintings/michelangelo-merisi-da-caravaggio-boy-bitten-by-a-lizard)；src-1d8915313f0694d9；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《削水果的男孩》（皇家收藏版本）（Boy Peeling Fruit (Royal Collection version)）](../works/caravaggio-boy-peeling-fruit-royal.md) | 具体对象页将Boy Peeling Fruit (Royal Collection version)归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：同题存在多个复制或版本，本卡限定RCIN 402612。；原断言与证据见发出端卡片“《削水果的男孩》（皇家收藏版本）（Boy Peeling Fruit (Royal Collection version)）”：[来源](https://www.rct.uk/collection/402612/boy-peeling-fruit)；src-633cc871027e32ea；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《提果篮的男孩》（Boy with a Basket of Fruit）](../works/caravaggio-boy-with-basket-fruit.md) | 具体对象页将Boy with a Basket of Fruit归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：早期所有权涉及切萨里藏品被教廷没收及博尔盖塞收藏形成；当前只建立有据端点。；原断言与证据见发出端卡片“《提果篮的男孩》（Boy with a Basket of Fruit）”：[来源](https://www.collezionegalleriaborghese.it/en/opere/boy-with-basket-of-fruit)；src-b4ec25e03ca0bb13；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《圣露西下葬》（The Burial of Saint Lucy）](../works/caravaggio-burial-saint-lucy.md) | 具体对象页将The Burial of Saint Lucy归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：当前来源将作品与锡拉库萨圣露西墓地圣殿相联；修复与临时迁展不改写原委托地点。；原断言与证据见发出端卡片“《圣露西下葬》（The Burial of Saint Lucy）”：[来源](https://en.wikipedia.org/wiki/The_Burial_of_Saint_Lucy)；src-51b068b3dc6a3af5；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《圣彼得与圣安德烈蒙召》（The Calling of Saints Peter and Andrew）](../works/caravaggio-calling-peter-andrew.md) | 具体对象页将The Calling of Saints Peter and Andrew归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：2006年经修复重新确认为卡拉瓦乔作品；与同题复制品分开。；原断言与证据见发出端卡片“《圣彼得与圣安德烈蒙召》（The Calling of Saints Peter and Andrew）”：[来源](https://www.rct.uk/collection/402824/the-calling-of-saints-peter-and-andrew)；src-e0792e1250bad946；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《圣马太蒙召》（The Calling of Saint Matthew）](../works/caravaggio-calling-saint-matthew.md) | 具体对象页将The Calling of Saint Matthew归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：Wikidata的1609年项与作品史不合，本卡采用页面与礼拜堂资料的1599–1600。；原断言与证据见发出端卡片“《圣马太蒙召》（The Calling of Saint Matthew）”：[来源](https://en.wikipedia.org/wiki/The_Calling_of_Saint_Matthew)；src-20493b8f8bffd3f4；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《纸牌作弊者》（金贝尔版本）（The Cardsharps (Kimbell version)）](../works/caravaggio-cardsharps-kimbell.md) | 具体对象页将The Cardsharps (Kimbell version)归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：金贝尔对象与后来发现、归属曾诉讼的另一版本分开；本轮不为后者建立确定作者边。；原断言与证据见发出端卡片“《纸牌作弊者》（金贝尔版本）（The Cardsharps (Kimbell version)）”：[来源](https://www.kimbellart.org/collection/ap-198706)；src-9b3c9482e32a8f18；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《大马士革路上的归化》（Conversion on the Way to Damascus）](../works/caravaggio-conversion-damascus-cerasi.md) | 具体对象页将Conversion on the Way to Damascus归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：切拉西礼拜堂现存布面版本，与第一版及委托对象分开。；原断言与证据见发出端卡片“《大马士革路上的归化》（Conversion on the Way to Damascus）”：[来源](https://en.wikipedia.org/wiki/Conversion_on_the_Way_to_Damascus)；src-e0ee2e2366983a8a；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《圣保罗归化》（第一版）（The Conversion of Saint Paul (first version)）](../works/caravaggio-conversion-saint-paul-first.md) | 具体对象页将The Conversion of Saint Paul (first version)归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：柏木板第一版，与礼拜堂现存布面版及委托对象卡分开。；原断言与证据见发出端卡片“《圣保罗归化》（第一版）（The Conversion of Saint Paul (first version)）”：[来源](https://en.wikipedia.org/wiki/The_Conversion_of_Saint_Paul_(Caravaggio))；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《圣彼得钉十字架》（Crucifixion of Saint Peter）](../works/caravaggio-crucifixion-saint-peter.md) | 具体对象页将Crucifixion of Saint Peter归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：现存布面版本；与1600年合同委托对象卡分开。；原断言与证据见发出端卡片“《圣彼得钉十字架》（Crucifixion of Saint Peter）”：[来源](https://en.wikipedia.org/wiki/Crucifixion_of_Saint_Peter_(Caravaggio))；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《大卫与歌利亚之首》（博尔盖塞版本）（David with the Head of Goliath (Borghese version)）](../works/caravaggio-david-goliath-borghese.md) | 具体对象页将David with the Head of Goliath (Borghese version)归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：拟赠希皮奥内·博尔盖塞及赦免解释带推测，不登记为确定委托。；原断言与证据见发出端卡片“《大卫与歌利亚之首》（博尔盖塞版本）（David with the Head of Goliath (Borghese version)）”：[来源](https://www.collezionegalleriaborghese.it/en/opere/david-with-the-head-of-goliath)；src-e1bdbe25b2f56a3e；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《圣母之死》（Death of the Virgin）](../works/caravaggio-death-virgin.md) | 具体对象页将Death of the Virgin归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：拒收后经曼图亚及英法王室收藏；当前保管与历史所有权分开。；原断言与证据见发出端卡片“《圣母之死》（Death of the Virgin）”：[来源](https://en.wikipedia.org/wiki/Death_of_the_Virgin_(Caravaggio))；src-9656281414931357；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《圣彼得不认主》（The Denial of Saint Peter）](../works/caravaggio-denial-saint-peter.md) | 具体对象页将The Denial of Saint Peter归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：晚期作品；当前馆号1997.167。；原断言与证据见发出端卡片“《圣彼得不认主》（The Denial of Saint Peter）”：[来源](https://en.wikipedia.org/wiki/The_Denial_of_Saint_Peter_(Caravaggio))；src-a07034a977b3923a；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《看这个人》（马德里对象）（Ecce Homo (Madrid object)）](../works/caravaggio-ecce-homo-madrid.md) | 具体对象页将Ecce Homo (Madrid object)归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：2021年撤拍后经研究修复；普拉多展示／保管不等于博物馆所有。；原断言与证据见发出端卡片“《看这个人》（马德里对象）（Ecce Homo (Madrid object)）”：[来源](https://www.museodelprado.es/actualidad/exposicion/ecce-homo-el-caravaggio-perdido/c5334d61-a3b0-d839-75aa-c33cae1e835b)；src-775349e1af10e662；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《算命者》（卡比托利欧第一版）（The Fortune Teller (Capitoline first version)）](../works/caravaggio-fortune-teller-capitoline.md) | 具体对象页将The Fortune Teller (Capitoline first version)归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：与卢浮宫第二版分开；两版年代均有争议。；原断言与证据见发出端卡片“《算命者》（卡比托利欧第一版）（The Fortune Teller (Capitoline first version)）”：[来源](https://www.museicapitolini.org/en/percorsi/percorsi_per_sale/pinacoteca_capitolina/sala_di_santa_petronilla_la_grande_pittura_del_seicento_a_roma/la_buona_ventura)；src-cd4f2adcc0063a96；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《算命者》（卢浮宫第二版）（The Fortune Teller (Louvre second version)）](../works/caravaggio-fortune-teller-louvre.md) | 具体对象页将The Fortune Teller (Louvre second version)归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：与卡比托利欧第一版分开；Q2610675只用于卢浮宫对象。；原断言与证据见发出端卡片“《算命者》（卢浮宫第二版）（The Fortune Teller (Louvre second version)）”：[来源](https://collections.louvre.fr/ark:/53355/cl010062329)；src-87aee525cbc6142c；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《圣马太与天使》（第一版）（Saint Matthew and the Angel (first version)）](../works/caravaggio-giustiniani-rejected-altarpiece.md) | 柏林绘画馆对象记录确认第一版作者为卡拉瓦乔；本章退画经购藏链与该对象对应，不与后替代版本合并；原断言与证据见发出端卡片“《圣马太与天使》（第一版）（Saint Matthew and the Angel (first version)）”：[来源](https://id.smb.museum/object/870411)；src-fef346c780e3de39；本卡 S6；对象字段及对象说明全文 |
| ← 所创作对象（`creator_of`，反向投影） | [《多疑的圣多马》（无忧宫版本）（The Incredulity of Saint Thomas (Sanssouci version)）](../works/caravaggio-incredulity-thomas-sanssouci.md) | 具体对象页将The Incredulity of Saint Thomas (Sanssouci version)归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：与页面所称私人收藏“教会版本”分开。；原断言与证据见发出端卡片“《多疑的圣多马》（无忧宫版本）（The Incredulity of Saint Thomas (Sanssouci version)）”：[来源](https://en.wikipedia.org/wiki/The_Incredulity_of_Saint_Thomas_(Caravaggio))；src-00809e6dd9c338fd；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《圣马太的启示》（The Inspiration of Saint Matthew）](../works/caravaggio-inspiration-saint-matthew.md) | 具体对象页将The Inspiration of Saint Matthew归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：作为祭坛替代版本，与第一版退画分开。；原断言与证据见发出端卡片“《圣马太的启示》（The Inspiration of Saint Matthew）”：[来源](https://en.wikipedia.org/wiki/The_Inspiration_of_Saint_Matthew)；src-bfae2f704e9c413e；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《施洗者约翰》（博尔盖塞版本）（Saint John the Baptist (Borghese version)）](../works/caravaggio-john-baptist-borghese.md) | 具体对象页将Saint John the Baptist (Borghese version)归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：与1602年卡比托利欧《施洗者约翰与公羊》及同系列其他对象分开。；原断言与证据见发出端卡片“《施洗者约翰》（博尔盖塞版本）（Saint John the Baptist (Borghese version)）”：[来源](https://en.wikipedia.org/wiki/John_the_Baptist_(Caravaggio))；src-1b10f61032e02de6；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《施洗者约翰与公羊》（Young Saint John the Baptist with a Ram）](../works/caravaggio-john-baptist-ram-capitoline.md) | 具体对象页将Young Saint John the Baptist with a Ram归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：卡拉瓦乔至少八幅施洗者约翰题材作品之一，与博尔盖塞晚期版本分开。；原断言与证据见发出端卡片“《施洗者约翰与公羊》（Young Saint John the Baptist with a Ram）”：[来源](https://www.museicapitolini.org/it/node/47105)；src-dbe6e855f2b14def；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《朱迪斯斩杀赫罗弗尼斯》（巴贝里尼宫版本）（Judith Beheading Holofernes (Palazzo Barberini version)）](../works/caravaggio-judith-barberini.md) | 具体对象页将Judith Beheading Holofernes (Palazzo Barberini version)归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：与2014年在图卢兹发现的争议对象分开。；原断言与证据见发出端卡片“《朱迪斯斩杀赫罗弗尼斯》（巴贝里尼宫版本）（Judith Beheading Holofernes (Palazzo Barberini version)）”：[来源](https://www.barberinicorsini.org/en/opera/judith-beheading-holofernes/)；src-b49484843a38d61f；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《鲁特琴演奏者》（艾尔米塔什版本）（The Lute Player (Hermitage version)）](../works/caravaggio-lute-player-hermitage.md) | 具体对象页将The Lute Player (Hermitage version)归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：系列页Q2370247不是本实物QID；本卡采用艾尔米塔什对象Q55647084。；原断言与证据见发出端卡片“《鲁特琴演奏者》（艾尔米塔什版本）（The Lute Player (Hermitage version)）”：[来源](https://support.hermitagemuseum.org/en/projects/caravaggio)；src-438329609128d711；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《洛雷托圣母》（Madonna di Loreto）](../works/caravaggio-madonna-loreto.md) | 具体对象页将Madonna di Loreto归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：按卡瓦莱蒂礼拜堂对象记录；模特身份争议不转成确定关系。；原断言与证据见发出端卡片“《洛雷托圣母》（Madonna di Loreto）”：[来源](https://en.wikipedia.org/wiki/Madonna_di_Loreto_(Caravaggio))；src-6783b9c6914c6968；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《马夫圣母》（Madonna and Child with Saint Anne (Madonna dei Palafrenieri)）](../works/caravaggio-madonna-palafrenieri.md) | 具体对象页将Madonna and Child with Saint Anne (Madonna dei Palafrenieri)归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：原拟安置圣彼得大殿，短期展出后移出；当前保管在博尔盖塞美术馆。；原断言与证据见发出端卡片“《马夫圣母》（Madonna and Child with Saint Anne (Madonna dei Palafrenieri)）”：[来源](https://www.collezionegalleriaborghese.it/en/opere/madonna-and-child-with-saint-anne-madonna-dei-palafrenieri)；src-f6feb49dde36cd50；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《玫瑰经圣母》（Madonna of the Rosary）](../works/caravaggio-madonna-rosary.md) | 具体对象页将Madonna of the Rosary归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：与Burton所谓不明《St. Rosario》不合并。；原断言与证据见发出端卡片“《玫瑰经圣母》（Madonna of the Rosary）”：[来源](https://www.khm.at/objektdb/detail/425/)；src-adf0fa5f58794070；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [马费奥·巴贝里尼肖像（Maffeo Barberini）](../works/caravaggio-maffeo-barberini.md) | 角色：馆方及研究界确认的归属作者；范围：原书图版02a措辞为Attributed to；本关系保存归属性质，不改写原书表述；原断言与证据见发出端卡片“马费奥·巴贝里尼肖像（Maffeo Barberini）”：[来源](https://barberinicorsini.org/en/the-italian-government-has-acquired-the-portrait-of-monsignor-maffeo-barberini-by-caravaggio/)；src-b2e3c7c7f495a7ad；announcement, attribution and scholarly consensus paragraphs |
| ← 所创作对象（`creator_of`，反向投影） | [《马大与抹大拉的马利亚》（Martha and Mary Magdalene）](../works/caravaggio-martha-mary-magdalene.md) | 具体对象页将Martha and Mary Magdalene归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：页面所述人物模特及寓意解释保留来源归属。；原断言与证据见发出端卡片“《马大与抹大拉的马利亚》（Martha and Mary Magdalene）”：[来源](https://www.dia.org/art/collection/object/martha-and-mary-magdalene-36204)；src-9778c7abc0429ee7；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《圣马太殉难》（The Martyrdom of Saint Matthew）](../works/caravaggio-martyrdom-saint-matthew.md) | 具体对象页将The Martyrdom of Saint Matthew归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：孔塔雷利礼拜堂侧壁画；与祭坛两版《圣马太与天使》分开。；原断言与证据见发出端卡片“《圣马太殉难》（The Martyrdom of Saint Matthew）”：[来源](https://en.wikipedia.org/wiki/The_Martyrdom_of_Saint_Matthew_(Caravaggio))；src-7a231de085b045c7；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《圣乌尔苏拉殉难》（The Martyrdom of Saint Ursula）](../works/caravaggio-martyrdom-saint-ursula.md) | 具体对象页将The Martyrdom of Saint Ursula归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：页面及馆方将其列为卡拉瓦乔最后阶段作品；自画像解释保留为图像学判断。；原断言与证据见发出端卡片“《圣乌尔苏拉殉难》（The Martyrdom of Saint Ursula）”：[来源](https://gallerieditalia.com/en/online-museums/artworks/martyrdom_of_saint_ursula-3023/)；src-1e91456fb9a932e4；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《美杜莎》（穆尔托拉版本）（Medusa Murtola）](../works/caravaggio-medusa-murtola.md) | 具体对象页将Medusa Murtola归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：较小的早期版本；不使用乌菲齐对象QID、尺寸或馆藏。；原断言与证据见发出端卡片“《美杜莎》（穆尔托拉版本）（Medusa Murtola）”：[来源](https://en.wikipedia.org/wiki/Medusa_(Caravaggio))；src-eb25f5ab0127163b；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《美杜莎》（乌菲齐版本）（Medusa (Uffizi version)）](../works/caravaggio-medusa-uffizi.md) | 具体对象页将Medusa (Uffizi version)归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：绘于盾牌形载体；与较小的Murtola版本分开。；原断言与证据见发出端卡片“《美杜莎》（乌菲齐版本）（Medusa (Uffizi version)）”：[来源](https://en.wikipedia.org/wiki/Medusa_(Caravaggio))；src-eb25f5ab0127163b；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《音乐家们》（The Musicians）](../works/caravaggio-musicians.md) | 具体对象页将The Musicians归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：卡片仅记录大都会艺术博物馆对象；页面所述复制及底层改绘不是另一件已识别原作。；原断言与证据见发出端卡片“《音乐家们》（The Musicians）”：[来源](https://en.wikipedia.org/wiki/The_Musicians_(Caravaggio))；src-e72c68a6cddc6992；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《圣方济各与圣劳伦斯在场的耶稣诞生》（Nativity with Saint Francis and Saint Lawrence）](../works/caravaggio-nativity-palermo.md) | 具体对象页将Nativity with Saint Francis and Saint Lawrence归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：失窃前安置于巴勒莫圣洛伦佐祈祷堂；不把复制品或数字重建当原作。；原断言与证据见发出端卡片“《圣方济各与圣劳伦斯在场的耶稣诞生》（Nativity with Saint Francis and Saint Lawrence）”：[来源](https://en.wikipedia.org/wiki/Nativity_with_Saint_Francis_and_Saint_Lawrence)；src-6d2f5de2508dcb5a；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《悔罪的抹大拉》（Penitent Magdalene）](../works/caravaggio-penitent-magdalene.md) | 具体对象页将Penitent Magdalene归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：人物模特判断保留为研究归属，不自动建模为确定被表现者。；原断言与证据见发出端卡片“《悔罪的抹大拉》（Penitent Magdalene）”：[来源](https://en.wikipedia.org/wiki/Penitent_Magdalene_(Caravaggio))；src-90497ebc9367f319；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《菲利德·梅兰德罗尼肖像》（Portrait of Fillide Melandroni）](../works/caravaggio-portrait-fillide.md) | 具体对象页将Portrait of Fillide Melandroni归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：又名《一位交际花的肖像》；与人物菲利德及她作为其他画作模特的推测分开。；原断言与证据见发出端卡片“《菲利德·梅兰德罗尼肖像》（Portrait of Fillide Melandroni）”：[来源](https://en.wikipedia.org/wiki/Portrait_of_a_Courtesan_(Caravaggio))；src-4c5f28cc9888353b；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《阿洛夫·德·维尼亚库尔与侍从肖像》（Portrait of Alof de Wignacourt and his Page）](../works/caravaggio-portrait-wignacourt.md) | 具体对象页将Portrait of Alof de Wignacourt and his Page归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：维尼亚库尔为被表现者；侍从身份未在本轮解决。；原断言与证据见发出端卡片“《阿洛夫·德·维尼亚库尔与侍从肖像》（Portrait of Alof de Wignacourt and his Page）”：[来源](https://collections.louvre.fr/ark:/53355/cl010062328)；src-247621ddd635cc91；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《拉撒路复活》（The Raising of Lazarus）](../works/caravaggio-raising-lazarus.md) | 具体对象页将The Raising of Lazarus归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：为墨西拿拉扎里礼拜堂相关委托；当前馆藏在墨西拿区域博物馆。；原断言与证据见发出端卡片“《拉撒路复活》（The Raising of Lazarus）”：[来源](https://en.wikipedia.org/wiki/The_Raising_of_Lazarus_(Caravaggio))；src-66c6f2651968e23a；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《逃往埃及途中的休息》（Rest on the Flight into Egypt）](../works/caravaggio-rest-flight-egypt.md) | 具体对象页将Rest on the Flight into Egypt归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：可能的委托人存在不同意见，不建立确定委托边。；原断言与证据见发出端卡片“《逃往埃及途中的休息》（Rest on the Flight into Egypt）”：[来源](https://en.wikipedia.org/wiki/Rest_on_the_Flight_into_Egypt_(Caravaggio))；src-8045aeb3d6fabd3c；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《以撒献祭》（乌菲齐版本）（Sacrifice of Isaac (Uffizi version)）](../works/caravaggio-sacrifice-isaac-uffizi.md) | 具体对象页将Sacrifice of Isaac (Uffizi version)归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：乌菲齐以付款证据支持卡拉瓦乔作者身份；与普林斯顿旧藏争议对象分开。；原断言与证据见发出端卡片“《以撒献祭》（乌菲齐版本）（Sacrifice of Isaac (Uffizi version)）”：[来源](https://www.uffizi.it/en/artworks/sacrifice-of-isaac)；src-ed05ef384aebe7e0；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《亚历山大的圣凯瑟琳》（Saint Catherine of Alexandria）](../works/caravaggio-saint-catherine-alexandria.md) | 具体对象页将Saint Catherine of Alexandria归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：本卡采用提森馆藏对象，不把可能的模特身份改写成作品创作者关系。；原断言与证据见发出端卡片“《亚历山大的圣凯瑟琳》（Saint Catherine of Alexandria）”：[来源](https://www.museothyssen.org/en/collection/artists/caravaggio/saint-catherine-alexandria)；src-5cfbda3b061687ce；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《圣方济各入神》（Saint Francis of Assisi in Ecstasy）](../works/caravaggio-saint-francis-ecstasy.md) | 具体对象页将Saint Francis of Assisi in Ecstasy归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：页面称可能应德尔·蒙特要求而作，措辞不足以登记确定委托边。；原断言与证据见发出端卡片“《圣方济各入神》（Saint Francis of Assisi in Ecstasy）”：[来源](https://en.wikipedia.org/wiki/Saint_Francis_of_Assisi_in_Ecstasy_(Caravaggio))；src-4903cea2494233eb；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《书写中的圣哲罗姆》（博尔盖塞版本）（Saint Jerome Writing (Borghese version)）](../works/caravaggio-saint-jerome-borghese.md) | 具体对象页将Saint Jerome Writing (Borghese version)归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：与瓦莱塔版本分开；Q2715177只用于博尔盖塞对象。；原断言与证据见发出端卡片“《书写中的圣哲罗姆》（博尔盖塞版本）（Saint Jerome Writing (Borghese version)）”：[来源](https://www.collezionegalleriaborghese.it/en/opere/saint-jerome)；src-aafcdceb17acad20；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《书写中的圣哲罗姆》（瓦莱塔版本）（Saint Jerome Writing (Valletta version)）](../works/caravaggio-saint-jerome-valletta.md) | 具体对象页将Saint Jerome Writing (Valletta version)归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：与博尔盖塞版本分开；保管机构与实际安置地点分别表达。；原断言与证据见发出端卡片“《书写中的圣哲罗姆》（瓦莱塔版本）（Saint Jerome Writing (Valletta version)）”：[来源](https://www.stjohnscocathedral.com/the-co-cathedral/caravaggio/)；src-8a1bb85e3ad9ab86；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《莎乐美与施洗者圣约翰之首》（马德里版本）（Salome with the Head of John the Baptist (Madrid version)）](../works/caravaggio-salome-madrid.md) | 具体对象页将Salome with the Head of John the Baptist (Madrid version)归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：与伦敦版本及《施洗者圣约翰斩首》分开。；原断言与证据见发出端卡片“《莎乐美与施洗者圣约翰之首》（马德里版本）（Salome with the Head of John the Baptist (Madrid version)）”：[来源](https://www.patrimonionacional.es/colecciones-reales/pintura/salome-con-la-cabeza-del-bautista)；src-37d5ca9cbe2f31b6；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《七件善事》（The Seven Works of Mercy）](../works/caravaggio-seven-works-mercy.md) | 具体对象页将The Seven Works of Mercy归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：仍在委托机构建筑内；委托者、保管者和安置地点角色分开。；原断言与证据见发出端卡片“《七件善事》（The Seven Works of Mercy）”：[来源](https://www.piomontedellamisericordia.it/portfolio/michelangelo-merisi-detto-caravaggio-le-opere-della-misericordia-1607/)；src-43f05420d43d66ef；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《以马忤斯的晚餐》（伦敦版本）（Supper at Emmaus (London version)）](../works/caravaggio-supper-emmaus-london.md) | 具体对象页将Supper at Emmaus (London version)归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：与1606年米兰版本分开；本轮清单指伦敦NG172。；原断言与证据见发出端卡片“《以马忤斯的晚餐》（伦敦版本）（Supper at Emmaus (London version)）”：[来源](https://www.nationalgallery.org.uk/paintings/michelangelo-merisi-da-caravaggio-the-supper-at-emmaus)；src-449ed1563b789d77；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《逮捕基督》（都柏林版本）（The Taking of Christ (Dublin version)）](../works/caravaggio-taking-christ-dublin.md) | 具体对象页将The Taking of Christ (Dublin version)归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：爱尔兰国家美术馆长期借展；保管不等于产权。；原断言与证据见发出端卡片“《逮捕基督》（都柏林版本）（The Taking of Christ (Dublin version)）”：[来源](https://www.nationalgallery.ie/art-and-artists/exhibitions/past-exhibitions/caravaggio-25-years-display/caravaggios-taking-0)；src-85ed34e6bf26e695；本卡S2；有S4时并参对象字段 |
| ← 所创作对象（`creator_of`，反向投影） | [《生病的巴克斯》（Young Sick Bacchus）](../works/caravaggio-young-sick-bacchus.md) | 具体对象页将Young Sick Bacchus归于卡拉瓦乔；本边保留版本边界；角色：创作者；范围：“自画像”是常见解释，不能由题名反推完整医学诊断。；原断言与证据见发出端卡片“《生病的巴克斯》（Young Sick Bacchus）”：[来源](https://www.collezionegalleriaborghese.it/en/opere/self-portrait-as-bacchus-known-as-sick-bacchus/)；src-c9ee9e1a9d486a5b；本卡S2；有S4时并参对象字段 |
| → 待证：所创作对象（`creator_of`） | [《基督下葬》（The Entombment of Christ）](../works/caravaggio-entombment-christ.md) | 状态：待证；与 rel-0533 同属该作品的创作者归属候选；当前展厅入口尚未在对象页确认此边，故保留 pending，不作为独立证据；证据：[来源](https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/la-pinacoteca/sala-xii) |

### 身份与外部链接

- [Wikipedia：Caravaggio](https://en.wikipedia.org/wiki/Caravaggio)
- [Wikidata Q42207](https://www.wikidata.org/wiki/Q42207)

````
