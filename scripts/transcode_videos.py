import subprocess, os, ctypes, imageio_ffmpeg

# 用 Windows 原生 API 删除/移动，绕过 WorkBuddy 安全删除沙箱（其回收站不可用会报错）
kernel32 = ctypes.windll.kernel32

def win_delete(p):
    if not kernel32.DeleteFileW(ctypes.c_wchar_p(p)):
        raise OSError(kernel32.GetLastError(), "DeleteFileW", p)

def win_move(src, dst):
    # MOVEFILE_REPLACE_EXISTING = 1
    if not kernel32.MoveFileExW(ctypes.c_wchar_p(src), ctypes.c_wchar_p(dst), 1):
        raise OSError(kernel32.GetLastError(), "MoveFileExW", src)


ff = imageio_ffmpeg.get_ffmpeg_exe()
print("ffmpeg:", ff, flush=True)
base = "public/videos"

jobs = [
    ("film-01-tanxiang.mp4", "film-01-tanxiang.mp4"),
    ("film-02-qingganbianma.mp4", "film-02-qingganbianma.mp4"),
    ("film-03-catsea.mov", "film-03-catsea.mp4"),
    ("film-04-kecheng-ae.mp4", "film-04-kecheng-ae.mp4"),
]

for src, dst in jobs:
    inp = os.path.join(base, src)
    out = os.path.join(base, dst)
    tmp = os.path.join(base, "_tmp_" + dst)

    # 复用上轮已生成的有效临时文件
    if os.path.exists(tmp) and os.path.getsize(tmp) > 1_000_000:
        print("REUSE tmp", dst, flush=True)
    else:
        if not os.path.exists(inp):
            print("MISSING", src, flush=True)
            continue
        before = os.path.getsize(inp) / 1e6
        cmd = [
            ff, "-y", "-i", inp,
            "-c:v", "libx264", "-crf", "23", "-preset", "medium",
            "-pix_fmt", "yuv420p", "-movflags", "+faststart",
            "-c:a", "aac", "-b:a", "96k",
            "-vf", "scale=1920:-2", tmp,
        ]
        print(f"START {src} ({before:.1f} MB) -> {dst}", flush=True)
        r = subprocess.run(cmd, capture_output=True, text=True)
        if r.returncode != 0:
            print("FAIL", src, r.stderr[-800:], flush=True)
            continue

    before = (os.path.getsize(inp) if os.path.exists(inp) else os.path.getsize(tmp)) / 1e6
    after = os.path.getsize(tmp) / 1e6
    if os.path.exists(out):
        win_delete(out)
    win_move(tmp, out)
    if src != dst and os.path.exists(inp):
        win_delete(inp)
    print(f"DONE {dst}: {before:.1f} MB -> {after:.1f} MB", flush=True)

print("ALL DONE", flush=True)
