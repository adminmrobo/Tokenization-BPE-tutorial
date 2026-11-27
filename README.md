# 하루의 실험실 : 글을 조각으로 — 토큰 나누기(BPE)

**AHNBOAT LAB · 조수 하루의 3차원 실험실 · EP.05** — 랩타운 2층 실험 방의 공중 실험대 (11, 5, 4): https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html

- 실험 페이지: https://adminmrobo.github.io/Tokenization-BPE-tutorial/
- 연구실 홈: https://www.ahnboat.xyz/

![표지](images/cover.webp)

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
