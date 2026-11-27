"""표지·썸네일 → images/cover.webp (960×540), 장면 컷 → images/scene_part5.webp (480×480)
그림 원본: images/src/*_genspark.webp (Genspark, 16비트 RPG 픽셀아트, 캐릭터 팩 그림을 참고로 생성)
표지 왼쪽 위 빈 곳에 제목과 핵심 숫자를 얹는다."""
import subprocess
from PIL import Image, ImageDraw, ImageFont

FONT = subprocess.run(["fc-match", "-f", "%{file}", "Noto Sans CJK KR:bold"], capture_output=True, text=True).stdout
im = Image.open("images/src/cover_genspark.webp").convert("RGB").resize((960, 540), Image.LANCZOS)
d = ImageDraw.Draw(im, "RGBA")
F1, F2, F3 = ImageFont.truetype(FONT, 40), ImageFont.truetype(FONT, 21), ImageFont.truetype(FONT, 15)
d.rounded_rectangle([16, 14, 412, 140], 12, fill=(10, 16, 30, 190))
d.text((30, 20), "EP.05 · 토큰 나누기", font=F1, fill=(245, 247, 250))
d.text((32, 76), "177글자 → 66토큰 · 2.7배", font=F2, fill=(224, 169, 42))
d.text((32, 108), "조수 하루의 3차원 실험실", font=F3, fill=(170, 180, 200))
im.save("images/cover.webp", "WEBP", quality=88, method=6)
Image.open("images/src/scene_part5_genspark.webp").convert("RGB").resize((480, 480), Image.LANCZOS) \
    .save("images/scene_part5.webp", "WEBP", quality=86, method=6)
im.save("/home/claude/scratch/cover.png")
print("cover", im.size)
