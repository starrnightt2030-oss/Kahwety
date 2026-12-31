"""بيقصّ الجُمل حسب out.json ويحطها في مكانها: python3 tool/cut_lines.py تسجيل.wav out.json الشخصية أول_رقم"""
import sys, json, subprocess, os
w, j, k, n = sys.argv[1], json.load(open(sys.argv[2])), sys.argv[3], int(sys.argv[4])
for i, (s, e) in enumerate(j):
    lo = max(0, s - .07); d = e - lo + .14
    subprocess.run(['ffmpeg','-y','-v','error','-i',w,'-af',f'atrim=start={lo:.3f}:duration={d:.3f},asetpts=PTS-STARTPTS,loudnorm=I=-17:TP=-1.5,afade=t=in:d=0.02,afade=t=out:st={d-.08:.3f}:d=0.08','-ar','44100','-ac','1','-b:a','64k',os.path.join(os.path.dirname(__file__),f'../assets/game/a/l_{k}_{n+i:03d}.mp3')],check=True)
print(len(j), 'files')
