"""캐릭터 팩(adminmrobo/fruitfly-lab-expressions)을 옆 폴더에 받아 두고 실행 → data/sprites.json
말풍선 얼굴 16장(216px WebP): 하루 8장 + 시아 4장 + 모아 4장. 그림은 캐릭터 팩 그대로 쓴다."""
from PIL import Image
import base64, io, json

SRC = "../fruitfly-lab-expressions/images/"
M = {
    # 하루 (지침서 5.2 짝 + 이번 회차의 '지침' 표정)
    "neutral": "haru/E07_explaining", "happy": "haru/E01_joy", "point": "haru/E08_guiding",
    "surprise": "haru/E04_surprise", "think": "haru/E09_thinking", "cheer": "haru/E12_cheering",
    "wink": "haru/E10_confirming", "tired": "haru/E20_sweat_drop",
    # 시아 · 모아 (같은 표정 번호 체계)
    "sia_point": "sia/E08_guiding", "sia_neutral": "sia/E07_explaining",
    "sia_think": "sia/E09_thinking", "sia_happy": "sia/E01_joy",
    "moa_point": "moa/E08_guiding", "moa_surprise": "moa/E04_surprise",
    "moa_think": "moa/E09_thinking", "moa_happy": "moa/E01_joy",
}
out, tot = {}, 0
for k, f in M.items():
    im = Image.open(SRC + f + ".png").convert("RGBA")
    bg = Image.new("RGBA", im.size, (212, 212, 214, 255)); bg.alpha_composite(im)
    img = bg.convert("RGB").resize((216, 216), Image.LANCZOS)
    b = io.BytesIO(); img.save(b, "WEBP", quality=82, method=6)
    out[k] = "data:image/webp;base64," + base64.b64encode(b.getvalue()).decode(); tot += len(b.getvalue())
json.dump(out, open("data/sprites.json", "w")); print("sprites", len(out), tot, "bytes")
