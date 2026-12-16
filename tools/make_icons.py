"""يولّد كل الأيقونات من صورتك: resources/source-icon.png (مصحف + موجات صوت)."""
import os
from PIL import Image, ImageDraw
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
R = f'{root}/android/app/src/main/res'
src = Image.open(f'{root}/resources/source-icon.png').convert('RGB')

def rounded(img, size, frac=0.205):
    img = img.resize((size, size), Image.LANCZOS).convert('RGBA')
    m = Image.new('L', (size*4, size*4), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, size*4-1, size*4-1), radius=int(size*4*frac), fill=255)
    img.putalpha(m.resize((size, size), Image.LANCZOS))
    return img

# الأيقونة المدوّرة كما في صورتك (نقص الظل والخلفية البيضاء حولها)
tile = src.crop((174, 174, 850, 850))
# مربع كامل بلا زوايا (للأيقونة التكيّفية وللشاشات): نقص الحواف المدوّرة
art = src.crop((222, 222, 802, 802)).resize((1024, 1024), Image.LANCZOS)
BG = (13, 41, 52)

os.makedirs(f'{root}/www/icons', exist_ok=True)
for n in (512, 192):
    rounded(tile, n).save(f'{root}/www/icons/icon-{n}.png')
art.save(f'{root}/resources/icon.png')
# PWA القابلة للقناع: الصورة كاملة الحواف
art.resize((512, 512), Image.LANCZOS).save(f'{root}/www/icons/icon-maskable-512.png')

legacy = {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}
adaptive = {'mdpi': 108, 'hdpi': 162, 'xhdpi': 216, 'xxhdpi': 324, 'xxxhdpi': 432}
for d, s in legacy.items():
    sq = rounded(tile, s)
    sq.save(f'{R}/mipmap-{d}/ic_launcher.png')
    c = tile.resize((s, s), Image.LANCZOS).convert('RGBA')
    m = Image.new('L', (s*4, s*4), 0); ImageDraw.Draw(m).ellipse((0, 0, s*4-1, s*4-1), fill=255)
    c.putalpha(m.resize((s, s), Image.LANCZOS)); c.save(f'{R}/mipmap-{d}/ic_launcher_round.png')
    # الأيقونة التكيّفية: الصورة بحجم كامل (٧٢٪ من المنتصف تبقى ظاهرة دائماً)
    art.resize((adaptive[d], adaptive[d]), Image.LANCZOS).save(f'{R}/mipmap-{d}/ic_launcher_foreground.png')
open(f'{R}/values/ic_launcher_background.xml', 'w').write(
    '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#0D2934</color>\n</resources>\n')

# شاشة البداية
import glob
for p in glob.glob(f'{R}/drawable*/splash.png'):
    w, h = Image.open(p).size
    bg = Image.new('RGBA', (w, h), (6, 17, 14, 255))
    side = int(min(w, h)*0.34)
    bg.alpha_composite(rounded(tile, side), ((w-side)//2, (h-side)//2))
    bg.convert('RGB').save(p)
print('icons ok')
