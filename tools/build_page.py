"""index.html 만들기 — 틀에 실험 기록·대사·표정·그림·장면 코드를 넣는다.

순서 (저장소 맨 위 폴더에서)
  1) python3 tools/experiment.py      # data/bpe_run.json (무작위 수 없음)
  2) python3 tools/write_lines.py     # data/haru_lines.json · data/haru_exp.json
  3) python3 tools/sprites.py         # 캐릭터 팩 → data/sprites.json (../fruitfly-lab-expressions 필요)
  4) python3 tools/build_page.py      # index.html
"""
import json

s = open("tools/page_template.html", encoding="utf-8").read()
s = s.replace("__SCENES__", open("tools/scenes.js", encoding="utf-8").read())
s = s.replace("__HARU__", open("data/sprites.json", encoding="utf-8").read())
s = s.replace("__DATA__", open("data/bpe_run.json", encoding="utf-8").read())
s = s.replace("__EXP__", open("data/haru_exp.json", encoding="utf-8").read())
lines = json.load(open("data/haru_lines.json", encoding="utf-8"))
s = s.replace("__SCRIPT__", json.dumps(lines, ensure_ascii=False, separators=(",", ":")))
open("index.html", "w", encoding="utf-8").write(s)
print("index.html", len(s.encode()), "bytes")
