"""EP.05 토큰 나누기(BPE) 실험 재현 → data/bpe_run.json

저장소 맨 위 폴더에서:  python3 tools/experiment.py
무작위 수를 쓰지 않으므로 몇 번을 돌려도 같은 파일이 나온다.
(짝 횟수가 같으면 글에서 먼저 나온 짝을 고른다 — 파이썬 Counter·max의 순서 규칙)
"""
import json
from collections import Counter

import numpy as np

# 하루 연구실 이야기로 새로 쓴 영어 글 (177글자)
TEXT = ("haru is sorting the figurines in the lab. "
        "the figurines are tinier than the robots on the shelf. "
        "sorting figurines is slow, so sia is helping haru "
        "and moa is sorting the robots.")
N_MERGES = 30


def merge_once(tokens, pair):
    i = 0
    while i < len(tokens) - 1:
        if (tokens[i], tokens[i + 1]) == pair:
            tokens[i:i + 2] = [pair[0] + pair[1]]
        i += 1
    return tokens


# ---- 1) 배우기: 가장 많이 붙어 있는 짝을 30번 합친다 ----
tokens = list(TEXT)                      # 처음엔 한 글자가 토큰 하나
snaps, merges, tops = [tokens[:]], [], []
for m in range(1, N_MERGES + 1):
    pairs = Counter(zip(tokens, tokens[1:]))
    best = max(pairs, key=pairs.get)
    tops.append([[a, b, n] for (a, b), n in pairs.most_common(6)])
    merges.append([best[0], best[1], pairs[best]])
    tokens = merge_once(tokens, best)
    snaps.append(tokens[:])
    print(f"{m:2d}  {best[0]!r:>18} + {best[1]!r:<12} {pairs[best]}번  → 토큰 {len(tokens)}")

# ---- 2) 사전: 글자 21개 + 합친 조각 30개 = 51개, 번호는 만든 순서 ----
chars = sorted(set(TEXT))
vocab = chars + [a + b for a, b, _ in merges]
ids = [vocab.index(t) for t in tokens]


# ---- 3) 배운 뒤: 새 낱말은 합치기 목록을 같은 순서로 따라 자른다 ----
def encode(word):
    t = list(word)
    for a, b, _ in merges:
        t = merge_once(t, (a, b))
    return t


TRY = ["figurines ", "figurnes ", "morning ", "haru ", "sorting "]
enc = {w: encode(w) for w in TRY}
for w, t in enc.items():
    print(f"{w!r:14} → {t}")

# ---- 4) 비교: 낱말 사전 · 한 글자씩 · BPE ----
words = TEXT.replace(".", " .").replace(",", " ,").split()
word_types = sorted(set(w for w in words if w.isalpha()), key=words.index)

# ---- 5) 한글은? 실제 모델은 글자를 UTF-8 바이트로 바꿔서 시작한다 ----
KO = "하루가 피규어를 정리해요"
ko = {"text": KO, "chars": len(KO), "bytes": len(KO.encode("utf-8")),
      "haru": list("하루".encode("utf-8"))}

# ---- 6) 조각 → 숫자 → 벡터: 이 글 안에서 함께 나온 횟수로 3차원 좌표 ----
types = sorted(set(tokens), key=tokens.index)
k = {t: i for i, t in enumerate(types)}
co = np.zeros((len(types), len(types)))
for i, t in enumerate(tokens):                     # 앞뒤 두 토큰 안에서 함께 나온 횟수
    for j in range(max(0, i - 2), min(len(tokens), i + 3)):
        if j != i:
            co[k[t], k[tokens[j]]] += 1
tot, row = co.sum(), co.sum(1, keepdims=True)
with np.errstate(divide="ignore"):
    pmi = np.log(co * tot / (row @ row.T))
ppmi = np.where(np.isfinite(pmi) & (pmi > 0), pmi, 0)
U, s, _ = np.linalg.svd(ppmi)
E = U[:, 1:4] * s[1:4]                             # 첫 축은 '자주 나옴'만 담아 건너뜀
E *= np.sign(E[np.abs(E).argmax(0), range(3)])     # 부호를 고정해 늘 같은 그림
E /= np.abs(E).max()
emb = {t: E[k[t]].round(3).tolist() for t in types}

out = {
    "text": TEXT, "nChars": len(TEXT), "nTokens": len(tokens),
    "ratio": round(len(TEXT) / len(tokens), 1),
    "chars": chars, "merges": merges, "tops": tops,
    "lens": [len(s_) for s_ in snaps], "snaps": snaps,
    "vocab": vocab, "ids": ids, "enc": enc,
    "words": word_types, "ko": ko, "emb": emb,
}
print("글자", len(TEXT), "→ 토큰", len(tokens), f"({out['ratio']}배)", "· 사전", len(vocab),
      "· 서로 다른 낱말", len(word_types), "· 한글", ko["chars"], "글자", ko["bytes"], "바이트")
json.dump(out, open("data/bpe_run.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
