"""Build a 2160x3840 Beauty pedicure Story whose centred 2160x2880 crop is a complete feed cover.
The owner's header and scalloped contact footer are lifted pixel for pixel from BASE; PHOTO is the
beauty_light-processed salon photo. Story-only extensions stay above and below the 3:4 safe area.
Inputs: BASE and PHOTO environment variables. Output: first command-line argument."""
import os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps
from pertajam_foto import tajam

BASE = os.environ['BASE']
PHOTO = os.environ['PHOTO']
W, H, FH, TOP, CX = 2160, 3840, 2880, 480, 1080
PAPER = (253, 240, 243)
HEAD = 500
FY0, FR = round(1253.5 * (W / 1050)) + 20, 54

base = Image.open(BASE).convert('RGB')
photo = Image.open(PHOTO).convert('RGB')
# The central feed cover: the worker's face, hands and the customer's feet all remain in this crop.
feed = ImageOps.fit(photo, (W, FH), method=Image.Resampling.LANCZOS, centering=(.5, .45))
feed = tajam(feed, 1.2, 50, 2)

# Established Beauty header, melting into the photo just like the documentation posters.
ys = np.arange(FH, dtype=np.float32)
veil = np.interp(ys, [0, HEAD, 800, 960], [1, 1, .9, 0])[:, None, None]
mix = np.clip((ys - (HEAD - 40)) / 40, 0, 1)[:, None, None]
top = np.asarray(base, np.float32) * (1 - mix) + np.array(PAPER, np.float32) * mix
feed = Image.fromarray((np.asarray(feed, np.float32) * (1 - veil) + top * veil).astype(np.uint8))

# Original scalloped footer and contact rows; nothing is redrawn or rescaled.
S = 2
pm = Image.new('L', (W * S, FH * S), 0)
pd = ImageDraw.Draw(pm)
pd.rectangle((0, FY0 * S, W * S, FH * S), fill=255)
for x in range(-FR, W + 2 * FR, 2 * FR):
    pd.ellipse(((x - FR) * S, (FY0 - FR) * S, (x + FR) * S, (FY0 + FR) * S), fill=255)
pm = pm.resize((W, FH), Image.Resampling.LANCZOS)
sh = Image.new('L', (W, FH), 0)
sh.paste(pm, (0, -10))
feed.paste(Image.new('RGB', (W, FH), (90, 20, 50)), (0, 0), sh.filter(ImageFilter.GaussianBlur(30)).point(lambda v: v * .35))
feed.paste(base, (0, 0), pm)

# The centre crop is exactly the feed cover. Extend its first/last rows into Story UI margins,
# so there are no visible seams and no branding sits outside the 3:4 crop.
story = Image.new('RGB', (W, H), PAPER)
story.paste(feed.crop((0, 0, W, 1)).resize((W, TOP)), (0, 0))
story.paste(feed, (0, TOP))
story.paste(feed.crop((0, FH - 1, W, FH)).resize((W, TOP)), (0, TOP + FH))
assert story.crop((0, TOP, W, TOP + FH)).tobytes() == feed.tobytes()
story.save(sys.argv[1], optimize=True)
