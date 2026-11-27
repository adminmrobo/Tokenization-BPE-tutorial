"""표지·썸네일 (960×540, 16비트 픽셀 느낌) → images/cover.webp
캐릭터는 캐릭터 팩 그림만 쓰고, 토큰 블록·좌표축은 실험 기록(data/bpe_run.json)으로 그린다.
320×180으로 그린 뒤 3배 nearest 확대해 픽셀 느낌을 낸다."""
import json, subprocess
from PIL import Image, ImageDraw, ImageFont

D = json.load(open("data/bpe_run.json", encoding="utf-8"))
SRC = "../fruitfly-lab-expressions/images/"
FONT = subprocess.run(["fc-match", "-f", "%{file}", "Noto Sans CJK KR:bold"], capture_output=True, text=True).stdout
w, h = 320, 180
im = Image.new("RGB", (w, h), (14, 20, 36)); d = ImageDraw.Draw(im)
# 바닥 격자 (등각) + 축 색 (x 주황빨강, y 초록, z 파랑)
O = (170, 160)
def P(x, y, z): return (O[0] + 6 * x - 6 * z, O[1] - 3.2 * x - 3.2 * z - 5 * y)
for i in range(0, 21, 2):
    d.line([P(i, 0, 0), P(i, 0, 14)], fill=(32, 44, 70)); 
for i in range(0, 15, 2):
    d.line([P(0, 0, i), P(20, 0, i)], fill=(32, 44, 70))
d.line([P(0, 0, 0), P(22, 0, 0)], fill=(228, 87, 46), width=2)
d.line([P(0, 0, 0), P(0, 13, 0)], fill=(42, 157, 111), width=2)
d.line([P(0, 0, 0), P(0, 0, 16)], fill=(31, 143, 214), width=2)
# 합치기 지형: z = 0, 10, 20, 30번 합침의 조각 길이 (y)
PAL = [(228, 87, 46), (31, 143, 214), (224, 169, 42), (149, 124, 201), (43, 179, 230), (42, 157, 111)]
for r, col in zip([0, 10, 20, 30], [(120, 130, 150), (149, 124, 201), (31, 143, 214), (224, 169, 42)]):
    x0, z = 0, r / 2.3
    for t in D["snaps"][r][:60]:
        x1 = x0 + len(t)
        if x1 / 9 > 20: break
        hy = len(t) * .7
        pts = [P(x0 / 9, 0, z), P(x0 / 9, hy, z), P(x1 / 9, hy, z), P(x1 / 9, 0, z)]
        d.polygon(pts, fill=tuple(int(v * .45) for v in col), outline=col)
        x0 = x1
# 캐릭터 (캐릭터 팩 그대로, 작게 → 픽셀)
for f, xy, s in [("sia/E08_guiding", (6, 70), 86), ("haru/E20_sweat_drop", (110, 86), 92), ("moa/E01_joy", (226, 70), 86)]:
    c = Image.open(SRC + f + ".png").convert("RGBA")
    if c.getpixel((2, 2))[3] == 255:                  # 바탕이 칠해진 그림은 모서리부터 바탕만 지운다
        ImageDraw.floodfill(c, (2, 2), (0, 0, 0, 0), thresh=40)
        ImageDraw.floodfill(c, (c.width - 3, 2), (0, 0, 0, 0), thresh=40)
    c = c.resize((s, s), Image.NEAREST)
    im.paste(c, xy, c)
im = im.resize((960, 540), Image.NEAREST)
d = ImageDraw.Draw(im)
F1, F2, F3 = ImageFont.truetype(FONT, 50), ImageFont.truetype(FONT, 22), ImageFont.truetype(FONT, 26)
d.text((26, 20), "EP.05 · 토큰 나누기", font=F1, fill=(245, 247, 250))
d.text((28, 86), "177글자 → 66토큰 · 가장 많은 짝을 30번 합치기", font=F2, fill=(224, 169, 42))
x = 30                                              # 첫 문장 앞 세 토큰 (30번 합친 뒤)
for t, col in zip(D["snaps"][30][:3], [(224, 169, 42), (31, 143, 214), (228, 87, 46)]):
    lab = t.replace(" ", "·"); tw = int(d.textlength(lab, font=F3)) + 24
    d.rectangle([x, 150, x + tw, 192], fill=(24, 32, 54), outline=col, width=3)
    d.text((x + 12, 155), lab, font=F3, fill=(245, 247, 250)); x += tw + 12
d.text((690, 500), "조수 하루의 3차원 실험실", font=F2, fill=(160, 170, 190))
im.save("images/cover.webp", "WEBP", quality=88, method=6)
im.save("/home/claude/scratch/cover.png")
print("cover", im.size)
