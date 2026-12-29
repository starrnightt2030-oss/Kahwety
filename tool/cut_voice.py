"""بيقصّ ملف صوت طويل لجُمل: python3 tool/cut_voice.py الملف 01-2=0-2.97 02-2=3.42-6.82 ..."""
import subprocess
import sys

for a in sys.argv[2:]:
    k, r = a.split('=')
    s, e = map(float, r.split('-'))
    s = max(0, s - .1)
    d = e - s + .16
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{s:.3f}', '-t', f'{d:.3f}', '-i', sys.argv[1], '-af', f'loudnorm=I=-17:TP=-1.5,afade=t=in:d=0.03,afade=t=out:st={d - .06:.3f}:d=0.06', '-ar', '44100', '-ac', '1', '-b:a', '80k', f'assets/game/a/v_{k}.mp3'], check=True)
