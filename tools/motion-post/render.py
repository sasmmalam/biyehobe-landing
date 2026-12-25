"""Render an animated BiyeHobe post. Usage:
  python3 render.py page.html 9 out.mp4            full video, 9 seconds, 1080x1920, with our music
  python3 render.py page.html 9 --stills 0 3 8     check frames only (still-00.jpg, ...)
Music: the anchor song by default. MUSIC=before-the-coffee-cools.mp3 uses the quiet instrumental; MUSIC_START=3 starts 3 s later.
The page must define draw(t), which paints the frame at t seconds. Needs Chrome, playwright and ffmpeg."""
from playwright.sync_api import sync_playwright
import subprocess, sys, os
page, D, F = os.path.abspath(sys.argv[1]), float(sys.argv[2]), 30
here = os.path.dirname(os.path.abspath(__file__))
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=next((x for x in ('/usr/bin/google-chrome', '/usr/bin/chromium') if os.path.exists(x)), None))
    g = b.new_page(viewport={'width': 1080, 'height': 1920}); g.goto('file://' + page); g.evaluate('document.fonts.ready.then(()=>1)'); g.wait_for_timeout(300)
    if sys.argv[3] == '--stills':
        for i, t in enumerate(map(float, sys.argv[4:])): g.evaluate(f'draw({t})'); g.screenshot(path=f'still-{i:02d}.jpg', type='jpeg', quality=88)
    else:
        f = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', str(F), '-i', '-', '-ss', os.environ.get('MUSIC_START', '0'), '-i', here + '/' + os.environ.get('MUSIC', 'anchor-song-chorus.mp3'), '-filter_complex', f'[1:a]atrim=0:{D},afade=t=out:st={D-2}:d=2,loudnorm=I=-15:TP=-1.5,aresample=48000[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-t', str(D), sys.argv[3]], stdin=subprocess.PIPE)
        for i in range(int(D * F)): g.evaluate(f'draw({i / F})'); f.stdin.write(g.screenshot(type='jpeg', quality=94))
        f.stdin.close(); f.wait()
