# 페이지 오른쪽 코드 패널과 같은 20줄 (글 text만 보기 좋게 네 줄로 나눔). python3 tools/bpe_reel.py → 177 66
from collections import Counter
text = ("haru is sorting the figurines in the lab. "
        "the figurines are tinier than the robots on the shelf. "
        "sorting figurines is slow, so sia is helping haru "
        "and moa is sorting the robots.")
tokens = list(text)                       # 처음: 한 글자씩
merges = []
for m in range(1, 31):                    # 30번 합치기
    pairs = Counter(zip(tokens, tokens[1:]))   # 짝 세기
    best = max(pairs, key=pairs.get)      # 가장 많은 짝
    merges.append(best)                   # 합치기 목록
    i = 0
    while i < len(tokens) - 1:            # 글 전체 훑기
        if (tokens[i], tokens[i + 1]) == best:
            tokens[i:i + 2] = [best[0] + best[1]]
        i += 1
print(len(text), len(tokens))             # 177 66
vocab = sorted(set(text)) + [a + b for a, b in merges]   # 51
ids = [vocab.index(t) for t in tokens]    # haru → 43
print(len(vocab), ids[0])
