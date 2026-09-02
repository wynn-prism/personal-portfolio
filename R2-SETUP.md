# 视频走 Cloudflare R2 + 免费自定义域（国内可访问）操作指南

## 为什么需要这一步
Cloudflare R2 默认生成的 `https://pub-xxxx.r2.dev/...` 域名在**国内被墙/打不开**。
解决方法是把视频绑到一个**你自己托管在 Cloudflare 的自定义域名**（NS 改到 Cloudflare 即可），
走 Cloudflare 边缘网络 + HTTPS，国内就能正常打开。免费域名完全够用。

## 当前仓库已就绪的部分（你不用重做）
- 视频源文件在 `raw-videos/`：`film-01-tanxiang.mp4` / `film-02-qingganbianma.mp4` / `film-03-catsea.mp4` / `film-04-kecheng-ae.mp4`（合计约 459MB）
- 代码已变量化：`src/components/FilmsShowcase.jsx` 读取 `import.meta.env.VITE_R2_BASE` 作为视频前缀
- 已提交本地 git（commit `d6cbe91`），`dist/` 不含任何 >25MB 文件（已避开 Cloudflare Pages 限制）
- 仅差：① 上传视频到 R2  ② 绑定自定义域  ③ 填环境变量重新部署

---

## 第 1 步：申请免费域名（dpdns.org / qzz.io，即时发放、NS 可改 Cloudflare）

> ⚠️ **免费 vs 付费提醒（DigitalPlat 规则已变）**
> - **真正免费、可托管 Cloudflare 的后缀只有 `.dpdns.org` 和 `.qzz.io`** —— 选这两个。
> - `.us.kg` / `.xx.kg` 现在要一次性付 **$3**（仅注册费，之后免费续），**别选**。
> - `.qd.je` 虽免费，但**尚未进入 PSL、不能托管到 Cloudflare**，没用。
> - 页面上的 **Starter / Pro / Power 订阅（$5–$20/月）是坑，绝不要买**；你用免费插槽就够了。

操作：
1. 打开 https://dash.domain.digitalplat.org/auth/register ，用邮箱注册（用户名后期不能改，邮箱别用 QQ 邮箱，会进 WHOIS）
2. 注册后默认有 **2 个免费插槽**；去 GitHub 给 https://github.com/DigitalPlatDev/FreeDomain 点个 **Star**，回后台「verify your GitHub account」授权，再得 **1 个** → 共 **3 个免费域名**
3. 进入「注册」，前缀随便起（如 `wu-yu`），**后缀务必选 `.dpdns.org` 或 `.qzz.io`**
4. 检查可用性后，下方选 **「使用免费插槽」** 再点注册 → 得到例如 `wynnprism.dpdns.org`
5. 记下这个完整域名

> 备选免费域（若不想折腾 DigitalPlat）：
> - `.eu.org`：最稳、永久有效，但需 3–7 天人工审核（https://nic.eu.org），不急可用
> - `is-a.dev`：开发者向，Fork 仓库提 PR 申请，基于 Cloudflare 解析，托管方便
> - `gv.uy` / `ccwu.cc`（DNSHE）：社区分发，长期免费，可改 NS 到 Cloudflare

## 第 2 步：把域名托管到 Cloudflare
1. Cloudflare 控制台 → **添加站点** → 输入 `wynnprism.dpdns.org` → 选 **Free** 套餐
2. CF 扫描现有 DNS 后，进入「更新名称服务器」，会给你两个 NS，例如：
   `lara.ns.cloudflare.com` / `ryan.ns.cloudflare.com`
3. **复制这两个 NS 地址**

## 第 3 步：回域名后台把 NS 改成 Cloudflare 的
1. 回到 DigitalPlat 域名管理页，找到 `wynnprism.dpdns.org` 的 **Nameserver / DNS** 设置
2. 把 NS 改成第 2 步拿到的那两个 Cloudflare NS
3. 回 Cloudflare，等站点状态从「待处理」变为「**活动**」（几分钟到几小时不等）

## 第 4 步：R2 bucket 连接自定义域
1. Cloudflare → **R2** → 你的 bucket（`portfolio-videos`）→ **设置** → **自定义域**
2. 点「连接域」，填 `wynnprism.dpdns.org`（你直接连了根域名，无需子域前缀）
3. CF 会自动加 CNAME 记录，等初始化完成（几分钟）
4. 生效后视频地址形如：
   `https://wynnprism.dpdns.org/film-01-tanxiang.mp4`

## 第 5 步：上传 4 个视频到 R2
**方式 A（推荐，命令行更稳）：**
```bash
npm install -g wrangler
wrangler login            # 浏览器授权 Cloudflare
wrangler r2 object put portfolio-videos/film-01-tanxiang.mp4 --file=raw-videos/film-01-tanxiang.mp4
wrangler r2 object put portfolio-videos/film-02-qingganbianma.mp4 --file=raw-videos/film-02-qingganbianma.mp4
wrangler r2 object put portfolio-videos/film-03-catsea.mp4 --file=raw-videos/film-03-catsea.mp4
wrangler r2 object put portfolio-videos/film-04-kecheng-ae.mp4 --file=raw-videos/film-04-kecheng-ae.mp4
```

**方式 B（网页拖拽）：** bucket → 对象 → 上传，拖入 4 个文件。
（459MB 通过网页可能慢/超时，建议用方式 A）

## 第 6 步：Cloudflare Pages 填环境变量并重新部署

> 注意：环境变量在 **Cloudflare Pages 项目** 里设置，**不是 R2 的 Settings**（你当前截图就是 R2 bucket 设置，那里面没有 Environment variables）。
>
> 路径：Cloudflare 左侧菜单 → **Pages** → 你的项目 → **Settings → Environment variables**

1. 打开上述 Pages 项目的 **Settings → Environment variables**
2. 添加：
   - name：`VITE_R2_BASE`
   - value：`https://wynnprism.dpdns.org`（第 4 步的自定义域，不含末尾斜杠）
   - 环境：**Production**
3. 触发一次重新部署（Dashboard 点 Deploy，或重新 push `main`）
4. 访问你的 Pages 地址，滚动到 **FILMS / 影像** 区块，确认视频能在国内打开

## 第 7 步（建议）：关闭 r2.dev + 加缓存规则
- R2 bucket → 设置 → **R2.dev 子域** → 禁止访问（Disallow），避免他人绕过你的域名
- Cloudflare → **规则 → 缓存规则**：匹配 `wynnprism.dpdns.org/*`，Edge Cache TTL 设 **6 个月**
  → 省 R2 请求配额、加快重复访问加载

---

## 速度优化（已上线但加载慢时看这节）

视频能播但慢，根因通常是两条：**① R2 里放的是原始全画质大文件（film-01 ≈240MB、film-02 ≈178MB）；② 没给 R2 自定义域加缓存规则，每次都从源站实时拉。**

### A. 用轻量版覆盖上传（最直接，砍掉 3/4 体积）
仓库里已备好转码脚本产物 `r2-optimized/`（`film-01`/`film-02` 压到 720p，画质几乎无损、体积约 1/4）。
> 若 `r2-optimized/` 不存在或想重压，用 ffmpeg：
> ```bash
> ffmpeg -i raw-videos/film-01-tanxiang.mp4 -vf scale=-2:720 -c:v libx264 -crf 26 -preset faster -profile:v main -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 96k -ac 2 r2-optimized/film-01-tanxiang.mp4 -y
> # film-02 同理
> ```
覆盖上传（文件名不变，前端无需改）：
```bash
wrangler r2 object put portfolio-videos/film-01-tanxiang.mp4 --file=r2-optimized/film-01-tanxiang.mp4
wrangler r2 object put portfolio-videos/film-02-qingganbianma.mp4 --file=r2-optimized/film-02-qingganbianma.mp4
```
（film-03 6.7MB / film-04 33.8MB 本来就不大，可不改）

### B. 加 Cloudflare 缓存规则（让重复访问秒开）
1. Cloudflare 控制台 → **规则 → 缓存规则** → 创建规则
2. 条件：主机名 **等于 `wynnprism.dpdns.org`**（或匹配 `wynnprism.dpdns.org/*`）
3. 设置：**Edge Cache TTL = 6 个月（15811200 秒）**
4. 保存
→ 首次访问后视频被 CF 边缘节点缓存，之后同地区用户几乎秒开，也省 R2 请求配额。

### C. 关掉 r2.dev（防白嫖 + 统一走自定义域）
R2 bucket → 设置 → **R2.dev 子域 → Disallow**。

> 仍偏慢？CF 免费层无国内优化节点。可选叠加 **腾讯云 EdgeOne** 免费 CDN 给 `wynnprism.dpdns.org` 加速（见「说明与提醒」末句）。

---

## 说明与提醒
- **速度**：免费域名 + Cloudflare 免费套餐，国内「能打开」，速度一般 1–3s，个别地区可能偏慢
  （CF 免费层无国内优化节点）。若追求更快，后续可叠加 **腾讯云 EdgeOne** 免费 CDN 加速该 R2 域。
- **本地预览**：仓库根建 `.env.local`，写入 `VITE_R2_BASE=https://wynnprism.dpdns.org`，
  然后 `npm run dev` 即可在本地看到 R2 视频。
- **bucket 名**：文档默认 `portfolio-videos`，若你建的 bucket 名不同，第 5 步命令里的 bucket 名要对应改。
- **本指南所有操作都在你自己的 Cloudflare / 域名账号下进行**，需要你本机网络（非 WorkBuddy 沙箱）完成。
