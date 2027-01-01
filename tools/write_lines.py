"""대사와 화자·표정 → data/haru_lines.json, data/haru_exp.json
표정 키: 하루 neutral·happy·point·surprise·think·cheer·wink·tired(E20 땀방울, EP.05에서 추가)
        시아 sia_point·sia_neutral·sia_think·sia_happy / 모아 moa_point·moa_surprise·moa_think·moa_happy"""
import json

P = [
 ("인트로: 177글자가 66조각으로", [], [
  ("happy", "안녕하세요, 조수 하루예요. 오늘은 글을 조각으로 나눠 볼게요."),
  ("point", "언어 모델은 글자를 못 읽어요. 조각마다 붙은 번호만 읽어요."),
  ("surprise", "177글자짜리 영어 글이 합치기를 거듭하자 토큰 66개가 됐어요."),
 ]),
 ("가장 많은 짝 붙이기", [9, 10], [
  ("neutral", "규칙은 하나예요. 붙어 있는 두 조각 중 가장 자주 나온 짝을 찾아요."),
  ("point", "첫 판에서는 i 다음에 n이 오는 짝이 9번으로 가장 많았어요."),
  ("cheer", "그 짝을 글 전체에서 in 한 조각으로 붙이면 토큰이 168개로 줄어요."),
 ]),
 ("낱말이냐 글자냐", [6], [
  ("think", "낱말 단위로 자르면 안 될까요? 이 글의 낱말은 19가지예요."),
  ("surprise", "그런데 figurnes처럼 철자 하나만 틀려도 사전에 없는 낱말이 돼요."),
  ("point", "한 글자씩 자르면 모르는 낱말은 없지만 글이 177조각으로 길어져요."),
 ]),
 ("사전과 번호", [18, 19], [
  ("neutral", "처음 사전은 이 글에 나온 글자 21개예요. 띄어쓰기와 마침표도 글자예요."),
  ("point", "합칠 때마다 새 조각이 사전 끝에 붙어요. 그래서 사전은 51개가 돼요."),
  ("neutral", "조각마다 번호가 정해져 있어요. haru는 어디서 나와도 43번이에요."),
 ]),
 ("30번의 합치기", [8, 9, 10, 13, 14, 15], [
  ("neutral", "두 번째 판은 s와 띄어쓰기, 세 번째 판은 띄어쓰기와 t예요."),
  ("tired", "아홉 번째 ing, 열 번째 ha… 휴, 손으로 세려니 숨이 차요."),
  ("sia_point", "하루, 제가 셀게요. 열다섯 번째부터 f, i, g가 차례로 붙어요."),
  ("sia_neutral", "스물한 번째 판에서 figurines가 한 조각이 돼요. 세 번 나온 낱말이거든요."),
  ("moa_happy", "저는 곡선을 볼게요! 처음엔 확 줄다가 갈수록 조금씩 줄어요."),
  ("happy", "고마워요, 시아, 모아. 마지막 서른 번째 판은 robot이었어요."),
 ]),
 ("배운 뒤: 새 낱말 자르기", [11], [
  ("neutral", "다 배운 뒤 새 글을 자를 때는 합치기 목록을 같은 순서로 따라가요."),
  ("moa_point", "제가 넣어 볼게요. haru는 통째로 한 조각이에요!"),
  ("moa_surprise", "morning은 처음 보는 낱말이라 m, o, r, n, ing로 나뉘었어요."),
  ("sia_point", "철자가 틀린 figurnes도 figur, n, e, s로 잘려요. 막히지 않아요."),
 ]),
 ("출처와 한글", [], [
  ("neutral", "이 방법은 1994년 필립 게이지가 파일을 줄이는 압축법으로 처음 썼어요."),
  ("sia_point", "2016년 센리히 연구팀이 번역 모델의 드문 낱말 문제에 가져왔어요."),
  ("moa_think", "그런데 한글은요? 글자 종류가 영어보다 훨씬 많잖아요."),
  ("sia_neutral", "그래서 글자를 UTF-8 바이트로 바꿔 시작하기도 해요. 한글 한 글자는 3바이트예요."),
 ]),
 ("코드: 핵심 줄", [6, 9, 10, 13, 14, 15], [
  ("sia_point", "6번 줄에서 글을 한 글자씩 잘라 놓고 시작해요."),
  ("sia_neutral", "9번 줄이 붙어 있는 짝을 모두 세고, 10번 줄이 가장 많은 짝을 골라요."),
  ("sia_point", "13~15번 줄이 글 전체를 훑으며 그 짝을 한 조각으로 붙여요."),
  ("happy", "18·19번 줄이 사전을 만들고 토큰을 번호로 바꿔요."),
 ]),
 ("결과: 조각 → 숫자 → 벡터", [17, 19, 20], [
  ("cheer", "결과예요. 글자 177개가 토큰 66개가 됐어요."),
  ("point", "모델이 읽어야 할 길이가 2.7배 짧아졌다는 뜻이에요."),
  ("moa_point", "번호는 다시 벡터가 돼요. 이 글에서 함께 나온 횟수로 만든 3차원 점이에요."),
  ("sia_think", "실제 모델의 벡터는 수백에서 수천 차원이에요. 여기선 3차원만 그렸어요."),
 ]),
 ("정리와 대가", [], [
  ("neutral", "정리할게요. 가장 자주 붙는 짝을 하나씩 합치는 것, 그게 BPE예요."),
  ("think", "대가도 있어요. 이 짧은 글에서만 배워서 morning은 다섯 조각이 돼요."),
  ("sia_neutral", "그래서 실제 모델은 아주 많은 글로 합치기를 수만 번 해요."),
  ("moa_happy", "오늘은 셋이 나눠 셌으니까 덜 힘들었죠, 하루?"),
  ("wink", "네, 덕분에요. 다음 실험에서 또 만나요. 조수 하루였어요!"),
 ]),
]

lines = [{"t": t, "code": code, "lines": [[s, s] for _, s in L]} for t, code, L in P]
exp = [[e for e, _ in L] for _, _, L in P]
json.dump(lines, open("data/haru_lines.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump(exp, open("data/haru_exp.json", "w", encoding="utf-8"))
n = sum(len(L) for *_, L in P)
print("파트", len(P), "· 대사", n, "· 가장 긴 대사", max(len(s) for *_, L in P for _, s in L), "자")
print("시아", sum(e.startswith("sia") for *_, L in P for e, _ in L), "· 모아", sum(e.startswith("moa") for *_, L in P for e, _ in L))
