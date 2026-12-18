# global.one-link.net → www.onelinkdcs.com 跳转站（GitHub Pages）

本仓库用于把旧域名 **global.one-link.net** 的访客引导到新官网 **https://www.onelinkdcs.com**。
访客打开旧域名时，先看到一个三语（繁體中文 / 简体中文 / English）提示页，显示 5 秒倒计时，之后自动跳转；也可以点「立即前往 / Go now」马上跳转。

旧网站的全部内容原样保留在 `old/` 目录，没有改动任何一个文件，可通过 **global.one-link.net/old/** 继续访问。

## 目录结构

| 路径 | 说明 |
| --- | --- |
| `index.html` | 跳转提示页（首页） |
| `404.html` | 与 `index.html` 内容完全相同。旧站的深层链接（如 `/about.html`）在新仓库里不存在，GitHub Pages 会返回 404 页面，也就是这个提示页，因此旧链接同样会显示提示并跳转 |
| `images/logo-mark.png` | ONE LINK 标志（取自旧网站，已缩小到 192×192 以减小体积） |
| `CNAME` | 内容为 `global.one-link.net`，告诉 GitHub Pages 使用这个自定义域名 |
| `.nojekyll` | 空文件，让 GitHub Pages 不做 Jekyll 处理，原样发布所有文件 |
| `robots.txt` | `Disallow: /`，提示搜索引擎不要收录这个跳转站 |
| `old/` | 旧网站完整副本（9 个页面 + css、js、图片），内容未做任何修改 |
| `mapping.txt` | 旧页面与新页面的对照表（仅作说明，不影响网站） |
| `README.md` | 本说明 |

## 跳转规则

1. 按访客浏览器语言选择新站语言版本：
   - 浏览器语言为 zh-CN / zh-Hans / zh-SG → `/zh-cn/`
   - 其他中文（zh-HK、zh-TW、zh 等）→ `/zh-hk/`
   - 其他语言 → `/en/`
2. 按访客访问的旧路径选择新站对应页面（详见 `mapping.txt`）：

   | 旧路径 | 新站页面 |
   | --- | --- |
   | `/`、`/index.html` | `/{lang}/` |
   | `/about.html` | `/{lang}/about/` |
   | `/services.html` | `/{lang}/services/` |
   | `/services-dc-construction.html` | `/{lang}/services/white-space-fit-out/` |
   | `/services-operations.html` | `/{lang}/services/facilities-management/` |
   | `/services-maintenance.html` | `/{lang}/services/it-hardware-maintenance/` |
   | `/services-gpu-delivery.html` | `/{lang}/services/it-ai-deployment/` |
   | `/success-stories.html` | `/{lang}/projects/` |
   | `/contact.html` | `/{lang}/contact/` |
   | 其他路径 | `/{lang}/`（新站首页） |

3. `/old` 和 `/old/` 下的所有地址**不会跳转**。`/old/` 下不存在的地址会显示三语「找不到此頁面」提示，并提供返回旧版首页的按钮。
4. 浏览器禁用 JavaScript 时，页面通过 `<meta refresh>` 在 5 秒后跳到 `https://www.onelinkdcs.com/`，「立即前往」按钮也可直接点击。
5. 页面包含 `<meta name="robots" content="noindex">` 和 `<link rel="canonical" href="https://www.onelinkdcs.com/">`。

注意：GitHub Pages 不能做服务器端 301 跳转，跳转由浏览器中的 JavaScript（或 meta refresh）完成。对访客来说效果一样，但搜索引擎不一定把它当作永久跳转。

## 发布步骤（需 Tom 确认后进行）

1. 在 GitHub 账号 `tomleegz-opcl` 下新建仓库 `global.one-link.net`。
2. 把本文件夹里的**所有内容**（包括 `.nojekyll`）提交到仓库的默认分支（如 `main`）根目录。
3. 仓库 Settings → Pages：Source 选 “Deploy from a branch”，分支选 `main`，目录选 `/ (root)`，保存。
4. 同一页面的 Custom domain 填 `global.one-link.net` 并保存（`CNAME` 文件已包含该域名）。
5. DNS 由 Tom 自己在阿里云修改：把 `global.one-link.net` 的记录改为指向 GitHub Pages（子域名一般用 CNAME 记录指向 `tomleegz-opcl.github.io`）。**修改 DNS 前请确认旧服务器上的网站已另行备份。**
6. DNS 生效、GitHub 完成域名检查后，在 Settings → Pages 勾选 **Enforce HTTPS**。

## 发布后检查

```bash
curl -sI https://global.one-link.net/                 # 200，内容为提示页
curl -sI https://global.one-link.net/about.html       # 404，但内容为提示页（正常）
curl -s  https://global.one-link.net/about.html | grep -c '網站已遷移'   # 应为 1
curl -sI https://global.one-link.net/old/             # 200，旧版首页
curl -sI https://global.one-link.net/old/about.html   # 200
curl -s  https://global.one-link.net/CNAME            # global.one-link.net
```

然后用浏览器分别打开 `https://global.one-link.net/`、`https://global.one-link.net/services-gpu-delivery.html`、`https://global.one-link.net/old/`，确认：提示页显示倒计时并在约 5 秒后跳到新站对应页面；`/old/` 显示旧网站且不会跳转。如果看到旧版本，请按 Ctrl+F5 强制刷新。

## 回退

- 如果只是想恢复旧站：把 DNS 改回原来的服务器（IP 114.199.79.70）即可，旧服务器上的文件没有被改动。
- 另有一份旧站完整备份：`/workspace/global-old-site-backup/` 和 `/workspace/global-old-site-backup.tar.gz`。
