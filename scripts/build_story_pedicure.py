"""Build a full-photo 2160x3840 Beauty pedicure Story with a centred 3:4 feed-safe crop.
The photo reaches the top edge: no paper cap, veil, fade or header shadow. The established Beauty
logo, keylined wordmark and scalloped contact footer are reused unchanged from the full-frame nail
slides. All branding and the treatment sit inside the central 2160x2880 crop; the footer continues
through the lower Story margin. Inputs: BEAUTY_BASE, NAIL_LOGO_FROM and PHOTO; output is argv[1]."""
import os, sys
OUTPUT = sys.argv[1]
sys.argv = [sys.argv[0], os.path.dirname(OUTPUT) + '/nail-frame/']
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'build_nail_beauty.py')).read().split('# --- pages')[0])
from pertajam_foto import tajam

TOP, SH = 480, 3840
# Instagram's adjustable profile-grid crop in the owner's screenshot sits 120 px below the
# mathematical centre; compensate so the visible header keeps the feed design's original inset.
HEADER_DROP = 120
photo = Image.open(os.environ['PHOTO']).convert('RGB')
story = ImageOps.fit(photo, (W, SH), method=Image.Resampling.LANCZOS, centering=(.5, .5))
story = tajam(story, 1.2, 50, 2)

# Full, undimmed photo behind the unchanged header artwork; no overlay above it.
story.paste(logo, (LOGO_BOX[0], LOGO_BOX[1] + TOP + HEADER_DROP), logo)
story.paste(word_keyline, (WORD_POS[0], WORD_POS[1] + TOP + HEADER_DROP), word_keyline)
story.paste(word_big, (WORD_POS[0], WORD_POS[1] + TOP + HEADER_DROP), word_big)

# Original footer, without an added shadow, inside the feed-safe crop; extend only its final
# colour row through the lower Story interface margin so no contact text sits outside the crop.
story.paste(base, (0, TOP), pm)
last_row = base.crop((0, H - 1, W, H)).resize((W, TOP))
story.paste(last_row, (0, TOP + H))
story.save(OUTPUT, optimize=True)
