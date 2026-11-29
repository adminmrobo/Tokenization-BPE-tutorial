**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 하루의 실험실 : 글을 조각으로 — 토큰 나누기(BPE)

**AHNBOAT LAB · 조수 하루의 3차원 실험실 · EP.05** — 랩타운 2층 실험 방의 공중 실험대 (11, 5, 4): https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- 실험 페이지: https://adminmrobo.github.io/Tokenization-BPE-tutorial/
- 연구실 홈: https://www.ahnboat.xyz/

![표지](images/cover.webp)

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## 무엇을 하나

질문은 하나입니다. **글을 어떤 조각으로 잘라야 모델이 읽기 좋을까?** 영어 글 한 단락을 한 글자씩 자른 뒤, 가장 자주 붙어 있는 짝을 30번 합칩니다(BPE, Byte Pair Encoding). 조수 하루가 설명하다가 30번을 손으로 세며 숨이 차자, 인턴 시아와 모아가 거들어 함께 끝까지 셉니다.

글은 하루 연구실 이야기로 새로 썼습니다.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## 핵심 숫자

| 항목 | 값 | 비고 |
|---|---:|---|
| 한 글자씩 자른 토큰 | **177** | 글자 수 그대로 (띄어쓰기·마침표 포함) |
| 30번 합친 뒤 토큰 | **66** | 30번 모두 2번 이상 나온 짝 |
| 짧아진 길이 | **2.7배** | 177 / 66 = 2.68 |
| 사전 | 51 | 글자 21 + 합친 조각 30, 번호는 만든 순서 (`in` 21번, `haru` 43번) |
| 낱말 사전으로 자르면 | 19가지 | 철자가 틀린 `figurnes`는 사전에 없음 |
| 새 낱말 자르기 | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → 한 조각 |
| 한글 예 | 13글자 → UTF-8 35바이트 | 하루가 피규어를 정리해요 (한글 한 글자 3바이트) |

합치기 순서(앞 열 개): i+n(9번) · s+띄어쓰기(8) · 띄어쓰기+t(8) · h+e(8) · ␣t+he(6) · ␣the+띄어쓰기(6) · i+s␣(4) · s+o(4) · in+g(4) · h+a(3). 스물한 번째에 `figurines␣`, 서른 번째에 `robot`이 한 조각이 됩니다. 짝 횟수가 같으면 글에서 먼저 나온 짝을 고릅니다.

## 페이지 구성 (10개 파트, 대사 39개)

1. 인트로: 177글자가 66조각으로 (3D 합치기 지형) · 2. 가장 많은 짝 붙이기 · 3. 낱말이냐 글자냐 · 4. 사전과 번호 · 5. 30번의 합치기 (3D 지형 + 토큰 수 곡선, 하루가 지치고 시아·모아가 도움) · 6. 배운 뒤: 새 낱말 자르기 · 7. 출처와 한글 · 8. 코드: 핵심 줄 · 9. 결과: 조각 → 숫자 → 벡터 (3D 점) · 10. 정리와 대가

- 화자: 조수 하루 23 · 인턴 시아 10 · 인턴 모아 6. 말풍선 이름과 테두리 색이 화자에 따라 바뀝니다.
- 3D 합치기 지형: x = 글자 위치, y = 조각 길이, z = 합친 횟수. 합칠수록 조각이 길어지고 줄은 짧아집니다.
- 3D 벡터: 이 글 안에서 앞뒤 두 토큰 안에 함께 나온 횟수(PPMI)를 SVD로 3차원으로 줄인 좌표입니다(첫 축은 '자주 나옴'만 담아 건너뜀). 실제 모델의 벡터는 수백~수천 차원입니다.
- 축 색은 x `#e4572e`, y `#2a9d6f`(위), z `#1f8fd6`, 오른손 좌표계입니다.

## 폴더

| 경로 | 내용 |
|---|---|
| `index.html` | 완성 페이지 (한 파일, 약 296 KB) |
| `images/cover.webp` | 표지·홈 카드 썸네일 (960×540, 제목 얹음) |
| `images/scene_part5.webp` | 5번 파트 장면 컷 "제가 셀게요" (480×480) — 시아·모아가 돕는 대사 동안 무대 오른쪽 아래에 나옴 |
| `images/src/` | Genspark 그림 원본 (표지 2048×1152, 장면 1024×1024) |
| `data/bpe_run.json` | 실험 기록: 합치기 30개, 판마다 토큰 줄, 짝 횟수 상위 6개, 사전·번호, 새 낱말 자르기, 한글 바이트, 3D 벡터 |
| `data/haru_lines.json` · `data/haru_exp.json` | 대사 [화면용, 읽기용]과 대사별 화자·표정 키 |
| `data/sprites.json` | 말풍선 얼굴 16장 (하루 8 · 시아 4 · 모아 4, 216px WebP) |
| `tools/experiment.py` | 실험 재현 (numpy, 무작위 수 없음 — 두 번 돌려도 같은 파일) |
| `tools/bpe_reel.py` | 페이지 코드 패널과 같은 19줄 (`177 66`, `51 43` 출력) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | 대사, 얼굴 그림, 표지(원본에 제목 얹기·줄이기) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | 페이지 틀과 장면, 빌드 |

다시 만들기 (저장소 맨 위 폴더, 옆에 `../fruitfly-lab-expressions`가 있을 때):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## 출처

- 실험 아이디어: “Machine Learning from Scratch, part 52: Tokenization” 릴. 원본 영상·소리·그림은 쓰지 않았고, 같은 방식의 짧은 코드에 하루 연구실 이야기로 새로 쓴 글을 넣어 다시 돌렸습니다.
- BPE 처음: Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, 1994년 2월.
- 낱말 조각 번역: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- 표지와 5번 파트 장면 컷: Genspark로 생성한 16비트 RPG 픽셀아트 (캐릭터 팩 그림을 참고 그림으로 붙여 생성).
- 하루·시아·모아 그림: [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) 캐릭터 팩. 하루 E07·E01·E08·E04·E09·E12·E10·E20(땀방울, 지친 장면), 시아·모아 E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Haru's Lab: Cutting Text into Pieces — Tokenization (BPE)

**AHNBOAT LAB · Assistant Haru's 3D Lab · EP.05** — floating lab bench (11, 5, 4) in the 2nd-floor lab room of Lab Town: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Experiment page: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html
- Lab home: https://www.ahnboat.xyz/

![Cover](images/cover.webp)

## Language

This series is available in the original Korean and six translations.

- How to choose: pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on first visit to the Korean page, if the browser language is supported, it moves to that language's version. Opening a translated URL keeps it as is.
- Append `?lang=en` (and so on) to the URL to open that language directly.
- Translated files are named `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## What it does

The question is one: **into what pieces should text be cut so a model can read it well?** We cut one paragraph of English into single characters, then merge the most frequent adjacent pair 30 times (BPE, Byte Pair Encoding). When Assistant Haru gets out of breath counting by hand, Interns Sia and Moa help count through to the end.

The text was newly written about Haru's research lab.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Key numbers

| Item | Value | Notes |
|---|---:|---|
| Tokens, one character at a time | **177** | Same as character count (spaces and periods included) |
| Tokens after 30 merges | **66** | Pairs that appeared at least twice across all 30 merges |
| Length reduction | **2.7×** | 177 / 66 = 2.68 |
| Vocabulary | 51 | 21 characters + 30 merged pieces; IDs follow creation order (`in` 21, `haru` 43) |
| Cut by word vocabulary | 19 kinds | The misspelled `figurnes` is not in it |
| Cutting new words | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → one piece |
| Hangul example | 13 characters → 35 UTF-8 bytes | Haru is arranging the figurines (each Korean character is 3 bytes) |

Merge order (first ten): i+n (9) · s+space (8) · space+t (8) · h+e (8) · ␣t+he (6) · ␣the+space (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). In round twenty-one `figurines␣` and in round thirty `robot` become one piece each. On a tie, the pair that appears first in the text is chosen.

## Page structure (10 parts, 39 lines)

1. Intro: 177 characters become 66 pieces (3D merge terrain) · 2. Merging the most frequent pair · 3. Words or characters? · 4. Vocabulary and IDs · 5. 30 merges (3D terrain + token-count curve; Haru tires, Sia and Moa help) · 6. After learning: cutting new words · 7. Sources and Hangul · 8. Code: core lines · 9. Result: pieces → numbers → vectors (3D points) · 10. Summary and trade-offs

- Speakers: Assistant Haru 23 · Intern Sia 10 · Intern Moa 6. The name label and bubble border color change by speaker.
- 3D merge terrain: x = character position, y = piece length, z = number of merges. Pieces grow longer with each merge and the line gets shorter.
- 3D vectors: coordinates from SVD reduction (to 3 dimensions) of PPMI counts of how often tokens appear together within two positions in this passage (the first axis, which only captures 'frequency', is skipped). Real model vectors have hundreds to thousands of dimensions.
- Axis colors: x `#e4572e`, y `#2a9d6f` (up), z `#1f8fd6`, right-handed coordinate system.

## Folder

| Path | Content |
|---|---|
| `index.html` | Finished page (one file, about 296 KB) |
| `images/cover.webp` | Cover and home-card thumbnail (960×540, title overlaid) |
| `images/scene_part5.webp` | Part 5 scene cut "I'll count" (480×480) — shown at the bottom right of the stage while Sia and Moa help |
| `images/src/` | Original Genspark images (cover 2048×1152, scenes 1024×1024) |
| `data/bpe_run.json` | Experiment record: 30 merges, token line per round, top 6 pair counts, vocabulary and IDs, cutting new words, Hangul bytes, 3D vectors |
| `data/haru_lines.json` · `data/haru_exp.json` | Lines [screen and reading] and speaker/expression key for each line |
| `data/sprites.json` | Speech-bubble faces, 16 images (Haru 8 · Sia 4 · Moa 4, 216px WebP) |
| `tools/experiment.py` | Experiment reproduction (numpy, no randomness — running twice gives the same file) |
| `tools/bpe_reel.py` | The same 19 lines as the code panel on the page (`177 66`, `51 43` output) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Lines, face art, cover (original with title overlay and resize) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Page shell, scenes, build |

To rebuild (from the top folder of the repository, with `../fruitfly-lab-expressions` next to it):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Sources

- Experiment idea: the reel "Machine Learning from Scratch, part 52: Tokenization". No original video, sound, or art was used; the same method was rerun in a short code sample, with a new text about Haru's research lab.
- BPE origin: Philip Gage, "A New Algorithm for Data Compression", *C Users Journal*, February 1994.
- Subword translation: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Cover and part 5 scene cut: 16-bit RPG pixel art generated with Genspark (character-pack art attached as a reference image).
- Haru, Sia, and Moa art: [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) character pack. Haru E07·E01·E08·E04·E09·E12·E10·E20 (sweat, tired scenes); Sia and Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 下雨实验室：把文字切成碎片——词元切分（BPE）

**AHNBOAT LAB · 助手下雨的3维实验室 · EP.05** — Lab Town 2楼实验室的空中实验台 (11, 5, 4)：https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- 实验页面：https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html
- 实验室主页：https://www.ahnboat.xyz/

![封面](images/cover.webp)

## 语言

本系列有韩文原版和6个外文版本。

- 选择方法：在页面顶部菜单的🌐语言选择框或右下角🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩文页面时，如果浏览器语言受支持，会自动切换到该语言版本。通过译文地址进入则直接打开。
- 在地址末尾加上`?lang=en`等参数，即可直接以该语言打开。
- 译文文件命名为`名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## 要做什么

问题只有一个：**应该把文字切成什么样的碎片，模型才好读？** 我们把一段英文按字符切开，再把最常相邻的配对合并30次（BPE，Byte Pair Encoding）。助手下雨讲解时手动数到30次就喘不过气，实习生西娅和茉雅一起帮忙数到最后。

文本是以下雨研究室的故事重新撰写的。

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## 关键数字

| 项目 | 数值 | 说明 |
|---|---:|---|
| 逐字符切分的词元 | **177** | 与字符数相同（包括空格和句号） |
| 合并30次后的词元 | **66** | 30次合并均出现至少2次的配对 |
| 缩短后的长度 | **2.7倍** | 177 / 66 = 2.68 |
| 词典 | 51 | 字符21 + 合并碎片30，编号按创建顺序（`in` 为21号，`haru` 为43号） |
| 按单词词典切分 | 19种 | 拼写错误的`figurnes`不在词典中 |
| 切分新单词 | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s，`figurines` → 一个碎片 |
| 韩文示例 | 13个字符 → UTF-8 35字节 | 下路在整理手办（每个汉字3字节） |

合并顺序（前十）：i+n（9次）· s+空格（8）· 空格+t（8）· h+e（8）· ␣t+he（6）· ␣the+空格（6）· i+s␣（4）· s+o（4）· in+g（4）· h+a（3）。第二十一次时`figurines␣`，第三十次时`robot`成为一个碎片。配对次数相同则选文中先出现的。

## 页面结构（10个部分，39句台词）

1. 开场：177个字符变为66个碎片（3D合并地形）· 2. 合并最常见的配对 · 3. 单词还是字符 · 4. 词典与编号 · 5. 30次合并（3D地形 + 词元数曲线，下雨累了，西娅和茉雅帮忙）· 6. 学完之后：切分新单词 · 7. 出处与韩文 · 8. 代码：核心行 · 9. 结果：碎片 → 数字 → 向量（3D点）· 10. 总结与代价

- 说话人：助手下雨 23 · 实习生西娅 10 · 实习生茉雅 6。气泡名字与边框颜色随说话人变化。
- 3D合并地形：x = 字符位置，y = 碎片长度，z = 合并次数。合并越多，碎片越长，文本越短。
- 3D向量：本文中前后两个词元共同出现次数（PPMI）经SVD降到3维的坐标（跳过只表示“常见程度”的第一轴）。真实模型的向量为数百到数千维。
- 轴颜色：x `#e4572e`，y `#2a9d6f`（向上），z `#1f8fd6`，右手坐标系。

## 文件夹

| 路径 | 内容 |
|---|---|
| `index.html` | 完成的页面（单文件，约296 KB） |
| `images/cover.webp` | 封面与首页卡片缩略图（960×540，带标题） |
| `images/scene_part5.webp` | 第5部分场景截图“我来数！”（480×480）—— 西娅和茉雅帮忙的台词期间，显示在舞台右下角 |
| `images/src/` | Genspark原始图（封面2048×1152，场景1024×1024） |
| `data/bpe_run.json` | 实验记录：30次合并、每轮的词元行、配对次数前6、词典与编号、新单词切分、韩文字节、3D向量 |
| `data/haru_lines.json` · `data/haru_exp.json` | 台词［屏幕用、朗读用］以及每句台词的说话人和表情键 |
| `data/sprites.json` | 气泡头像16张（下雨8 · 西娅4 · 茉雅4，216px WebP） |
| `tools/experiment.py` | 实验复现（numpy，无随机数——两次运行得到相同文件） |
| `tools/bpe_reel.py` | 与页面代码面板相同的19行（输出`177 66`、`51 43`） |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | 台词、头像图、封面（在原图上加标题与缩小） |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | 页面框架、场景与构建 |

重新生成（在仓库根目录，且旁边有`../fruitfly-lab-expressions`时）：

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## 出处

- 实验灵感：“Machine Learning from Scratch, part 52: Tokenization”视频。未使用原视频的影像、声音或图像，而是用同样思路的简短代码，加入下雨研究室的故事重新撰写和运行。
- BPE起源：Philip Gage，“A New Algorithm for Data Compression”，*C Users Journal*，1994年2月。
- 子词翻译：Rico Sennrich、Barry Haddow、Alexandra Birch，*Neural Machine Translation of Rare Words with Subword Units*，ACL 2016，arXiv:1508.07909。
- 封面与第5部分场景截图：Genspark生成的16位RPG像素艺术（以角色包图片作为参考图生成）。
- 下雨、西娅、茉雅的插画：[fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)角色包。下雨 E07·E01·E08·E04·E09·E12·E10·E20（汗珠、疲惫场景），西娅、茉雅 E08·E07·E09·E01·E04。

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# ハルの実験室：文章をかけらに — トークン分割（BPE）

**AHNBOAT LAB · 助手ハルの3次元実験室 · EP.05** — ラボタウン2階の実験室の空中実験台 (11, 5, 4)：https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- 実験ページ：https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html
- 研究室ホーム：https://www.ahnboat.xyz/

![表紙](images/cover.webp)

## 言語

このシリーズは韓国語の原本と外国語版6種で見られます。

- 選び方：画面上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語ページに初めて入ったとき、ブラウザの言語が対応言語ならその言語版に移ります。翻訳版のアドレスで入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語で直接開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 直接見る |
|---|---|---|
| 한국어 | `index.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## 何をするか

問いは一つです。**文章をどんなかけらに切れば、モデルが読みやすいのか？** 英語の文章一段落を一文字ずつ切り、最も頻繁に隣り合う組を30回まとめます（BPE、Byte Pair Encoding）。助手のハルが説明しながら30回を手で数えて息切れすると、インターンのシアとモアが手伝って最後まで数えます。

文章はハルの研究室の話として新しく書きました。

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## 主な数字

| 項目 | 値 | 備考 |
|---|---:|---|
| 一文字ずつ切ったトークン | **177** | 文字数のまま（スペース・句点を含む） |
| 30回まとめた後のトークン | **66** | 30回すべて2回以上出た組 |
| 短くなった長さ | **2.7倍** | 177 / 66 = 2.68 |
| 辞書 | 51 | 文字21 + まとめたかけら30、番号は作られた順（`in` は21番、`haru` は43番） |
| 単語辞書で切ると | 19種類 | 綴りの違う `figurnes` は辞書にない |
| 新しい単語を切る | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s、`figurines` → 1かけら |
| ハングルの例 | 13文字 → UTF-8 35バイト | ハルがフィギュアを整理しています（ハングルは1文字3バイト） |

합치기 순서(앞 열 개): i+n(9번) · s+띄어쓰기(8) · 띄어쓰기+t(8) · h+e(8) · ␣t+he(6) · ␣the+띄어쓰기(6) · i+s␣(4) · s+o(4) · in+g(4) · h+a(3). 스물한 번째에 `figurines␣`, 서른 번째에 `robot`이 한 조각이 됩니다. 짝 횟수가 같으면 글에서 먼저 나온 짝을 고릅니다.

## ページの構成（10パート、セリフ39個）

1. イントロ：177文字が66かけらに（3Dのまとめの地形）· 2. 最も多い組をくっつける · 3. 単語か文字か · 4. 辞書と番号 · 5. 30回のまとめ（3Dの地形＋トークン数の曲線、ハルが疲れてシア・モアが助ける）· 6. 学んだあと：新しい単語を切る · 7. 出典と、ハングル · 8. コード：核心の行 · 9. 結果：かけら → 数字 → ベクトル（3D点）· 10. まとめと代償

- 話し手：助手ハル 23 · インターンのシア 10 · インターンのモア 6。吹き出しの名前と枠の色は話し手によって変わります。
- 3Dのまとめの地形：x = 文字の位置、y = かけらの長さ、z = まとめた回数。まとめるほどかけらは長くなり、列は短くなります。
- 3Dベクトル：この文の中で前後2トークン内に一緒に出た回数（PPMI）をSVDで3次元に縮めた座標です（第1軸は「よく出る」だけを表すので飛ばしています）。実際のモデルのベクトルは数百〜数千次元です。
- 軸の色は x `#e4572e`、y `#2a9d6f`（上）、z `#1f8fd6`、右手座標系です。

## フォルダ

| パス | 内容 |
|---|---|
| `index.html` | 完成ページ（1ファイル、約296 KB） |
| `images/cover.webp` | 表紙・ホームカードのサムネイル（960×540、タイトル入り） |
| `images/scene_part5.webp` | パート5の場面カット「私が数えます」（480×480）— シアとモアが手伝うセリフのあいだ、ステージの右下に出ます |
| `images/src/` | Gensparkの絵の原本（表紙2048×1152、場面1024×1024） |
| `data/bpe_run.json` | 実験記録：まとめ30個、回ごとのトークンの行、ペアの回数の上位6個、辞書・番号、新しい単語の切り方、ハングルのバイト、3Dベクトル |
| `data/haru_lines.json` · `data/haru_exp.json` | セリフ［画面用、読み上げ用］とセリフごとの話し手・表情のキー |
| `data/sprites.json` | 吹き出しの顔16枚（ハル8・シア4・モア4、216px WebP） |
| `tools/experiment.py` | 実験の再現（numpy、乱数なし — 2回回しても同じファイル） |
| `tools/bpe_reel.py` | ページのコードパネルと同じ19行（`177 66`、`51 43`を出力） |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | ページの枠と場面、ビルド |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | ページの枠と場面、ビルド |

作り直し（リポジトリの最上位フォルダで、隣に`../fruitfly-lab-expressions`があるとき）：

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## 出典

- 実験のアイデア：「Machine Learning from Scratch, part 52: Tokenization」のリール。元の映像・音声・絵は使っておらず、同じ方式の短いコードに、ハルの研究室の話として新しく書いた文章を入れて回し直しました。
- BPEの始まり：Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, 1994年2月。
- 単語の断片による翻訳：Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- 表紙と5番パートの場面カット：Genspark で生成した16ビットRPGドット絵（キャラクターパックの絵を参考画像として添えて生成）。
- ハル・シア・モアの絵：[fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) キャラクターパック。ハル E07·E01·E08·E04·E09·E12·E10·E20（汗、疲れた場面）、シア・モア E08·E07·E09·E01·E04。

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Haru laboratoriyasi: matnni boʻlaklarga boʻlish — tokenizatsiya (BPE)

**AHNBOAT LAB · yordamchi Haruning 3oʻlchamli laboratoriyasi · EP.05** — Lab shahri 2-qavat tajriba xonasidagi havodagi tajriba stoli (11, 5, 4): https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Tajriba sahifasi: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html
- Laboratoriya bosh sahifasi: https://www.ahnboat.xyz/

![Muqova](images/cover.webp)

## Til

Bu seriyani koreys asl nusxasi va 6 ta chet tilidagi nusxada koʻrish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash katagi yoki oʻng pastdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreyscha sahifaga birinchi kirilganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi nusxaga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshilsa, oʻsha tilda darhol ochiladi.
- Til fayllari `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Nima qilinadi

Savol bitta: **model oʻqishi uchun matnni qanday boʻlaklarga kesish kerak?** Ingliz tilidagi bir xatboshini harfma-harf kesib, eng tez-tez yonma-yon turgan juftlikni 30 marta birlashtiramiz (BPE, Byte Pair Encoding). Yordamchi Haru tushuntirayotib 30 ta birlashtirishni qoʻlda sanaganda nafasi qisildi; stajyorlar Sia va Moa yordam berib, oxirigacha birga sanashadi.

Matn Haruning laboratoriya hikoyasi asosida yangidan yozilgan.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Asosiy raqamlar

| Koʻrsatkich | Qiymat | Izoh |
|---|---:|---|
| Harfma-harf kesilgan tokenlar | **177** | Harf soni aynan (boʻsh joy va nuqta ham) |
| 30 marta birlashtirilgach tokenlar | **66** | 30 ta birlashtirishning hammasi kamida 2 marta uchragan juftliklar |
| Qisqaroq uzunlik | **2.7 marta** | 177 / 66 = 2.68 |
| Lugʻat | 51 | Harf 21 + birlashtirilgan boʻlak 30, raqamlar yaratilish tartibida (`in` — 21, `haru` — 43) |
| Soʻz lugʻati bilan kesilsa | 19 xil | Harfi xato `figurnes` lugʻatda yoʻq |
| Yangi soʻzni kesish | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → bitta boʻlak |
| Koreyscha misol | 13 harf → UTF-8 35 bayt | Haru figuralarni tartibga soladi (har bir koreys harfi 3 bayt) |

Birlashtirish tartibi (dastlabki oʻnta): i+n (9) · s+boʻsh joy (8) · boʻsh joy+t (8) · h+e (8) · ␣t+he (6) · ␣the+boʻsh joy (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). Yigirma birinchisida `figurines␣`, oʻttizinchisida `robot` bitta boʻlak boʻladi. Juftlik soni teng boʻlsa, matnda oldin uchragan juftlik tanlanadi.

## Sahifa tuzilishi (10 qism, 39 replika)

1. Kirish: 177 harf 66 boʻlakka (3D birlashtirish relyefi) · 2. Eng koʻp juftlikni birlashtirish · 3. Soʻzmi yoki harfmi · 4. Lugʻat va raqamlar · 5. 30 marta birlashtirish (3D relyef + token egri chizigʻi, Haru charchaydi, Sia va Moa yordam beradi) · 6. Oʻrganilgandan keyin: yangi soʻzni kesish · 7. Manbalar va koʻreyscha · 8. Kod: asosiy qatorlar · 9. Natija: boʻlak → raqam → vektor (3D nuqta) · 10. Xulosa va narx

- Gapiruvchilar: yordamchi Haru 23 · stajyor Sia 10 · stajyor Moa 6. Replika nomi va chegarasi gapiruvchiga qarab oʻzgaradi.
- 3D birlashtirish relyefi: x = harf oʻrni, y = boʻlak uzunligi, z = birlashtirish soni. Koʻp birlashtirilgan sari boʻlaklar uzunlashadi, qatorlar qisqaradi.
- 3D vektor: shu matnda ketma-ket ikki token ichida birga kelish soni (PPMI) SVD bilan 3 oʻlchamga siqilgan koordinatalar (birinchi oʻq “tez-tez uchraydi” degan maʼlumotni olgani uchun tashlab yuboriladi). Haqiqiy modelning vektorlari yuzlab–minglab oʻlchamli.
- Oʻq ranglari: x `#e4572e`, y `#2a9d6f` (yuqoriga), z `#1f8fd6`, oʻng qoʻl koordinatalar tizimi.

## Papka

| Yoʻl | Mazmun |
|---|---|
| `index.html` | Tayyor sahifa (bitta fayl, taxminan 296 KB) |
| `images/cover.webp` | Muqova va bosh sahifa kartasi rasmi (960×540, sarlavha qoʻyilgan) |
| `images/scene_part5.webp` | 5-qism sahna kadri “Men sanayman” (480×480) — Sia va Moa yordam berayotgan replikalar vaqtida sahnaning oʻng pastida chiqadi |
| `images/src/` | Genspark rasm asli (muqova 2048×1152, sahna 1024×1024) |
| `data/bpe_run.json` | Tajriba yozuvi: 30 ta birlashtirish, har qadamda token qatori, eng koʻp juftliklarning 6 tasi, lugʻat va raqamlar, yangi soʻzlarni kesish, koreyscha baytlar, 3D vektorlar |
| `data/haru_lines.json` · `data/haru_exp.json` | Replikalar [ekran uchun va oʻqish uchun] va har bir replika uchun gapiruvchi hamda ifoda kaliti |
| `data/sprites.json` | Nutq pufagi yuzlari 16 ta (Haru 8 · Sia 4 · Moa 4, 216px WebP) |
| `tools/experiment.py` | Tajribani takrorlash (numpy, tasodifiy sonlar yoʻq — ikki marta ishlatsangiz ham bir xil fayl) |
| `tools/bpe_reel.py` | Sahifadagi kod panelidagi bilan bir xil 19 qator (`177 66`, `51 43` chiqishi) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Replikalar, yuz rasmlari, muqova (asl rasmga sarlavha qoʻyish va kichraytirish) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Sahifa tuzilmasi, sahnalar, yigʻish |

Qayta yasash (repozitoriyaning yuqori papkasidan, yonida `../fruitfly-lab-expressions` boʻlsa):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Manba

- Tajriba gʻoyasi: “Machine Learning from Scratch, part 52: Tokenization” seriyasi. Asl video, ovoz va rasmlar ishlatilmagan; oʻsha usulda qisqa kod olinib, Haruning laboratoriya hikoyasi bilan yangi matn yozib qayta ishlatildi.
- BPE boshlanishi: Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, 1994-yil fevral.
- Soʻz boʻlaklari tarjimasi: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Muqova va 5-qism sahna kadri: Genspark yordamida yaratilgan 16 bitli RPG piksel-art (personaj toʻplami rasmi havola sifatida berilgan).
- Haru, Sia va Moa rasmlari: [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) personaj toʻplami. Haru E07·E01·E08·E04·E09·E12·E10·E20 (ter tomchilari, charchagan sahnalar); Sia va Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Лаборатория Харu: Разрезать текст на части — токенизация (BPE)

**AHNBOAT LAB · Трёхмерная лаборатория Харu · ЭП.05** — воздушный стол (11, 5, 4) в комнате экспериментов на 2 этаже: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Страница опыта: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html
- Главная лаборатории: https://www.ahnboat.xyz/

![Обложка](images/cover.webp)

## Язык

Этот цикл доступен на корейском (оригинал) и на шести других языках.

- Как выбрать: в верхнем меню выберите поле 🌐 Язык или нажмите баннер 🌐 в правом нижнем углу. Выбор запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы попадаете на его версию. Если открыть адрес перевода, страница откроется как есть.
- Добавьте `?lang=en` в конец адреса, чтобы сразу открыть нужный язык.
- Файлы переводов называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Что здесь происходит

Вопрос один: **на какие части надо резать текст, чтобы модели было удобно его читать?** Берём один абзац английского текста, режем по одной букве и 30 раз склеиваем самую частую пару соседних частей (BPE, Byte Pair Encoding). Лаборант Хару объясняет, но устаёт от счёта на 30 шагов, и стажёрки Сия и Моа помогают досчитать до конца.

Текст написан заново, как история лаборатории Харu.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Ключевые числа

| Пункт | Значение | Примечание |
|---|---:|---|
| Токены при разрезании по одной букве | **177** | Столько же, сколько букв (с пробелами и точками) |
| Токены после 30 склеек | **66** | Все 30 пар встречаются не реже 2 раз |
| Во сколько раз короче | **2,7×** | 177 / 66 = 2.68 |
| Словарь | 51 | Буквы 21 + склеенные части 30, номер — по порядку создания (`in` 21, `haru` 43) |
| При разрезании по словам | 19 вариантов | Опечатка `figurnes` отсутствует в словаре |
| Разрезание новых слов | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → одна часть |
| Пример на хангыле | 13 слогов → 35 байт UTF-8 | Хару расставляет фигурки (по 3 байта на букву кириллицы) |

Порядок склеек (первые десять): i+n (9) · s+пробел (8) · пробел+t (8) · h+e (8) · ␣t+he (6) · ␣the+пробел (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). На двадцать первом шаге `figurines␣`, на тридцатом `robot` становятся одной частью. При равном счёте берётся пара, которая раньше встречается в тексте.

## Структура страницы (10 частей, 39 реплик)

1. Вступление: 177 символов в 66 частей (трёхмерный рельеф склеек) · 2. Склеиваем самую частую пару · 3. Слова или буквы? · 4. Словарь и номера · 5. 30 склеек (трёхмерный рельеф + кривая токенов; Хару устаёт, Сия и Моа помогают) · 6. После обучения: разрезать новые слова · 7. Источники и хангыль · 8. Код: основные строки · 9. Итог: части → номера → векторы (трёхмерные точки) · 10. Итоги и цена

- Говорящие: лаборант Хару 23 · стажёрка Сия 10 · стажёрка Моа 6. Имя в облачке и цвет рамки меняются в зависимости от говорящего.
- Трёхмерный рельеф склеек: x — позиция буквы, y — длина части, z — число склеек. Чем больше склеек, тем длиннее части и короче последовательность.
- Трёхмерные векторы: координаты после SVD от матрицы PPMI, то есть от совместной встречаемости двух токенов рядом в этом тексте (первую ось, которая просто отражает частоту, пропускаем). У настоящих моделей векторы имеют сотни или тысячи измерений.
- Цвета осей: x `#e4572e`, y `#2a9d6f` (вверх), z `#1f8fd6`, правая система координат.

## Папка

| Путь | Содержание |
|---|---|
| `index.html` | Готовая страница (один файл, около 296 КБ) |
| `images/cover.webp` | Миниатюры обложки и карточки на главной (960×540, с названием) |
| `images/scene_part5.webp` | Кадр пятой части «Я посчитаю» (480×480) — появляется в правом нижнем углу сцены во время реплик Сии и Моа |
| `images/src/` | Исходные рисунки Genspark (обложка 2048×1152, сцены 1024×1024) |
| `data/bpe_run.json` | Журнал опыта: 30 склеек, строка токенов на каждом проходе, топ-6 пар, словарь и номера, разрезание новых слов, байты хангыля, трёхмерные векторы |
| `data/haru_lines.json` · `data/haru_exp.json` | Реплики [для экрана, для чтения] и ключи говорящего и выражения для каждой реплики |
| `data/sprites.json` | 16 лиц для облачек (Хару 8 · Сия 4 · Моа 4, WebP 216 px) |
| `tools/experiment.py` | Воспроизведение опыта (numpy, без случайных чисел: два запуска дают одинаковые файлы) |
| `tools/bpe_reel.py` | Те же 19 строк, что на панели кода страницы (`177 66`, `51 43`) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Реплики, рисунки лиц, обложка (наложение названия и уменьшение исходника) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Каркас страницы, сцены, сборка |

Пересборка (из корневой папки репозитория, при наличии `../fruitfly-lab-expressions`):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Источник

- Идея опыта: ролик “Machine Learning from Scratch, part 52: Tokenization”. Исходное видео, звук и рисунки не использовались: метод тот же, короткий код, а текст написан заново про лабораторию Харu, и расчёт повторён.
- Первая BPE: Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, февраль 1994.
- Перевод частичных слов: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Обложка и кадр пятой части: 16-битная RPG пиксель-арт, сгенерированный в Genspark (рисунки персонажей подавались как референс).
- Рисунки Хару, Сии и Моа: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/). Хару E07·E01·E08·E04·E09·E12·E10·E20 (капли пота, усталые сцены); Сия и Моа E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm của Haru: Chia văn bản thành mảnh — tách token (BPE)

**AHNBOAT LAB · Phòng thí nghiệm 3D của trợ lý Haru · EP.05** — Bàn thí nghiệm trên không (11, 5, 4) trong phòng thí nghiệm tầng 2 của Lab Town: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Trang thí nghiệm: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html
- Trang chủ phòng thí nghiệm: https://www.ahnboat.xyz/

![Bìa](images/cover.webp)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản ngoại ngữ.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì trang sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Làm gì

Câu hỏi chỉ có một: **nên cắt văn bản thành những mảnh nào để mô hình đọc dễ nhất?** Chúng ta tách một đoạn tiếng Anh thành từng ký tự rồi gộp 30 lần cặp đi liền nhau hay gặp nhất (BPE, Byte Pair Encoding). Khi trợ lý Haru mệt vì đếm 30 lần, thực tập sinh Sia và Moa giúp và cùng đếm đến cuối.

Văn bản được viết mới theo câu chuyện phòng thí nghiệm của Haru.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Số liệu chính

| Mục | Giá trị | Ghi chú |
|---|---:|---|
| Token khi cắt từng ký tự | **177** | Đúng bằng số ký tự (kể cả dấu cách và dấu chấm) |
| Token sau 30 lần gộp | **66** | Mọi cặp trong 30 lần gộp đều xuất hiện từ 2 lần trở lên |
| Độ dài đã ngắn đi | **2,7 lần** | 177 / 66 = 2.68 |
| Từ điển | 51 | 21 ký tự + 30 mảnh đã gộp, số thứ tự theo thứ tự tạo (`in` là 21, `haru` là 43) |
| Cắt theo từ điển từ | 19 loại | `figurnes` viết sai không có trong từ điển |
| Cắt từ mới | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → một mảnh |
| Ví dụ tiếng Hàn | 13 ký tự → 35 byte UTF-8 | Haru đang dọn dẹp mô hình (mỗi ký tự Hangul 3 byte) |

Thứ tự gộp (mười lượt đầu): i+n (9 lần) · s+dấu cách (8) · dấu cách+t (8) · h+e (8) · ␣t+he (6) · ␣the+dấu cách (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). Lượt hai mươi mốt thành `figurines␣`, lượt ba mươi thành `robot`. Nếu số lần bằng nhau thì chọn cặp xuất hiện trước trong văn bản.

## Cấu trúc trang (10 phần, 39 lời thoại)

1. Mở đầu: 177 ký tự thành 66 mảnh (địa hình gộp 3D) · 2. Gộp cặp nhiều nhất · 3. Từ hay ký tự? · 4. Từ điển và số thứ tự · 5. 30 lần gộp (địa hình 3D + đường số token, Haru mệt, Sia và Moa giúp) · 6. Sau khi học: cắt từ mới · 7. Nguồn gốc và tiếng Hàn · 8. Code: các dòng cốt lõi · 9. Kết quả: mảnh → số → vector (điểm 3D) · 10. Tóm tắt và cái giá phải trả

- Người nói: trợ lý Haru 23 · thực tập sinh Sia 10 · thực tập sinh Moa 6. Tên và màu viền bong bóng thoại đổi theo người nói.
- Địa hình gộp 3D: x = vị trí ký tự, y = độ dài mảnh, z = số lần gộp. Gộp càng nhiều thì mảnh càng dài và chuỗi càng ngắn.
- Vector 3D: tọa độ thu gọn bằng SVD từ số lần (PPMI) hai token đứng gần nhau trong văn bản này (bỏ qua trục đầu vì chỉ chứa "xuất hiện nhiều"). Vector của mô hình thật có hàng trăm đến hàng nghìn chiều.
- Màu trục: x `#e4572e`, y `#2a9d6f` (trên), z `#1f8fd6`, hệ tọa độ bàn tay phải.

## Thư mục

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Trang hoàn chỉnh (một tệp, khoảng 296 KB) |
| `images/cover.webp` | Ảnh thu nhỏ bìa và thẻ trang chủ (960×540, có chữ tiêu đề) |
| `images/scene_part5.webp` | Cảnh phần 5 "Để tôi đếm" (480×480) — hiện ở góc dưới bên phải sân khấu khi Sia và Moa giúp đỡ |
| `images/src/` | Ảnh gốc Genspark (bìa 2048×1152, cảnh 1024×1024) |
| `data/bpe_run.json` | Bản ghi thí nghiệm: 30 lần gộp, dòng token theo lượt, 6 cặp xuất hiện nhiều nhất, từ điển và số thứ tự, cắt từ mới, số byte tiếng Hàn, vector 3D |
| `data/haru_lines.json` · `data/haru_exp.json` | Lời thoại [bản hiển thị, bản đọc] và khóa người nói, biểu cảm theo từng câu |
| `data/sprites.json` | 16 ảnh khuôn mặt bong bóng thoại (Haru 8 · Sia 4 · Moa 4, WebP 216px) |
| `tools/experiment.py` | Tái tạo thí nghiệm (numpy, không có số ngẫu nhiên — chạy hai lần cho cùng tệp) |
| `tools/bpe_reel.py` | Đúng 19 dòng trong bảng code của trang (`177 66`, `51 43` khi in ra) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Lời thoại, ảnh khuôn mặt, bìa (chỉnh sửa và thu nhỏ từ ảnh gốc) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Khung trang, cảnh và build |

Tạo lại (ở thư mục gốc kho, khi có `../fruitfly-lab-expressions` bên cạnh):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Nguồn

- Ý tưởng thí nghiệm: video "Machine Learning from Scratch, part 52: Tokenization". Không dùng video, âm thanh hay hình ảnh gốc; chúng tôi viết lại đoạn code ngắn theo cách tương tự và thêm văn bản mới theo câu chuyện phòng thí nghiệm của Haru.
- BPE gốc: Philip Gage, "A New Algorithm for Data Compression", *C Users Journal*, tháng 2 năm 1994.
- Dịch mảnh từ: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Bìa và cảnh phần 5: pixel art RPG 16-bit tạo bằng Genspark (tranh nhân vật được dùng làm ảnh tham chiếu).
- Tranh Haru, Sia, Moa: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/). Haru E07·E01·E08·E04·E09·E12·E10·E20 (giọt mồ hôi, cảnh mệt); Sia·Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Haru's Lab: Cutting Text into Pieces — Tokenization (BPE)

**AHNBOAT LAB · Assistant Haru's 3D Lab · EP.05** — floating lab bench (11, 5, 4) in the 2nd-floor lab room of Lab Town: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Experiment page: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html
- Lab home: https://www.ahnboat.xyz/

![Cover](images/cover.webp)

## Language

This series is available in the original Korean and six translations.

- How to choose: pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on first visit to the Korean page, if the browser language is supported, it moves to that language's version. Opening a translated URL keeps it as is.
- Append `?lang=en` (and so on) to the URL to open that language directly.
- Translated files are named `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## What it does

The question is one: **into what pieces should text be cut so a model can read it well?** We cut one paragraph of English into single characters, then merge the most frequent adjacent pair 30 times (BPE, Byte Pair Encoding). When Assistant Haru gets out of breath counting by hand, Interns Sia and Moa help count through to the end.

The text was newly written about Haru's research lab.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Key numbers

| Item | Value | Notes |
|---|---:|---|
| Tokens, one character at a time | **177** | Same as character count (spaces and periods included) |
| Tokens after 30 merges | **66** | Pairs that appeared at least twice across all 30 merges |
| Length reduction | **2.7×** | 177 / 66 = 2.68 |
| Vocabulary | 51 | 21 characters + 30 merged pieces; IDs follow creation order (`in` 21, `haru` 43) |
| Cut by word vocabulary | 19 kinds | The misspelled `figurnes` is not in it |
| Cutting new words | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → one piece |
| Hangul example | 13 characters → 35 UTF-8 bytes | Haru is arranging the figurines (each Korean character is 3 bytes) |

Merge order (first ten): i+n (9) · s+space (8) · space+t (8) · h+e (8) · ␣t+he (6) · ␣the+space (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). In round twenty-one `figurines␣` and in round thirty `robot` become one piece each. On a tie, the pair that appears first in the text is chosen.

## Page structure (10 parts, 39 lines)

1. Intro: 177 characters become 66 pieces (3D merge terrain) · 2. Merging the most frequent pair · 3. Words or characters? · 4. Vocabulary and IDs · 5. 30 merges (3D terrain + token-count curve; Haru tires, Sia and Moa help) · 6. After learning: cutting new words · 7. Sources and Hangul · 8. Code: core lines · 9. Result: pieces → numbers → vectors (3D points) · 10. Summary and trade-offs

- Speakers: Assistant Haru 23 · Intern Sia 10 · Intern Moa 6. The name label and bubble border color change by speaker.
- 3D merge terrain: x = character position, y = piece length, z = number of merges. Pieces grow longer with each merge and the line gets shorter.
- 3D vectors: coordinates from SVD reduction (to 3 dimensions) of PPMI counts of how often tokens appear together within two positions in this passage (the first axis, which only captures 'frequency', is skipped). Real model vectors have hundreds to thousands of dimensions.
- Axis colors: x `#e4572e`, y `#2a9d6f` (up), z `#1f8fd6`, right-handed coordinate system.

## Folder

| Path | Content |
|---|---|
| `index.html` | Finished page (one file, about 296 KB) |
| `images/cover.webp` | Cover and home-card thumbnail (960×540, title overlaid) |
| `images/scene_part5.webp` | Part 5 scene cut "I'll count" (480×480) — shown at the bottom right of the stage while Sia and Moa help |
| `images/src/` | Original Genspark images (cover 2048×1152, scenes 1024×1024) |
| `data/bpe_run.json` | Experiment record: 30 merges, token line per round, top 6 pair counts, vocabulary and IDs, cutting new words, Hangul bytes, 3D vectors |
| `data/haru_lines.json` · `data/haru_exp.json` | Lines [screen and reading] and speaker/expression key for each line |
| `data/sprites.json` | Speech-bubble faces, 16 images (Haru 8 · Sia 4 · Moa 4, 216px WebP) |
| `tools/experiment.py` | Experiment reproduction (numpy, no randomness — running twice gives the same file) |
| `tools/bpe_reel.py` | The same 19 lines as the code panel on the page (`177 66`, `51 43` output) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Lines, face art, cover (original with title overlay and resize) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Page shell, scenes, build |

To rebuild (from the top folder of the repository, with `../fruitfly-lab-expressions` next to it):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Sources

- Experiment idea: the reel "Machine Learning from Scratch, part 52: Tokenization". No original video, sound, or art was used; the same method was rerun in a short code sample, with a new text about Haru's research lab.
- BPE origin: Philip Gage, "A New Algorithm for Data Compression", *C Users Journal*, February 1994.
- Subword translation: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Cover and part 5 scene cut: 16-bit RPG pixel art generated with Genspark (character-pack art attached as a reference image).
- Haru, Sia, and Moa art: [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) character pack. Haru E07·E01·E08·E04·E09·E12·E10·E20 (sweat, tired scenes); Sia and Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Haru's Lab: Cutting Text into Pieces — Tokenization (BPE)

**AHNBOAT LAB · Assistant Haru's 3D Lab · EP.05** — floating lab bench (11, 5, 4) in the 2nd-floor lab room of Lab Town: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Experiment page: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html
- Lab home: https://www.ahnboat.xyz/

![Cover](images/cover.webp)

## Language

This series is available in the original Korean and six translations.

- How to choose: pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on first visit to the Korean page, if the browser language is supported, it moves to that language's version. Opening a translated URL keeps it as is.
- Append `?lang=en` (and so on) to the URL to open that language directly.
- Translated files are named `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## What it does

The question is one: **into what pieces should text be cut so a model can read it well?** We cut one paragraph of English into single characters, then merge the most frequent adjacent pair 30 times (BPE, Byte Pair Encoding). When Assistant Haru gets out of breath counting by hand, Interns Sia and Moa help count through to the end.

The text was newly written about Haru's research lab.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Key numbers

| Item | Value | Notes |
|---|---:|---|
| Tokens, one character at a time | **177** | Same as character count (spaces and periods included) |
| Tokens after 30 merges | **66** | Pairs that appeared at least twice across all 30 merges |
| Length reduction | **2.7×** | 177 / 66 = 2.68 |
| Vocabulary | 51 | 21 characters + 30 merged pieces; IDs follow creation order (`in` 21, `haru` 43) |
| Cut by word vocabulary | 19 kinds | The misspelled `figurnes` is not in it |
| Cutting new words | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → one piece |
| Hangul example | 13 characters → 35 UTF-8 bytes | Haru is arranging the figurines (each Korean character is 3 bytes) |

Merge order (first ten): i+n (9) · s+space (8) · space+t (8) · h+e (8) · ␣t+he (6) · ␣the+space (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). In round twenty-one `figurines␣` and in round thirty `robot` become one piece each. On a tie, the pair that appears first in the text is chosen.

## Page structure (10 parts, 39 lines)

1. Intro: 177 characters become 66 pieces (3D merge terrain) · 2. Merging the most frequent pair · 3. Words or characters? · 4. Vocabulary and IDs · 5. 30 merges (3D terrain + token-count curve; Haru tires, Sia and Moa help) · 6. After learning: cutting new words · 7. Sources and Hangul · 8. Code: core lines · 9. Result: pieces → numbers → vectors (3D points) · 10. Summary and trade-offs

- Speakers: Assistant Haru 23 · Intern Sia 10 · Intern Moa 6. The name label and bubble border color change by speaker.
- 3D merge terrain: x = character position, y = piece length, z = number of merges. Pieces grow longer with each merge and the line gets shorter.
- 3D vectors: coordinates from SVD reduction (to 3 dimensions) of PPMI counts of how often tokens appear together within two positions in this passage (the first axis, which only captures 'frequency', is skipped). Real model vectors have hundreds to thousands of dimensions.
- Axis colors: x `#e4572e`, y `#2a9d6f` (up), z `#1f8fd6`, right-handed coordinate system.

## Folder

| Path | Content |
|---|---|
| `index.html` | Finished page (one file, about 296 KB) |
| `images/cover.webp` | Cover and home-card thumbnail (960×540, title overlaid) |
| `images/scene_part5.webp` | Part 5 scene cut "I'll count" (480×480) — shown at the bottom right of the stage while Sia and Moa help |
| `images/src/` | Original Genspark images (cover 2048×1152, scenes 1024×1024) |
| `data/bpe_run.json` | Experiment record: 30 merges, token line per round, top 6 pair counts, vocabulary and IDs, cutting new words, Hangul bytes, 3D vectors |
| `data/haru_lines.json` · `data/haru_exp.json` | Lines [screen and reading] and speaker/expression key for each line |
| `data/sprites.json` | Speech-bubble faces, 16 images (Haru 8 · Sia 4 · Moa 4, 216px WebP) |
| `tools/experiment.py` | Experiment reproduction (numpy, no randomness — running twice gives the same file) |
| `tools/bpe_reel.py` | The same 19 lines as the code panel on the page (`177 66`, `51 43` output) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Lines, face art, cover (original with title overlay and resize) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Page shell, scenes, build |

To rebuild (from the top folder of the repository, with `../fruitfly-lab-expressions` next to it):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Sources

- Experiment idea: the reel "Machine Learning from Scratch, part 52: Tokenization". No original video, sound, or art was used; the same method was rerun in a short code sample, with a new text about Haru's research lab.
- BPE origin: Philip Gage, "A New Algorithm for Data Compression", *C Users Journal*, February 1994.
- Subword translation: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Cover and part 5 scene cut: 16-bit RPG pixel art generated with Genspark (character-pack art attached as a reference image).
- Haru, Sia, and Moa art: [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) character pack. Haru E07·E01·E08·E04·E09·E12·E10·E20 (sweat, tired scenes); Sia and Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 下雨实验室：把文字切成碎片——词元切分（BPE）

**AHNBOAT LAB · 助手下雨的3维实验室 · EP.05** — Lab Town 2楼实验室的空中实验台 (11, 5, 4)：https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- 实验页面：https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html
- 实验室主页：https://www.ahnboat.xyz/

![封面](images/cover.webp)

## 语言

本系列有韩文原版和6个外文版本。

- 选择方法：在页面顶部菜单的🌐语言选择框或右下角🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩文页面时，如果浏览器语言受支持，会自动切换到该语言版本。通过译文地址进入则直接打开。
- 在地址末尾加上`?lang=en`等参数，即可直接以该语言打开。
- 译文文件命名为`名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## 要做什么

问题只有一个：**应该把文字切成什么样的碎片，模型才好读？** 我们把一段英文按字符切开，再把最常相邻的配对合并30次（BPE，Byte Pair Encoding）。助手下雨讲解时手动数到30次就喘不过气，实习生西娅和茉雅一起帮忙数到最后。

文本是以下雨研究室的故事重新撰写的。

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## 关键数字

| 项目 | 数值 | 说明 |
|---|---:|---|
| 逐字符切分的词元 | **177** | 与字符数相同（包括空格和句号） |
| 合并30次后的词元 | **66** | 30次合并均出现至少2次的配对 |
| 缩短后的长度 | **2.7倍** | 177 / 66 = 2.68 |
| 词典 | 51 | 字符21 + 合并碎片30，编号按创建顺序（`in` 为21号，`haru` 为43号） |
| 按单词词典切分 | 19种 | 拼写错误的`figurnes`不在词典中 |
| 切分新单词 | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s，`figurines` → 一个碎片 |
| 韩文示例 | 13个字符 → UTF-8 35字节 | 下路在整理手办（每个汉字3字节） |

合并顺序（前十）：i+n（9次）· s+空格（8）· 空格+t（8）· h+e（8）· ␣t+he（6）· ␣the+空格（6）· i+s␣（4）· s+o（4）· in+g（4）· h+a（3）。第二十一次时`figurines␣`，第三十次时`robot`成为一个碎片。配对次数相同则选文中先出现的。

## 页面结构（10个部分，39句台词）

1. 开场：177个字符变为66个碎片（3D合并地形）· 2. 合并最常见的配对 · 3. 单词还是字符 · 4. 词典与编号 · 5. 30次合并（3D地形 + 词元数曲线，下雨累了，西娅和茉雅帮忙）· 6. 学完之后：切分新单词 · 7. 出处与韩文 · 8. 代码：核心行 · 9. 结果：碎片 → 数字 → 向量（3D点）· 10. 总结与代价

- 说话人：助手下雨 23 · 实习生西娅 10 · 实习生茉雅 6。气泡名字与边框颜色随说话人变化。
- 3D合并地形：x = 字符位置，y = 碎片长度，z = 合并次数。合并越多，碎片越长，文本越短。
- 3D向量：本文中前后两个词元共同出现次数（PPMI）经SVD降到3维的坐标（跳过只表示“常见程度”的第一轴）。真实模型的向量为数百到数千维。
- 轴颜色：x `#e4572e`，y `#2a9d6f`（向上），z `#1f8fd6`，右手坐标系。

## 文件夹

| 路径 | 内容 |
|---|---|
| `index.html` | 完成的页面（单文件，约296 KB） |
| `images/cover.webp` | 封面与首页卡片缩略图（960×540，带标题） |
| `images/scene_part5.webp` | 第5部分场景截图“我来数！”（480×480）—— 西娅和茉雅帮忙的台词期间，显示在舞台右下角 |
| `images/src/` | Genspark原始图（封面2048×1152，场景1024×1024） |
| `data/bpe_run.json` | 实验记录：30次合并、每轮的词元行、配对次数前6、词典与编号、新单词切分、韩文字节、3D向量 |
| `data/haru_lines.json` · `data/haru_exp.json` | 台词［屏幕用、朗读用］以及每句台词的说话人和表情键 |
| `data/sprites.json` | 气泡头像16张（下雨8 · 西娅4 · 茉雅4，216px WebP） |
| `tools/experiment.py` | 实验复现（numpy，无随机数——两次运行得到相同文件） |
| `tools/bpe_reel.py` | 与页面代码面板相同的19行（输出`177 66`、`51 43`） |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | 台词、头像图、封面（在原图上加标题与缩小） |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | 页面框架、场景与构建 |

重新生成（在仓库根目录，且旁边有`../fruitfly-lab-expressions`时）：

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## 出处

- 实验灵感：“Machine Learning from Scratch, part 52: Tokenization”视频。未使用原视频的影像、声音或图像，而是用同样思路的简短代码，加入下雨研究室的故事重新撰写和运行。
- BPE起源：Philip Gage，“A New Algorithm for Data Compression”，*C Users Journal*，1994年2月。
- 子词翻译：Rico Sennrich、Barry Haddow、Alexandra Birch，*Neural Machine Translation of Rare Words with Subword Units*，ACL 2016，arXiv:1508.07909。
- 封面与第5部分场景截图：Genspark生成的16位RPG像素艺术（以角色包图片作为参考图生成）。
- 下雨、西娅、茉雅的插画：[fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)角色包。下雨 E07·E01·E08·E04·E09·E12·E10·E20（汗珠、疲惫场景），西娅、茉雅 E08·E07·E09·E01·E04。

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# ハルの実験室：文章をかけらに — トークン分割（BPE）

**AHNBOAT LAB · 助手ハルの3次元実験室 · EP.05** — ラボタウン2階の実験室の空中実験台 (11, 5, 4)：https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- 実験ページ：https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html
- 研究室ホーム：https://www.ahnboat.xyz/

![表紙](images/cover.webp)

## 言語

このシリーズは韓国語の原本と外国語版6種で見られます。

- 選び方：画面上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語ページに初めて入ったとき、ブラウザの言語が対応言語ならその言語版に移ります。翻訳版のアドレスで入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語で直接開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 直接見る |
|---|---|---|
| 한국어 | `index.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## 何をするか

問いは一つです。**文章をどんなかけらに切れば、モデルが読みやすいのか？** 英語の文章一段落を一文字ずつ切り、最も頻繁に隣り合う組を30回まとめます（BPE、Byte Pair Encoding）。助手のハルが説明しながら30回を手で数えて息切れすると、インターンのシアとモアが手伝って最後まで数えます。

文章はハルの研究室の話として新しく書きました。

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## 主な数字

| 項目 | 値 | 備考 |
|---|---:|---|
| 一文字ずつ切ったトークン | **177** | 文字数のまま（スペース・句点を含む） |
| 30回まとめた後のトークン | **66** | 30回すべて2回以上出た組 |
| 短くなった長さ | **2.7倍** | 177 / 66 = 2.68 |
| 辞書 | 51 | 文字21 + まとめたかけら30、番号は作られた順（`in` は21番、`haru` は43番） |
| 単語辞書で切ると | 19種類 | 綴りの違う `figurnes` は辞書にない |
| 新しい単語を切る | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s、`figurines` → 1かけら |
| ハングルの例 | 13文字 → UTF-8 35バイト | ハルがフィギュアを整理しています（ハングルは1文字3バイト） |

Merge order (first ten): i+n (9) · s+space (8) · space+t (8) · h+e (8) · ␣t+he (6) · ␣the+space (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). In round twenty-one `figurines␣` and in round thirty `robot` become one piece each. On a tie, the pair that appears first in the text is chosen.

## ページの構成（10パート、セリフ39個）

1. イントロ：177文字が66かけらに（3Dのまとめの地形）· 2. 最も多い組をくっつける · 3. 単語か文字か · 4. 辞書と番号 · 5. 30回のまとめ（3Dの地形＋トークン数の曲線、ハルが疲れてシア・モアが助ける）· 6. 学んだあと：新しい単語を切る · 7. 出典と、ハングル · 8. コード：核心の行 · 9. 結果：かけら → 数字 → ベクトル（3D点）· 10. まとめと代償

- 話し手：助手ハル 23 · インターンのシア 10 · インターンのモア 6。吹き出しの名前と枠の色は話し手によって変わります。
- 3Dのまとめの地形：x = 文字の位置、y = かけらの長さ、z = まとめた回数。まとめるほどかけらは長くなり、列は短くなります。
- 3Dベクトル：この文の中で前後2トークン内に一緒に出た回数（PPMI）をSVDで3次元に縮めた座標です（第1軸は「よく出る」だけを表すので飛ばしています）。実際のモデルのベクトルは数百〜数千次元です。
- 軸の色は x `#e4572e`、y `#2a9d6f`（上）、z `#1f8fd6`、右手座標系です。

## フォルダ

| パス | 内容 |
|---|---|
| `index.html` | 完成ページ（1ファイル、約296 KB） |
| `images/cover.webp` | 表紙・ホームカードのサムネイル（960×540、タイトル入り） |
| `images/scene_part5.webp` | パート5の場面カット「私が数えます」（480×480）— シアとモアが手伝うセリフのあいだ、ステージの右下に出ます |
| `images/src/` | Gensparkの絵の原本（表紙2048×1152、場面1024×1024） |
| `data/bpe_run.json` | 実験記録：まとめ30個、回ごとのトークンの行、ペアの回数の上位6個、辞書・番号、新しい単語の切り方、ハングルのバイト、3Dベクトル |
| `data/haru_lines.json` · `data/haru_exp.json` | セリフ［画面用、読み上げ用］とセリフごとの話し手・表情のキー |
| `data/sprites.json` | 吹き出しの顔16枚（ハル8・シア4・モア4、216px WebP） |
| `tools/experiment.py` | 実験の再現（numpy、乱数なし — 2回回しても同じファイル） |
| `tools/bpe_reel.py` | ページのコードパネルと同じ19行（`177 66`、`51 43`を出力） |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | ページの枠と場面、ビルド |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | ページの枠と場面、ビルド |

作り直し（リポジトリの最上位フォルダで、隣に`../fruitfly-lab-expressions`があるとき）：

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## 出典

- 実験のアイデア：「Machine Learning from Scratch, part 52: Tokenization」のリール。元の映像・音声・絵は使っておらず、同じ方式の短いコードに、ハルの研究室の話として新しく書いた文章を入れて回し直しました。
- BPEの始まり：Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, 1994年2月。
- 単語の断片による翻訳：Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- 表紙と5番パートの場面カット：Genspark で生成した16ビットRPGドット絵（キャラクターパックの絵を参考画像として添えて生成）。
- ハル・シア・モアの絵：[fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) キャラクターパック。ハル E07·E01·E08·E04·E09·E12·E10·E20（汗、疲れた場面）、シア・モア E08·E07·E09·E01·E04。

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Haru laboratoriyasi: matnni boʻlaklarga boʻlish — tokenizatsiya (BPE)

**AHNBOAT LAB · yordamchi Haruning 3oʻlchamli laboratoriyasi · EP.05** — Lab shahri 2-qavat tajriba xonasidagi havodagi tajriba stoli (11, 5, 4): https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Tajriba sahifasi: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html
- Laboratoriya bosh sahifasi: https://www.ahnboat.xyz/

![Muqova](images/cover.webp)

## Til

Bu seriyani koreys asl nusxasi va 6 ta chet tilidagi nusxada koʻrish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash katagi yoki oʻng pastdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreyscha sahifaga birinchi kirilganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi nusxaga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshilsa, oʻsha tilda darhol ochiladi.
- Til fayllari `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Nima qilinadi

Savol bitta: **model oʻqishi uchun matnni qanday boʻlaklarga kesish kerak?** Ingliz tilidagi bir xatboshini harfma-harf kesib, eng tez-tez yonma-yon turgan juftlikni 30 marta birlashtiramiz (BPE, Byte Pair Encoding). Yordamchi Haru tushuntirayotib 30 ta birlashtirishni qoʻlda sanaganda nafasi qisildi; stajyorlar Sia va Moa yordam berib, oxirigacha birga sanashadi.

Matn Haruning laboratoriya hikoyasi asosida yangidan yozilgan.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Asosiy raqamlar

| Koʻrsatkich | Qiymat | Izoh |
|---|---:|---|
| Harfma-harf kesilgan tokenlar | **177** | Harf soni aynan (boʻsh joy va nuqta ham) |
| 30 marta birlashtirilgach tokenlar | **66** | 30 ta birlashtirishning hammasi kamida 2 marta uchragan juftliklar |
| Qisqaroq uzunlik | **2.7 marta** | 177 / 66 = 2.68 |
| Lugʻat | 51 | Harf 21 + birlashtirilgan boʻlak 30, raqamlar yaratilish tartibida (`in` — 21, `haru` — 43) |
| Soʻz lugʻati bilan kesilsa | 19 xil | Harfi xato `figurnes` lugʻatda yoʻq |
| Yangi soʻzni kesish | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → bitta boʻlak |
| Koreyscha misol | 13 harf → UTF-8 35 bayt | Haru figuralarni tartibga soladi (har bir koreys harfi 3 bayt) |

Birlashtirish tartibi (dastlabki oʻnta): i+n (9) · s+boʻsh joy (8) · boʻsh joy+t (8) · h+e (8) · ␣t+he (6) · ␣the+boʻsh joy (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). Yigirma birinchisida `figurines␣`, oʻttizinchisida `robot` bitta boʻlak boʻladi. Juftlik soni teng boʻlsa, matnda oldin uchragan juftlik tanlanadi.

## Sahifa tuzilishi (10 qism, 39 replika)

1. Kirish: 177 harf 66 boʻlakka (3D birlashtirish relyefi) · 2. Eng koʻp juftlikni birlashtirish · 3. Soʻzmi yoki harfmi · 4. Lugʻat va raqamlar · 5. 30 marta birlashtirish (3D relyef + token egri chizigʻi, Haru charchaydi, Sia va Moa yordam beradi) · 6. Oʻrganilgandan keyin: yangi soʻzni kesish · 7. Manbalar va koʻreyscha · 8. Kod: asosiy qatorlar · 9. Natija: boʻlak → raqam → vektor (3D nuqta) · 10. Xulosa va narx

- Gapiruvchilar: yordamchi Haru 23 · stajyor Sia 10 · stajyor Moa 6. Replika nomi va chegarasi gapiruvchiga qarab oʻzgaradi.
- 3D birlashtirish relyefi: x = harf oʻrni, y = boʻlak uzunligi, z = birlashtirish soni. Koʻp birlashtirilgan sari boʻlaklar uzunlashadi, qatorlar qisqaradi.
- 3D vektor: shu matnda ketma-ket ikki token ichida birga kelish soni (PPMI) SVD bilan 3 oʻlchamga siqilgan koordinatalar (birinchi oʻq “tez-tez uchraydi” degan maʼlumotni olgani uchun tashlab yuboriladi). Haqiqiy modelning vektorlari yuzlab–minglab oʻlchamli.
- Oʻq ranglari: x `#e4572e`, y `#2a9d6f` (yuqoriga), z `#1f8fd6`, oʻng qoʻl koordinatalar tizimi.

## Papka

| Yoʻl | Mazmun |
|---|---|
| `index.html` | Tayyor sahifa (bitta fayl, taxminan 296 KB) |
| `images/cover.webp` | Muqova va bosh sahifa kartasi rasmi (960×540, sarlavha qoʻyilgan) |
| `images/scene_part5.webp` | 5-qism sahna kadri “Men sanayman” (480×480) — Sia va Moa yordam berayotgan replikalar vaqtida sahnaning oʻng pastida chiqadi |
| `images/src/` | Genspark rasm asli (muqova 2048×1152, sahna 1024×1024) |
| `data/bpe_run.json` | Tajriba yozuvi: 30 ta birlashtirish, har qadamda token qatori, eng koʻp juftliklarning 6 tasi, lugʻat va raqamlar, yangi soʻzlarni kesish, koreyscha baytlar, 3D vektorlar |
| `data/haru_lines.json` · `data/haru_exp.json` | Replikalar [ekran uchun va oʻqish uchun] va har bir replika uchun gapiruvchi hamda ifoda kaliti |
| `data/sprites.json` | Nutq pufagi yuzlari 16 ta (Haru 8 · Sia 4 · Moa 4, 216px WebP) |
| `tools/experiment.py` | Tajribani takrorlash (numpy, tasodifiy sonlar yoʻq — ikki marta ishlatsangiz ham bir xil fayl) |
| `tools/bpe_reel.py` | Sahifadagi kod panelidagi bilan bir xil 19 qator (`177 66`, `51 43` chiqishi) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Replikalar, yuz rasmlari, muqova (asl rasmga sarlavha qoʻyish va kichraytirish) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Sahifa tuzilmasi, sahnalar, yigʻish |

Qayta yasash (repozitoriyaning yuqori papkasidan, yonida `../fruitfly-lab-expressions` boʻlsa):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Manba

- Tajriba gʻoyasi: “Machine Learning from Scratch, part 52: Tokenization” seriyasi. Asl video, ovoz va rasmlar ishlatilmagan; oʻsha usulda qisqa kod olinib, Haruning laboratoriya hikoyasi bilan yangi matn yozib qayta ishlatildi.
- BPE boshlanishi: Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, 1994-yil fevral.
- Soʻz boʻlaklari tarjimasi: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Muqova va 5-qism sahna kadri: Genspark yordamida yaratilgan 16 bitli RPG piksel-art (personaj toʻplami rasmi havola sifatida berilgan).
- Haru, Sia va Moa rasmlari: [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) personaj toʻplami. Haru E07·E01·E08·E04·E09·E12·E10·E20 (ter tomchilari, charchagan sahnalar); Sia va Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Лаборатория Харu: Разрезать текст на части — токенизация (BPE)

**AHNBOAT LAB · Трёхмерная лаборатория Харu · ЭП.05** — воздушный стол (11, 5, 4) в комнате экспериментов на 2 этаже: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Страница опыта: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html
- Главная лаборатории: https://www.ahnboat.xyz/

![Обложка](images/cover.webp)

## Язык

Этот цикл доступен на корейском (оригинал) и на шести других языках.

- Как выбрать: в верхнем меню выберите поле 🌐 Язык или нажмите баннер 🌐 в правом нижнем углу. Выбор запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы попадаете на его версию. Если открыть адрес перевода, страница откроется как есть.
- Добавьте `?lang=en` в конец адреса, чтобы сразу открыть нужный язык.
- Файлы переводов называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Что здесь происходит

Вопрос один: **на какие части надо резать текст, чтобы модели было удобно его читать?** Берём один абзац английского текста, режем по одной букве и 30 раз склеиваем самую частую пару соседних частей (BPE, Byte Pair Encoding). Лаборант Хару объясняет, но устаёт от счёта на 30 шагов, и стажёрки Сия и Моа помогают досчитать до конца.

Текст написан заново, как история лаборатории Харu.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Ключевые числа

| Пункт | Значение | Примечание |
|---|---:|---|
| Токены при разрезании по одной букве | **177** | Столько же, сколько букв (с пробелами и точками) |
| Токены после 30 склеек | **66** | Все 30 пар встречаются не реже 2 раз |
| Во сколько раз короче | **2,7×** | 177 / 66 = 2.68 |
| Словарь | 51 | Буквы 21 + склеенные части 30, номер — по порядку создания (`in` 21, `haru` 43) |
| При разрезании по словам | 19 вариантов | Опечатка `figurnes` отсутствует в словаре |
| Разрезание новых слов | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → одна часть |
| Пример на хангыле | 13 слогов → 35 байт UTF-8 | Хару расставляет фигурки (по 3 байта на букву кириллицы) |

Порядок склеек (первые десять): i+n (9) · s+пробел (8) · пробел+t (8) · h+e (8) · ␣t+he (6) · ␣the+пробел (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). На двадцать первом шаге `figurines␣`, на тридцатом `robot` становятся одной частью. При равном счёте берётся пара, которая раньше встречается в тексте.

## Структура страницы (10 частей, 39 реплик)

1. Вступление: 177 символов в 66 частей (трёхмерный рельеф склеек) · 2. Склеиваем самую частую пару · 3. Слова или буквы? · 4. Словарь и номера · 5. 30 склеек (трёхмерный рельеф + кривая токенов; Хару устаёт, Сия и Моа помогают) · 6. После обучения: разрезать новые слова · 7. Источники и хангыль · 8. Код: основные строки · 9. Итог: части → номера → векторы (трёхмерные точки) · 10. Итоги и цена

- Говорящие: лаборант Хару 23 · стажёрка Сия 10 · стажёрка Моа 6. Имя в облачке и цвет рамки меняются в зависимости от говорящего.
- Трёхмерный рельеф склеек: x — позиция буквы, y — длина части, z — число склеек. Чем больше склеек, тем длиннее части и короче последовательность.
- Трёхмерные векторы: координаты после SVD от матрицы PPMI, то есть от совместной встречаемости двух токенов рядом в этом тексте (первую ось, которая просто отражает частоту, пропускаем). У настоящих моделей векторы имеют сотни или тысячи измерений.
- Цвета осей: x `#e4572e`, y `#2a9d6f` (вверх), z `#1f8fd6`, правая система координат.

## Папка

| Путь | Содержание |
|---|---|
| `index.html` | Готовая страница (один файл, около 296 КБ) |
| `images/cover.webp` | Миниатюры обложки и карточки на главной (960×540, с названием) |
| `images/scene_part5.webp` | Кадр пятой части «Я посчитаю» (480×480) — появляется в правом нижнем углу сцены во время реплик Сии и Моа |
| `images/src/` | Исходные рисунки Genspark (обложка 2048×1152, сцены 1024×1024) |
| `data/bpe_run.json` | Журнал опыта: 30 склеек, строка токенов на каждом проходе, топ-6 пар, словарь и номера, разрезание новых слов, байты хангыля, трёхмерные векторы |
| `data/haru_lines.json` · `data/haru_exp.json` | Реплики [для экрана, для чтения] и ключи говорящего и выражения для каждой реплики |
| `data/sprites.json` | 16 лиц для облачек (Хару 8 · Сия 4 · Моа 4, WebP 216 px) |
| `tools/experiment.py` | Воспроизведение опыта (numpy, без случайных чисел: два запуска дают одинаковые файлы) |
| `tools/bpe_reel.py` | Те же 19 строк, что на панели кода страницы (`177 66`, `51 43`) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Реплики, рисунки лиц, обложка (наложение названия и уменьшение исходника) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Каркас страницы, сцены, сборка |

Пересборка (из корневой папки репозитория, при наличии `../fruitfly-lab-expressions`):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Источник

- Идея опыта: ролик “Machine Learning from Scratch, part 52: Tokenization”. Исходное видео, звук и рисунки не использовались: метод тот же, короткий код, а текст написан заново про лабораторию Харu, и расчёт повторён.
- Первая BPE: Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, февраль 1994.
- Перевод частичных слов: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Обложка и кадр пятой части: 16-битная RPG пиксель-арт, сгенерированный в Genspark (рисунки персонажей подавались как референс).
- Рисунки Хару, Сии и Моа: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/). Хару E07·E01·E08·E04·E09·E12·E10·E20 (капли пота, усталые сцены); Сия и Моа E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm của Haru: Chia văn bản thành mảnh — tách token (BPE)

**AHNBOAT LAB · Phòng thí nghiệm 3D của trợ lý Haru · EP.05** — Bàn thí nghiệm trên không (11, 5, 4) trong phòng thí nghiệm tầng 2 của Lab Town: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Trang thí nghiệm: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html
- Trang chủ phòng thí nghiệm: https://www.ahnboat.xyz/

![Bìa](images/cover.webp)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản ngoại ngữ.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì trang sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Làm gì

Câu hỏi chỉ có một: **nên cắt văn bản thành những mảnh nào để mô hình đọc dễ nhất?** Chúng ta tách một đoạn tiếng Anh thành từng ký tự rồi gộp 30 lần cặp đi liền nhau hay gặp nhất (BPE, Byte Pair Encoding). Khi trợ lý Haru mệt vì đếm 30 lần, thực tập sinh Sia và Moa giúp và cùng đếm đến cuối.

Văn bản được viết mới theo câu chuyện phòng thí nghiệm của Haru.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Số liệu chính

| Mục | Giá trị | Ghi chú |
|---|---:|---|
| Token khi cắt từng ký tự | **177** | Đúng bằng số ký tự (kể cả dấu cách và dấu chấm) |
| Token sau 30 lần gộp | **66** | Mọi cặp trong 30 lần gộp đều xuất hiện từ 2 lần trở lên |
| Độ dài đã ngắn đi | **2,7 lần** | 177 / 66 = 2.68 |
| Từ điển | 51 | 21 ký tự + 30 mảnh đã gộp, số thứ tự theo thứ tự tạo (`in` là 21, `haru` là 43) |
| Cắt theo từ điển từ | 19 loại | `figurnes` viết sai không có trong từ điển |
| Cắt từ mới | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → một mảnh |
| Ví dụ tiếng Hàn | 13 ký tự → 35 byte UTF-8 | Haru đang dọn dẹp mô hình (mỗi ký tự Hangul 3 byte) |

Thứ tự gộp (mười lượt đầu): i+n (9 lần) · s+dấu cách (8) · dấu cách+t (8) · h+e (8) · ␣t+he (6) · ␣the+dấu cách (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). Lượt hai mươi mốt thành `figurines␣`, lượt ba mươi thành `robot`. Nếu số lần bằng nhau thì chọn cặp xuất hiện trước trong văn bản.

## Cấu trúc trang (10 phần, 39 lời thoại)

1. Mở đầu: 177 ký tự thành 66 mảnh (địa hình gộp 3D) · 2. Gộp cặp nhiều nhất · 3. Từ hay ký tự? · 4. Từ điển và số thứ tự · 5. 30 lần gộp (địa hình 3D + đường số token, Haru mệt, Sia và Moa giúp) · 6. Sau khi học: cắt từ mới · 7. Nguồn gốc và tiếng Hàn · 8. Code: các dòng cốt lõi · 9. Kết quả: mảnh → số → vector (điểm 3D) · 10. Tóm tắt và cái giá phải trả

- Người nói: trợ lý Haru 23 · thực tập sinh Sia 10 · thực tập sinh Moa 6. Tên và màu viền bong bóng thoại đổi theo người nói.
- Địa hình gộp 3D: x = vị trí ký tự, y = độ dài mảnh, z = số lần gộp. Gộp càng nhiều thì mảnh càng dài và chuỗi càng ngắn.
- Vector 3D: tọa độ thu gọn bằng SVD từ số lần (PPMI) hai token đứng gần nhau trong văn bản này (bỏ qua trục đầu vì chỉ chứa "xuất hiện nhiều"). Vector của mô hình thật có hàng trăm đến hàng nghìn chiều.
- Màu trục: x `#e4572e`, y `#2a9d6f` (trên), z `#1f8fd6`, hệ tọa độ bàn tay phải.

## Thư mục

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Trang hoàn chỉnh (một tệp, khoảng 296 KB) |
| `images/cover.webp` | Ảnh thu nhỏ bìa và thẻ trang chủ (960×540, có chữ tiêu đề) |
| `images/scene_part5.webp` | Cảnh phần 5 "Để tôi đếm" (480×480) — hiện ở góc dưới bên phải sân khấu khi Sia và Moa giúp đỡ |
| `images/src/` | Ảnh gốc Genspark (bìa 2048×1152, cảnh 1024×1024) |
| `data/bpe_run.json` | Bản ghi thí nghiệm: 30 lần gộp, dòng token theo lượt, 6 cặp xuất hiện nhiều nhất, từ điển và số thứ tự, cắt từ mới, số byte tiếng Hàn, vector 3D |
| `data/haru_lines.json` · `data/haru_exp.json` | Lời thoại [bản hiển thị, bản đọc] và khóa người nói, biểu cảm theo từng câu |
| `data/sprites.json` | 16 ảnh khuôn mặt bong bóng thoại (Haru 8 · Sia 4 · Moa 4, WebP 216px) |
| `tools/experiment.py` | Tái tạo thí nghiệm (numpy, không có số ngẫu nhiên — chạy hai lần cho cùng tệp) |
| `tools/bpe_reel.py` | Đúng 19 dòng trong bảng code của trang (`177 66`, `51 43` khi in ra) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Lời thoại, ảnh khuôn mặt, bìa (chỉnh sửa và thu nhỏ từ ảnh gốc) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Khung trang, cảnh và build |

Tạo lại (ở thư mục gốc kho, khi có `../fruitfly-lab-expressions` bên cạnh):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Nguồn

- Ý tưởng thí nghiệm: video "Machine Learning from Scratch, part 52: Tokenization". Không dùng video, âm thanh hay hình ảnh gốc; chúng tôi viết lại đoạn code ngắn theo cách tương tự và thêm văn bản mới theo câu chuyện phòng thí nghiệm của Haru.
- BPE gốc: Philip Gage, "A New Algorithm for Data Compression", *C Users Journal*, tháng 2 năm 1994.
- Dịch mảnh từ: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Bìa và cảnh phần 5: pixel art RPG 16-bit tạo bằng Genspark (tranh nhân vật được dùng làm ảnh tham chiếu).
- Tranh Haru, Sia, Moa: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/). Haru E07·E01·E08·E04·E09·E12·E10·E20 (giọt mồ hôi, cảnh mệt); Sia·Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 下雨实验室：把文字切成碎片——词元切分（BPE）

**AHNBOAT LAB · 助手下雨的3维实验室 · EP.05** — Lab Town 2楼实验室的空中实验台 (11, 5, 4)：https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- 实验页面：https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html
- 实验室主页：https://www.ahnboat.xyz/

![封面](images/cover.webp)

## 语言

本系列有韩文原版和6个外文版本。

- 选择方法：在页面顶部菜单的🌐语言选择框或右下角🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩文页面时，如果浏览器语言受支持，会自动切换到该语言版本。通过译文地址进入则直接打开。
- 在地址末尾加上`?lang=en`等参数，即可直接以该语言打开。
- 译文文件命名为`名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## 要做什么

问题只有一个：**应该把文字切成什么样的碎片，模型才好读？** 我们把一段英文按字符切开，再把最常相邻的配对合并30次（BPE，Byte Pair Encoding）。助手下雨讲解时手动数到30次就喘不过气，实习生西娅和茉雅一起帮忙数到最后。

文本是以下雨研究室的故事重新撰写的。

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## 关键数字

| 项目 | 数值 | 说明 |
|---|---:|---|
| 逐字符切分的词元 | **177** | 与字符数相同（包括空格和句号） |
| 合并30次后的词元 | **66** | 30次合并均出现至少2次的配对 |
| 缩短后的长度 | **2.7倍** | 177 / 66 = 2.68 |
| 词典 | 51 | 字符21 + 合并碎片30，编号按创建顺序（`in` 为21号，`haru` 为43号） |
| 按单词词典切分 | 19种 | 拼写错误的`figurnes`不在词典中 |
| 切分新单词 | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s，`figurines` → 一个碎片 |
| 韩文示例 | 13个字符 → UTF-8 35字节 | 下路在整理手办（每个汉字3字节） |

合并顺序（前十）：i+n（9次）· s+空格（8）· 空格+t（8）· h+e（8）· ␣t+he（6）· ␣the+空格（6）· i+s␣（4）· s+o（4）· in+g（4）· h+a（3）。第二十一次时`figurines␣`，第三十次时`robot`成为一个碎片。配对次数相同则选文中先出现的。

## 页面结构（10个部分，39句台词）

1. 开场：177个字符变为66个碎片（3D合并地形）· 2. 合并最常见的配对 · 3. 单词还是字符 · 4. 词典与编号 · 5. 30次合并（3D地形 + 词元数曲线，下雨累了，西娅和茉雅帮忙）· 6. 学完之后：切分新单词 · 7. 出处与韩文 · 8. 代码：核心行 · 9. 结果：碎片 → 数字 → 向量（3D点）· 10. 总结与代价

- 说话人：助手下雨 23 · 实习生西娅 10 · 实习生茉雅 6。气泡名字与边框颜色随说话人变化。
- 3D合并地形：x = 字符位置，y = 碎片长度，z = 合并次数。合并越多，碎片越长，文本越短。
- 3D向量：本文中前后两个词元共同出现次数（PPMI）经SVD降到3维的坐标（跳过只表示“常见程度”的第一轴）。真实模型的向量为数百到数千维。
- 轴颜色：x `#e4572e`，y `#2a9d6f`（向上），z `#1f8fd6`，右手坐标系。

## 文件夹

| 路径 | 内容 |
|---|---|
| `index.html` | 完成的页面（单文件，约296 KB） |
| `images/cover.webp` | 封面与首页卡片缩略图（960×540，带标题） |
| `images/scene_part5.webp` | 第5部分场景截图“我来数！”（480×480）—— 西娅和茉雅帮忙的台词期间，显示在舞台右下角 |
| `images/src/` | Genspark原始图（封面2048×1152，场景1024×1024） |
| `data/bpe_run.json` | 实验记录：30次合并、每轮的词元行、配对次数前6、词典与编号、新单词切分、韩文字节、3D向量 |
| `data/haru_lines.json` · `data/haru_exp.json` | 台词［屏幕用、朗读用］以及每句台词的说话人和表情键 |
| `data/sprites.json` | 气泡头像16张（下雨8 · 西娅4 · 茉雅4，216px WebP） |
| `tools/experiment.py` | 实验复现（numpy，无随机数——两次运行得到相同文件） |
| `tools/bpe_reel.py` | 与页面代码面板相同的19行（输出`177 66`、`51 43`） |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | 台词、头像图、封面（在原图上加标题与缩小） |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | 页面框架、场景与构建 |

重新生成（在仓库根目录，且旁边有`../fruitfly-lab-expressions`时）：

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## 出处

- 实验灵感：“Machine Learning from Scratch, part 52: Tokenization”视频。未使用原视频的影像、声音或图像，而是用同样思路的简短代码，加入下雨研究室的故事重新撰写和运行。
- BPE起源：Philip Gage，“A New Algorithm for Data Compression”，*C Users Journal*，1994年2月。
- 子词翻译：Rico Sennrich、Barry Haddow、Alexandra Birch，*Neural Machine Translation of Rare Words with Subword Units*，ACL 2016，arXiv:1508.07909。
- 封面与第5部分场景截图：Genspark生成的16位RPG像素艺术（以角色包图片作为参考图生成）。
- 下雨、西娅、茉雅的插画：[fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)角色包。下雨 E07·E01·E08·E04·E09·E12·E10·E20（汗珠、疲惫场景），西娅、茉雅 E08·E07·E09·E01·E04。

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Haru's Lab: Cutting Text into Pieces — Tokenization (BPE)

**AHNBOAT LAB · Assistant Haru's 3D Lab · EP.05** — floating lab bench (11, 5, 4) in the 2nd-floor lab room of Lab Town: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Experiment page: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html
- Lab home: https://www.ahnboat.xyz/

![Cover](images/cover.webp)

## Language

This series is available in the original Korean and six translations.

- How to choose: pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on first visit to the Korean page, if the browser language is supported, it moves to that language's version. Opening a translated URL keeps it as is.
- Append `?lang=en` (and so on) to the URL to open that language directly.
- Translated files are named `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## What it does

The question is one: **into what pieces should text be cut so a model can read it well?** We cut one paragraph of English into single characters, then merge the most frequent adjacent pair 30 times (BPE, Byte Pair Encoding). When Assistant Haru gets out of breath counting by hand, Interns Sia and Moa help count through to the end.

The text was newly written about Haru's research lab.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Key numbers

| Item | Value | Notes |
|---|---:|---|
| Tokens, one character at a time | **177** | Same as character count (spaces and periods included) |
| Tokens after 30 merges | **66** | Pairs that appeared at least twice across all 30 merges |
| Length reduction | **2.7×** | 177 / 66 = 2.68 |
| Vocabulary | 51 | 21 characters + 30 merged pieces; IDs follow creation order (`in` 21, `haru` 43) |
| Cut by word vocabulary | 19 kinds | The misspelled `figurnes` is not in it |
| Cutting new words | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → one piece |
| Hangul example | 13 characters → 35 UTF-8 bytes | Haru is arranging the figurines (each Korean character is 3 bytes) |

Merge order (first ten): i+n (9) · s+space (8) · space+t (8) · h+e (8) · ␣t+he (6) · ␣the+space (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). In round twenty-one `figurines␣` and in round thirty `robot` become one piece each. On a tie, the pair that appears first in the text is chosen.

## Page structure (10 parts, 39 lines)

1. Intro: 177 characters become 66 pieces (3D merge terrain) · 2. Merging the most frequent pair · 3. Words or characters? · 4. Vocabulary and IDs · 5. 30 merges (3D terrain + token-count curve; Haru tires, Sia and Moa help) · 6. After learning: cutting new words · 7. Sources and Hangul · 8. Code: core lines · 9. Result: pieces → numbers → vectors (3D points) · 10. Summary and trade-offs

- Speakers: Assistant Haru 23 · Intern Sia 10 · Intern Moa 6. The name label and bubble border color change by speaker.
- 3D merge terrain: x = character position, y = piece length, z = number of merges. Pieces grow longer with each merge and the line gets shorter.
- 3D vectors: coordinates from SVD reduction (to 3 dimensions) of PPMI counts of how often tokens appear together within two positions in this passage (the first axis, which only captures 'frequency', is skipped). Real model vectors have hundreds to thousands of dimensions.
- Axis colors: x `#e4572e`, y `#2a9d6f` (up), z `#1f8fd6`, right-handed coordinate system.

## Folder

| Path | Content |
|---|---|
| `index.html` | Finished page (one file, about 296 KB) |
| `images/cover.webp` | Cover and home-card thumbnail (960×540, title overlaid) |
| `images/scene_part5.webp` | Part 5 scene cut "I'll count" (480×480) — shown at the bottom right of the stage while Sia and Moa help |
| `images/src/` | Original Genspark images (cover 2048×1152, scenes 1024×1024) |
| `data/bpe_run.json` | Experiment record: 30 merges, token line per round, top 6 pair counts, vocabulary and IDs, cutting new words, Hangul bytes, 3D vectors |
| `data/haru_lines.json` · `data/haru_exp.json` | Lines [screen and reading] and speaker/expression key for each line |
| `data/sprites.json` | Speech-bubble faces, 16 images (Haru 8 · Sia 4 · Moa 4, 216px WebP) |
| `tools/experiment.py` | Experiment reproduction (numpy, no randomness — running twice gives the same file) |
| `tools/bpe_reel.py` | The same 19 lines as the code panel on the page (`177 66`, `51 43` output) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Lines, face art, cover (original with title overlay and resize) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Page shell, scenes, build |

To rebuild (from the top folder of the repository, with `../fruitfly-lab-expressions` next to it):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Sources

- Experiment idea: the reel "Machine Learning from Scratch, part 52: Tokenization". No original video, sound, or art was used; the same method was rerun in a short code sample, with a new text about Haru's research lab.
- BPE origin: Philip Gage, "A New Algorithm for Data Compression", *C Users Journal*, February 1994.
- Subword translation: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Cover and part 5 scene cut: 16-bit RPG pixel art generated with Genspark (character-pack art attached as a reference image).
- Haru, Sia, and Moa art: [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) character pack. Haru E07·E01·E08·E04·E09·E12·E10·E20 (sweat, tired scenes); Sia and Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 下雨实验室：把文字切成碎片——词元切分（BPE）

**AHNBOAT LAB · 助手下雨的3维实验室 · EP.05** — Lab Town 2楼实验室的空中实验台 (11, 5, 4)：https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- 实验页面：https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html
- 实验室主页：https://www.ahnboat.xyz/

![封面](images/cover.webp)

## 语言

本系列有韩文原版和6个外文版本。

- 选择方法：在页面顶部菜单的🌐语言选择框或右下角🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩文页面时，如果浏览器语言受支持，会自动切换到该语言版本。通过译文地址进入则直接打开。
- 在地址末尾加上`?lang=en`等参数，即可直接以该语言打开。
- 译文文件命名为`名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## 要做什么

问题只有一个：**应该把文字切成什么样的碎片，模型才好读？** 我们把一段英文按字符切开，再把最常相邻的配对合并30次（BPE，Byte Pair Encoding）。助手下雨讲解时手动数到30次就喘不过气，实习生西娅和茉雅一起帮忙数到最后。

文本是以下雨研究室的故事重新撰写的。

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## 关键数字

| 项目 | 数值 | 说明 |
|---|---:|---|
| 逐字符切分的词元 | **177** | 与字符数相同（包括空格和句号） |
| 合并30次后的词元 | **66** | 30次合并均出现至少2次的配对 |
| 缩短后的长度 | **2.7倍** | 177 / 66 = 2.68 |
| 词典 | 51 | 字符21 + 合并碎片30，编号按创建顺序（`in` 为21号，`haru` 为43号） |
| 按单词词典切分 | 19种 | 拼写错误的`figurnes`不在词典中 |
| 切分新单词 | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s，`figurines` → 一个碎片 |
| 韩文示例 | 13个字符 → UTF-8 35字节 | 下路在整理手办（每个汉字3字节） |

合并顺序（前十）：i+n（9次）· s+空格（8）· 空格+t（8）· h+e（8）· ␣t+he（6）· ␣the+空格（6）· i+s␣（4）· s+o（4）· in+g（4）· h+a（3）。第二十一次时`figurines␣`，第三十次时`robot`成为一个碎片。配对次数相同则选文中先出现的。

## 页面结构（10个部分，39句台词）

1. 开场：177个字符变为66个碎片（3D合并地形）· 2. 合并最常见的配对 · 3. 单词还是字符 · 4. 词典与编号 · 5. 30次合并（3D地形 + 词元数曲线，下雨累了，西娅和茉雅帮忙）· 6. 学完之后：切分新单词 · 7. 出处与韩文 · 8. 代码：核心行 · 9. 结果：碎片 → 数字 → 向量（3D点）· 10. 总结与代价

- 说话人：助手下雨 23 · 实习生西娅 10 · 实习生茉雅 6。气泡名字与边框颜色随说话人变化。
- 3D合并地形：x = 字符位置，y = 碎片长度，z = 合并次数。合并越多，碎片越长，文本越短。
- 3D向量：本文中前后两个词元共同出现次数（PPMI）经SVD降到3维的坐标（跳过只表示“常见程度”的第一轴）。真实模型的向量为数百到数千维。
- 轴颜色：x `#e4572e`，y `#2a9d6f`（向上），z `#1f8fd6`，右手坐标系。

## 文件夹

| 路径 | 内容 |
|---|---|
| `index.html` | 完成的页面（单文件，约296 KB） |
| `images/cover.webp` | 封面与首页卡片缩略图（960×540，带标题） |
| `images/scene_part5.webp` | 第5部分场景截图“我来数！”（480×480）—— 西娅和茉雅帮忙的台词期间，显示在舞台右下角 |
| `images/src/` | Genspark原始图（封面2048×1152，场景1024×1024） |
| `data/bpe_run.json` | 实验记录：30次合并、每轮的词元行、配对次数前6、词典与编号、新单词切分、韩文字节、3D向量 |
| `data/haru_lines.json` · `data/haru_exp.json` | 台词［屏幕用、朗读用］以及每句台词的说话人和表情键 |
| `data/sprites.json` | 气泡头像16张（下雨8 · 西娅4 · 茉雅4，216px WebP） |
| `tools/experiment.py` | 实验复现（numpy，无随机数——两次运行得到相同文件） |
| `tools/bpe_reel.py` | 与页面代码面板相同的19行（输出`177 66`、`51 43`） |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | 台词、头像图、封面（在原图上加标题与缩小） |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | 页面框架、场景与构建 |

重新生成（在仓库根目录，且旁边有`../fruitfly-lab-expressions`时）：

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## 出处

- 实验灵感：“Machine Learning from Scratch, part 52: Tokenization”视频。未使用原视频的影像、声音或图像，而是用同样思路的简短代码，加入下雨研究室的故事重新撰写和运行。
- BPE起源：Philip Gage，“A New Algorithm for Data Compression”，*C Users Journal*，1994年2月。
- 子词翻译：Rico Sennrich、Barry Haddow、Alexandra Birch，*Neural Machine Translation of Rare Words with Subword Units*，ACL 2016，arXiv:1508.07909。
- 封面与第5部分场景截图：Genspark生成的16位RPG像素艺术（以角色包图片作为参考图生成）。
- 下雨、西娅、茉雅的插画：[fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)角色包。下雨 E07·E01·E08·E04·E09·E12·E10·E20（汗珠、疲惫场景），西娅、茉雅 E08·E07·E09·E01·E04。

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# ハルの実験室：文章をかけらに — トークン分割（BPE）

**AHNBOAT LAB · 助手ハルの3次元実験室 · EP.05** — ラボタウン2階の実験室の空中実験台 (11, 5, 4)：https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- 実験ページ：https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html
- 研究室ホーム：https://www.ahnboat.xyz/

![表紙](images/cover.webp)

## 言語

このシリーズは韓国語の原本と外国語版6種で見られます。

- 選び方：画面上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語ページに初めて入ったとき、ブラウザの言語が対応言語ならその言語版に移ります。翻訳版のアドレスで入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語で直接開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 直接見る |
|---|---|---|
| 한국어 | `index.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## 何をするか

問いは一つです。**文章をどんなかけらに切れば、モデルが読みやすいのか？** 英語の文章一段落を一文字ずつ切り、最も頻繁に隣り合う組を30回まとめます（BPE、Byte Pair Encoding）。助手のハルが説明しながら30回を手で数えて息切れすると、インターンのシアとモアが手伝って最後まで数えます。

文章はハルの研究室の話として新しく書きました。

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## 主な数字

| 項目 | 値 | 備考 |
|---|---:|---|
| 一文字ずつ切ったトークン | **177** | 文字数のまま（スペース・句点を含む） |
| 30回まとめた後のトークン | **66** | 30回すべて2回以上出た組 |
| 短くなった長さ | **2.7倍** | 177 / 66 = 2.68 |
| 辞書 | 51 | 文字21 + まとめたかけら30、番号は作られた順（`in` は21番、`haru` は43番） |
| 単語辞書で切ると | 19種類 | 綴りの違う `figurnes` は辞書にない |
| 新しい単語を切る | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s、`figurines` → 1かけら |
| ハングルの例 | 13文字 → UTF-8 35バイト | ハルがフィギュアを整理しています（ハングルは1文字3バイト） |

合并顺序（前十）：i+n（9次）· s+空格（8）· 空格+t（8）· h+e（8）· ␣t+he（6）· ␣the+空格（6）· i+s␣（4）· s+o（4）· in+g（4）· h+a（3）。第二十一次时`figurines␣`，第三十次时`robot`成为一个碎片。配对次数相同则选文中先出现的。

## ページの構成（10パート、セリフ39個）

1. イントロ：177文字が66かけらに（3Dのまとめの地形）· 2. 最も多い組をくっつける · 3. 単語か文字か · 4. 辞書と番号 · 5. 30回のまとめ（3Dの地形＋トークン数の曲線、ハルが疲れてシア・モアが助ける）· 6. 学んだあと：新しい単語を切る · 7. 出典と、ハングル · 8. コード：核心の行 · 9. 結果：かけら → 数字 → ベクトル（3D点）· 10. まとめと代償

- 話し手：助手ハル 23 · インターンのシア 10 · インターンのモア 6。吹き出しの名前と枠の色は話し手によって変わります。
- 3Dのまとめの地形：x = 文字の位置、y = かけらの長さ、z = まとめた回数。まとめるほどかけらは長くなり、列は短くなります。
- 3Dベクトル：この文の中で前後2トークン内に一緒に出た回数（PPMI）をSVDで3次元に縮めた座標です（第1軸は「よく出る」だけを表すので飛ばしています）。実際のモデルのベクトルは数百〜数千次元です。
- 軸の色は x `#e4572e`、y `#2a9d6f`（上）、z `#1f8fd6`、右手座標系です。

## フォルダ

| パス | 内容 |
|---|---|
| `index.html` | 完成ページ（1ファイル、約296 KB） |
| `images/cover.webp` | 表紙・ホームカードのサムネイル（960×540、タイトル入り） |
| `images/scene_part5.webp` | パート5の場面カット「私が数えます」（480×480）— シアとモアが手伝うセリフのあいだ、ステージの右下に出ます |
| `images/src/` | Gensparkの絵の原本（表紙2048×1152、場面1024×1024） |
| `data/bpe_run.json` | 実験記録：まとめ30個、回ごとのトークンの行、ペアの回数の上位6個、辞書・番号、新しい単語の切り方、ハングルのバイト、3Dベクトル |
| `data/haru_lines.json` · `data/haru_exp.json` | セリフ［画面用、読み上げ用］とセリフごとの話し手・表情のキー |
| `data/sprites.json` | 吹き出しの顔16枚（ハル8・シア4・モア4、216px WebP） |
| `tools/experiment.py` | 実験の再現（numpy、乱数なし — 2回回しても同じファイル） |
| `tools/bpe_reel.py` | ページのコードパネルと同じ19行（`177 66`、`51 43`を出力） |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | ページの枠と場面、ビルド |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | ページの枠と場面、ビルド |

作り直し（リポジトリの最上位フォルダで、隣に`../fruitfly-lab-expressions`があるとき）：

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## 出典

- 実験のアイデア：「Machine Learning from Scratch, part 52: Tokenization」のリール。元の映像・音声・絵は使っておらず、同じ方式の短いコードに、ハルの研究室の話として新しく書いた文章を入れて回し直しました。
- BPEの始まり：Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, 1994年2月。
- 単語の断片による翻訳：Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- 表紙と5番パートの場面カット：Genspark で生成した16ビットRPGドット絵（キャラクターパックの絵を参考画像として添えて生成）。
- ハル・シア・モアの絵：[fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) キャラクターパック。ハル E07·E01·E08·E04·E09·E12·E10·E20（汗、疲れた場面）、シア・モア E08·E07·E09·E01·E04。

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Haru laboratoriyasi: matnni boʻlaklarga boʻlish — tokenizatsiya (BPE)

**AHNBOAT LAB · yordamchi Haruning 3oʻlchamli laboratoriyasi · EP.05** — Lab shahri 2-qavat tajriba xonasidagi havodagi tajriba stoli (11, 5, 4): https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Tajriba sahifasi: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html
- Laboratoriya bosh sahifasi: https://www.ahnboat.xyz/

![Muqova](images/cover.webp)

## Til

Bu seriyani koreys asl nusxasi va 6 ta chet tilidagi nusxada koʻrish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash katagi yoki oʻng pastdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreyscha sahifaga birinchi kirilganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi nusxaga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshilsa, oʻsha tilda darhol ochiladi.
- Til fayllari `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Nima qilinadi

Savol bitta: **model oʻqishi uchun matnni qanday boʻlaklarga kesish kerak?** Ingliz tilidagi bir xatboshini harfma-harf kesib, eng tez-tez yonma-yon turgan juftlikni 30 marta birlashtiramiz (BPE, Byte Pair Encoding). Yordamchi Haru tushuntirayotib 30 ta birlashtirishni qoʻlda sanaganda nafasi qisildi; stajyorlar Sia va Moa yordam berib, oxirigacha birga sanashadi.

Matn Haruning laboratoriya hikoyasi asosida yangidan yozilgan.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Asosiy raqamlar

| Koʻrsatkich | Qiymat | Izoh |
|---|---:|---|
| Harfma-harf kesilgan tokenlar | **177** | Harf soni aynan (boʻsh joy va nuqta ham) |
| 30 marta birlashtirilgach tokenlar | **66** | 30 ta birlashtirishning hammasi kamida 2 marta uchragan juftliklar |
| Qisqaroq uzunlik | **2.7 marta** | 177 / 66 = 2.68 |
| Lugʻat | 51 | Harf 21 + birlashtirilgan boʻlak 30, raqamlar yaratilish tartibida (`in` — 21, `haru` — 43) |
| Soʻz lugʻati bilan kesilsa | 19 xil | Harfi xato `figurnes` lugʻatda yoʻq |
| Yangi soʻzni kesish | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → bitta boʻlak |
| Koreyscha misol | 13 harf → UTF-8 35 bayt | Haru figuralarni tartibga soladi (har bir koreys harfi 3 bayt) |

Birlashtirish tartibi (dastlabki oʻnta): i+n (9) · s+boʻsh joy (8) · boʻsh joy+t (8) · h+e (8) · ␣t+he (6) · ␣the+boʻsh joy (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). Yigirma birinchisida `figurines␣`, oʻttizinchisida `robot` bitta boʻlak boʻladi. Juftlik soni teng boʻlsa, matnda oldin uchragan juftlik tanlanadi.

## Sahifa tuzilishi (10 qism, 39 replika)

1. Kirish: 177 harf 66 boʻlakka (3D birlashtirish relyefi) · 2. Eng koʻp juftlikni birlashtirish · 3. Soʻzmi yoki harfmi · 4. Lugʻat va raqamlar · 5. 30 marta birlashtirish (3D relyef + token egri chizigʻi, Haru charchaydi, Sia va Moa yordam beradi) · 6. Oʻrganilgandan keyin: yangi soʻzni kesish · 7. Manbalar va koʻreyscha · 8. Kod: asosiy qatorlar · 9. Natija: boʻlak → raqam → vektor (3D nuqta) · 10. Xulosa va narx

- Gapiruvchilar: yordamchi Haru 23 · stajyor Sia 10 · stajyor Moa 6. Replika nomi va chegarasi gapiruvchiga qarab oʻzgaradi.
- 3D birlashtirish relyefi: x = harf oʻrni, y = boʻlak uzunligi, z = birlashtirish soni. Koʻp birlashtirilgan sari boʻlaklar uzunlashadi, qatorlar qisqaradi.
- 3D vektor: shu matnda ketma-ket ikki token ichida birga kelish soni (PPMI) SVD bilan 3 oʻlchamga siqilgan koordinatalar (birinchi oʻq “tez-tez uchraydi” degan maʼlumotni olgani uchun tashlab yuboriladi). Haqiqiy modelning vektorlari yuzlab–minglab oʻlchamli.
- Oʻq ranglari: x `#e4572e`, y `#2a9d6f` (yuqoriga), z `#1f8fd6`, oʻng qoʻl koordinatalar tizimi.

## Papka

| Yoʻl | Mazmun |
|---|---|
| `index.html` | Tayyor sahifa (bitta fayl, taxminan 296 KB) |
| `images/cover.webp` | Muqova va bosh sahifa kartasi rasmi (960×540, sarlavha qoʻyilgan) |
| `images/scene_part5.webp` | 5-qism sahna kadri “Men sanayman” (480×480) — Sia va Moa yordam berayotgan replikalar vaqtida sahnaning oʻng pastida chiqadi |
| `images/src/` | Genspark rasm asli (muqova 2048×1152, sahna 1024×1024) |
| `data/bpe_run.json` | Tajriba yozuvi: 30 ta birlashtirish, har qadamda token qatori, eng koʻp juftliklarning 6 tasi, lugʻat va raqamlar, yangi soʻzlarni kesish, koreyscha baytlar, 3D vektorlar |
| `data/haru_lines.json` · `data/haru_exp.json` | Replikalar [ekran uchun va oʻqish uchun] va har bir replika uchun gapiruvchi hamda ifoda kaliti |
| `data/sprites.json` | Nutq pufagi yuzlari 16 ta (Haru 8 · Sia 4 · Moa 4, 216px WebP) |
| `tools/experiment.py` | Tajribani takrorlash (numpy, tasodifiy sonlar yoʻq — ikki marta ishlatsangiz ham bir xil fayl) |
| `tools/bpe_reel.py` | Sahifadagi kod panelidagi bilan bir xil 19 qator (`177 66`, `51 43` chiqishi) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Replikalar, yuz rasmlari, muqova (asl rasmga sarlavha qoʻyish va kichraytirish) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Sahifa tuzilmasi, sahnalar, yigʻish |

Qayta yasash (repozitoriyaning yuqori papkasidan, yonida `../fruitfly-lab-expressions` boʻlsa):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Manba

- Tajriba gʻoyasi: “Machine Learning from Scratch, part 52: Tokenization” seriyasi. Asl video, ovoz va rasmlar ishlatilmagan; oʻsha usulda qisqa kod olinib, Haruning laboratoriya hikoyasi bilan yangi matn yozib qayta ishlatildi.
- BPE boshlanishi: Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, 1994-yil fevral.
- Soʻz boʻlaklari tarjimasi: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Muqova va 5-qism sahna kadri: Genspark yordamida yaratilgan 16 bitli RPG piksel-art (personaj toʻplami rasmi havola sifatida berilgan).
- Haru, Sia va Moa rasmlari: [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) personaj toʻplami. Haru E07·E01·E08·E04·E09·E12·E10·E20 (ter tomchilari, charchagan sahnalar); Sia va Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Лаборатория Харu: Разрезать текст на части — токенизация (BPE)

**AHNBOAT LAB · Трёхмерная лаборатория Харu · ЭП.05** — воздушный стол (11, 5, 4) в комнате экспериментов на 2 этаже: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Страница опыта: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html
- Главная лаборатории: https://www.ahnboat.xyz/

![Обложка](images/cover.webp)

## Язык

Этот цикл доступен на корейском (оригинал) и на шести других языках.

- Как выбрать: в верхнем меню выберите поле 🌐 Язык или нажмите баннер 🌐 в правом нижнем углу. Выбор запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы попадаете на его версию. Если открыть адрес перевода, страница откроется как есть.
- Добавьте `?lang=en` в конец адреса, чтобы сразу открыть нужный язык.
- Файлы переводов называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Что здесь происходит

Вопрос один: **на какие части надо резать текст, чтобы модели было удобно его читать?** Берём один абзац английского текста, режем по одной букве и 30 раз склеиваем самую частую пару соседних частей (BPE, Byte Pair Encoding). Лаборант Хару объясняет, но устаёт от счёта на 30 шагов, и стажёрки Сия и Моа помогают досчитать до конца.

Текст написан заново, как история лаборатории Харu.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Ключевые числа

| Пункт | Значение | Примечание |
|---|---:|---|
| Токены при разрезании по одной букве | **177** | Столько же, сколько букв (с пробелами и точками) |
| Токены после 30 склеек | **66** | Все 30 пар встречаются не реже 2 раз |
| Во сколько раз короче | **2,7×** | 177 / 66 = 2.68 |
| Словарь | 51 | Буквы 21 + склеенные части 30, номер — по порядку создания (`in` 21, `haru` 43) |
| При разрезании по словам | 19 вариантов | Опечатка `figurnes` отсутствует в словаре |
| Разрезание новых слов | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → одна часть |
| Пример на хангыле | 13 слогов → 35 байт UTF-8 | Хару расставляет фигурки (по 3 байта на букву кириллицы) |

Порядок склеек (первые десять): i+n (9) · s+пробел (8) · пробел+t (8) · h+e (8) · ␣t+he (6) · ␣the+пробел (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). На двадцать первом шаге `figurines␣`, на тридцатом `robot` становятся одной частью. При равном счёте берётся пара, которая раньше встречается в тексте.

## Структура страницы (10 частей, 39 реплик)

1. Вступление: 177 символов в 66 частей (трёхмерный рельеф склеек) · 2. Склеиваем самую частую пару · 3. Слова или буквы? · 4. Словарь и номера · 5. 30 склеек (трёхмерный рельеф + кривая токенов; Хару устаёт, Сия и Моа помогают) · 6. После обучения: разрезать новые слова · 7. Источники и хангыль · 8. Код: основные строки · 9. Итог: части → номера → векторы (трёхмерные точки) · 10. Итоги и цена

- Говорящие: лаборант Хару 23 · стажёрка Сия 10 · стажёрка Моа 6. Имя в облачке и цвет рамки меняются в зависимости от говорящего.
- Трёхмерный рельеф склеек: x — позиция буквы, y — длина части, z — число склеек. Чем больше склеек, тем длиннее части и короче последовательность.
- Трёхмерные векторы: координаты после SVD от матрицы PPMI, то есть от совместной встречаемости двух токенов рядом в этом тексте (первую ось, которая просто отражает частоту, пропускаем). У настоящих моделей векторы имеют сотни или тысячи измерений.
- Цвета осей: x `#e4572e`, y `#2a9d6f` (вверх), z `#1f8fd6`, правая система координат.

## Папка

| Путь | Содержание |
|---|---|
| `index.html` | Готовая страница (один файл, около 296 КБ) |
| `images/cover.webp` | Миниатюры обложки и карточки на главной (960×540, с названием) |
| `images/scene_part5.webp` | Кадр пятой части «Я посчитаю» (480×480) — появляется в правом нижнем углу сцены во время реплик Сии и Моа |
| `images/src/` | Исходные рисунки Genspark (обложка 2048×1152, сцены 1024×1024) |
| `data/bpe_run.json` | Журнал опыта: 30 склеек, строка токенов на каждом проходе, топ-6 пар, словарь и номера, разрезание новых слов, байты хангыля, трёхмерные векторы |
| `data/haru_lines.json` · `data/haru_exp.json` | Реплики [для экрана, для чтения] и ключи говорящего и выражения для каждой реплики |
| `data/sprites.json` | 16 лиц для облачек (Хару 8 · Сия 4 · Моа 4, WebP 216 px) |
| `tools/experiment.py` | Воспроизведение опыта (numpy, без случайных чисел: два запуска дают одинаковые файлы) |
| `tools/bpe_reel.py` | Те же 19 строк, что на панели кода страницы (`177 66`, `51 43`) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Реплики, рисунки лиц, обложка (наложение названия и уменьшение исходника) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Каркас страницы, сцены, сборка |

Пересборка (из корневой папки репозитория, при наличии `../fruitfly-lab-expressions`):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Источник

- Идея опыта: ролик “Machine Learning from Scratch, part 52: Tokenization”. Исходное видео, звук и рисунки не использовались: метод тот же, короткий код, а текст написан заново про лабораторию Харu, и расчёт повторён.
- Первая BPE: Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, февраль 1994.
- Перевод частичных слов: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Обложка и кадр пятой части: 16-битная RPG пиксель-арт, сгенерированный в Genspark (рисунки персонажей подавались как референс).
- Рисунки Хару, Сии и Моа: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/). Хару E07·E01·E08·E04·E09·E12·E10·E20 (капли пота, усталые сцены); Сия и Моа E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm của Haru: Chia văn bản thành mảnh — tách token (BPE)

**AHNBOAT LAB · Phòng thí nghiệm 3D của trợ lý Haru · EP.05** — Bàn thí nghiệm trên không (11, 5, 4) trong phòng thí nghiệm tầng 2 của Lab Town: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Trang thí nghiệm: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html
- Trang chủ phòng thí nghiệm: https://www.ahnboat.xyz/

![Bìa](images/cover.webp)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản ngoại ngữ.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì trang sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Làm gì

Câu hỏi chỉ có một: **nên cắt văn bản thành những mảnh nào để mô hình đọc dễ nhất?** Chúng ta tách một đoạn tiếng Anh thành từng ký tự rồi gộp 30 lần cặp đi liền nhau hay gặp nhất (BPE, Byte Pair Encoding). Khi trợ lý Haru mệt vì đếm 30 lần, thực tập sinh Sia và Moa giúp và cùng đếm đến cuối.

Văn bản được viết mới theo câu chuyện phòng thí nghiệm của Haru.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Số liệu chính

| Mục | Giá trị | Ghi chú |
|---|---:|---|
| Token khi cắt từng ký tự | **177** | Đúng bằng số ký tự (kể cả dấu cách và dấu chấm) |
| Token sau 30 lần gộp | **66** | Mọi cặp trong 30 lần gộp đều xuất hiện từ 2 lần trở lên |
| Độ dài đã ngắn đi | **2,7 lần** | 177 / 66 = 2.68 |
| Từ điển | 51 | 21 ký tự + 30 mảnh đã gộp, số thứ tự theo thứ tự tạo (`in` là 21, `haru` là 43) |
| Cắt theo từ điển từ | 19 loại | `figurnes` viết sai không có trong từ điển |
| Cắt từ mới | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → một mảnh |
| Ví dụ tiếng Hàn | 13 ký tự → 35 byte UTF-8 | Haru đang dọn dẹp mô hình (mỗi ký tự Hangul 3 byte) |

Thứ tự gộp (mười lượt đầu): i+n (9 lần) · s+dấu cách (8) · dấu cách+t (8) · h+e (8) · ␣t+he (6) · ␣the+dấu cách (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). Lượt hai mươi mốt thành `figurines␣`, lượt ba mươi thành `robot`. Nếu số lần bằng nhau thì chọn cặp xuất hiện trước trong văn bản.

## Cấu trúc trang (10 phần, 39 lời thoại)

1. Mở đầu: 177 ký tự thành 66 mảnh (địa hình gộp 3D) · 2. Gộp cặp nhiều nhất · 3. Từ hay ký tự? · 4. Từ điển và số thứ tự · 5. 30 lần gộp (địa hình 3D + đường số token, Haru mệt, Sia và Moa giúp) · 6. Sau khi học: cắt từ mới · 7. Nguồn gốc và tiếng Hàn · 8. Code: các dòng cốt lõi · 9. Kết quả: mảnh → số → vector (điểm 3D) · 10. Tóm tắt và cái giá phải trả

- Người nói: trợ lý Haru 23 · thực tập sinh Sia 10 · thực tập sinh Moa 6. Tên và màu viền bong bóng thoại đổi theo người nói.
- Địa hình gộp 3D: x = vị trí ký tự, y = độ dài mảnh, z = số lần gộp. Gộp càng nhiều thì mảnh càng dài và chuỗi càng ngắn.
- Vector 3D: tọa độ thu gọn bằng SVD từ số lần (PPMI) hai token đứng gần nhau trong văn bản này (bỏ qua trục đầu vì chỉ chứa "xuất hiện nhiều"). Vector của mô hình thật có hàng trăm đến hàng nghìn chiều.
- Màu trục: x `#e4572e`, y `#2a9d6f` (trên), z `#1f8fd6`, hệ tọa độ bàn tay phải.

## Thư mục

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Trang hoàn chỉnh (một tệp, khoảng 296 KB) |
| `images/cover.webp` | Ảnh thu nhỏ bìa và thẻ trang chủ (960×540, có chữ tiêu đề) |
| `images/scene_part5.webp` | Cảnh phần 5 "Để tôi đếm" (480×480) — hiện ở góc dưới bên phải sân khấu khi Sia và Moa giúp đỡ |
| `images/src/` | Ảnh gốc Genspark (bìa 2048×1152, cảnh 1024×1024) |
| `data/bpe_run.json` | Bản ghi thí nghiệm: 30 lần gộp, dòng token theo lượt, 6 cặp xuất hiện nhiều nhất, từ điển và số thứ tự, cắt từ mới, số byte tiếng Hàn, vector 3D |
| `data/haru_lines.json` · `data/haru_exp.json` | Lời thoại [bản hiển thị, bản đọc] và khóa người nói, biểu cảm theo từng câu |
| `data/sprites.json` | 16 ảnh khuôn mặt bong bóng thoại (Haru 8 · Sia 4 · Moa 4, WebP 216px) |
| `tools/experiment.py` | Tái tạo thí nghiệm (numpy, không có số ngẫu nhiên — chạy hai lần cho cùng tệp) |
| `tools/bpe_reel.py` | Đúng 19 dòng trong bảng code của trang (`177 66`, `51 43` khi in ra) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Lời thoại, ảnh khuôn mặt, bìa (chỉnh sửa và thu nhỏ từ ảnh gốc) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Khung trang, cảnh và build |

Tạo lại (ở thư mục gốc kho, khi có `../fruitfly-lab-expressions` bên cạnh):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Nguồn

- Ý tưởng thí nghiệm: video "Machine Learning from Scratch, part 52: Tokenization". Không dùng video, âm thanh hay hình ảnh gốc; chúng tôi viết lại đoạn code ngắn theo cách tương tự và thêm văn bản mới theo câu chuyện phòng thí nghiệm của Haru.
- BPE gốc: Philip Gage, "A New Algorithm for Data Compression", *C Users Journal*, tháng 2 năm 1994.
- Dịch mảnh từ: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Bìa và cảnh phần 5: pixel art RPG 16-bit tạo bằng Genspark (tranh nhân vật được dùng làm ảnh tham chiếu).
- Tranh Haru, Sia, Moa: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/). Haru E07·E01·E08·E04·E09·E12·E10·E20 (giọt mồ hôi, cảnh mệt); Sia·Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# ハルの実験室：文章をかけらに — トークン分割（BPE）

**AHNBOAT LAB · 助手ハルの3次元実験室 · EP.05** — ラボタウン2階の実験室の空中実験台 (11, 5, 4)：https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- 実験ページ：https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html
- 研究室ホーム：https://www.ahnboat.xyz/

![表紙](images/cover.webp)

## 言語

このシリーズは韓国語の原本と外国語版6種で見られます。

- 選び方：画面上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語ページに初めて入ったとき、ブラウザの言語が対応言語ならその言語版に移ります。翻訳版のアドレスで入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語で直接開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 直接見る |
|---|---|---|
| 한국어 | `index.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## 何をするか

問いは一つです。**文章をどんなかけらに切れば、モデルが読みやすいのか？** 英語の文章一段落を一文字ずつ切り、最も頻繁に隣り合う組を30回まとめます（BPE、Byte Pair Encoding）。助手のハルが説明しながら30回を手で数えて息切れすると、インターンのシアとモアが手伝って最後まで数えます。

文章はハルの研究室の話として新しく書きました。

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## 主な数字

| 項目 | 値 | 備考 |
|---|---:|---|
| 一文字ずつ切ったトークン | **177** | 文字数のまま（スペース・句点を含む） |
| 30回まとめた後のトークン | **66** | 30回すべて2回以上出た組 |
| 短くなった長さ | **2.7倍** | 177 / 66 = 2.68 |
| 辞書 | 51 | 文字21 + まとめたかけら30、番号は作られた順（`in` は21番、`haru` は43番） |
| 単語辞書で切ると | 19種類 | 綴りの違う `figurnes` は辞書にない |
| 新しい単語を切る | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s、`figurines` → 1かけら |
| ハングルの例 | 13文字 → UTF-8 35バイト | ハルがフィギュアを整理しています（ハングルは1文字3バイト） |

합치기 순서(앞 열 개): i+n(9번) · s+띄어쓰기(8) · 띄어쓰기+t(8) · h+e(8) · ␣t+he(6) · ␣the+띄어쓰기(6) · i+s␣(4) · s+o(4) · in+g(4) · h+a(3). 스물한 번째에 `figurines␣`, 서른 번째에 `robot`이 한 조각이 됩니다. 짝 횟수가 같으면 글에서 먼저 나온 짝을 고릅니다.

## ページの構成（10パート、セリフ39個）

1. イントロ：177文字が66かけらに（3Dのまとめの地形）· 2. 最も多い組をくっつける · 3. 単語か文字か · 4. 辞書と番号 · 5. 30回のまとめ（3Dの地形＋トークン数の曲線、ハルが疲れてシア・モアが助ける）· 6. 学んだあと：新しい単語を切る · 7. 出典と、ハングル · 8. コード：核心の行 · 9. 結果：かけら → 数字 → ベクトル（3D点）· 10. まとめと代償

- 話し手：助手ハル 23 · インターンのシア 10 · インターンのモア 6。吹き出しの名前と枠の色は話し手によって変わります。
- 3Dのまとめの地形：x = 文字の位置、y = かけらの長さ、z = まとめた回数。まとめるほどかけらは長くなり、列は短くなります。
- 3Dベクトル：この文の中で前後2トークン内に一緒に出た回数（PPMI）をSVDで3次元に縮めた座標です（第1軸は「よく出る」だけを表すので飛ばしています）。実際のモデルのベクトルは数百〜数千次元です。
- 軸の色は x `#e4572e`、y `#2a9d6f`（上）、z `#1f8fd6`、右手座標系です。

## フォルダ

| パス | 内容 |
|---|---|
| `index.html` | 完成ページ（1ファイル、約296 KB） |
| `images/cover.webp` | 表紙・ホームカードのサムネイル（960×540、タイトル入り） |
| `images/scene_part5.webp` | パート5の場面カット「私が数えます」（480×480）— シアとモアが手伝うセリフのあいだ、ステージの右下に出ます |
| `images/src/` | Gensparkの絵の原本（表紙2048×1152、場面1024×1024） |
| `data/bpe_run.json` | 実験記録：まとめ30個、回ごとのトークンの行、ペアの回数の上位6個、辞書・番号、新しい単語の切り方、ハングルのバイト、3Dベクトル |
| `data/haru_lines.json` · `data/haru_exp.json` | セリフ［画面用、読み上げ用］とセリフごとの話し手・表情のキー |
| `data/sprites.json` | 吹き出しの顔16枚（ハル8・シア4・モア4、216px WebP） |
| `tools/experiment.py` | 実験の再現（numpy、乱数なし — 2回回しても同じファイル） |
| `tools/bpe_reel.py` | ページのコードパネルと同じ19行（`177 66`、`51 43`を出力） |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | ページの枠と場面、ビルド |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | ページの枠と場面、ビルド |

作り直し（リポジトリの最上位フォルダで、隣に`../fruitfly-lab-expressions`があるとき）：

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## 出典

- 実験のアイデア：「Machine Learning from Scratch, part 52: Tokenization」のリール。元の映像・音声・絵は使っておらず、同じ方式の短いコードに、ハルの研究室の話として新しく書いた文章を入れて回し直しました。
- BPEの始まり：Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, 1994年2月。
- 単語の断片による翻訳：Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- 表紙と5番パートの場面カット：Genspark で生成した16ビットRPGドット絵（キャラクターパックの絵を参考画像として添えて生成）。
- ハル・シア・モアの絵：[fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) キャラクターパック。ハル E07·E01·E08·E04·E09·E12·E10·E20（汗、疲れた場面）、シア・モア E08·E07·E09·E01·E04。

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Haru's Lab: Cutting Text into Pieces — Tokenization (BPE)

**AHNBOAT LAB · Assistant Haru's 3D Lab · EP.05** — floating lab bench (11, 5, 4) in the 2nd-floor lab room of Lab Town: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Experiment page: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html
- Lab home: https://www.ahnboat.xyz/

![Cover](images/cover.webp)

## Language

This series is available in the original Korean and six translations.

- How to choose: pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on first visit to the Korean page, if the browser language is supported, it moves to that language's version. Opening a translated URL keeps it as is.
- Append `?lang=en` (and so on) to the URL to open that language directly.
- Translated files are named `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## What it does

The question is one: **into what pieces should text be cut so a model can read it well?** We cut one paragraph of English into single characters, then merge the most frequent adjacent pair 30 times (BPE, Byte Pair Encoding). When Assistant Haru gets out of breath counting by hand, Interns Sia and Moa help count through to the end.

The text was newly written about Haru's research lab.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Key numbers

| Item | Value | Notes |
|---|---:|---|
| Tokens, one character at a time | **177** | Same as character count (spaces and periods included) |
| Tokens after 30 merges | **66** | Pairs that appeared at least twice across all 30 merges |
| Length reduction | **2.7×** | 177 / 66 = 2.68 |
| Vocabulary | 51 | 21 characters + 30 merged pieces; IDs follow creation order (`in` 21, `haru` 43) |
| Cut by word vocabulary | 19 kinds | The misspelled `figurnes` is not in it |
| Cutting new words | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → one piece |
| Hangul example | 13 characters → 35 UTF-8 bytes | Haru is arranging the figurines (each Korean character is 3 bytes) |

Merge order (first ten): i+n (9) · s+space (8) · space+t (8) · h+e (8) · ␣t+he (6) · ␣the+space (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). In round twenty-one `figurines␣` and in round thirty `robot` become one piece each. On a tie, the pair that appears first in the text is chosen.

## Page structure (10 parts, 39 lines)

1. Intro: 177 characters become 66 pieces (3D merge terrain) · 2. Merging the most frequent pair · 3. Words or characters? · 4. Vocabulary and IDs · 5. 30 merges (3D terrain + token-count curve; Haru tires, Sia and Moa help) · 6. After learning: cutting new words · 7. Sources and Hangul · 8. Code: core lines · 9. Result: pieces → numbers → vectors (3D points) · 10. Summary and trade-offs

- Speakers: Assistant Haru 23 · Intern Sia 10 · Intern Moa 6. The name label and bubble border color change by speaker.
- 3D merge terrain: x = character position, y = piece length, z = number of merges. Pieces grow longer with each merge and the line gets shorter.
- 3D vectors: coordinates from SVD reduction (to 3 dimensions) of PPMI counts of how often tokens appear together within two positions in this passage (the first axis, which only captures 'frequency', is skipped). Real model vectors have hundreds to thousands of dimensions.
- Axis colors: x `#e4572e`, y `#2a9d6f` (up), z `#1f8fd6`, right-handed coordinate system.

## Folder

| Path | Content |
|---|---|
| `index.html` | Finished page (one file, about 296 KB) |
| `images/cover.webp` | Cover and home-card thumbnail (960×540, title overlaid) |
| `images/scene_part5.webp` | Part 5 scene cut "I'll count" (480×480) — shown at the bottom right of the stage while Sia and Moa help |
| `images/src/` | Original Genspark images (cover 2048×1152, scenes 1024×1024) |
| `data/bpe_run.json` | Experiment record: 30 merges, token line per round, top 6 pair counts, vocabulary and IDs, cutting new words, Hangul bytes, 3D vectors |
| `data/haru_lines.json` · `data/haru_exp.json` | Lines [screen and reading] and speaker/expression key for each line |
| `data/sprites.json` | Speech-bubble faces, 16 images (Haru 8 · Sia 4 · Moa 4, 216px WebP) |
| `tools/experiment.py` | Experiment reproduction (numpy, no randomness — running twice gives the same file) |
| `tools/bpe_reel.py` | The same 19 lines as the code panel on the page (`177 66`, `51 43` output) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Lines, face art, cover (original with title overlay and resize) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Page shell, scenes, build |

To rebuild (from the top folder of the repository, with `../fruitfly-lab-expressions` next to it):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Sources

- Experiment idea: the reel "Machine Learning from Scratch, part 52: Tokenization". No original video, sound, or art was used; the same method was rerun in a short code sample, with a new text about Haru's research lab.
- BPE origin: Philip Gage, "A New Algorithm for Data Compression", *C Users Journal*, February 1994.
- Subword translation: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Cover and part 5 scene cut: 16-bit RPG pixel art generated with Genspark (character-pack art attached as a reference image).
- Haru, Sia, and Moa art: [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) character pack. Haru E07·E01·E08·E04·E09·E12·E10·E20 (sweat, tired scenes); Sia and Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 下雨实验室：把文字切成碎片——词元切分（BPE）

**AHNBOAT LAB · 助手下雨的3维实验室 · EP.05** — Lab Town 2楼实验室的空中实验台 (11, 5, 4)：https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- 实验页面：https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html
- 实验室主页：https://www.ahnboat.xyz/

![封面](images/cover.webp)

## 语言

本系列有韩文原版和6个外文版本。

- 选择方法：在页面顶部菜单的🌐语言选择框或右下角🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩文页面时，如果浏览器语言受支持，会自动切换到该语言版本。通过译文地址进入则直接打开。
- 在地址末尾加上`?lang=en`等参数，即可直接以该语言打开。
- 译文文件命名为`名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## 要做什么

问题只有一个：**应该把文字切成什么样的碎片，模型才好读？** 我们把一段英文按字符切开，再把最常相邻的配对合并30次（BPE，Byte Pair Encoding）。助手下雨讲解时手动数到30次就喘不过气，实习生西娅和茉雅一起帮忙数到最后。

文本是以下雨研究室的故事重新撰写的。

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## 关键数字

| 项目 | 数值 | 说明 |
|---|---:|---|
| 逐字符切分的词元 | **177** | 与字符数相同（包括空格和句号） |
| 合并30次后的词元 | **66** | 30次合并均出现至少2次的配对 |
| 缩短后的长度 | **2.7倍** | 177 / 66 = 2.68 |
| 词典 | 51 | 字符21 + 合并碎片30，编号按创建顺序（`in` 为21号，`haru` 为43号） |
| 按单词词典切分 | 19种 | 拼写错误的`figurnes`不在词典中 |
| 切分新单词 | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s，`figurines` → 一个碎片 |
| 韩文示例 | 13个字符 → UTF-8 35字节 | 下路在整理手办（每个汉字3字节） |

合并顺序（前十）：i+n（9次）· s+空格（8）· 空格+t（8）· h+e（8）· ␣t+he（6）· ␣the+空格（6）· i+s␣（4）· s+o（4）· in+g（4）· h+a（3）。第二十一次时`figurines␣`，第三十次时`robot`成为一个碎片。配对次数相同则选文中先出现的。

## 页面结构（10个部分，39句台词）

1. 开场：177个字符变为66个碎片（3D合并地形）· 2. 合并最常见的配对 · 3. 单词还是字符 · 4. 词典与编号 · 5. 30次合并（3D地形 + 词元数曲线，下雨累了，西娅和茉雅帮忙）· 6. 学完之后：切分新单词 · 7. 出处与韩文 · 8. 代码：核心行 · 9. 结果：碎片 → 数字 → 向量（3D点）· 10. 总结与代价

- 说话人：助手下雨 23 · 实习生西娅 10 · 实习生茉雅 6。气泡名字与边框颜色随说话人变化。
- 3D合并地形：x = 字符位置，y = 碎片长度，z = 合并次数。合并越多，碎片越长，文本越短。
- 3D向量：本文中前后两个词元共同出现次数（PPMI）经SVD降到3维的坐标（跳过只表示“常见程度”的第一轴）。真实模型的向量为数百到数千维。
- 轴颜色：x `#e4572e`，y `#2a9d6f`（向上），z `#1f8fd6`，右手坐标系。

## 文件夹

| 路径 | 内容 |
|---|---|
| `index.html` | 完成的页面（单文件，约296 KB） |
| `images/cover.webp` | 封面与首页卡片缩略图（960×540，带标题） |
| `images/scene_part5.webp` | 第5部分场景截图“我来数！”（480×480）—— 西娅和茉雅帮忙的台词期间，显示在舞台右下角 |
| `images/src/` | Genspark原始图（封面2048×1152，场景1024×1024） |
| `data/bpe_run.json` | 实验记录：30次合并、每轮的词元行、配对次数前6、词典与编号、新单词切分、韩文字节、3D向量 |
| `data/haru_lines.json` · `data/haru_exp.json` | 台词［屏幕用、朗读用］以及每句台词的说话人和表情键 |
| `data/sprites.json` | 气泡头像16张（下雨8 · 西娅4 · 茉雅4，216px WebP） |
| `tools/experiment.py` | 实验复现（numpy，无随机数——两次运行得到相同文件） |
| `tools/bpe_reel.py` | 与页面代码面板相同的19行（输出`177 66`、`51 43`） |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | 台词、头像图、封面（在原图上加标题与缩小） |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | 页面框架、场景与构建 |

重新生成（在仓库根目录，且旁边有`../fruitfly-lab-expressions`时）：

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## 出处

- 实验灵感：“Machine Learning from Scratch, part 52: Tokenization”视频。未使用原视频的影像、声音或图像，而是用同样思路的简短代码，加入下雨研究室的故事重新撰写和运行。
- BPE起源：Philip Gage，“A New Algorithm for Data Compression”，*C Users Journal*，1994年2月。
- 子词翻译：Rico Sennrich、Barry Haddow、Alexandra Birch，*Neural Machine Translation of Rare Words with Subword Units*，ACL 2016，arXiv:1508.07909。
- 封面与第5部分场景截图：Genspark生成的16位RPG像素艺术（以角色包图片作为参考图生成）。
- 下雨、西娅、茉雅的插画：[fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)角色包。下雨 E07·E01·E08·E04·E09·E12·E10·E20（汗珠、疲惫场景），西娅、茉雅 E08·E07·E09·E01·E04。

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# ハルの実験室：文章をかけらに — トークン分割（BPE）

**AHNBOAT LAB · 助手ハルの3次元実験室 · EP.05** — ラボタウン2階の実験室の空中実験台 (11, 5, 4)：https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- 実験ページ：https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html
- 研究室ホーム：https://www.ahnboat.xyz/

![表紙](images/cover.webp)

## 言語

このシリーズは韓国語の原本と外国語版6種で見られます。

- 選び方：画面上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語ページに初めて入ったとき、ブラウザの言語が対応言語ならその言語版に移ります。翻訳版のアドレスで入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語で直接開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 直接見る |
|---|---|---|
| 한국어 | `index.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## 何をするか

問いは一つです。**文章をどんなかけらに切れば、モデルが読みやすいのか？** 英語の文章一段落を一文字ずつ切り、最も頻繁に隣り合う組を30回まとめます（BPE、Byte Pair Encoding）。助手のハルが説明しながら30回を手で数えて息切れすると、インターンのシアとモアが手伝って最後まで数えます。

文章はハルの研究室の話として新しく書きました。

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## 主な数字

| 項目 | 値 | 備考 |
|---|---:|---|
| 一文字ずつ切ったトークン | **177** | 文字数のまま（スペース・句点を含む） |
| 30回まとめた後のトークン | **66** | 30回すべて2回以上出た組 |
| 短くなった長さ | **2.7倍** | 177 / 66 = 2.68 |
| 辞書 | 51 | 文字21 + まとめたかけら30、番号は作られた順（`in` は21番、`haru` は43番） |
| 単語辞書で切ると | 19種類 | 綴りの違う `figurnes` は辞書にない |
| 新しい単語を切る | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s、`figurines` → 1かけら |
| ハングルの例 | 13文字 → UTF-8 35バイト | ハルがフィギュアを整理しています（ハングルは1文字3バイト） |

합치기 순서(앞 열 개): i+n(9번) · s+띄어쓰기(8) · 띄어쓰기+t(8) · h+e(8) · ␣t+he(6) · ␣the+띄어쓰기(6) · i+s␣(4) · s+o(4) · in+g(4) · h+a(3). 스물한 번째에 `figurines␣`, 서른 번째에 `robot`이 한 조각이 됩니다. 짝 횟수가 같으면 글에서 먼저 나온 짝을 고릅니다.

## ページの構成（10パート、セリフ39個）

1. イントロ：177文字が66かけらに（3Dのまとめの地形）· 2. 最も多い組をくっつける · 3. 単語か文字か · 4. 辞書と番号 · 5. 30回のまとめ（3Dの地形＋トークン数の曲線、ハルが疲れてシア・モアが助ける）· 6. 学んだあと：新しい単語を切る · 7. 出典と、ハングル · 8. コード：核心の行 · 9. 結果：かけら → 数字 → ベクトル（3D点）· 10. まとめと代償

- 話し手：助手ハル 23 · インターンのシア 10 · インターンのモア 6。吹き出しの名前と枠の色は話し手によって変わります。
- 3Dのまとめの地形：x = 文字の位置、y = かけらの長さ、z = まとめた回数。まとめるほどかけらは長くなり、列は短くなります。
- 3Dベクトル：この文の中で前後2トークン内に一緒に出た回数（PPMI）をSVDで3次元に縮めた座標です（第1軸は「よく出る」だけを表すので飛ばしています）。実際のモデルのベクトルは数百〜数千次元です。
- 軸の色は x `#e4572e`、y `#2a9d6f`（上）、z `#1f8fd6`、右手座標系です。

## フォルダ

| パス | 内容 |
|---|---|
| `index.html` | 完成ページ（1ファイル、約296 KB） |
| `images/cover.webp` | 表紙・ホームカードのサムネイル（960×540、タイトル入り） |
| `images/scene_part5.webp` | パート5の場面カット「私が数えます」（480×480）— シアとモアが手伝うセリフのあいだ、ステージの右下に出ます |
| `images/src/` | Gensparkの絵の原本（表紙2048×1152、場面1024×1024） |
| `data/bpe_run.json` | 実験記録：まとめ30個、回ごとのトークンの行、ペアの回数の上位6個、辞書・番号、新しい単語の切り方、ハングルのバイト、3Dベクトル |
| `data/haru_lines.json` · `data/haru_exp.json` | セリフ［画面用、読み上げ用］とセリフごとの話し手・表情のキー |
| `data/sprites.json` | 吹き出しの顔16枚（ハル8・シア4・モア4、216px WebP） |
| `tools/experiment.py` | 実験の再現（numpy、乱数なし — 2回回しても同じファイル） |
| `tools/bpe_reel.py` | ページのコードパネルと同じ19行（`177 66`、`51 43`を出力） |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | ページの枠と場面、ビルド |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | ページの枠と場面、ビルド |

作り直し（リポジトリの最上位フォルダで、隣に`../fruitfly-lab-expressions`があるとき）：

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## 出典

- 実験のアイデア：「Machine Learning from Scratch, part 52: Tokenization」のリール。元の映像・音声・絵は使っておらず、同じ方式の短いコードに、ハルの研究室の話として新しく書いた文章を入れて回し直しました。
- BPEの始まり：Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, 1994年2月。
- 単語の断片による翻訳：Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- 表紙と5番パートの場面カット：Genspark で生成した16ビットRPGドット絵（キャラクターパックの絵を参考画像として添えて生成）。
- ハル・シア・モアの絵：[fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) キャラクターパック。ハル E07·E01·E08·E04·E09·E12·E10·E20（汗、疲れた場面）、シア・モア E08·E07·E09·E01·E04。

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Haru laboratoriyasi: matnni boʻlaklarga boʻlish — tokenizatsiya (BPE)

**AHNBOAT LAB · yordamchi Haruning 3oʻlchamli laboratoriyasi · EP.05** — Lab shahri 2-qavat tajriba xonasidagi havodagi tajriba stoli (11, 5, 4): https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Tajriba sahifasi: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html
- Laboratoriya bosh sahifasi: https://www.ahnboat.xyz/

![Muqova](images/cover.webp)

## Til

Bu seriyani koreys asl nusxasi va 6 ta chet tilidagi nusxada koʻrish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash katagi yoki oʻng pastdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreyscha sahifaga birinchi kirilganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi nusxaga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshilsa, oʻsha tilda darhol ochiladi.
- Til fayllari `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Nima qilinadi

Savol bitta: **model oʻqishi uchun matnni qanday boʻlaklarga kesish kerak?** Ingliz tilidagi bir xatboshini harfma-harf kesib, eng tez-tez yonma-yon turgan juftlikni 30 marta birlashtiramiz (BPE, Byte Pair Encoding). Yordamchi Haru tushuntirayotib 30 ta birlashtirishni qoʻlda sanaganda nafasi qisildi; stajyorlar Sia va Moa yordam berib, oxirigacha birga sanashadi.

Matn Haruning laboratoriya hikoyasi asosida yangidan yozilgan.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Asosiy raqamlar

| Koʻrsatkich | Qiymat | Izoh |
|---|---:|---|
| Harfma-harf kesilgan tokenlar | **177** | Harf soni aynan (boʻsh joy va nuqta ham) |
| 30 marta birlashtirilgach tokenlar | **66** | 30 ta birlashtirishning hammasi kamida 2 marta uchragan juftliklar |
| Qisqaroq uzunlik | **2.7 marta** | 177 / 66 = 2.68 |
| Lugʻat | 51 | Harf 21 + birlashtirilgan boʻlak 30, raqamlar yaratilish tartibida (`in` — 21, `haru` — 43) |
| Soʻz lugʻati bilan kesilsa | 19 xil | Harfi xato `figurnes` lugʻatda yoʻq |
| Yangi soʻzni kesish | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → bitta boʻlak |
| Koreyscha misol | 13 harf → UTF-8 35 bayt | Haru figuralarni tartibga soladi (har bir koreys harfi 3 bayt) |

Birlashtirish tartibi (dastlabki oʻnta): i+n (9) · s+boʻsh joy (8) · boʻsh joy+t (8) · h+e (8) · ␣t+he (6) · ␣the+boʻsh joy (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). Yigirma birinchisida `figurines␣`, oʻttizinchisida `robot` bitta boʻlak boʻladi. Juftlik soni teng boʻlsa, matnda oldin uchragan juftlik tanlanadi.

## Sahifa tuzilishi (10 qism, 39 replika)

1. Kirish: 177 harf 66 boʻlakka (3D birlashtirish relyefi) · 2. Eng koʻp juftlikni birlashtirish · 3. Soʻzmi yoki harfmi · 4. Lugʻat va raqamlar · 5. 30 marta birlashtirish (3D relyef + token egri chizigʻi, Haru charchaydi, Sia va Moa yordam beradi) · 6. Oʻrganilgandan keyin: yangi soʻzni kesish · 7. Manbalar va koʻreyscha · 8. Kod: asosiy qatorlar · 9. Natija: boʻlak → raqam → vektor (3D nuqta) · 10. Xulosa va narx

- Gapiruvchilar: yordamchi Haru 23 · stajyor Sia 10 · stajyor Moa 6. Replika nomi va chegarasi gapiruvchiga qarab oʻzgaradi.
- 3D birlashtirish relyefi: x = harf oʻrni, y = boʻlak uzunligi, z = birlashtirish soni. Koʻp birlashtirilgan sari boʻlaklar uzunlashadi, qatorlar qisqaradi.
- 3D vektor: shu matnda ketma-ket ikki token ichida birga kelish soni (PPMI) SVD bilan 3 oʻlchamga siqilgan koordinatalar (birinchi oʻq “tez-tez uchraydi” degan maʼlumotni olgani uchun tashlab yuboriladi). Haqiqiy modelning vektorlari yuzlab–minglab oʻlchamli.
- Oʻq ranglari: x `#e4572e`, y `#2a9d6f` (yuqoriga), z `#1f8fd6`, oʻng qoʻl koordinatalar tizimi.

## Papka

| Yoʻl | Mazmun |
|---|---|
| `index.html` | Tayyor sahifa (bitta fayl, taxminan 296 KB) |
| `images/cover.webp` | Muqova va bosh sahifa kartasi rasmi (960×540, sarlavha qoʻyilgan) |
| `images/scene_part5.webp` | 5-qism sahna kadri “Men sanayman” (480×480) — Sia va Moa yordam berayotgan replikalar vaqtida sahnaning oʻng pastida chiqadi |
| `images/src/` | Genspark rasm asli (muqova 2048×1152, sahna 1024×1024) |
| `data/bpe_run.json` | Tajriba yozuvi: 30 ta birlashtirish, har qadamda token qatori, eng koʻp juftliklarning 6 tasi, lugʻat va raqamlar, yangi soʻzlarni kesish, koreyscha baytlar, 3D vektorlar |
| `data/haru_lines.json` · `data/haru_exp.json` | Replikalar [ekran uchun va oʻqish uchun] va har bir replika uchun gapiruvchi hamda ifoda kaliti |
| `data/sprites.json` | Nutq pufagi yuzlari 16 ta (Haru 8 · Sia 4 · Moa 4, 216px WebP) |
| `tools/experiment.py` | Tajribani takrorlash (numpy, tasodifiy sonlar yoʻq — ikki marta ishlatsangiz ham bir xil fayl) |
| `tools/bpe_reel.py` | Sahifadagi kod panelidagi bilan bir xil 19 qator (`177 66`, `51 43` chiqishi) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Replikalar, yuz rasmlari, muqova (asl rasmga sarlavha qoʻyish va kichraytirish) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Sahifa tuzilmasi, sahnalar, yigʻish |

Qayta yasash (repozitoriyaning yuqori papkasidan, yonida `../fruitfly-lab-expressions` boʻlsa):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Manba

- Tajriba gʻoyasi: “Machine Learning from Scratch, part 52: Tokenization” seriyasi. Asl video, ovoz va rasmlar ishlatilmagan; oʻsha usulda qisqa kod olinib, Haruning laboratoriya hikoyasi bilan yangi matn yozib qayta ishlatildi.
- BPE boshlanishi: Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, 1994-yil fevral.
- Soʻz boʻlaklari tarjimasi: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Muqova va 5-qism sahna kadri: Genspark yordamida yaratilgan 16 bitli RPG piksel-art (personaj toʻplami rasmi havola sifatida berilgan).
- Haru, Sia va Moa rasmlari: [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) personaj toʻplami. Haru E07·E01·E08·E04·E09·E12·E10·E20 (ter tomchilari, charchagan sahnalar); Sia va Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Лаборатория Харu: Разрезать текст на части — токенизация (BPE)

**AHNBOAT LAB · Трёхмерная лаборатория Харu · ЭП.05** — воздушный стол (11, 5, 4) в комнате экспериментов на 2 этаже: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Страница опыта: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html
- Главная лаборатории: https://www.ahnboat.xyz/

![Обложка](images/cover.webp)

## Язык

Этот цикл доступен на корейском (оригинал) и на шести других языках.

- Как выбрать: в верхнем меню выберите поле 🌐 Язык или нажмите баннер 🌐 в правом нижнем углу. Выбор запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы попадаете на его версию. Если открыть адрес перевода, страница откроется как есть.
- Добавьте `?lang=en` в конец адреса, чтобы сразу открыть нужный язык.
- Файлы переводов называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Что здесь происходит

Вопрос один: **на какие части надо резать текст, чтобы модели было удобно его читать?** Берём один абзац английского текста, режем по одной букве и 30 раз склеиваем самую частую пару соседних частей (BPE, Byte Pair Encoding). Лаборант Хару объясняет, но устаёт от счёта на 30 шагов, и стажёрки Сия и Моа помогают досчитать до конца.

Текст написан заново, как история лаборатории Харu.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Ключевые числа

| Пункт | Значение | Примечание |
|---|---:|---|
| Токены при разрезании по одной букве | **177** | Столько же, сколько букв (с пробелами и точками) |
| Токены после 30 склеек | **66** | Все 30 пар встречаются не реже 2 раз |
| Во сколько раз короче | **2,7×** | 177 / 66 = 2.68 |
| Словарь | 51 | Буквы 21 + склеенные части 30, номер — по порядку создания (`in` 21, `haru` 43) |
| При разрезании по словам | 19 вариантов | Опечатка `figurnes` отсутствует в словаре |
| Разрезание новых слов | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → одна часть |
| Пример на хангыле | 13 слогов → 35 байт UTF-8 | Хару расставляет фигурки (по 3 байта на букву кириллицы) |

Порядок склеек (первые десять): i+n (9) · s+пробел (8) · пробел+t (8) · h+e (8) · ␣t+he (6) · ␣the+пробел (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). На двадцать первом шаге `figurines␣`, на тридцатом `robot` становятся одной частью. При равном счёте берётся пара, которая раньше встречается в тексте.

## Структура страницы (10 частей, 39 реплик)

1. Вступление: 177 символов в 66 частей (трёхмерный рельеф склеек) · 2. Склеиваем самую частую пару · 3. Слова или буквы? · 4. Словарь и номера · 5. 30 склеек (трёхмерный рельеф + кривая токенов; Хару устаёт, Сия и Моа помогают) · 6. После обучения: разрезать новые слова · 7. Источники и хангыль · 8. Код: основные строки · 9. Итог: части → номера → векторы (трёхмерные точки) · 10. Итоги и цена

- Говорящие: лаборант Хару 23 · стажёрка Сия 10 · стажёрка Моа 6. Имя в облачке и цвет рамки меняются в зависимости от говорящего.
- Трёхмерный рельеф склеек: x — позиция буквы, y — длина части, z — число склеек. Чем больше склеек, тем длиннее части и короче последовательность.
- Трёхмерные векторы: координаты после SVD от матрицы PPMI, то есть от совместной встречаемости двух токенов рядом в этом тексте (первую ось, которая просто отражает частоту, пропускаем). У настоящих моделей векторы имеют сотни или тысячи измерений.
- Цвета осей: x `#e4572e`, y `#2a9d6f` (вверх), z `#1f8fd6`, правая система координат.

## Папка

| Путь | Содержание |
|---|---|
| `index.html` | Готовая страница (один файл, около 296 КБ) |
| `images/cover.webp` | Миниатюры обложки и карточки на главной (960×540, с названием) |
| `images/scene_part5.webp` | Кадр пятой части «Я посчитаю» (480×480) — появляется в правом нижнем углу сцены во время реплик Сии и Моа |
| `images/src/` | Исходные рисунки Genspark (обложка 2048×1152, сцены 1024×1024) |
| `data/bpe_run.json` | Журнал опыта: 30 склеек, строка токенов на каждом проходе, топ-6 пар, словарь и номера, разрезание новых слов, байты хангыля, трёхмерные векторы |
| `data/haru_lines.json` · `data/haru_exp.json` | Реплики [для экрана, для чтения] и ключи говорящего и выражения для каждой реплики |
| `data/sprites.json` | 16 лиц для облачек (Хару 8 · Сия 4 · Моа 4, WebP 216 px) |
| `tools/experiment.py` | Воспроизведение опыта (numpy, без случайных чисел: два запуска дают одинаковые файлы) |
| `tools/bpe_reel.py` | Те же 19 строк, что на панели кода страницы (`177 66`, `51 43`) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Реплики, рисунки лиц, обложка (наложение названия и уменьшение исходника) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Каркас страницы, сцены, сборка |

Пересборка (из корневой папки репозитория, при наличии `../fruitfly-lab-expressions`):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Источник

- Идея опыта: ролик “Machine Learning from Scratch, part 52: Tokenization”. Исходное видео, звук и рисунки не использовались: метод тот же, короткий код, а текст написан заново про лабораторию Харu, и расчёт повторён.
- Первая BPE: Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, февраль 1994.
- Перевод частичных слов: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Обложка и кадр пятой части: 16-битная RPG пиксель-арт, сгенерированный в Genspark (рисунки персонажей подавались как референс).
- Рисунки Хару, Сии и Моа: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/). Хару E07·E01·E08·E04·E09·E12·E10·E20 (капли пота, усталые сцены); Сия и Моа E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm của Haru: Chia văn bản thành mảnh — tách token (BPE)

**AHNBOAT LAB · Phòng thí nghiệm 3D của trợ lý Haru · EP.05** — Bàn thí nghiệm trên không (11, 5, 4) trong phòng thí nghiệm tầng 2 của Lab Town: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Trang thí nghiệm: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html
- Trang chủ phòng thí nghiệm: https://www.ahnboat.xyz/

![Bìa](images/cover.webp)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản ngoại ngữ.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì trang sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Làm gì

Câu hỏi chỉ có một: **nên cắt văn bản thành những mảnh nào để mô hình đọc dễ nhất?** Chúng ta tách một đoạn tiếng Anh thành từng ký tự rồi gộp 30 lần cặp đi liền nhau hay gặp nhất (BPE, Byte Pair Encoding). Khi trợ lý Haru mệt vì đếm 30 lần, thực tập sinh Sia và Moa giúp và cùng đếm đến cuối.

Văn bản được viết mới theo câu chuyện phòng thí nghiệm của Haru.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Số liệu chính

| Mục | Giá trị | Ghi chú |
|---|---:|---|
| Token khi cắt từng ký tự | **177** | Đúng bằng số ký tự (kể cả dấu cách và dấu chấm) |
| Token sau 30 lần gộp | **66** | Mọi cặp trong 30 lần gộp đều xuất hiện từ 2 lần trở lên |
| Độ dài đã ngắn đi | **2,7 lần** | 177 / 66 = 2.68 |
| Từ điển | 51 | 21 ký tự + 30 mảnh đã gộp, số thứ tự theo thứ tự tạo (`in` là 21, `haru` là 43) |
| Cắt theo từ điển từ | 19 loại | `figurnes` viết sai không có trong từ điển |
| Cắt từ mới | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → một mảnh |
| Ví dụ tiếng Hàn | 13 ký tự → 35 byte UTF-8 | Haru đang dọn dẹp mô hình (mỗi ký tự Hangul 3 byte) |

Thứ tự gộp (mười lượt đầu): i+n (9 lần) · s+dấu cách (8) · dấu cách+t (8) · h+e (8) · ␣t+he (6) · ␣the+dấu cách (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). Lượt hai mươi mốt thành `figurines␣`, lượt ba mươi thành `robot`. Nếu số lần bằng nhau thì chọn cặp xuất hiện trước trong văn bản.

## Cấu trúc trang (10 phần, 39 lời thoại)

1. Mở đầu: 177 ký tự thành 66 mảnh (địa hình gộp 3D) · 2. Gộp cặp nhiều nhất · 3. Từ hay ký tự? · 4. Từ điển và số thứ tự · 5. 30 lần gộp (địa hình 3D + đường số token, Haru mệt, Sia và Moa giúp) · 6. Sau khi học: cắt từ mới · 7. Nguồn gốc và tiếng Hàn · 8. Code: các dòng cốt lõi · 9. Kết quả: mảnh → số → vector (điểm 3D) · 10. Tóm tắt và cái giá phải trả

- Người nói: trợ lý Haru 23 · thực tập sinh Sia 10 · thực tập sinh Moa 6. Tên và màu viền bong bóng thoại đổi theo người nói.
- Địa hình gộp 3D: x = vị trí ký tự, y = độ dài mảnh, z = số lần gộp. Gộp càng nhiều thì mảnh càng dài và chuỗi càng ngắn.
- Vector 3D: tọa độ thu gọn bằng SVD từ số lần (PPMI) hai token đứng gần nhau trong văn bản này (bỏ qua trục đầu vì chỉ chứa "xuất hiện nhiều"). Vector của mô hình thật có hàng trăm đến hàng nghìn chiều.
- Màu trục: x `#e4572e`, y `#2a9d6f` (trên), z `#1f8fd6`, hệ tọa độ bàn tay phải.

## Thư mục

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Trang hoàn chỉnh (một tệp, khoảng 296 KB) |
| `images/cover.webp` | Ảnh thu nhỏ bìa và thẻ trang chủ (960×540, có chữ tiêu đề) |
| `images/scene_part5.webp` | Cảnh phần 5 "Để tôi đếm" (480×480) — hiện ở góc dưới bên phải sân khấu khi Sia và Moa giúp đỡ |
| `images/src/` | Ảnh gốc Genspark (bìa 2048×1152, cảnh 1024×1024) |
| `data/bpe_run.json` | Bản ghi thí nghiệm: 30 lần gộp, dòng token theo lượt, 6 cặp xuất hiện nhiều nhất, từ điển và số thứ tự, cắt từ mới, số byte tiếng Hàn, vector 3D |
| `data/haru_lines.json` · `data/haru_exp.json` | Lời thoại [bản hiển thị, bản đọc] và khóa người nói, biểu cảm theo từng câu |
| `data/sprites.json` | 16 ảnh khuôn mặt bong bóng thoại (Haru 8 · Sia 4 · Moa 4, WebP 216px) |
| `tools/experiment.py` | Tái tạo thí nghiệm (numpy, không có số ngẫu nhiên — chạy hai lần cho cùng tệp) |
| `tools/bpe_reel.py` | Đúng 19 dòng trong bảng code của trang (`177 66`, `51 43` khi in ra) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Lời thoại, ảnh khuôn mặt, bìa (chỉnh sửa và thu nhỏ từ ảnh gốc) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Khung trang, cảnh và build |

Tạo lại (ở thư mục gốc kho, khi có `../fruitfly-lab-expressions` bên cạnh):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Nguồn

- Ý tưởng thí nghiệm: video "Machine Learning from Scratch, part 52: Tokenization". Không dùng video, âm thanh hay hình ảnh gốc; chúng tôi viết lại đoạn code ngắn theo cách tương tự và thêm văn bản mới theo câu chuyện phòng thí nghiệm của Haru.
- BPE gốc: Philip Gage, "A New Algorithm for Data Compression", *C Users Journal*, tháng 2 năm 1994.
- Dịch mảnh từ: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Bìa và cảnh phần 5: pixel art RPG 16-bit tạo bằng Genspark (tranh nhân vật được dùng làm ảnh tham chiếu).
- Tranh Haru, Sia, Moa: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/). Haru E07·E01·E08·E04·E09·E12·E10·E20 (giọt mồ hôi, cảnh mệt); Sia·Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Haru laboratoriyasi: matnni boʻlaklarga boʻlish — tokenizatsiya (BPE)

**AHNBOAT LAB · yordamchi Haruning 3oʻlchamli laboratoriyasi · EP.05** — Lab shahri 2-qavat tajriba xonasidagi havodagi tajriba stoli (11, 5, 4): https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Tajriba sahifasi: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html
- Laboratoriya bosh sahifasi: https://www.ahnboat.xyz/

![Muqova](images/cover.webp)

## Til

Bu seriyani koreys asl nusxasi va 6 ta chet tilidagi nusxada koʻrish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash katagi yoki oʻng pastdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreyscha sahifaga birinchi kirilganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi nusxaga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshilsa, oʻsha tilda darhol ochiladi.
- Til fayllari `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Nima qilinadi

Savol bitta: **model oʻqishi uchun matnni qanday boʻlaklarga kesish kerak?** Ingliz tilidagi bir xatboshini harfma-harf kesib, eng tez-tez yonma-yon turgan juftlikni 30 marta birlashtiramiz (BPE, Byte Pair Encoding). Yordamchi Haru tushuntirayotib 30 ta birlashtirishni qoʻlda sanaganda nafasi qisildi; stajyorlar Sia va Moa yordam berib, oxirigacha birga sanashadi.

Matn Haruning laboratoriya hikoyasi asosida yangidan yozilgan.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Asosiy raqamlar

| Koʻrsatkich | Qiymat | Izoh |
|---|---:|---|
| Harfma-harf kesilgan tokenlar | **177** | Harf soni aynan (boʻsh joy va nuqta ham) |
| 30 marta birlashtirilgach tokenlar | **66** | 30 ta birlashtirishning hammasi kamida 2 marta uchragan juftliklar |
| Qisqaroq uzunlik | **2.7 marta** | 177 / 66 = 2.68 |
| Lugʻat | 51 | Harf 21 + birlashtirilgan boʻlak 30, raqamlar yaratilish tartibida (`in` — 21, `haru` — 43) |
| Soʻz lugʻati bilan kesilsa | 19 xil | Harfi xato `figurnes` lugʻatda yoʻq |
| Yangi soʻzni kesish | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → bitta boʻlak |
| Koreyscha misol | 13 harf → UTF-8 35 bayt | Haru figuralarni tartibga soladi (har bir koreys harfi 3 bayt) |

Birlashtirish tartibi (dastlabki oʻnta): i+n (9) · s+boʻsh joy (8) · boʻsh joy+t (8) · h+e (8) · ␣t+he (6) · ␣the+boʻsh joy (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). Yigirma birinchisida `figurines␣`, oʻttizinchisida `robot` bitta boʻlak boʻladi. Juftlik soni teng boʻlsa, matnda oldin uchragan juftlik tanlanadi.

## Sahifa tuzilishi (10 qism, 39 replika)

1. Kirish: 177 harf 66 boʻlakka (3D birlashtirish relyefi) · 2. Eng koʻp juftlikni birlashtirish · 3. Soʻzmi yoki harfmi · 4. Lugʻat va raqamlar · 5. 30 marta birlashtirish (3D relyef + token egri chizigʻi, Haru charchaydi, Sia va Moa yordam beradi) · 6. Oʻrganilgandan keyin: yangi soʻzni kesish · 7. Manbalar va koʻreyscha · 8. Kod: asosiy qatorlar · 9. Natija: boʻlak → raqam → vektor (3D nuqta) · 10. Xulosa va narx

- Gapiruvchilar: yordamchi Haru 23 · stajyor Sia 10 · stajyor Moa 6. Replika nomi va chegarasi gapiruvchiga qarab oʻzgaradi.
- 3D birlashtirish relyefi: x = harf oʻrni, y = boʻlak uzunligi, z = birlashtirish soni. Koʻp birlashtirilgan sari boʻlaklar uzunlashadi, qatorlar qisqaradi.
- 3D vektor: shu matnda ketma-ket ikki token ichida birga kelish soni (PPMI) SVD bilan 3 oʻlchamga siqilgan koordinatalar (birinchi oʻq “tez-tez uchraydi” degan maʼlumotni olgani uchun tashlab yuboriladi). Haqiqiy modelning vektorlari yuzlab–minglab oʻlchamli.
- Oʻq ranglari: x `#e4572e`, y `#2a9d6f` (yuqoriga), z `#1f8fd6`, oʻng qoʻl koordinatalar tizimi.

## Papka

| Yoʻl | Mazmun |
|---|---|
| `index.html` | Tayyor sahifa (bitta fayl, taxminan 296 KB) |
| `images/cover.webp` | Muqova va bosh sahifa kartasi rasmi (960×540, sarlavha qoʻyilgan) |
| `images/scene_part5.webp` | 5-qism sahna kadri “Men sanayman” (480×480) — Sia va Moa yordam berayotgan replikalar vaqtida sahnaning oʻng pastida chiqadi |
| `images/src/` | Genspark rasm asli (muqova 2048×1152, sahna 1024×1024) |
| `data/bpe_run.json` | Tajriba yozuvi: 30 ta birlashtirish, har qadamda token qatori, eng koʻp juftliklarning 6 tasi, lugʻat va raqamlar, yangi soʻzlarni kesish, koreyscha baytlar, 3D vektorlar |
| `data/haru_lines.json` · `data/haru_exp.json` | Replikalar [ekran uchun va oʻqish uchun] va har bir replika uchun gapiruvchi hamda ifoda kaliti |
| `data/sprites.json` | Nutq pufagi yuzlari 16 ta (Haru 8 · Sia 4 · Moa 4, 216px WebP) |
| `tools/experiment.py` | Tajribani takrorlash (numpy, tasodifiy sonlar yoʻq — ikki marta ishlatsangiz ham bir xil fayl) |
| `tools/bpe_reel.py` | Sahifadagi kod panelidagi bilan bir xil 19 qator (`177 66`, `51 43` chiqishi) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Replikalar, yuz rasmlari, muqova (asl rasmga sarlavha qoʻyish va kichraytirish) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Sahifa tuzilmasi, sahnalar, yigʻish |

Qayta yasash (repozitoriyaning yuqori papkasidan, yonida `../fruitfly-lab-expressions` boʻlsa):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Manba

- Tajriba gʻoyasi: “Machine Learning from Scratch, part 52: Tokenization” seriyasi. Asl video, ovoz va rasmlar ishlatilmagan; oʻsha usulda qisqa kod olinib, Haruning laboratoriya hikoyasi bilan yangi matn yozib qayta ishlatildi.
- BPE boshlanishi: Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, 1994-yil fevral.
- Soʻz boʻlaklari tarjimasi: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Muqova va 5-qism sahna kadri: Genspark yordamida yaratilgan 16 bitli RPG piksel-art (personaj toʻplami rasmi havola sifatida berilgan).
- Haru, Sia va Moa rasmlari: [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) personaj toʻplami. Haru E07·E01·E08·E04·E09·E12·E10·E20 (ter tomchilari, charchagan sahnalar); Sia va Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Haru's Lab: Cutting Text into Pieces — Tokenization (BPE)

**AHNBOAT LAB · Assistant Haru's 3D Lab · EP.05** — floating lab bench (11, 5, 4) in the 2nd-floor lab room of Lab Town: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Experiment page: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html
- Lab home: https://www.ahnboat.xyz/

![Cover](images/cover.webp)

## Language

This series is available in the original Korean and six translations.

- How to choose: pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on first visit to the Korean page, if the browser language is supported, it moves to that language's version. Opening a translated URL keeps it as is.
- Append `?lang=en` (and so on) to the URL to open that language directly.
- Translated files are named `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## What it does

The question is one: **into what pieces should text be cut so a model can read it well?** We cut one paragraph of English into single characters, then merge the most frequent adjacent pair 30 times (BPE, Byte Pair Encoding). When Assistant Haru gets out of breath counting by hand, Interns Sia and Moa help count through to the end.

The text was newly written about Haru's research lab.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Key numbers

| Item | Value | Notes |
|---|---:|---|
| Tokens, one character at a time | **177** | Same as character count (spaces and periods included) |
| Tokens after 30 merges | **66** | Pairs that appeared at least twice across all 30 merges |
| Length reduction | **2.7×** | 177 / 66 = 2.68 |
| Vocabulary | 51 | 21 characters + 30 merged pieces; IDs follow creation order (`in` 21, `haru` 43) |
| Cut by word vocabulary | 19 kinds | The misspelled `figurnes` is not in it |
| Cutting new words | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → one piece |
| Hangul example | 13 characters → 35 UTF-8 bytes | Haru is arranging the figurines (each Korean character is 3 bytes) |

Merge order (first ten): i+n (9) · s+space (8) · space+t (8) · h+e (8) · ␣t+he (6) · ␣the+space (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). In round twenty-one `figurines␣` and in round thirty `robot` become one piece each. On a tie, the pair that appears first in the text is chosen.

## Page structure (10 parts, 39 lines)

1. Intro: 177 characters become 66 pieces (3D merge terrain) · 2. Merging the most frequent pair · 3. Words or characters? · 4. Vocabulary and IDs · 5. 30 merges (3D terrain + token-count curve; Haru tires, Sia and Moa help) · 6. After learning: cutting new words · 7. Sources and Hangul · 8. Code: core lines · 9. Result: pieces → numbers → vectors (3D points) · 10. Summary and trade-offs

- Speakers: Assistant Haru 23 · Intern Sia 10 · Intern Moa 6. The name label and bubble border color change by speaker.
- 3D merge terrain: x = character position, y = piece length, z = number of merges. Pieces grow longer with each merge and the line gets shorter.
- 3D vectors: coordinates from SVD reduction (to 3 dimensions) of PPMI counts of how often tokens appear together within two positions in this passage (the first axis, which only captures 'frequency', is skipped). Real model vectors have hundreds to thousands of dimensions.
- Axis colors: x `#e4572e`, y `#2a9d6f` (up), z `#1f8fd6`, right-handed coordinate system.

## Folder

| Path | Content |
|---|---|
| `index.html` | Finished page (one file, about 296 KB) |
| `images/cover.webp` | Cover and home-card thumbnail (960×540, title overlaid) |
| `images/scene_part5.webp` | Part 5 scene cut "I'll count" (480×480) — shown at the bottom right of the stage while Sia and Moa help |
| `images/src/` | Original Genspark images (cover 2048×1152, scenes 1024×1024) |
| `data/bpe_run.json` | Experiment record: 30 merges, token line per round, top 6 pair counts, vocabulary and IDs, cutting new words, Hangul bytes, 3D vectors |
| `data/haru_lines.json` · `data/haru_exp.json` | Lines [screen and reading] and speaker/expression key for each line |
| `data/sprites.json` | Speech-bubble faces, 16 images (Haru 8 · Sia 4 · Moa 4, 216px WebP) |
| `tools/experiment.py` | Experiment reproduction (numpy, no randomness — running twice gives the same file) |
| `tools/bpe_reel.py` | The same 19 lines as the code panel on the page (`177 66`, `51 43` output) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Lines, face art, cover (original with title overlay and resize) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Page shell, scenes, build |

To rebuild (from the top folder of the repository, with `../fruitfly-lab-expressions` next to it):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Sources

- Experiment idea: the reel "Machine Learning from Scratch, part 52: Tokenization". No original video, sound, or art was used; the same method was rerun in a short code sample, with a new text about Haru's research lab.
- BPE origin: Philip Gage, "A New Algorithm for Data Compression", *C Users Journal*, February 1994.
- Subword translation: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Cover and part 5 scene cut: 16-bit RPG pixel art generated with Genspark (character-pack art attached as a reference image).
- Haru, Sia, and Moa art: [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) character pack. Haru E07·E01·E08·E04·E09·E12·E10·E20 (sweat, tired scenes); Sia and Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 下雨实验室：把文字切成碎片——词元切分（BPE）

**AHNBOAT LAB · 助手下雨的3维实验室 · EP.05** — Lab Town 2楼实验室的空中实验台 (11, 5, 4)：https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- 实验页面：https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html
- 实验室主页：https://www.ahnboat.xyz/

![封面](images/cover.webp)

## 语言

本系列有韩文原版和6个外文版本。

- 选择方法：在页面顶部菜单的🌐语言选择框或右下角🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩文页面时，如果浏览器语言受支持，会自动切换到该语言版本。通过译文地址进入则直接打开。
- 在地址末尾加上`?lang=en`等参数，即可直接以该语言打开。
- 译文文件命名为`名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## 要做什么

问题只有一个：**应该把文字切成什么样的碎片，模型才好读？** 我们把一段英文按字符切开，再把最常相邻的配对合并30次（BPE，Byte Pair Encoding）。助手下雨讲解时手动数到30次就喘不过气，实习生西娅和茉雅一起帮忙数到最后。

文本是以下雨研究室的故事重新撰写的。

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## 关键数字

| 项目 | 数值 | 说明 |
|---|---:|---|
| 逐字符切分的词元 | **177** | 与字符数相同（包括空格和句号） |
| 合并30次后的词元 | **66** | 30次合并均出现至少2次的配对 |
| 缩短后的长度 | **2.7倍** | 177 / 66 = 2.68 |
| 词典 | 51 | 字符21 + 合并碎片30，编号按创建顺序（`in` 为21号，`haru` 为43号） |
| 按单词词典切分 | 19种 | 拼写错误的`figurnes`不在词典中 |
| 切分新单词 | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s，`figurines` → 一个碎片 |
| 韩文示例 | 13个字符 → UTF-8 35字节 | 下路在整理手办（每个汉字3字节） |

合并顺序（前十）：i+n（9次）· s+空格（8）· 空格+t（8）· h+e（8）· ␣t+he（6）· ␣the+空格（6）· i+s␣（4）· s+o（4）· in+g（4）· h+a（3）。第二十一次时`figurines␣`，第三十次时`robot`成为一个碎片。配对次数相同则选文中先出现的。

## 页面结构（10个部分，39句台词）

1. 开场：177个字符变为66个碎片（3D合并地形）· 2. 合并最常见的配对 · 3. 单词还是字符 · 4. 词典与编号 · 5. 30次合并（3D地形 + 词元数曲线，下雨累了，西娅和茉雅帮忙）· 6. 学完之后：切分新单词 · 7. 出处与韩文 · 8. 代码：核心行 · 9. 结果：碎片 → 数字 → 向量（3D点）· 10. 总结与代价

- 说话人：助手下雨 23 · 实习生西娅 10 · 实习生茉雅 6。气泡名字与边框颜色随说话人变化。
- 3D合并地形：x = 字符位置，y = 碎片长度，z = 合并次数。合并越多，碎片越长，文本越短。
- 3D向量：本文中前后两个词元共同出现次数（PPMI）经SVD降到3维的坐标（跳过只表示“常见程度”的第一轴）。真实模型的向量为数百到数千维。
- 轴颜色：x `#e4572e`，y `#2a9d6f`（向上），z `#1f8fd6`，右手坐标系。

## 文件夹

| 路径 | 内容 |
|---|---|
| `index.html` | 完成的页面（单文件，约296 KB） |
| `images/cover.webp` | 封面与首页卡片缩略图（960×540，带标题） |
| `images/scene_part5.webp` | 第5部分场景截图“我来数！”（480×480）—— 西娅和茉雅帮忙的台词期间，显示在舞台右下角 |
| `images/src/` | Genspark原始图（封面2048×1152，场景1024×1024） |
| `data/bpe_run.json` | 实验记录：30次合并、每轮的词元行、配对次数前6、词典与编号、新单词切分、韩文字节、3D向量 |
| `data/haru_lines.json` · `data/haru_exp.json` | 台词［屏幕用、朗读用］以及每句台词的说话人和表情键 |
| `data/sprites.json` | 气泡头像16张（下雨8 · 西娅4 · 茉雅4，216px WebP） |
| `tools/experiment.py` | 实验复现（numpy，无随机数——两次运行得到相同文件） |
| `tools/bpe_reel.py` | 与页面代码面板相同的19行（输出`177 66`、`51 43`） |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | 台词、头像图、封面（在原图上加标题与缩小） |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | 页面框架、场景与构建 |

重新生成（在仓库根目录，且旁边有`../fruitfly-lab-expressions`时）：

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## 出处

- 实验灵感：“Machine Learning from Scratch, part 52: Tokenization”视频。未使用原视频的影像、声音或图像，而是用同样思路的简短代码，加入下雨研究室的故事重新撰写和运行。
- BPE起源：Philip Gage，“A New Algorithm for Data Compression”，*C Users Journal*，1994年2月。
- 子词翻译：Rico Sennrich、Barry Haddow、Alexandra Birch，*Neural Machine Translation of Rare Words with Subword Units*，ACL 2016，arXiv:1508.07909。
- 封面与第5部分场景截图：Genspark生成的16位RPG像素艺术（以角色包图片作为参考图生成）。
- 下雨、西娅、茉雅的插画：[fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)角色包。下雨 E07·E01·E08·E04·E09·E12·E10·E20（汗珠、疲惫场景），西娅、茉雅 E08·E07·E09·E01·E04。

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# ハルの実験室：文章をかけらに — トークン分割（BPE）

**AHNBOAT LAB · 助手ハルの3次元実験室 · EP.05** — ラボタウン2階の実験室の空中実験台 (11, 5, 4)：https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- 実験ページ：https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html
- 研究室ホーム：https://www.ahnboat.xyz/

![表紙](images/cover.webp)

## 言語

このシリーズは韓国語の原本と外国語版6種で見られます。

- 選び方：画面上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語ページに初めて入ったとき、ブラウザの言語が対応言語ならその言語版に移ります。翻訳版のアドレスで入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語で直接開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 直接見る |
|---|---|---|
| 한국어 | `index.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## 何をするか

問いは一つです。**文章をどんなかけらに切れば、モデルが読みやすいのか？** 英語の文章一段落を一文字ずつ切り、最も頻繁に隣り合う組を30回まとめます（BPE、Byte Pair Encoding）。助手のハルが説明しながら30回を手で数えて息切れすると、インターンのシアとモアが手伝って最後まで数えます。

文章はハルの研究室の話として新しく書きました。

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## 主な数字

| 項目 | 値 | 備考 |
|---|---:|---|
| 一文字ずつ切ったトークン | **177** | 文字数のまま（スペース・句点を含む） |
| 30回まとめた後のトークン | **66** | 30回すべて2回以上出た組 |
| 短くなった長さ | **2.7倍** | 177 / 66 = 2.68 |
| 辞書 | 51 | 文字21 + まとめたかけら30、番号は作られた順（`in` は21番、`haru` は43番） |
| 単語辞書で切ると | 19種類 | 綴りの違う `figurnes` は辞書にない |
| 新しい単語を切る | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s、`figurines` → 1かけら |
| ハングルの例 | 13文字 → UTF-8 35バイト | ハルがフィギュアを整理しています（ハングルは1文字3バイト） |

Birlashtirish tartibi (dastlabki oʻnta): i+n (9) · s+boʻsh joy (8) · boʻsh joy+t (8) · h+e (8) · ␣t+he (6) · ␣the+boʻsh joy (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). Yigirma birinchisida `figurines␣`, oʻttizinchisida `robot` bitta boʻlak boʻladi. Juftlik soni teng boʻlsa, matnda oldin uchragan juftlik tanlanadi.

## ページの構成（10パート、セリフ39個）

1. イントロ：177文字が66かけらに（3Dのまとめの地形）· 2. 最も多い組をくっつける · 3. 単語か文字か · 4. 辞書と番号 · 5. 30回のまとめ（3Dの地形＋トークン数の曲線、ハルが疲れてシア・モアが助ける）· 6. 学んだあと：新しい単語を切る · 7. 出典と、ハングル · 8. コード：核心の行 · 9. 結果：かけら → 数字 → ベクトル（3D点）· 10. まとめと代償

- 話し手：助手ハル 23 · インターンのシア 10 · インターンのモア 6。吹き出しの名前と枠の色は話し手によって変わります。
- 3Dのまとめの地形：x = 文字の位置、y = かけらの長さ、z = まとめた回数。まとめるほどかけらは長くなり、列は短くなります。
- 3Dベクトル：この文の中で前後2トークン内に一緒に出た回数（PPMI）をSVDで3次元に縮めた座標です（第1軸は「よく出る」だけを表すので飛ばしています）。実際のモデルのベクトルは数百〜数千次元です。
- 軸の色は x `#e4572e`、y `#2a9d6f`（上）、z `#1f8fd6`、右手座標系です。

## フォルダ

| パス | 内容 |
|---|---|
| `index.html` | 完成ページ（1ファイル、約296 KB） |
| `images/cover.webp` | 表紙・ホームカードのサムネイル（960×540、タイトル入り） |
| `images/scene_part5.webp` | パート5の場面カット「私が数えます」（480×480）— シアとモアが手伝うセリフのあいだ、ステージの右下に出ます |
| `images/src/` | Gensparkの絵の原本（表紙2048×1152、場面1024×1024） |
| `data/bpe_run.json` | 実験記録：まとめ30個、回ごとのトークンの行、ペアの回数の上位6個、辞書・番号、新しい単語の切り方、ハングルのバイト、3Dベクトル |
| `data/haru_lines.json` · `data/haru_exp.json` | セリフ［画面用、読み上げ用］とセリフごとの話し手・表情のキー |
| `data/sprites.json` | 吹き出しの顔16枚（ハル8・シア4・モア4、216px WebP） |
| `tools/experiment.py` | 実験の再現（numpy、乱数なし — 2回回しても同じファイル） |
| `tools/bpe_reel.py` | ページのコードパネルと同じ19行（`177 66`、`51 43`を出力） |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | ページの枠と場面、ビルド |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | ページの枠と場面、ビルド |

作り直し（リポジトリの最上位フォルダで、隣に`../fruitfly-lab-expressions`があるとき）：

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## 出典

- 実験のアイデア：「Machine Learning from Scratch, part 52: Tokenization」のリール。元の映像・音声・絵は使っておらず、同じ方式の短いコードに、ハルの研究室の話として新しく書いた文章を入れて回し直しました。
- BPEの始まり：Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, 1994年2月。
- 単語の断片による翻訳：Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- 表紙と5番パートの場面カット：Genspark で生成した16ビットRPGドット絵（キャラクターパックの絵を参考画像として添えて生成）。
- ハル・シア・モアの絵：[fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) キャラクターパック。ハル E07·E01·E08·E04·E09·E12·E10·E20（汗、疲れた場面）、シア・モア E08·E07·E09·E01·E04。

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Haru laboratoriyasi: matnni boʻlaklarga boʻlish — tokenizatsiya (BPE)

**AHNBOAT LAB · yordamchi Haruning 3oʻlchamli laboratoriyasi · EP.05** — Lab shahri 2-qavat tajriba xonasidagi havodagi tajriba stoli (11, 5, 4): https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Tajriba sahifasi: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html
- Laboratoriya bosh sahifasi: https://www.ahnboat.xyz/

![Muqova](images/cover.webp)

## Til

Bu seriyani koreys asl nusxasi va 6 ta chet tilidagi nusxada koʻrish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash katagi yoki oʻng pastdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreyscha sahifaga birinchi kirilganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi nusxaga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshilsa, oʻsha tilda darhol ochiladi.
- Til fayllari `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Nima qilinadi

Savol bitta: **model oʻqishi uchun matnni qanday boʻlaklarga kesish kerak?** Ingliz tilidagi bir xatboshini harfma-harf kesib, eng tez-tez yonma-yon turgan juftlikni 30 marta birlashtiramiz (BPE, Byte Pair Encoding). Yordamchi Haru tushuntirayotib 30 ta birlashtirishni qoʻlda sanaganda nafasi qisildi; stajyorlar Sia va Moa yordam berib, oxirigacha birga sanashadi.

Matn Haruning laboratoriya hikoyasi asosida yangidan yozilgan.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Asosiy raqamlar

| Koʻrsatkich | Qiymat | Izoh |
|---|---:|---|
| Harfma-harf kesilgan tokenlar | **177** | Harf soni aynan (boʻsh joy va nuqta ham) |
| 30 marta birlashtirilgach tokenlar | **66** | 30 ta birlashtirishning hammasi kamida 2 marta uchragan juftliklar |
| Qisqaroq uzunlik | **2.7 marta** | 177 / 66 = 2.68 |
| Lugʻat | 51 | Harf 21 + birlashtirilgan boʻlak 30, raqamlar yaratilish tartibida (`in` — 21, `haru` — 43) |
| Soʻz lugʻati bilan kesilsa | 19 xil | Harfi xato `figurnes` lugʻatda yoʻq |
| Yangi soʻzni kesish | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → bitta boʻlak |
| Koreyscha misol | 13 harf → UTF-8 35 bayt | Haru figuralarni tartibga soladi (har bir koreys harfi 3 bayt) |

Birlashtirish tartibi (dastlabki oʻnta): i+n (9) · s+boʻsh joy (8) · boʻsh joy+t (8) · h+e (8) · ␣t+he (6) · ␣the+boʻsh joy (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). Yigirma birinchisida `figurines␣`, oʻttizinchisida `robot` bitta boʻlak boʻladi. Juftlik soni teng boʻlsa, matnda oldin uchragan juftlik tanlanadi.

## Sahifa tuzilishi (10 qism, 39 replika)

1. Kirish: 177 harf 66 boʻlakka (3D birlashtirish relyefi) · 2. Eng koʻp juftlikni birlashtirish · 3. Soʻzmi yoki harfmi · 4. Lugʻat va raqamlar · 5. 30 marta birlashtirish (3D relyef + token egri chizigʻi, Haru charchaydi, Sia va Moa yordam beradi) · 6. Oʻrganilgandan keyin: yangi soʻzni kesish · 7. Manbalar va koʻreyscha · 8. Kod: asosiy qatorlar · 9. Natija: boʻlak → raqam → vektor (3D nuqta) · 10. Xulosa va narx

- Gapiruvchilar: yordamchi Haru 23 · stajyor Sia 10 · stajyor Moa 6. Replika nomi va chegarasi gapiruvchiga qarab oʻzgaradi.
- 3D birlashtirish relyefi: x = harf oʻrni, y = boʻlak uzunligi, z = birlashtirish soni. Koʻp birlashtirilgan sari boʻlaklar uzunlashadi, qatorlar qisqaradi.
- 3D vektor: shu matnda ketma-ket ikki token ichida birga kelish soni (PPMI) SVD bilan 3 oʻlchamga siqilgan koordinatalar (birinchi oʻq “tez-tez uchraydi” degan maʼlumotni olgani uchun tashlab yuboriladi). Haqiqiy modelning vektorlari yuzlab–minglab oʻlchamli.
- Oʻq ranglari: x `#e4572e`, y `#2a9d6f` (yuqoriga), z `#1f8fd6`, oʻng qoʻl koordinatalar tizimi.

## Papka

| Yoʻl | Mazmun |
|---|---|
| `index.html` | Tayyor sahifa (bitta fayl, taxminan 296 KB) |
| `images/cover.webp` | Muqova va bosh sahifa kartasi rasmi (960×540, sarlavha qoʻyilgan) |
| `images/scene_part5.webp` | 5-qism sahna kadri “Men sanayman” (480×480) — Sia va Moa yordam berayotgan replikalar vaqtida sahnaning oʻng pastida chiqadi |
| `images/src/` | Genspark rasm asli (muqova 2048×1152, sahna 1024×1024) |
| `data/bpe_run.json` | Tajriba yozuvi: 30 ta birlashtirish, har qadamda token qatori, eng koʻp juftliklarning 6 tasi, lugʻat va raqamlar, yangi soʻzlarni kesish, koreyscha baytlar, 3D vektorlar |
| `data/haru_lines.json` · `data/haru_exp.json` | Replikalar [ekran uchun va oʻqish uchun] va har bir replika uchun gapiruvchi hamda ifoda kaliti |
| `data/sprites.json` | Nutq pufagi yuzlari 16 ta (Haru 8 · Sia 4 · Moa 4, 216px WebP) |
| `tools/experiment.py` | Tajribani takrorlash (numpy, tasodifiy sonlar yoʻq — ikki marta ishlatsangiz ham bir xil fayl) |
| `tools/bpe_reel.py` | Sahifadagi kod panelidagi bilan bir xil 19 qator (`177 66`, `51 43` chiqishi) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Replikalar, yuz rasmlari, muqova (asl rasmga sarlavha qoʻyish va kichraytirish) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Sahifa tuzilmasi, sahnalar, yigʻish |

Qayta yasash (repozitoriyaning yuqori papkasidan, yonida `../fruitfly-lab-expressions` boʻlsa):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Manba

- Tajriba gʻoyasi: “Machine Learning from Scratch, part 52: Tokenization” seriyasi. Asl video, ovoz va rasmlar ishlatilmagan; oʻsha usulda qisqa kod olinib, Haruning laboratoriya hikoyasi bilan yangi matn yozib qayta ishlatildi.
- BPE boshlanishi: Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, 1994-yil fevral.
- Soʻz boʻlaklari tarjimasi: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Muqova va 5-qism sahna kadri: Genspark yordamida yaratilgan 16 bitli RPG piksel-art (personaj toʻplami rasmi havola sifatida berilgan).
- Haru, Sia va Moa rasmlari: [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) personaj toʻplami. Haru E07·E01·E08·E04·E09·E12·E10·E20 (ter tomchilari, charchagan sahnalar); Sia va Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Лаборатория Харu: Разрезать текст на части — токенизация (BPE)

**AHNBOAT LAB · Трёхмерная лаборатория Харu · ЭП.05** — воздушный стол (11, 5, 4) в комнате экспериментов на 2 этаже: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Страница опыта: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html
- Главная лаборатории: https://www.ahnboat.xyz/

![Обложка](images/cover.webp)

## Язык

Этот цикл доступен на корейском (оригинал) и на шести других языках.

- Как выбрать: в верхнем меню выберите поле 🌐 Язык или нажмите баннер 🌐 в правом нижнем углу. Выбор запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы попадаете на его версию. Если открыть адрес перевода, страница откроется как есть.
- Добавьте `?lang=en` в конец адреса, чтобы сразу открыть нужный язык.
- Файлы переводов называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Что здесь происходит

Вопрос один: **на какие части надо резать текст, чтобы модели было удобно его читать?** Берём один абзац английского текста, режем по одной букве и 30 раз склеиваем самую частую пару соседних частей (BPE, Byte Pair Encoding). Лаборант Хару объясняет, но устаёт от счёта на 30 шагов, и стажёрки Сия и Моа помогают досчитать до конца.

Текст написан заново, как история лаборатории Харu.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Ключевые числа

| Пункт | Значение | Примечание |
|---|---:|---|
| Токены при разрезании по одной букве | **177** | Столько же, сколько букв (с пробелами и точками) |
| Токены после 30 склеек | **66** | Все 30 пар встречаются не реже 2 раз |
| Во сколько раз короче | **2,7×** | 177 / 66 = 2.68 |
| Словарь | 51 | Буквы 21 + склеенные части 30, номер — по порядку создания (`in` 21, `haru` 43) |
| При разрезании по словам | 19 вариантов | Опечатка `figurnes` отсутствует в словаре |
| Разрезание новых слов | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → одна часть |
| Пример на хангыле | 13 слогов → 35 байт UTF-8 | Хару расставляет фигурки (по 3 байта на букву кириллицы) |

Порядок склеек (первые десять): i+n (9) · s+пробел (8) · пробел+t (8) · h+e (8) · ␣t+he (6) · ␣the+пробел (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). На двадцать первом шаге `figurines␣`, на тридцатом `robot` становятся одной частью. При равном счёте берётся пара, которая раньше встречается в тексте.

## Структура страницы (10 частей, 39 реплик)

1. Вступление: 177 символов в 66 частей (трёхмерный рельеф склеек) · 2. Склеиваем самую частую пару · 3. Слова или буквы? · 4. Словарь и номера · 5. 30 склеек (трёхмерный рельеф + кривая токенов; Хару устаёт, Сия и Моа помогают) · 6. После обучения: разрезать новые слова · 7. Источники и хангыль · 8. Код: основные строки · 9. Итог: части → номера → векторы (трёхмерные точки) · 10. Итоги и цена

- Говорящие: лаборант Хару 23 · стажёрка Сия 10 · стажёрка Моа 6. Имя в облачке и цвет рамки меняются в зависимости от говорящего.
- Трёхмерный рельеф склеек: x — позиция буквы, y — длина части, z — число склеек. Чем больше склеек, тем длиннее части и короче последовательность.
- Трёхмерные векторы: координаты после SVD от матрицы PPMI, то есть от совместной встречаемости двух токенов рядом в этом тексте (первую ось, которая просто отражает частоту, пропускаем). У настоящих моделей векторы имеют сотни или тысячи измерений.
- Цвета осей: x `#e4572e`, y `#2a9d6f` (вверх), z `#1f8fd6`, правая система координат.

## Папка

| Путь | Содержание |
|---|---|
| `index.html` | Готовая страница (один файл, около 296 КБ) |
| `images/cover.webp` | Миниатюры обложки и карточки на главной (960×540, с названием) |
| `images/scene_part5.webp` | Кадр пятой части «Я посчитаю» (480×480) — появляется в правом нижнем углу сцены во время реплик Сии и Моа |
| `images/src/` | Исходные рисунки Genspark (обложка 2048×1152, сцены 1024×1024) |
| `data/bpe_run.json` | Журнал опыта: 30 склеек, строка токенов на каждом проходе, топ-6 пар, словарь и номера, разрезание новых слов, байты хангыля, трёхмерные векторы |
| `data/haru_lines.json` · `data/haru_exp.json` | Реплики [для экрана, для чтения] и ключи говорящего и выражения для каждой реплики |
| `data/sprites.json` | 16 лиц для облачек (Хару 8 · Сия 4 · Моа 4, WebP 216 px) |
| `tools/experiment.py` | Воспроизведение опыта (numpy, без случайных чисел: два запуска дают одинаковые файлы) |
| `tools/bpe_reel.py` | Те же 19 строк, что на панели кода страницы (`177 66`, `51 43`) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Реплики, рисунки лиц, обложка (наложение названия и уменьшение исходника) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Каркас страницы, сцены, сборка |

Пересборка (из корневой папки репозитория, при наличии `../fruitfly-lab-expressions`):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Источник

- Идея опыта: ролик “Machine Learning from Scratch, part 52: Tokenization”. Исходное видео, звук и рисунки не использовались: метод тот же, короткий код, а текст написан заново про лабораторию Харu, и расчёт повторён.
- Первая BPE: Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, февраль 1994.
- Перевод частичных слов: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Обложка и кадр пятой части: 16-битная RPG пиксель-арт, сгенерированный в Genspark (рисунки персонажей подавались как референс).
- Рисунки Хару, Сии и Моа: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/). Хару E07·E01·E08·E04·E09·E12·E10·E20 (капли пота, усталые сцены); Сия и Моа E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm của Haru: Chia văn bản thành mảnh — tách token (BPE)

**AHNBOAT LAB · Phòng thí nghiệm 3D của trợ lý Haru · EP.05** — Bàn thí nghiệm trên không (11, 5, 4) trong phòng thí nghiệm tầng 2 của Lab Town: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Trang thí nghiệm: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html
- Trang chủ phòng thí nghiệm: https://www.ahnboat.xyz/

![Bìa](images/cover.webp)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản ngoại ngữ.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì trang sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Làm gì

Câu hỏi chỉ có một: **nên cắt văn bản thành những mảnh nào để mô hình đọc dễ nhất?** Chúng ta tách một đoạn tiếng Anh thành từng ký tự rồi gộp 30 lần cặp đi liền nhau hay gặp nhất (BPE, Byte Pair Encoding). Khi trợ lý Haru mệt vì đếm 30 lần, thực tập sinh Sia và Moa giúp và cùng đếm đến cuối.

Văn bản được viết mới theo câu chuyện phòng thí nghiệm của Haru.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Số liệu chính

| Mục | Giá trị | Ghi chú |
|---|---:|---|
| Token khi cắt từng ký tự | **177** | Đúng bằng số ký tự (kể cả dấu cách và dấu chấm) |
| Token sau 30 lần gộp | **66** | Mọi cặp trong 30 lần gộp đều xuất hiện từ 2 lần trở lên |
| Độ dài đã ngắn đi | **2,7 lần** | 177 / 66 = 2.68 |
| Từ điển | 51 | 21 ký tự + 30 mảnh đã gộp, số thứ tự theo thứ tự tạo (`in` là 21, `haru` là 43) |
| Cắt theo từ điển từ | 19 loại | `figurnes` viết sai không có trong từ điển |
| Cắt từ mới | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → một mảnh |
| Ví dụ tiếng Hàn | 13 ký tự → 35 byte UTF-8 | Haru đang dọn dẹp mô hình (mỗi ký tự Hangul 3 byte) |

Thứ tự gộp (mười lượt đầu): i+n (9 lần) · s+dấu cách (8) · dấu cách+t (8) · h+e (8) · ␣t+he (6) · ␣the+dấu cách (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). Lượt hai mươi mốt thành `figurines␣`, lượt ba mươi thành `robot`. Nếu số lần bằng nhau thì chọn cặp xuất hiện trước trong văn bản.

## Cấu trúc trang (10 phần, 39 lời thoại)

1. Mở đầu: 177 ký tự thành 66 mảnh (địa hình gộp 3D) · 2. Gộp cặp nhiều nhất · 3. Từ hay ký tự? · 4. Từ điển và số thứ tự · 5. 30 lần gộp (địa hình 3D + đường số token, Haru mệt, Sia và Moa giúp) · 6. Sau khi học: cắt từ mới · 7. Nguồn gốc và tiếng Hàn · 8. Code: các dòng cốt lõi · 9. Kết quả: mảnh → số → vector (điểm 3D) · 10. Tóm tắt và cái giá phải trả

- Người nói: trợ lý Haru 23 · thực tập sinh Sia 10 · thực tập sinh Moa 6. Tên và màu viền bong bóng thoại đổi theo người nói.
- Địa hình gộp 3D: x = vị trí ký tự, y = độ dài mảnh, z = số lần gộp. Gộp càng nhiều thì mảnh càng dài và chuỗi càng ngắn.
- Vector 3D: tọa độ thu gọn bằng SVD từ số lần (PPMI) hai token đứng gần nhau trong văn bản này (bỏ qua trục đầu vì chỉ chứa "xuất hiện nhiều"). Vector của mô hình thật có hàng trăm đến hàng nghìn chiều.
- Màu trục: x `#e4572e`, y `#2a9d6f` (trên), z `#1f8fd6`, hệ tọa độ bàn tay phải.

## Thư mục

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Trang hoàn chỉnh (một tệp, khoảng 296 KB) |
| `images/cover.webp` | Ảnh thu nhỏ bìa và thẻ trang chủ (960×540, có chữ tiêu đề) |
| `images/scene_part5.webp` | Cảnh phần 5 "Để tôi đếm" (480×480) — hiện ở góc dưới bên phải sân khấu khi Sia và Moa giúp đỡ |
| `images/src/` | Ảnh gốc Genspark (bìa 2048×1152, cảnh 1024×1024) |
| `data/bpe_run.json` | Bản ghi thí nghiệm: 30 lần gộp, dòng token theo lượt, 6 cặp xuất hiện nhiều nhất, từ điển và số thứ tự, cắt từ mới, số byte tiếng Hàn, vector 3D |
| `data/haru_lines.json` · `data/haru_exp.json` | Lời thoại [bản hiển thị, bản đọc] và khóa người nói, biểu cảm theo từng câu |
| `data/sprites.json` | 16 ảnh khuôn mặt bong bóng thoại (Haru 8 · Sia 4 · Moa 4, WebP 216px) |
| `tools/experiment.py` | Tái tạo thí nghiệm (numpy, không có số ngẫu nhiên — chạy hai lần cho cùng tệp) |
| `tools/bpe_reel.py` | Đúng 19 dòng trong bảng code của trang (`177 66`, `51 43` khi in ra) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Lời thoại, ảnh khuôn mặt, bìa (chỉnh sửa và thu nhỏ từ ảnh gốc) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Khung trang, cảnh và build |

Tạo lại (ở thư mục gốc kho, khi có `../fruitfly-lab-expressions` bên cạnh):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Nguồn

- Ý tưởng thí nghiệm: video "Machine Learning from Scratch, part 52: Tokenization". Không dùng video, âm thanh hay hình ảnh gốc; chúng tôi viết lại đoạn code ngắn theo cách tương tự và thêm văn bản mới theo câu chuyện phòng thí nghiệm của Haru.
- BPE gốc: Philip Gage, "A New Algorithm for Data Compression", *C Users Journal*, tháng 2 năm 1994.
- Dịch mảnh từ: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Bìa và cảnh phần 5: pixel art RPG 16-bit tạo bằng Genspark (tranh nhân vật được dùng làm ảnh tham chiếu).
- Tranh Haru, Sia, Moa: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/). Haru E07·E01·E08·E04·E09·E12·E10·E20 (giọt mồ hôi, cảnh mệt); Sia·Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Лаборатория Харu: Разрезать текст на части — токенизация (BPE)

**AHNBOAT LAB · Трёхмерная лаборатория Харu · ЭП.05** — воздушный стол (11, 5, 4) в комнате экспериментов на 2 этаже: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Страница опыта: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html
- Главная лаборатории: https://www.ahnboat.xyz/

![Обложка](images/cover.webp)

## Язык

Этот цикл доступен на корейском (оригинал) и на шести других языках.

- Как выбрать: в верхнем меню выберите поле 🌐 Язык или нажмите баннер 🌐 в правом нижнем углу. Выбор запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы попадаете на его версию. Если открыть адрес перевода, страница откроется как есть.
- Добавьте `?lang=en` в конец адреса, чтобы сразу открыть нужный язык.
- Файлы переводов называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Что здесь происходит

Вопрос один: **на какие части надо резать текст, чтобы модели было удобно его читать?** Берём один абзац английского текста, режем по одной букве и 30 раз склеиваем самую частую пару соседних частей (BPE, Byte Pair Encoding). Лаборант Хару объясняет, но устаёт от счёта на 30 шагов, и стажёрки Сия и Моа помогают досчитать до конца.

Текст написан заново, как история лаборатории Харu.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Ключевые числа

| Пункт | Значение | Примечание |
|---|---:|---|
| Токены при разрезании по одной букве | **177** | Столько же, сколько букв (с пробелами и точками) |
| Токены после 30 склеек | **66** | Все 30 пар встречаются не реже 2 раз |
| Во сколько раз короче | **2,7×** | 177 / 66 = 2.68 |
| Словарь | 51 | Буквы 21 + склеенные части 30, номер — по порядку создания (`in` 21, `haru` 43) |
| При разрезании по словам | 19 вариантов | Опечатка `figurnes` отсутствует в словаре |
| Разрезание новых слов | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → одна часть |
| Пример на хангыле | 13 слогов → 35 байт UTF-8 | Хару расставляет фигурки (по 3 байта на букву кириллицы) |

Порядок склеек (первые десять): i+n (9) · s+пробел (8) · пробел+t (8) · h+e (8) · ␣t+he (6) · ␣the+пробел (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). На двадцать первом шаге `figurines␣`, на тридцатом `robot` становятся одной частью. При равном счёте берётся пара, которая раньше встречается в тексте.

## Структура страницы (10 частей, 39 реплик)

1. Вступление: 177 символов в 66 частей (трёхмерный рельеф склеек) · 2. Склеиваем самую частую пару · 3. Слова или буквы? · 4. Словарь и номера · 5. 30 склеек (трёхмерный рельеф + кривая токенов; Хару устаёт, Сия и Моа помогают) · 6. После обучения: разрезать новые слова · 7. Источники и хангыль · 8. Код: основные строки · 9. Итог: части → номера → векторы (трёхмерные точки) · 10. Итоги и цена

- Говорящие: лаборант Хару 23 · стажёрка Сия 10 · стажёрка Моа 6. Имя в облачке и цвет рамки меняются в зависимости от говорящего.
- Трёхмерный рельеф склеек: x — позиция буквы, y — длина части, z — число склеек. Чем больше склеек, тем длиннее части и короче последовательность.
- Трёхмерные векторы: координаты после SVD от матрицы PPMI, то есть от совместной встречаемости двух токенов рядом в этом тексте (первую ось, которая просто отражает частоту, пропускаем). У настоящих моделей векторы имеют сотни или тысячи измерений.
- Цвета осей: x `#e4572e`, y `#2a9d6f` (вверх), z `#1f8fd6`, правая система координат.

## Папка

| Путь | Содержание |
|---|---|
| `index.html` | Готовая страница (один файл, около 296 КБ) |
| `images/cover.webp` | Миниатюры обложки и карточки на главной (960×540, с названием) |
| `images/scene_part5.webp` | Кадр пятой части «Я посчитаю» (480×480) — появляется в правом нижнем углу сцены во время реплик Сии и Моа |
| `images/src/` | Исходные рисунки Genspark (обложка 2048×1152, сцены 1024×1024) |
| `data/bpe_run.json` | Журнал опыта: 30 склеек, строка токенов на каждом проходе, топ-6 пар, словарь и номера, разрезание новых слов, байты хангыля, трёхмерные векторы |
| `data/haru_lines.json` · `data/haru_exp.json` | Реплики [для экрана, для чтения] и ключи говорящего и выражения для каждой реплики |
| `data/sprites.json` | 16 лиц для облачек (Хару 8 · Сия 4 · Моа 4, WebP 216 px) |
| `tools/experiment.py` | Воспроизведение опыта (numpy, без случайных чисел: два запуска дают одинаковые файлы) |
| `tools/bpe_reel.py` | Те же 19 строк, что на панели кода страницы (`177 66`, `51 43`) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Реплики, рисунки лиц, обложка (наложение названия и уменьшение исходника) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Каркас страницы, сцены, сборка |

Пересборка (из корневой папки репозитория, при наличии `../fruitfly-lab-expressions`):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Источник

- Идея опыта: ролик “Machine Learning from Scratch, part 52: Tokenization”. Исходное видео, звук и рисунки не использовались: метод тот же, короткий код, а текст написан заново про лабораторию Харu, и расчёт повторён.
- Первая BPE: Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, февраль 1994.
- Перевод частичных слов: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Обложка и кадр пятой части: 16-битная RPG пиксель-арт, сгенерированный в Genspark (рисунки персонажей подавались как референс).
- Рисунки Хару, Сии и Моа: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/). Хару E07·E01·E08·E04·E09·E12·E10·E20 (капли пота, усталые сцены); Сия и Моа E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Haru's Lab: Cutting Text into Pieces — Tokenization (BPE)

**AHNBOAT LAB · Assistant Haru's 3D Lab · EP.05** — floating lab bench (11, 5, 4) in the 2nd-floor lab room of Lab Town: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Experiment page: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html
- Lab home: https://www.ahnboat.xyz/

![Cover](images/cover.webp)

## Language

This series is available in the original Korean and six translations.

- How to choose: pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on first visit to the Korean page, if the browser language is supported, it moves to that language's version. Opening a translated URL keeps it as is.
- Append `?lang=en` (and so on) to the URL to open that language directly.
- Translated files are named `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## What it does

The question is one: **into what pieces should text be cut so a model can read it well?** We cut one paragraph of English into single characters, then merge the most frequent adjacent pair 30 times (BPE, Byte Pair Encoding). When Assistant Haru gets out of breath counting by hand, Interns Sia and Moa help count through to the end.

The text was newly written about Haru's research lab.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Key numbers

| Item | Value | Notes |
|---|---:|---|
| Tokens, one character at a time | **177** | Same as character count (spaces and periods included) |
| Tokens after 30 merges | **66** | Pairs that appeared at least twice across all 30 merges |
| Length reduction | **2.7×** | 177 / 66 = 2.68 |
| Vocabulary | 51 | 21 characters + 30 merged pieces; IDs follow creation order (`in` 21, `haru` 43) |
| Cut by word vocabulary | 19 kinds | The misspelled `figurnes` is not in it |
| Cutting new words | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → one piece |
| Hangul example | 13 characters → 35 UTF-8 bytes | Haru is arranging the figurines (each Korean character is 3 bytes) |

Merge order (first ten): i+n (9) · s+space (8) · space+t (8) · h+e (8) · ␣t+he (6) · ␣the+space (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). In round twenty-one `figurines␣` and in round thirty `robot` become one piece each. On a tie, the pair that appears first in the text is chosen.

## Page structure (10 parts, 39 lines)

1. Intro: 177 characters become 66 pieces (3D merge terrain) · 2. Merging the most frequent pair · 3. Words or characters? · 4. Vocabulary and IDs · 5. 30 merges (3D terrain + token-count curve; Haru tires, Sia and Moa help) · 6. After learning: cutting new words · 7. Sources and Hangul · 8. Code: core lines · 9. Result: pieces → numbers → vectors (3D points) · 10. Summary and trade-offs

- Speakers: Assistant Haru 23 · Intern Sia 10 · Intern Moa 6. The name label and bubble border color change by speaker.
- 3D merge terrain: x = character position, y = piece length, z = number of merges. Pieces grow longer with each merge and the line gets shorter.
- 3D vectors: coordinates from SVD reduction (to 3 dimensions) of PPMI counts of how often tokens appear together within two positions in this passage (the first axis, which only captures 'frequency', is skipped). Real model vectors have hundreds to thousands of dimensions.
- Axis colors: x `#e4572e`, y `#2a9d6f` (up), z `#1f8fd6`, right-handed coordinate system.

## Folder

| Path | Content |
|---|---|
| `index.html` | Finished page (one file, about 296 KB) |
| `images/cover.webp` | Cover and home-card thumbnail (960×540, title overlaid) |
| `images/scene_part5.webp` | Part 5 scene cut "I'll count" (480×480) — shown at the bottom right of the stage while Sia and Moa help |
| `images/src/` | Original Genspark images (cover 2048×1152, scenes 1024×1024) |
| `data/bpe_run.json` | Experiment record: 30 merges, token line per round, top 6 pair counts, vocabulary and IDs, cutting new words, Hangul bytes, 3D vectors |
| `data/haru_lines.json` · `data/haru_exp.json` | Lines [screen and reading] and speaker/expression key for each line |
| `data/sprites.json` | Speech-bubble faces, 16 images (Haru 8 · Sia 4 · Moa 4, 216px WebP) |
| `tools/experiment.py` | Experiment reproduction (numpy, no randomness — running twice gives the same file) |
| `tools/bpe_reel.py` | The same 19 lines as the code panel on the page (`177 66`, `51 43` output) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Lines, face art, cover (original with title overlay and resize) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Page shell, scenes, build |

To rebuild (from the top folder of the repository, with `../fruitfly-lab-expressions` next to it):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Sources

- Experiment idea: the reel "Machine Learning from Scratch, part 52: Tokenization". No original video, sound, or art was used; the same method was rerun in a short code sample, with a new text about Haru's research lab.
- BPE origin: Philip Gage, "A New Algorithm for Data Compression", *C Users Journal*, February 1994.
- Subword translation: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Cover and part 5 scene cut: 16-bit RPG pixel art generated with Genspark (character-pack art attached as a reference image).
- Haru, Sia, and Moa art: [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) character pack. Haru E07·E01·E08·E04·E09·E12·E10·E20 (sweat, tired scenes); Sia and Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 下雨实验室：把文字切成碎片——词元切分（BPE）

**AHNBOAT LAB · 助手下雨的3维实验室 · EP.05** — Lab Town 2楼实验室的空中实验台 (11, 5, 4)：https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- 实验页面：https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html
- 实验室主页：https://www.ahnboat.xyz/

![封面](images/cover.webp)

## 语言

本系列有韩文原版和6个外文版本。

- 选择方法：在页面顶部菜单的🌐语言选择框或右下角🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩文页面时，如果浏览器语言受支持，会自动切换到该语言版本。通过译文地址进入则直接打开。
- 在地址末尾加上`?lang=en`等参数，即可直接以该语言打开。
- 译文文件命名为`名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## 要做什么

问题只有一个：**应该把文字切成什么样的碎片，模型才好读？** 我们把一段英文按字符切开，再把最常相邻的配对合并30次（BPE，Byte Pair Encoding）。助手下雨讲解时手动数到30次就喘不过气，实习生西娅和茉雅一起帮忙数到最后。

文本是以下雨研究室的故事重新撰写的。

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## 关键数字

| 项目 | 数值 | 说明 |
|---|---:|---|
| 逐字符切分的词元 | **177** | 与字符数相同（包括空格和句号） |
| 合并30次后的词元 | **66** | 30次合并均出现至少2次的配对 |
| 缩短后的长度 | **2.7倍** | 177 / 66 = 2.68 |
| 词典 | 51 | 字符21 + 合并碎片30，编号按创建顺序（`in` 为21号，`haru` 为43号） |
| 按单词词典切分 | 19种 | 拼写错误的`figurnes`不在词典中 |
| 切分新单词 | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s，`figurines` → 一个碎片 |
| 韩文示例 | 13个字符 → UTF-8 35字节 | 下路在整理手办（每个汉字3字节） |

合并顺序（前十）：i+n（9次）· s+空格（8）· 空格+t（8）· h+e（8）· ␣t+he（6）· ␣the+空格（6）· i+s␣（4）· s+o（4）· in+g（4）· h+a（3）。第二十一次时`figurines␣`，第三十次时`robot`成为一个碎片。配对次数相同则选文中先出现的。

## 页面结构（10个部分，39句台词）

1. 开场：177个字符变为66个碎片（3D合并地形）· 2. 合并最常见的配对 · 3. 单词还是字符 · 4. 词典与编号 · 5. 30次合并（3D地形 + 词元数曲线，下雨累了，西娅和茉雅帮忙）· 6. 学完之后：切分新单词 · 7. 出处与韩文 · 8. 代码：核心行 · 9. 结果：碎片 → 数字 → 向量（3D点）· 10. 总结与代价

- 说话人：助手下雨 23 · 实习生西娅 10 · 实习生茉雅 6。气泡名字与边框颜色随说话人变化。
- 3D合并地形：x = 字符位置，y = 碎片长度，z = 合并次数。合并越多，碎片越长，文本越短。
- 3D向量：本文中前后两个词元共同出现次数（PPMI）经SVD降到3维的坐标（跳过只表示“常见程度”的第一轴）。真实模型的向量为数百到数千维。
- 轴颜色：x `#e4572e`，y `#2a9d6f`（向上），z `#1f8fd6`，右手坐标系。

## 文件夹

| 路径 | 内容 |
|---|---|
| `index.html` | 完成的页面（单文件，约296 KB） |
| `images/cover.webp` | 封面与首页卡片缩略图（960×540，带标题） |
| `images/scene_part5.webp` | 第5部分场景截图“我来数！”（480×480）—— 西娅和茉雅帮忙的台词期间，显示在舞台右下角 |
| `images/src/` | Genspark原始图（封面2048×1152，场景1024×1024） |
| `data/bpe_run.json` | 实验记录：30次合并、每轮的词元行、配对次数前6、词典与编号、新单词切分、韩文字节、3D向量 |
| `data/haru_lines.json` · `data/haru_exp.json` | 台词［屏幕用、朗读用］以及每句台词的说话人和表情键 |
| `data/sprites.json` | 气泡头像16张（下雨8 · 西娅4 · 茉雅4，216px WebP） |
| `tools/experiment.py` | 实验复现（numpy，无随机数——两次运行得到相同文件） |
| `tools/bpe_reel.py` | 与页面代码面板相同的19行（输出`177 66`、`51 43`） |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | 台词、头像图、封面（在原图上加标题与缩小） |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | 页面框架、场景与构建 |

重新生成（在仓库根目录，且旁边有`../fruitfly-lab-expressions`时）：

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## 出处

- 实验灵感：“Machine Learning from Scratch, part 52: Tokenization”视频。未使用原视频的影像、声音或图像，而是用同样思路的简短代码，加入下雨研究室的故事重新撰写和运行。
- BPE起源：Philip Gage，“A New Algorithm for Data Compression”，*C Users Journal*，1994年2月。
- 子词翻译：Rico Sennrich、Barry Haddow、Alexandra Birch，*Neural Machine Translation of Rare Words with Subword Units*，ACL 2016，arXiv:1508.07909。
- 封面与第5部分场景截图：Genspark生成的16位RPG像素艺术（以角色包图片作为参考图生成）。
- 下雨、西娅、茉雅的插画：[fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)角色包。下雨 E07·E01·E08·E04·E09·E12·E10·E20（汗珠、疲惫场景），西娅、茉雅 E08·E07·E09·E01·E04。

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# ハルの実験室：文章をかけらに — トークン分割（BPE）

**AHNBOAT LAB · 助手ハルの3次元実験室 · EP.05** — ラボタウン2階の実験室の空中実験台 (11, 5, 4)：https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- 実験ページ：https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html
- 研究室ホーム：https://www.ahnboat.xyz/

![表紙](images/cover.webp)

## 言語

このシリーズは韓国語の原本と外国語版6種で見られます。

- 選び方：画面上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語ページに初めて入ったとき、ブラウザの言語が対応言語ならその言語版に移ります。翻訳版のアドレスで入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語で直接開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 直接見る |
|---|---|---|
| 한국어 | `index.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## 何をするか

問いは一つです。**文章をどんなかけらに切れば、モデルが読みやすいのか？** 英語の文章一段落を一文字ずつ切り、最も頻繁に隣り合う組を30回まとめます（BPE、Byte Pair Encoding）。助手のハルが説明しながら30回を手で数えて息切れすると、インターンのシアとモアが手伝って最後まで数えます。

文章はハルの研究室の話として新しく書きました。

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## 主な数字

| 項目 | 値 | 備考 |
|---|---:|---|
| 一文字ずつ切ったトークン | **177** | 文字数のまま（スペース・句点を含む） |
| 30回まとめた後のトークン | **66** | 30回すべて2回以上出た組 |
| 短くなった長さ | **2.7倍** | 177 / 66 = 2.68 |
| 辞書 | 51 | 文字21 + まとめたかけら30、番号は作られた順（`in` は21番、`haru` は43番） |
| 単語辞書で切ると | 19種類 | 綴りの違う `figurnes` は辞書にない |
| 新しい単語を切る | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s、`figurines` → 1かけら |
| ハングルの例 | 13文字 → UTF-8 35バイト | ハルがフィギュアを整理しています（ハングルは1文字3バイト） |

Порядок склеек (первые десять): i+n (9) · s+пробел (8) · пробел+t (8) · h+e (8) · ␣t+he (6) · ␣the+пробел (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). На двадцать первом шаге `figurines␣`, на тридцатом `robot` становятся одной частью. При равном счёте берётся пара, которая раньше встречается в тексте.

## ページの構成（10パート、セリフ39個）

1. イントロ：177文字が66かけらに（3Dのまとめの地形）· 2. 最も多い組をくっつける · 3. 単語か文字か · 4. 辞書と番号 · 5. 30回のまとめ（3Dの地形＋トークン数の曲線、ハルが疲れてシア・モアが助ける）· 6. 学んだあと：新しい単語を切る · 7. 出典と、ハングル · 8. コード：核心の行 · 9. 結果：かけら → 数字 → ベクトル（3D点）· 10. まとめと代償

- 話し手：助手ハル 23 · インターンのシア 10 · インターンのモア 6。吹き出しの名前と枠の色は話し手によって変わります。
- 3Dのまとめの地形：x = 文字の位置、y = かけらの長さ、z = まとめた回数。まとめるほどかけらは長くなり、列は短くなります。
- 3Dベクトル：この文の中で前後2トークン内に一緒に出た回数（PPMI）をSVDで3次元に縮めた座標です（第1軸は「よく出る」だけを表すので飛ばしています）。実際のモデルのベクトルは数百〜数千次元です。
- 軸の色は x `#e4572e`、y `#2a9d6f`（上）、z `#1f8fd6`、右手座標系です。

## フォルダ

| パス | 内容 |
|---|---|
| `index.html` | 完成ページ（1ファイル、約296 KB） |
| `images/cover.webp` | 表紙・ホームカードのサムネイル（960×540、タイトル入り） |
| `images/scene_part5.webp` | パート5の場面カット「私が数えます」（480×480）— シアとモアが手伝うセリフのあいだ、ステージの右下に出ます |
| `images/src/` | Gensparkの絵の原本（表紙2048×1152、場面1024×1024） |
| `data/bpe_run.json` | 実験記録：まとめ30個、回ごとのトークンの行、ペアの回数の上位6個、辞書・番号、新しい単語の切り方、ハングルのバイト、3Dベクトル |
| `data/haru_lines.json` · `data/haru_exp.json` | セリフ［画面用、読み上げ用］とセリフごとの話し手・表情のキー |
| `data/sprites.json` | 吹き出しの顔16枚（ハル8・シア4・モア4、216px WebP） |
| `tools/experiment.py` | 実験の再現（numpy、乱数なし — 2回回しても同じファイル） |
| `tools/bpe_reel.py` | ページのコードパネルと同じ19行（`177 66`、`51 43`を出力） |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | ページの枠と場面、ビルド |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | ページの枠と場面、ビルド |

作り直し（リポジトリの最上位フォルダで、隣に`../fruitfly-lab-expressions`があるとき）：

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## 出典

- 実験のアイデア：「Machine Learning from Scratch, part 52: Tokenization」のリール。元の映像・音声・絵は使っておらず、同じ方式の短いコードに、ハルの研究室の話として新しく書いた文章を入れて回し直しました。
- BPEの始まり：Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, 1994年2月。
- 単語の断片による翻訳：Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- 表紙と5番パートの場面カット：Genspark で生成した16ビットRPGドット絵（キャラクターパックの絵を参考画像として添えて生成）。
- ハル・シア・モアの絵：[fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) キャラクターパック。ハル E07·E01·E08·E04·E09·E12·E10·E20（汗、疲れた場面）、シア・モア E08·E07·E09·E01·E04。

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Haru laboratoriyasi: matnni boʻlaklarga boʻlish — tokenizatsiya (BPE)

**AHNBOAT LAB · yordamchi Haruning 3oʻlchamli laboratoriyasi · EP.05** — Lab shahri 2-qavat tajriba xonasidagi havodagi tajriba stoli (11, 5, 4): https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Tajriba sahifasi: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html
- Laboratoriya bosh sahifasi: https://www.ahnboat.xyz/

![Muqova](images/cover.webp)

## Til

Bu seriyani koreys asl nusxasi va 6 ta chet tilidagi nusxada koʻrish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash katagi yoki oʻng pastdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreyscha sahifaga birinchi kirilganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi nusxaga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshilsa, oʻsha tilda darhol ochiladi.
- Til fayllari `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Nima qilinadi

Savol bitta: **model oʻqishi uchun matnni qanday boʻlaklarga kesish kerak?** Ingliz tilidagi bir xatboshini harfma-harf kesib, eng tez-tez yonma-yon turgan juftlikni 30 marta birlashtiramiz (BPE, Byte Pair Encoding). Yordamchi Haru tushuntirayotib 30 ta birlashtirishni qoʻlda sanaganda nafasi qisildi; stajyorlar Sia va Moa yordam berib, oxirigacha birga sanashadi.

Matn Haruning laboratoriya hikoyasi asosida yangidan yozilgan.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Asosiy raqamlar

| Koʻrsatkich | Qiymat | Izoh |
|---|---:|---|
| Harfma-harf kesilgan tokenlar | **177** | Harf soni aynan (boʻsh joy va nuqta ham) |
| 30 marta birlashtirilgach tokenlar | **66** | 30 ta birlashtirishning hammasi kamida 2 marta uchragan juftliklar |
| Qisqaroq uzunlik | **2.7 marta** | 177 / 66 = 2.68 |
| Lugʻat | 51 | Harf 21 + birlashtirilgan boʻlak 30, raqamlar yaratilish tartibida (`in` — 21, `haru` — 43) |
| Soʻz lugʻati bilan kesilsa | 19 xil | Harfi xato `figurnes` lugʻatda yoʻq |
| Yangi soʻzni kesish | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → bitta boʻlak |
| Koreyscha misol | 13 harf → UTF-8 35 bayt | Haru figuralarni tartibga soladi (har bir koreys harfi 3 bayt) |

Birlashtirish tartibi (dastlabki oʻnta): i+n (9) · s+boʻsh joy (8) · boʻsh joy+t (8) · h+e (8) · ␣t+he (6) · ␣the+boʻsh joy (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). Yigirma birinchisida `figurines␣`, oʻttizinchisida `robot` bitta boʻlak boʻladi. Juftlik soni teng boʻlsa, matnda oldin uchragan juftlik tanlanadi.

## Sahifa tuzilishi (10 qism, 39 replika)

1. Kirish: 177 harf 66 boʻlakka (3D birlashtirish relyefi) · 2. Eng koʻp juftlikni birlashtirish · 3. Soʻzmi yoki harfmi · 4. Lugʻat va raqamlar · 5. 30 marta birlashtirish (3D relyef + token egri chizigʻi, Haru charchaydi, Sia va Moa yordam beradi) · 6. Oʻrganilgandan keyin: yangi soʻzni kesish · 7. Manbalar va koʻreyscha · 8. Kod: asosiy qatorlar · 9. Natija: boʻlak → raqam → vektor (3D nuqta) · 10. Xulosa va narx

- Gapiruvchilar: yordamchi Haru 23 · stajyor Sia 10 · stajyor Moa 6. Replika nomi va chegarasi gapiruvchiga qarab oʻzgaradi.
- 3D birlashtirish relyefi: x = harf oʻrni, y = boʻlak uzunligi, z = birlashtirish soni. Koʻp birlashtirilgan sari boʻlaklar uzunlashadi, qatorlar qisqaradi.
- 3D vektor: shu matnda ketma-ket ikki token ichida birga kelish soni (PPMI) SVD bilan 3 oʻlchamga siqilgan koordinatalar (birinchi oʻq “tez-tez uchraydi” degan maʼlumotni olgani uchun tashlab yuboriladi). Haqiqiy modelning vektorlari yuzlab–minglab oʻlchamli.
- Oʻq ranglari: x `#e4572e`, y `#2a9d6f` (yuqoriga), z `#1f8fd6`, oʻng qoʻl koordinatalar tizimi.

## Papka

| Yoʻl | Mazmun |
|---|---|
| `index.html` | Tayyor sahifa (bitta fayl, taxminan 296 KB) |
| `images/cover.webp` | Muqova va bosh sahifa kartasi rasmi (960×540, sarlavha qoʻyilgan) |
| `images/scene_part5.webp` | 5-qism sahna kadri “Men sanayman” (480×480) — Sia va Moa yordam berayotgan replikalar vaqtida sahnaning oʻng pastida chiqadi |
| `images/src/` | Genspark rasm asli (muqova 2048×1152, sahna 1024×1024) |
| `data/bpe_run.json` | Tajriba yozuvi: 30 ta birlashtirish, har qadamda token qatori, eng koʻp juftliklarning 6 tasi, lugʻat va raqamlar, yangi soʻzlarni kesish, koreyscha baytlar, 3D vektorlar |
| `data/haru_lines.json` · `data/haru_exp.json` | Replikalar [ekran uchun va oʻqish uchun] va har bir replika uchun gapiruvchi hamda ifoda kaliti |
| `data/sprites.json` | Nutq pufagi yuzlari 16 ta (Haru 8 · Sia 4 · Moa 4, 216px WebP) |
| `tools/experiment.py` | Tajribani takrorlash (numpy, tasodifiy sonlar yoʻq — ikki marta ishlatsangiz ham bir xil fayl) |
| `tools/bpe_reel.py` | Sahifadagi kod panelidagi bilan bir xil 19 qator (`177 66`, `51 43` chiqishi) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Replikalar, yuz rasmlari, muqova (asl rasmga sarlavha qoʻyish va kichraytirish) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Sahifa tuzilmasi, sahnalar, yigʻish |

Qayta yasash (repozitoriyaning yuqori papkasidan, yonida `../fruitfly-lab-expressions` boʻlsa):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Manba

- Tajriba gʻoyasi: “Machine Learning from Scratch, part 52: Tokenization” seriyasi. Asl video, ovoz va rasmlar ishlatilmagan; oʻsha usulda qisqa kod olinib, Haruning laboratoriya hikoyasi bilan yangi matn yozib qayta ishlatildi.
- BPE boshlanishi: Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, 1994-yil fevral.
- Soʻz boʻlaklari tarjimasi: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Muqova va 5-qism sahna kadri: Genspark yordamida yaratilgan 16 bitli RPG piksel-art (personaj toʻplami rasmi havola sifatida berilgan).
- Haru, Sia va Moa rasmlari: [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) personaj toʻplami. Haru E07·E01·E08·E04·E09·E12·E10·E20 (ter tomchilari, charchagan sahnalar); Sia va Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Лаборатория Харu: Разрезать текст на части — токенизация (BPE)

**AHNBOAT LAB · Трёхмерная лаборатория Харu · ЭП.05** — воздушный стол (11, 5, 4) в комнате экспериментов на 2 этаже: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Страница опыта: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html
- Главная лаборатории: https://www.ahnboat.xyz/

![Обложка](images/cover.webp)

## Язык

Этот цикл доступен на корейском (оригинал) и на шести других языках.

- Как выбрать: в верхнем меню выберите поле 🌐 Язык или нажмите баннер 🌐 в правом нижнем углу. Выбор запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы попадаете на его версию. Если открыть адрес перевода, страница откроется как есть.
- Добавьте `?lang=en` в конец адреса, чтобы сразу открыть нужный язык.
- Файлы переводов называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Что здесь происходит

Вопрос один: **на какие части надо резать текст, чтобы модели было удобно его читать?** Берём один абзац английского текста, режем по одной букве и 30 раз склеиваем самую частую пару соседних частей (BPE, Byte Pair Encoding). Лаборант Хару объясняет, но устаёт от счёта на 30 шагов, и стажёрки Сия и Моа помогают досчитать до конца.

Текст написан заново, как история лаборатории Харu.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Ключевые числа

| Пункт | Значение | Примечание |
|---|---:|---|
| Токены при разрезании по одной букве | **177** | Столько же, сколько букв (с пробелами и точками) |
| Токены после 30 склеек | **66** | Все 30 пар встречаются не реже 2 раз |
| Во сколько раз короче | **2,7×** | 177 / 66 = 2.68 |
| Словарь | 51 | Буквы 21 + склеенные части 30, номер — по порядку создания (`in` 21, `haru` 43) |
| При разрезании по словам | 19 вариантов | Опечатка `figurnes` отсутствует в словаре |
| Разрезание новых слов | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → одна часть |
| Пример на хангыле | 13 слогов → 35 байт UTF-8 | Хару расставляет фигурки (по 3 байта на букву кириллицы) |

Порядок склеек (первые десять): i+n (9) · s+пробел (8) · пробел+t (8) · h+e (8) · ␣t+he (6) · ␣the+пробел (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). На двадцать первом шаге `figurines␣`, на тридцатом `robot` становятся одной частью. При равном счёте берётся пара, которая раньше встречается в тексте.

## Структура страницы (10 частей, 39 реплик)

1. Вступление: 177 символов в 66 частей (трёхмерный рельеф склеек) · 2. Склеиваем самую частую пару · 3. Слова или буквы? · 4. Словарь и номера · 5. 30 склеек (трёхмерный рельеф + кривая токенов; Хару устаёт, Сия и Моа помогают) · 6. После обучения: разрезать новые слова · 7. Источники и хангыль · 8. Код: основные строки · 9. Итог: части → номера → векторы (трёхмерные точки) · 10. Итоги и цена

- Говорящие: лаборант Хару 23 · стажёрка Сия 10 · стажёрка Моа 6. Имя в облачке и цвет рамки меняются в зависимости от говорящего.
- Трёхмерный рельеф склеек: x — позиция буквы, y — длина части, z — число склеек. Чем больше склеек, тем длиннее части и короче последовательность.
- Трёхмерные векторы: координаты после SVD от матрицы PPMI, то есть от совместной встречаемости двух токенов рядом в этом тексте (первую ось, которая просто отражает частоту, пропускаем). У настоящих моделей векторы имеют сотни или тысячи измерений.
- Цвета осей: x `#e4572e`, y `#2a9d6f` (вверх), z `#1f8fd6`, правая система координат.

## Папка

| Путь | Содержание |
|---|---|
| `index.html` | Готовая страница (один файл, около 296 КБ) |
| `images/cover.webp` | Миниатюры обложки и карточки на главной (960×540, с названием) |
| `images/scene_part5.webp` | Кадр пятой части «Я посчитаю» (480×480) — появляется в правом нижнем углу сцены во время реплик Сии и Моа |
| `images/src/` | Исходные рисунки Genspark (обложка 2048×1152, сцены 1024×1024) |
| `data/bpe_run.json` | Журнал опыта: 30 склеек, строка токенов на каждом проходе, топ-6 пар, словарь и номера, разрезание новых слов, байты хангыля, трёхмерные векторы |
| `data/haru_lines.json` · `data/haru_exp.json` | Реплики [для экрана, для чтения] и ключи говорящего и выражения для каждой реплики |
| `data/sprites.json` | 16 лиц для облачек (Хару 8 · Сия 4 · Моа 4, WebP 216 px) |
| `tools/experiment.py` | Воспроизведение опыта (numpy, без случайных чисел: два запуска дают одинаковые файлы) |
| `tools/bpe_reel.py` | Те же 19 строк, что на панели кода страницы (`177 66`, `51 43`) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Реплики, рисунки лиц, обложка (наложение названия и уменьшение исходника) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Каркас страницы, сцены, сборка |

Пересборка (из корневой папки репозитория, при наличии `../fruitfly-lab-expressions`):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Источник

- Идея опыта: ролик “Machine Learning from Scratch, part 52: Tokenization”. Исходное видео, звук и рисунки не использовались: метод тот же, короткий код, а текст написан заново про лабораторию Харu, и расчёт повторён.
- Первая BPE: Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, февраль 1994.
- Перевод частичных слов: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Обложка и кадр пятой части: 16-битная RPG пиксель-арт, сгенерированный в Genspark (рисунки персонажей подавались как референс).
- Рисунки Хару, Сии и Моа: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/). Хару E07·E01·E08·E04·E09·E12·E10·E20 (капли пота, усталые сцены); Сия и Моа E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm của Haru: Chia văn bản thành mảnh — tách token (BPE)

**AHNBOAT LAB · Phòng thí nghiệm 3D của trợ lý Haru · EP.05** — Bàn thí nghiệm trên không (11, 5, 4) trong phòng thí nghiệm tầng 2 của Lab Town: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Trang thí nghiệm: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html
- Trang chủ phòng thí nghiệm: https://www.ahnboat.xyz/

![Bìa](images/cover.webp)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản ngoại ngữ.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì trang sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Làm gì

Câu hỏi chỉ có một: **nên cắt văn bản thành những mảnh nào để mô hình đọc dễ nhất?** Chúng ta tách một đoạn tiếng Anh thành từng ký tự rồi gộp 30 lần cặp đi liền nhau hay gặp nhất (BPE, Byte Pair Encoding). Khi trợ lý Haru mệt vì đếm 30 lần, thực tập sinh Sia và Moa giúp và cùng đếm đến cuối.

Văn bản được viết mới theo câu chuyện phòng thí nghiệm của Haru.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Số liệu chính

| Mục | Giá trị | Ghi chú |
|---|---:|---|
| Token khi cắt từng ký tự | **177** | Đúng bằng số ký tự (kể cả dấu cách và dấu chấm) |
| Token sau 30 lần gộp | **66** | Mọi cặp trong 30 lần gộp đều xuất hiện từ 2 lần trở lên |
| Độ dài đã ngắn đi | **2,7 lần** | 177 / 66 = 2.68 |
| Từ điển | 51 | 21 ký tự + 30 mảnh đã gộp, số thứ tự theo thứ tự tạo (`in` là 21, `haru` là 43) |
| Cắt theo từ điển từ | 19 loại | `figurnes` viết sai không có trong từ điển |
| Cắt từ mới | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → một mảnh |
| Ví dụ tiếng Hàn | 13 ký tự → 35 byte UTF-8 | Haru đang dọn dẹp mô hình (mỗi ký tự Hangul 3 byte) |

Thứ tự gộp (mười lượt đầu): i+n (9 lần) · s+dấu cách (8) · dấu cách+t (8) · h+e (8) · ␣t+he (6) · ␣the+dấu cách (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). Lượt hai mươi mốt thành `figurines␣`, lượt ba mươi thành `robot`. Nếu số lần bằng nhau thì chọn cặp xuất hiện trước trong văn bản.

## Cấu trúc trang (10 phần, 39 lời thoại)

1. Mở đầu: 177 ký tự thành 66 mảnh (địa hình gộp 3D) · 2. Gộp cặp nhiều nhất · 3. Từ hay ký tự? · 4. Từ điển và số thứ tự · 5. 30 lần gộp (địa hình 3D + đường số token, Haru mệt, Sia và Moa giúp) · 6. Sau khi học: cắt từ mới · 7. Nguồn gốc và tiếng Hàn · 8. Code: các dòng cốt lõi · 9. Kết quả: mảnh → số → vector (điểm 3D) · 10. Tóm tắt và cái giá phải trả

- Người nói: trợ lý Haru 23 · thực tập sinh Sia 10 · thực tập sinh Moa 6. Tên và màu viền bong bóng thoại đổi theo người nói.
- Địa hình gộp 3D: x = vị trí ký tự, y = độ dài mảnh, z = số lần gộp. Gộp càng nhiều thì mảnh càng dài và chuỗi càng ngắn.
- Vector 3D: tọa độ thu gọn bằng SVD từ số lần (PPMI) hai token đứng gần nhau trong văn bản này (bỏ qua trục đầu vì chỉ chứa "xuất hiện nhiều"). Vector của mô hình thật có hàng trăm đến hàng nghìn chiều.
- Màu trục: x `#e4572e`, y `#2a9d6f` (trên), z `#1f8fd6`, hệ tọa độ bàn tay phải.

## Thư mục

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Trang hoàn chỉnh (một tệp, khoảng 296 KB) |
| `images/cover.webp` | Ảnh thu nhỏ bìa và thẻ trang chủ (960×540, có chữ tiêu đề) |
| `images/scene_part5.webp` | Cảnh phần 5 "Để tôi đếm" (480×480) — hiện ở góc dưới bên phải sân khấu khi Sia và Moa giúp đỡ |
| `images/src/` | Ảnh gốc Genspark (bìa 2048×1152, cảnh 1024×1024) |
| `data/bpe_run.json` | Bản ghi thí nghiệm: 30 lần gộp, dòng token theo lượt, 6 cặp xuất hiện nhiều nhất, từ điển và số thứ tự, cắt từ mới, số byte tiếng Hàn, vector 3D |
| `data/haru_lines.json` · `data/haru_exp.json` | Lời thoại [bản hiển thị, bản đọc] và khóa người nói, biểu cảm theo từng câu |
| `data/sprites.json` | 16 ảnh khuôn mặt bong bóng thoại (Haru 8 · Sia 4 · Moa 4, WebP 216px) |
| `tools/experiment.py` | Tái tạo thí nghiệm (numpy, không có số ngẫu nhiên — chạy hai lần cho cùng tệp) |
| `tools/bpe_reel.py` | Đúng 19 dòng trong bảng code của trang (`177 66`, `51 43` khi in ra) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Lời thoại, ảnh khuôn mặt, bìa (chỉnh sửa và thu nhỏ từ ảnh gốc) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Khung trang, cảnh và build |

Tạo lại (ở thư mục gốc kho, khi có `../fruitfly-lab-expressions` bên cạnh):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Nguồn

- Ý tưởng thí nghiệm: video "Machine Learning from Scratch, part 52: Tokenization". Không dùng video, âm thanh hay hình ảnh gốc; chúng tôi viết lại đoạn code ngắn theo cách tương tự và thêm văn bản mới theo câu chuyện phòng thí nghiệm của Haru.
- BPE gốc: Philip Gage, "A New Algorithm for Data Compression", *C Users Journal*, tháng 2 năm 1994.
- Dịch mảnh từ: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Bìa và cảnh phần 5: pixel art RPG 16-bit tạo bằng Genspark (tranh nhân vật được dùng làm ảnh tham chiếu).
- Tranh Haru, Sia, Moa: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/). Haru E07·E01·E08·E04·E09·E12·E10·E20 (giọt mồ hôi, cảnh mệt); Sia·Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Phòng thí nghiệm của Haru: Chia văn bản thành mảnh — tách token (BPE)

**AHNBOAT LAB · Phòng thí nghiệm 3D của trợ lý Haru · EP.05** — Bàn thí nghiệm trên không (11, 5, 4) trong phòng thí nghiệm tầng 2 của Lab Town: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Trang thí nghiệm: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html
- Trang chủ phòng thí nghiệm: https://www.ahnboat.xyz/

![Bìa](images/cover.webp)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản ngoại ngữ.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì trang sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Làm gì

Câu hỏi chỉ có một: **nên cắt văn bản thành những mảnh nào để mô hình đọc dễ nhất?** Chúng ta tách một đoạn tiếng Anh thành từng ký tự rồi gộp 30 lần cặp đi liền nhau hay gặp nhất (BPE, Byte Pair Encoding). Khi trợ lý Haru mệt vì đếm 30 lần, thực tập sinh Sia và Moa giúp và cùng đếm đến cuối.

Văn bản được viết mới theo câu chuyện phòng thí nghiệm của Haru.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Số liệu chính

| Mục | Giá trị | Ghi chú |
|---|---:|---|
| Token khi cắt từng ký tự | **177** | Đúng bằng số ký tự (kể cả dấu cách và dấu chấm) |
| Token sau 30 lần gộp | **66** | Mọi cặp trong 30 lần gộp đều xuất hiện từ 2 lần trở lên |
| Độ dài đã ngắn đi | **2,7 lần** | 177 / 66 = 2.68 |
| Từ điển | 51 | 21 ký tự + 30 mảnh đã gộp, số thứ tự theo thứ tự tạo (`in` là 21, `haru` là 43) |
| Cắt theo từ điển từ | 19 loại | `figurnes` viết sai không có trong từ điển |
| Cắt từ mới | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → một mảnh |
| Ví dụ tiếng Hàn | 13 ký tự → 35 byte UTF-8 | Haru đang dọn dẹp mô hình (mỗi ký tự Hangul 3 byte) |

Thứ tự gộp (mười lượt đầu): i+n (9 lần) · s+dấu cách (8) · dấu cách+t (8) · h+e (8) · ␣t+he (6) · ␣the+dấu cách (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). Lượt hai mươi mốt thành `figurines␣`, lượt ba mươi thành `robot`. Nếu số lần bằng nhau thì chọn cặp xuất hiện trước trong văn bản.

## Cấu trúc trang (10 phần, 39 lời thoại)

1. Mở đầu: 177 ký tự thành 66 mảnh (địa hình gộp 3D) · 2. Gộp cặp nhiều nhất · 3. Từ hay ký tự? · 4. Từ điển và số thứ tự · 5. 30 lần gộp (địa hình 3D + đường số token, Haru mệt, Sia và Moa giúp) · 6. Sau khi học: cắt từ mới · 7. Nguồn gốc và tiếng Hàn · 8. Code: các dòng cốt lõi · 9. Kết quả: mảnh → số → vector (điểm 3D) · 10. Tóm tắt và cái giá phải trả

- Người nói: trợ lý Haru 23 · thực tập sinh Sia 10 · thực tập sinh Moa 6. Tên và màu viền bong bóng thoại đổi theo người nói.
- Địa hình gộp 3D: x = vị trí ký tự, y = độ dài mảnh, z = số lần gộp. Gộp càng nhiều thì mảnh càng dài và chuỗi càng ngắn.
- Vector 3D: tọa độ thu gọn bằng SVD từ số lần (PPMI) hai token đứng gần nhau trong văn bản này (bỏ qua trục đầu vì chỉ chứa "xuất hiện nhiều"). Vector của mô hình thật có hàng trăm đến hàng nghìn chiều.
- Màu trục: x `#e4572e`, y `#2a9d6f` (trên), z `#1f8fd6`, hệ tọa độ bàn tay phải.

## Thư mục

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Trang hoàn chỉnh (một tệp, khoảng 296 KB) |
| `images/cover.webp` | Ảnh thu nhỏ bìa và thẻ trang chủ (960×540, có chữ tiêu đề) |
| `images/scene_part5.webp` | Cảnh phần 5 "Để tôi đếm" (480×480) — hiện ở góc dưới bên phải sân khấu khi Sia và Moa giúp đỡ |
| `images/src/` | Ảnh gốc Genspark (bìa 2048×1152, cảnh 1024×1024) |
| `data/bpe_run.json` | Bản ghi thí nghiệm: 30 lần gộp, dòng token theo lượt, 6 cặp xuất hiện nhiều nhất, từ điển và số thứ tự, cắt từ mới, số byte tiếng Hàn, vector 3D |
| `data/haru_lines.json` · `data/haru_exp.json` | Lời thoại [bản hiển thị, bản đọc] và khóa người nói, biểu cảm theo từng câu |
| `data/sprites.json` | 16 ảnh khuôn mặt bong bóng thoại (Haru 8 · Sia 4 · Moa 4, WebP 216px) |
| `tools/experiment.py` | Tái tạo thí nghiệm (numpy, không có số ngẫu nhiên — chạy hai lần cho cùng tệp) |
| `tools/bpe_reel.py` | Đúng 19 dòng trong bảng code của trang (`177 66`, `51 43` khi in ra) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Lời thoại, ảnh khuôn mặt, bìa (chỉnh sửa và thu nhỏ từ ảnh gốc) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Khung trang, cảnh và build |

Tạo lại (ở thư mục gốc kho, khi có `../fruitfly-lab-expressions` bên cạnh):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Nguồn

- Ý tưởng thí nghiệm: video "Machine Learning from Scratch, part 52: Tokenization". Không dùng video, âm thanh hay hình ảnh gốc; chúng tôi viết lại đoạn code ngắn theo cách tương tự và thêm văn bản mới theo câu chuyện phòng thí nghiệm của Haru.
- BPE gốc: Philip Gage, "A New Algorithm for Data Compression", *C Users Journal*, tháng 2 năm 1994.
- Dịch mảnh từ: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Bìa và cảnh phần 5: pixel art RPG 16-bit tạo bằng Genspark (tranh nhân vật được dùng làm ảnh tham chiếu).
- Tranh Haru, Sia, Moa: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/). Haru E07·E01·E08·E04·E09·E12·E10·E20 (giọt mồ hôi, cảnh mệt); Sia·Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Haru's Lab: Cutting Text into Pieces — Tokenization (BPE)

**AHNBOAT LAB · Assistant Haru's 3D Lab · EP.05** — floating lab bench (11, 5, 4) in the 2nd-floor lab room of Lab Town: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Experiment page: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html
- Lab home: https://www.ahnboat.xyz/

![Cover](images/cover.webp)

## Language

This series is available in the original Korean and six translations.

- How to choose: pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on first visit to the Korean page, if the browser language is supported, it moves to that language's version. Opening a translated URL keeps it as is.
- Append `?lang=en` (and so on) to the URL to open that language directly.
- Translated files are named `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## What it does

The question is one: **into what pieces should text be cut so a model can read it well?** We cut one paragraph of English into single characters, then merge the most frequent adjacent pair 30 times (BPE, Byte Pair Encoding). When Assistant Haru gets out of breath counting by hand, Interns Sia and Moa help count through to the end.

The text was newly written about Haru's research lab.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Key numbers

| Item | Value | Notes |
|---|---:|---|
| Tokens, one character at a time | **177** | Same as character count (spaces and periods included) |
| Tokens after 30 merges | **66** | Pairs that appeared at least twice across all 30 merges |
| Length reduction | **2.7×** | 177 / 66 = 2.68 |
| Vocabulary | 51 | 21 characters + 30 merged pieces; IDs follow creation order (`in` 21, `haru` 43) |
| Cut by word vocabulary | 19 kinds | The misspelled `figurnes` is not in it |
| Cutting new words | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → one piece |
| Hangul example | 13 characters → 35 UTF-8 bytes | Haru is arranging the figurines (each Korean character is 3 bytes) |

Merge order (first ten): i+n (9) · s+space (8) · space+t (8) · h+e (8) · ␣t+he (6) · ␣the+space (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). In round twenty-one `figurines␣` and in round thirty `robot` become one piece each. On a tie, the pair that appears first in the text is chosen.

## Page structure (10 parts, 39 lines)

1. Intro: 177 characters become 66 pieces (3D merge terrain) · 2. Merging the most frequent pair · 3. Words or characters? · 4. Vocabulary and IDs · 5. 30 merges (3D terrain + token-count curve; Haru tires, Sia and Moa help) · 6. After learning: cutting new words · 7. Sources and Hangul · 8. Code: core lines · 9. Result: pieces → numbers → vectors (3D points) · 10. Summary and trade-offs

- Speakers: Assistant Haru 23 · Intern Sia 10 · Intern Moa 6. The name label and bubble border color change by speaker.
- 3D merge terrain: x = character position, y = piece length, z = number of merges. Pieces grow longer with each merge and the line gets shorter.
- 3D vectors: coordinates from SVD reduction (to 3 dimensions) of PPMI counts of how often tokens appear together within two positions in this passage (the first axis, which only captures 'frequency', is skipped). Real model vectors have hundreds to thousands of dimensions.
- Axis colors: x `#e4572e`, y `#2a9d6f` (up), z `#1f8fd6`, right-handed coordinate system.

## Folder

| Path | Content |
|---|---|
| `index.html` | Finished page (one file, about 296 KB) |
| `images/cover.webp` | Cover and home-card thumbnail (960×540, title overlaid) |
| `images/scene_part5.webp` | Part 5 scene cut "I'll count" (480×480) — shown at the bottom right of the stage while Sia and Moa help |
| `images/src/` | Original Genspark images (cover 2048×1152, scenes 1024×1024) |
| `data/bpe_run.json` | Experiment record: 30 merges, token line per round, top 6 pair counts, vocabulary and IDs, cutting new words, Hangul bytes, 3D vectors |
| `data/haru_lines.json` · `data/haru_exp.json` | Lines [screen and reading] and speaker/expression key for each line |
| `data/sprites.json` | Speech-bubble faces, 16 images (Haru 8 · Sia 4 · Moa 4, 216px WebP) |
| `tools/experiment.py` | Experiment reproduction (numpy, no randomness — running twice gives the same file) |
| `tools/bpe_reel.py` | The same 19 lines as the code panel on the page (`177 66`, `51 43` output) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Lines, face art, cover (original with title overlay and resize) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Page shell, scenes, build |

To rebuild (from the top folder of the repository, with `../fruitfly-lab-expressions` next to it):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Sources

- Experiment idea: the reel "Machine Learning from Scratch, part 52: Tokenization". No original video, sound, or art was used; the same method was rerun in a short code sample, with a new text about Haru's research lab.
- BPE origin: Philip Gage, "A New Algorithm for Data Compression", *C Users Journal*, February 1994.
- Subword translation: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Cover and part 5 scene cut: 16-bit RPG pixel art generated with Genspark (character-pack art attached as a reference image).
- Haru, Sia, and Moa art: [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) character pack. Haru E07·E01·E08·E04·E09·E12·E10·E20 (sweat, tired scenes); Sia and Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 下雨实验室：把文字切成碎片——词元切分（BPE）

**AHNBOAT LAB · 助手下雨的3维实验室 · EP.05** — Lab Town 2楼实验室的空中实验台 (11, 5, 4)：https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- 实验页面：https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html
- 实验室主页：https://www.ahnboat.xyz/

![封面](images/cover.webp)

## 语言

本系列有韩文原版和6个外文版本。

- 选择方法：在页面顶部菜单的🌐语言选择框或右下角🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩文页面时，如果浏览器语言受支持，会自动切换到该语言版本。通过译文地址进入则直接打开。
- 在地址末尾加上`?lang=en`等参数，即可直接以该语言打开。
- 译文文件命名为`名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## 要做什么

问题只有一个：**应该把文字切成什么样的碎片，模型才好读？** 我们把一段英文按字符切开，再把最常相邻的配对合并30次（BPE，Byte Pair Encoding）。助手下雨讲解时手动数到30次就喘不过气，实习生西娅和茉雅一起帮忙数到最后。

文本是以下雨研究室的故事重新撰写的。

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## 关键数字

| 项目 | 数值 | 说明 |
|---|---:|---|
| 逐字符切分的词元 | **177** | 与字符数相同（包括空格和句号） |
| 合并30次后的词元 | **66** | 30次合并均出现至少2次的配对 |
| 缩短后的长度 | **2.7倍** | 177 / 66 = 2.68 |
| 词典 | 51 | 字符21 + 合并碎片30，编号按创建顺序（`in` 为21号，`haru` 为43号） |
| 按单词词典切分 | 19种 | 拼写错误的`figurnes`不在词典中 |
| 切分新单词 | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s，`figurines` → 一个碎片 |
| 韩文示例 | 13个字符 → UTF-8 35字节 | 下路在整理手办（每个汉字3字节） |

合并顺序（前十）：i+n（9次）· s+空格（8）· 空格+t（8）· h+e（8）· ␣t+he（6）· ␣the+空格（6）· i+s␣（4）· s+o（4）· in+g（4）· h+a（3）。第二十一次时`figurines␣`，第三十次时`robot`成为一个碎片。配对次数相同则选文中先出现的。

## 页面结构（10个部分，39句台词）

1. 开场：177个字符变为66个碎片（3D合并地形）· 2. 合并最常见的配对 · 3. 单词还是字符 · 4. 词典与编号 · 5. 30次合并（3D地形 + 词元数曲线，下雨累了，西娅和茉雅帮忙）· 6. 学完之后：切分新单词 · 7. 出处与韩文 · 8. 代码：核心行 · 9. 结果：碎片 → 数字 → 向量（3D点）· 10. 总结与代价

- 说话人：助手下雨 23 · 实习生西娅 10 · 实习生茉雅 6。气泡名字与边框颜色随说话人变化。
- 3D合并地形：x = 字符位置，y = 碎片长度，z = 合并次数。合并越多，碎片越长，文本越短。
- 3D向量：本文中前后两个词元共同出现次数（PPMI）经SVD降到3维的坐标（跳过只表示“常见程度”的第一轴）。真实模型的向量为数百到数千维。
- 轴颜色：x `#e4572e`，y `#2a9d6f`（向上），z `#1f8fd6`，右手坐标系。

## 文件夹

| 路径 | 内容 |
|---|---|
| `index.html` | 完成的页面（单文件，约296 KB） |
| `images/cover.webp` | 封面与首页卡片缩略图（960×540，带标题） |
| `images/scene_part5.webp` | 第5部分场景截图“我来数！”（480×480）—— 西娅和茉雅帮忙的台词期间，显示在舞台右下角 |
| `images/src/` | Genspark原始图（封面2048×1152，场景1024×1024） |
| `data/bpe_run.json` | 实验记录：30次合并、每轮的词元行、配对次数前6、词典与编号、新单词切分、韩文字节、3D向量 |
| `data/haru_lines.json` · `data/haru_exp.json` | 台词［屏幕用、朗读用］以及每句台词的说话人和表情键 |
| `data/sprites.json` | 气泡头像16张（下雨8 · 西娅4 · 茉雅4，216px WebP） |
| `tools/experiment.py` | 实验复现（numpy，无随机数——两次运行得到相同文件） |
| `tools/bpe_reel.py` | 与页面代码面板相同的19行（输出`177 66`、`51 43`） |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | 台词、头像图、封面（在原图上加标题与缩小） |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | 页面框架、场景与构建 |

重新生成（在仓库根目录，且旁边有`../fruitfly-lab-expressions`时）：

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## 出处

- 实验灵感：“Machine Learning from Scratch, part 52: Tokenization”视频。未使用原视频的影像、声音或图像，而是用同样思路的简短代码，加入下雨研究室的故事重新撰写和运行。
- BPE起源：Philip Gage，“A New Algorithm for Data Compression”，*C Users Journal*，1994年2月。
- 子词翻译：Rico Sennrich、Barry Haddow、Alexandra Birch，*Neural Machine Translation of Rare Words with Subword Units*，ACL 2016，arXiv:1508.07909。
- 封面与第5部分场景截图：Genspark生成的16位RPG像素艺术（以角色包图片作为参考图生成）。
- 下雨、西娅、茉雅的插画：[fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)角色包。下雨 E07·E01·E08·E04·E09·E12·E10·E20（汗珠、疲惫场景），西娅、茉雅 E08·E07·E09·E01·E04。

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# ハルの実験室：文章をかけらに — トークン分割（BPE）

**AHNBOAT LAB · 助手ハルの3次元実験室 · EP.05** — ラボタウン2階の実験室の空中実験台 (11, 5, 4)：https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- 実験ページ：https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html
- 研究室ホーム：https://www.ahnboat.xyz/

![表紙](images/cover.webp)

## 言語

このシリーズは韓国語の原本と外国語版6種で見られます。

- 選び方：画面上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語ページに初めて入ったとき、ブラウザの言語が対応言語ならその言語版に移ります。翻訳版のアドレスで入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語で直接開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 直接見る |
|---|---|---|
| 한국어 | `index.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接見る](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## 何をするか

問いは一つです。**文章をどんなかけらに切れば、モデルが読みやすいのか？** 英語の文章一段落を一文字ずつ切り、最も頻繁に隣り合う組を30回まとめます（BPE、Byte Pair Encoding）。助手のハルが説明しながら30回を手で数えて息切れすると、インターンのシアとモアが手伝って最後まで数えます。

文章はハルの研究室の話として新しく書きました。

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## 主な数字

| 項目 | 値 | 備考 |
|---|---:|---|
| 一文字ずつ切ったトークン | **177** | 文字数のまま（スペース・句点を含む） |
| 30回まとめた後のトークン | **66** | 30回すべて2回以上出た組 |
| 短くなった長さ | **2.7倍** | 177 / 66 = 2.68 |
| 辞書 | 51 | 文字21 + まとめたかけら30、番号は作られた順（`in` は21番、`haru` は43番） |
| 単語辞書で切ると | 19種類 | 綴りの違う `figurnes` は辞書にない |
| 新しい単語を切る | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s、`figurines` → 1かけら |
| ハングルの例 | 13文字 → UTF-8 35バイト | ハルがフィギュアを整理しています（ハングルは1文字3バイト） |

Thứ tự gộp (mười lượt đầu): i+n (9 lần) · s+dấu cách (8) · dấu cách+t (8) · h+e (8) · ␣t+he (6) · ␣the+dấu cách (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). Lượt hai mươi mốt thành `figurines␣`, lượt ba mươi thành `robot`. Nếu số lần bằng nhau thì chọn cặp xuất hiện trước trong văn bản.

## ページの構成（10パート、セリフ39個）

1. イントロ：177文字が66かけらに（3Dのまとめの地形）· 2. 最も多い組をくっつける · 3. 単語か文字か · 4. 辞書と番号 · 5. 30回のまとめ（3Dの地形＋トークン数の曲線、ハルが疲れてシア・モアが助ける）· 6. 学んだあと：新しい単語を切る · 7. 出典と、ハングル · 8. コード：核心の行 · 9. 結果：かけら → 数字 → ベクトル（3D点）· 10. まとめと代償

- 話し手：助手ハル 23 · インターンのシア 10 · インターンのモア 6。吹き出しの名前と枠の色は話し手によって変わります。
- 3Dのまとめの地形：x = 文字の位置、y = かけらの長さ、z = まとめた回数。まとめるほどかけらは長くなり、列は短くなります。
- 3Dベクトル：この文の中で前後2トークン内に一緒に出た回数（PPMI）をSVDで3次元に縮めた座標です（第1軸は「よく出る」だけを表すので飛ばしています）。実際のモデルのベクトルは数百〜数千次元です。
- 軸の色は x `#e4572e`、y `#2a9d6f`（上）、z `#1f8fd6`、右手座標系です。

## フォルダ

| パス | 内容 |
|---|---|
| `index.html` | 完成ページ（1ファイル、約296 KB） |
| `images/cover.webp` | 表紙・ホームカードのサムネイル（960×540、タイトル入り） |
| `images/scene_part5.webp` | パート5の場面カット「私が数えます」（480×480）— シアとモアが手伝うセリフのあいだ、ステージの右下に出ます |
| `images/src/` | Gensparkの絵の原本（表紙2048×1152、場面1024×1024） |
| `data/bpe_run.json` | 実験記録：まとめ30個、回ごとのトークンの行、ペアの回数の上位6個、辞書・番号、新しい単語の切り方、ハングルのバイト、3Dベクトル |
| `data/haru_lines.json` · `data/haru_exp.json` | セリフ［画面用、読み上げ用］とセリフごとの話し手・表情のキー |
| `data/sprites.json` | 吹き出しの顔16枚（ハル8・シア4・モア4、216px WebP） |
| `tools/experiment.py` | 実験の再現（numpy、乱数なし — 2回回しても同じファイル） |
| `tools/bpe_reel.py` | ページのコードパネルと同じ19行（`177 66`、`51 43`を出力） |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | ページの枠と場面、ビルド |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | ページの枠と場面、ビルド |

作り直し（リポジトリの最上位フォルダで、隣に`../fruitfly-lab-expressions`があるとき）：

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## 出典

- 実験のアイデア：「Machine Learning from Scratch, part 52: Tokenization」のリール。元の映像・音声・絵は使っておらず、同じ方式の短いコードに、ハルの研究室の話として新しく書いた文章を入れて回し直しました。
- BPEの始まり：Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, 1994年2月。
- 単語の断片による翻訳：Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- 表紙と5番パートの場面カット：Genspark で生成した16ビットRPGドット絵（キャラクターパックの絵を参考画像として添えて生成）。
- ハル・シア・モアの絵：[fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) キャラクターパック。ハル E07·E01·E08·E04·E09·E12·E10·E20（汗、疲れた場面）、シア・モア E08·E07·E09·E01·E04。

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Haru laboratoriyasi: matnni boʻlaklarga boʻlish — tokenizatsiya (BPE)

**AHNBOAT LAB · yordamchi Haruning 3oʻlchamli laboratoriyasi · EP.05** — Lab shahri 2-qavat tajriba xonasidagi havodagi tajriba stoli (11, 5, 4): https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Tajriba sahifasi: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html
- Laboratoriya bosh sahifasi: https://www.ahnboat.xyz/

![Muqova](images/cover.webp)

## Til

Bu seriyani koreys asl nusxasi va 6 ta chet tilidagi nusxada koʻrish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash katagi yoki oʻng pastdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreyscha sahifaga birinchi kirilganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi nusxaga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshilsa, oʻsha tilda darhol ochiladi.
- Til fayllari `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Koʻrish](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Nima qilinadi

Savol bitta: **model oʻqishi uchun matnni qanday boʻlaklarga kesish kerak?** Ingliz tilidagi bir xatboshini harfma-harf kesib, eng tez-tez yonma-yon turgan juftlikni 30 marta birlashtiramiz (BPE, Byte Pair Encoding). Yordamchi Haru tushuntirayotib 30 ta birlashtirishni qoʻlda sanaganda nafasi qisildi; stajyorlar Sia va Moa yordam berib, oxirigacha birga sanashadi.

Matn Haruning laboratoriya hikoyasi asosida yangidan yozilgan.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Asosiy raqamlar

| Koʻrsatkich | Qiymat | Izoh |
|---|---:|---|
| Harfma-harf kesilgan tokenlar | **177** | Harf soni aynan (boʻsh joy va nuqta ham) |
| 30 marta birlashtirilgach tokenlar | **66** | 30 ta birlashtirishning hammasi kamida 2 marta uchragan juftliklar |
| Qisqaroq uzunlik | **2.7 marta** | 177 / 66 = 2.68 |
| Lugʻat | 51 | Harf 21 + birlashtirilgan boʻlak 30, raqamlar yaratilish tartibida (`in` — 21, `haru` — 43) |
| Soʻz lugʻati bilan kesilsa | 19 xil | Harfi xato `figurnes` lugʻatda yoʻq |
| Yangi soʻzni kesish | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → bitta boʻlak |
| Koreyscha misol | 13 harf → UTF-8 35 bayt | Haru figuralarni tartibga soladi (har bir koreys harfi 3 bayt) |

Birlashtirish tartibi (dastlabki oʻnta): i+n (9) · s+boʻsh joy (8) · boʻsh joy+t (8) · h+e (8) · ␣t+he (6) · ␣the+boʻsh joy (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). Yigirma birinchisida `figurines␣`, oʻttizinchisida `robot` bitta boʻlak boʻladi. Juftlik soni teng boʻlsa, matnda oldin uchragan juftlik tanlanadi.

## Sahifa tuzilishi (10 qism, 39 replika)

1. Kirish: 177 harf 66 boʻlakka (3D birlashtirish relyefi) · 2. Eng koʻp juftlikni birlashtirish · 3. Soʻzmi yoki harfmi · 4. Lugʻat va raqamlar · 5. 30 marta birlashtirish (3D relyef + token egri chizigʻi, Haru charchaydi, Sia va Moa yordam beradi) · 6. Oʻrganilgandan keyin: yangi soʻzni kesish · 7. Manbalar va koʻreyscha · 8. Kod: asosiy qatorlar · 9. Natija: boʻlak → raqam → vektor (3D nuqta) · 10. Xulosa va narx

- Gapiruvchilar: yordamchi Haru 23 · stajyor Sia 10 · stajyor Moa 6. Replika nomi va chegarasi gapiruvchiga qarab oʻzgaradi.
- 3D birlashtirish relyefi: x = harf oʻrni, y = boʻlak uzunligi, z = birlashtirish soni. Koʻp birlashtirilgan sari boʻlaklar uzunlashadi, qatorlar qisqaradi.
- 3D vektor: shu matnda ketma-ket ikki token ichida birga kelish soni (PPMI) SVD bilan 3 oʻlchamga siqilgan koordinatalar (birinchi oʻq “tez-tez uchraydi” degan maʼlumotni olgani uchun tashlab yuboriladi). Haqiqiy modelning vektorlari yuzlab–minglab oʻlchamli.
- Oʻq ranglari: x `#e4572e`, y `#2a9d6f` (yuqoriga), z `#1f8fd6`, oʻng qoʻl koordinatalar tizimi.

## Papka

| Yoʻl | Mazmun |
|---|---|
| `index.html` | Tayyor sahifa (bitta fayl, taxminan 296 KB) |
| `images/cover.webp` | Muqova va bosh sahifa kartasi rasmi (960×540, sarlavha qoʻyilgan) |
| `images/scene_part5.webp` | 5-qism sahna kadri “Men sanayman” (480×480) — Sia va Moa yordam berayotgan replikalar vaqtida sahnaning oʻng pastida chiqadi |
| `images/src/` | Genspark rasm asli (muqova 2048×1152, sahna 1024×1024) |
| `data/bpe_run.json` | Tajriba yozuvi: 30 ta birlashtirish, har qadamda token qatori, eng koʻp juftliklarning 6 tasi, lugʻat va raqamlar, yangi soʻzlarni kesish, koreyscha baytlar, 3D vektorlar |
| `data/haru_lines.json` · `data/haru_exp.json` | Replikalar [ekran uchun va oʻqish uchun] va har bir replika uchun gapiruvchi hamda ifoda kaliti |
| `data/sprites.json` | Nutq pufagi yuzlari 16 ta (Haru 8 · Sia 4 · Moa 4, 216px WebP) |
| `tools/experiment.py` | Tajribani takrorlash (numpy, tasodifiy sonlar yoʻq — ikki marta ishlatsangiz ham bir xil fayl) |
| `tools/bpe_reel.py` | Sahifadagi kod panelidagi bilan bir xil 19 qator (`177 66`, `51 43` chiqishi) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Replikalar, yuz rasmlari, muqova (asl rasmga sarlavha qoʻyish va kichraytirish) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Sahifa tuzilmasi, sahnalar, yigʻish |

Qayta yasash (repozitoriyaning yuqori papkasidan, yonida `../fruitfly-lab-expressions` boʻlsa):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Manba

- Tajriba gʻoyasi: “Machine Learning from Scratch, part 52: Tokenization” seriyasi. Asl video, ovoz va rasmlar ishlatilmagan; oʻsha usulda qisqa kod olinib, Haruning laboratoriya hikoyasi bilan yangi matn yozib qayta ishlatildi.
- BPE boshlanishi: Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, 1994-yil fevral.
- Soʻz boʻlaklari tarjimasi: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Muqova va 5-qism sahna kadri: Genspark yordamida yaratilgan 16 bitli RPG piksel-art (personaj toʻplami rasmi havola sifatida berilgan).
- Haru, Sia va Moa rasmlari: [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) personaj toʻplami. Haru E07·E01·E08·E04·E09·E12·E10·E20 (ter tomchilari, charchagan sahnalar); Sia va Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Лаборатория Харu: Разрезать текст на части — токенизация (BPE)

**AHNBOAT LAB · Трёхмерная лаборатория Харu · ЭП.05** — воздушный стол (11, 5, 4) в комнате экспериментов на 2 этаже: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Страница опыта: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html
- Главная лаборатории: https://www.ahnboat.xyz/

![Обложка](images/cover.webp)

## Язык

Этот цикл доступен на корейском (оригинал) и на шести других языках.

- Как выбрать: в верхнем меню выберите поле 🌐 Язык или нажмите баннер 🌐 в правом нижнем углу. Выбор запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы попадаете на его версию. Если открыть адрес перевода, страница откроется как есть.
- Добавьте `?lang=en` в конец адреса, чтобы сразу открыть нужный язык.
- Файлы переводов называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Что здесь происходит

Вопрос один: **на какие части надо резать текст, чтобы модели было удобно его читать?** Берём один абзац английского текста, режем по одной букве и 30 раз склеиваем самую частую пару соседних частей (BPE, Byte Pair Encoding). Лаборант Хару объясняет, но устаёт от счёта на 30 шагов, и стажёрки Сия и Моа помогают досчитать до конца.

Текст написан заново, как история лаборатории Харu.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Ключевые числа

| Пункт | Значение | Примечание |
|---|---:|---|
| Токены при разрезании по одной букве | **177** | Столько же, сколько букв (с пробелами и точками) |
| Токены после 30 склеек | **66** | Все 30 пар встречаются не реже 2 раз |
| Во сколько раз короче | **2,7×** | 177 / 66 = 2.68 |
| Словарь | 51 | Буквы 21 + склеенные части 30, номер — по порядку создания (`in` 21, `haru` 43) |
| При разрезании по словам | 19 вариантов | Опечатка `figurnes` отсутствует в словаре |
| Разрезание новых слов | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → одна часть |
| Пример на хангыле | 13 слогов → 35 байт UTF-8 | Хару расставляет фигурки (по 3 байта на букву кириллицы) |

Порядок склеек (первые десять): i+n (9) · s+пробел (8) · пробел+t (8) · h+e (8) · ␣t+he (6) · ␣the+пробел (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). На двадцать первом шаге `figurines␣`, на тридцатом `robot` становятся одной частью. При равном счёте берётся пара, которая раньше встречается в тексте.

## Структура страницы (10 частей, 39 реплик)

1. Вступление: 177 символов в 66 частей (трёхмерный рельеф склеек) · 2. Склеиваем самую частую пару · 3. Слова или буквы? · 4. Словарь и номера · 5. 30 склеек (трёхмерный рельеф + кривая токенов; Хару устаёт, Сия и Моа помогают) · 6. После обучения: разрезать новые слова · 7. Источники и хангыль · 8. Код: основные строки · 9. Итог: части → номера → векторы (трёхмерные точки) · 10. Итоги и цена

- Говорящие: лаборант Хару 23 · стажёрка Сия 10 · стажёрка Моа 6. Имя в облачке и цвет рамки меняются в зависимости от говорящего.
- Трёхмерный рельеф склеек: x — позиция буквы, y — длина части, z — число склеек. Чем больше склеек, тем длиннее части и короче последовательность.
- Трёхмерные векторы: координаты после SVD от матрицы PPMI, то есть от совместной встречаемости двух токенов рядом в этом тексте (первую ось, которая просто отражает частоту, пропускаем). У настоящих моделей векторы имеют сотни или тысячи измерений.
- Цвета осей: x `#e4572e`, y `#2a9d6f` (вверх), z `#1f8fd6`, правая система координат.

## Папка

| Путь | Содержание |
|---|---|
| `index.html` | Готовая страница (один файл, около 296 КБ) |
| `images/cover.webp` | Миниатюры обложки и карточки на главной (960×540, с названием) |
| `images/scene_part5.webp` | Кадр пятой части «Я посчитаю» (480×480) — появляется в правом нижнем углу сцены во время реплик Сии и Моа |
| `images/src/` | Исходные рисунки Genspark (обложка 2048×1152, сцены 1024×1024) |
| `data/bpe_run.json` | Журнал опыта: 30 склеек, строка токенов на каждом проходе, топ-6 пар, словарь и номера, разрезание новых слов, байты хангыля, трёхмерные векторы |
| `data/haru_lines.json` · `data/haru_exp.json` | Реплики [для экрана, для чтения] и ключи говорящего и выражения для каждой реплики |
| `data/sprites.json` | 16 лиц для облачек (Хару 8 · Сия 4 · Моа 4, WebP 216 px) |
| `tools/experiment.py` | Воспроизведение опыта (numpy, без случайных чисел: два запуска дают одинаковые файлы) |
| `tools/bpe_reel.py` | Те же 19 строк, что на панели кода страницы (`177 66`, `51 43`) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Реплики, рисунки лиц, обложка (наложение названия и уменьшение исходника) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Каркас страницы, сцены, сборка |

Пересборка (из корневой папки репозитория, при наличии `../fruitfly-lab-expressions`):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Источник

- Идея опыта: ролик “Machine Learning from Scratch, part 52: Tokenization”. Исходное видео, звук и рисунки не использовались: метод тот же, короткий код, а текст написан заново про лабораторию Харu, и расчёт повторён.
- Первая BPE: Philip Gage, “A New Algorithm for Data Compression”, *C Users Journal*, февраль 1994.
- Перевод частичных слов: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Обложка и кадр пятой части: 16-битная RPG пиксель-арт, сгенерированный в Genspark (рисунки персонажей подавались как референс).
- Рисунки Хару, Сии и Моа: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/). Хару E07·E01·E08·E04·E09·E12·E10·E20 (капли пота, усталые сцены); Сия и Моа E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm của Haru: Chia văn bản thành mảnh — tách token (BPE)

**AHNBOAT LAB · Phòng thí nghiệm 3D của trợ lý Haru · EP.05** — Bàn thí nghiệm trên không (11, 5, 4) trong phòng thí nghiệm tầng 2 của Lab Town: https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- Trang thí nghiệm: https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html
- Trang chủ phòng thí nghiệm: https://www.ahnboat.xyz/

![Bìa](images/cover.webp)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản ngoại ngữ.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì trang sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/Tokenization-BPE-tutorial/index.vi.html) |
<!-- /i18n:langtable -->

## Làm gì

Câu hỏi chỉ có một: **nên cắt văn bản thành những mảnh nào để mô hình đọc dễ nhất?** Chúng ta tách một đoạn tiếng Anh thành từng ký tự rồi gộp 30 lần cặp đi liền nhau hay gặp nhất (BPE, Byte Pair Encoding). Khi trợ lý Haru mệt vì đếm 30 lần, thực tập sinh Sia và Moa giúp và cùng đếm đến cuối.

Văn bản được viết mới theo câu chuyện phòng thí nghiệm của Haru.

> haru is sorting the figurines in the lab. the figurines are tinier than the robots on the shelf. sorting figurines is slow, so sia is helping haru and moa is sorting the robots.

## Số liệu chính

| Mục | Giá trị | Ghi chú |
|---|---:|---|
| Token khi cắt từng ký tự | **177** | Đúng bằng số ký tự (kể cả dấu cách và dấu chấm) |
| Token sau 30 lần gộp | **66** | Mọi cặp trong 30 lần gộp đều xuất hiện từ 2 lần trở lên |
| Độ dài đã ngắn đi | **2,7 lần** | 177 / 66 = 2.68 |
| Từ điển | 51 | 21 ký tự + 30 mảnh đã gộp, số thứ tự theo thứ tự tạo (`in` là 21, `haru` là 43) |
| Cắt theo từ điển từ | 19 loại | `figurnes` viết sai không có trong từ điển |
| Cắt từ mới | `morning` → m·o·r·n·ing | `figurnes` → figur·n·e·s, `figurines` → một mảnh |
| Ví dụ tiếng Hàn | 13 ký tự → 35 byte UTF-8 | Haru đang dọn dẹp mô hình (mỗi ký tự Hangul 3 byte) |

Thứ tự gộp (mười lượt đầu): i+n (9 lần) · s+dấu cách (8) · dấu cách+t (8) · h+e (8) · ␣t+he (6) · ␣the+dấu cách (6) · i+s␣ (4) · s+o (4) · in+g (4) · h+a (3). Lượt hai mươi mốt thành `figurines␣`, lượt ba mươi thành `robot`. Nếu số lần bằng nhau thì chọn cặp xuất hiện trước trong văn bản.

## Cấu trúc trang (10 phần, 39 lời thoại)

1. Mở đầu: 177 ký tự thành 66 mảnh (địa hình gộp 3D) · 2. Gộp cặp nhiều nhất · 3. Từ hay ký tự? · 4. Từ điển và số thứ tự · 5. 30 lần gộp (địa hình 3D + đường số token, Haru mệt, Sia và Moa giúp) · 6. Sau khi học: cắt từ mới · 7. Nguồn gốc và tiếng Hàn · 8. Code: các dòng cốt lõi · 9. Kết quả: mảnh → số → vector (điểm 3D) · 10. Tóm tắt và cái giá phải trả

- Người nói: trợ lý Haru 23 · thực tập sinh Sia 10 · thực tập sinh Moa 6. Tên và màu viền bong bóng thoại đổi theo người nói.
- Địa hình gộp 3D: x = vị trí ký tự, y = độ dài mảnh, z = số lần gộp. Gộp càng nhiều thì mảnh càng dài và chuỗi càng ngắn.
- Vector 3D: tọa độ thu gọn bằng SVD từ số lần (PPMI) hai token đứng gần nhau trong văn bản này (bỏ qua trục đầu vì chỉ chứa "xuất hiện nhiều"). Vector của mô hình thật có hàng trăm đến hàng nghìn chiều.
- Màu trục: x `#e4572e`, y `#2a9d6f` (trên), z `#1f8fd6`, hệ tọa độ bàn tay phải.

## Thư mục

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Trang hoàn chỉnh (một tệp, khoảng 296 KB) |
| `images/cover.webp` | Ảnh thu nhỏ bìa và thẻ trang chủ (960×540, có chữ tiêu đề) |
| `images/scene_part5.webp` | Cảnh phần 5 "Để tôi đếm" (480×480) — hiện ở góc dưới bên phải sân khấu khi Sia và Moa giúp đỡ |
| `images/src/` | Ảnh gốc Genspark (bìa 2048×1152, cảnh 1024×1024) |
| `data/bpe_run.json` | Bản ghi thí nghiệm: 30 lần gộp, dòng token theo lượt, 6 cặp xuất hiện nhiều nhất, từ điển và số thứ tự, cắt từ mới, số byte tiếng Hàn, vector 3D |
| `data/haru_lines.json` · `data/haru_exp.json` | Lời thoại [bản hiển thị, bản đọc] và khóa người nói, biểu cảm theo từng câu |
| `data/sprites.json` | 16 ảnh khuôn mặt bong bóng thoại (Haru 8 · Sia 4 · Moa 4, WebP 216px) |
| `tools/experiment.py` | Tái tạo thí nghiệm (numpy, không có số ngẫu nhiên — chạy hai lần cho cùng tệp) |
| `tools/bpe_reel.py` | Đúng 19 dòng trong bảng code của trang (`177 66`, `51 43` khi in ra) |
| `tools/write_lines.py` · `tools/sprites.py` · `tools/cover.py` | Lời thoại, ảnh khuôn mặt, bìa (chỉnh sửa và thu nhỏ từ ảnh gốc) |
| `tools/page_template.html` · `tools/scenes.js` · `tools/build_page.py` | Khung trang, cảnh và build |

Tạo lại (ở thư mục gốc kho, khi có `../fruitfly-lab-expressions` bên cạnh):

```bash
python3 tools/experiment.py     # data/bpe_run.json
python3 tools/write_lines.py    # data/haru_lines.json · haru_exp.json
python3 tools/sprites.py        # data/sprites.json
python3 tools/build_page.py     # index.html
```

## Nguồn

- Ý tưởng thí nghiệm: video "Machine Learning from Scratch, part 52: Tokenization". Không dùng video, âm thanh hay hình ảnh gốc; chúng tôi viết lại đoạn code ngắn theo cách tương tự và thêm văn bản mới theo câu chuyện phòng thí nghiệm của Haru.
- BPE gốc: Philip Gage, "A New Algorithm for Data Compression", *C Users Journal*, tháng 2 năm 1994.
- Dịch mảnh từ: Rico Sennrich, Barry Haddow, Alexandra Birch, *Neural Machine Translation of Rare Words with Subword Units*, ACL 2016, arXiv:1508.07909.
- Bìa và cảnh phần 5: pixel art RPG 16-bit tạo bằng Genspark (tranh nhân vật được dùng làm ảnh tham chiếu).
- Tranh Haru, Sia, Moa: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/). Haru E07·E01·E08·E04·E09·E12·E10·E20 (giọt mồ hôi, cảnh mệt); Sia·Moa E08·E07·E09·E01·E04.

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0
