"""GGS Beauty x GGS Barber Nataru (Natal & Tahun Baru) promo poster, 2160x2880: 30% off selected treatments,
14-31 Desember 2026, reservation with full payment only (no walk-ins). Full-bleed photo of a woman and a man in Santa
hats under the lifted collab header and two-brand footer (build_contact_center_collab.py above its "# --- content" marker).
Run with COLLAB_DIR holding collab.png, fonts/ (plus montserrat.ttf) and foto.png (the generated Santa-hat photo)."""
import os, sys
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'build_contact_center_collab.py')).read().split('# --- content')[0])
TITLE, BANNER, DATES = 'NATARU', 'Promo Natal & Tahun Baru', '14 – 31 DESEMBER 2026'
PCT, WHAT, TERMS = '30%', 'Treatment tertentu', ('Wajib reservasi + full payment', 'Tidak bisa dadakan')
RED, RED_D = (206, 32, 48), (120, 14, 34)
PHOTO_DY = 300                                   # photo pushed down so the hats clear the title block
def M(s, w):
    f = ImageFont.truetype(FONTS + 'montserrat.ttf', s); f.set_variation_by_axes([w]); return f

# --- background: the photo edge to edge, its top row stretched up behind the header
ph = Image.open(DIR + 'foto.png').convert('RGB'); ph = ph.resize((W, round(ph.height * W / ph.width)), Image.LANCZOS)
scene = ph.crop((0, 0, W, 4)).resize((W, H)); scene.paste(ph, (0, PHOTO_DY))
mix = np.clip((np.arange(H, dtype=np.float32) - 430) / 150, 0, 1)[:, None, None]      # header rows melt into the photo
img = Image.fromarray((np.asarray(base, np.float32) * (1 - mix) + np.asarray(scene, np.float32) * mix).astype(np.uint8))
shadow(img, both, (0, -10), 30, .4); shadow(img, med, (0, 12), 22, .45)
img.paste(base, (0, 0), Image.fromarray(np.maximum(np.asarray(both), np.asarray(med))))

# --- title: chunky white letters with a red rim and a deep red drop, like a sticker
tf = M(400, 900); ty = 740
ext = Image.new('L', (W, H), 0); ed = ImageDraw.Draw(ext)
for k in range(0, 30, 2): ed.text((CX + k * .5, ty + k), TITLE, font=tf, fill=255, anchor='mm', stroke_width=26)
shadow(img, ext, (0, 18), 26, .35)
img.paste(Image.new('RGB', (W, H), RED_D), (0, 0), ext)
d = ImageDraw.Draw(img)
d.text((CX, ty), TITLE, font=tf, fill=(255, 255, 255), anchor='mm', stroke_width=26, stroke_fill=RED)
bf = M(84, 700); bw = d.textlength(BANNER, font=bf)
bm = Image.new('L', (W, H), 0); ImageDraw.Draw(bm).rounded_rectangle((CX - bw / 2 - 90, 960, CX + bw / 2 + 90, 1100), radius=70, fill=255)
shadow(img, bm, (0, 12), 16, .35)
img.paste(hgrad([RED, RED_D], [0, 1], CX - bw / 2 - 90, CX + bw / 2 + 90), (0, 0), bm)
d = ImageDraw.Draw(img); d.text((CX, 1028), BANNER, font=bf, fill=(255, 255, 255), anchor='mm')
d.text((CX, 1172), DATES, font=M(64, 800), fill=RED_D, anchor='mm')

# --- offer plaque across the bottom: the discount on the left, what and how on the right
px0, py0, px1, py1 = 110, 2186, 2050, 2456
pl = Image.new('L', (W, H), 0); ImageDraw.Draw(pl).rounded_rectangle((px0, py0, px1, py1), radius=80, fill=255)
shadow(img, pl, (0, 22), 38, .45)
ring = Image.new('L', (W, H), 0); ImageDraw.Draw(ring).rounded_rectangle((px0, py0, px1, py1), radius=80, outline=255, width=8)
d = ImageDraw.Draw(img); d.rounded_rectangle((px0, py0, px1, py1), radius=80, fill=CARD)
img.paste(hgrad([RED, GL], [0, 1], px0, px1), (0, 0), ring)
d = ImageDraw.Draw(img)
lx = 470; cy = (py0 + py1) // 2
d.text((lx, py0 + 66), 'D I S K O N', font=F('dmsans', 50, 700), fill=INK, anchor='mm')
pf = M(160, 900); pw = d.textlength(PCT, font=pf)
tl = Image.new('L', (W, H), 0); ImageDraw.Draw(tl).text((lx, py0 + 168), PCT, font=pf, fill=255, anchor='mm')
img.paste(hgrad([RED, RED_D], [0, 1], lx - pw / 2, lx + pw / 2), (0, 0), tl)
d = ImageDraw.Draw(img)
d.line((830, py0 + 50, 830, py1 - 50), fill=GL, width=5)
d.text((900, cy - 76), WHAT, font=F('playfair', 80, 700), fill=INK, anchor='lm')
d.text((900, cy + 10), TERMS[0], font=F('dmsans', 52, 600), fill=INK, anchor='lm')
d.text((900, cy + 82), TERMS[1], font=F('dmsans', 52, 700), fill=RED, anchor='lm')
img.save(sys.argv[1] if len(sys.argv) > 1 else DIR + 'ggs-promo-nataru-diskon-30.png', optimize=True)
