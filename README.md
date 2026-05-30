# 海龟汤馆

一个海龟汤互动网站。玩家可以搜索不同类型的汤面，选择谜题后开始提问；如果启动了 AI 后端，会由 AI 主持人根据汤底回答和判断，否则后端会使用本地规则主持人兜底。

## 功能

- 按汤名、标签、难度和汤面预览搜索
- 支持分类筛选：新手、重推理、猎奇、脑洞大开、温情等
- 支持分类页内搜索、难度筛选、排序、只看收藏
- 支持今日推荐、本类随机、全站随机
- 支持本地收藏和最近游玩记录
- 列表页只展示汤名、标签和汤面预览
- 进入谜题后展示完整汤面，隐藏汤底
- 支持 AI 主持人和本地规则主持人双模式
- 主持人只回答三种内容：
  - 是
  - 不是
  - 是或不是
- 根据关键事实计算推理进度
- 接近真相后解锁“输入完整故事”
- 提交完整故事后，只提示错误或缺漏数量，不指出具体位置
- 胜利后展示汤底
- 放弃时可以主动查看汤底
- 汤底和关键事实已移动到后端私有文件，前端只拿公开题面

## 本地运行

现在推荐始终用 Node 后端启动。这样前端拿不到汤底，AI/规则主持人也都能工作。

如果是第一次配置，可以参考 `.env.example`。不要把自己的 `.env` 或真实 API Key 上传到 GitHub。

PowerShell：

```powershell
cd C:\Users\t2332\Documents\Codex\2026-05-29\ai-github\turtle-soup-host
$env:OPENAI_API_KEY="你的 OpenAI API Key"
npm start
```

然后打开：

```text
http://127.0.0.1:5190
```

如果本机已有旧服务器占用 `127.0.0.1:5190`，可以打开：

```text
http://localhost:5190
```

可选：切换模型。

```powershell
$env:OPENAI_MODEL="gpt-5.2"
```

如果没有配置 `OPENAI_API_KEY`，网页仍然能打开，但会自动使用本地规则主持人。

## 项目结构

```text
index.html          前端页面
styles.css          页面样式
script.js           前端交互，不包含完整汤底
config.js           前端后端地址配置
server.mjs          Node 后端和 OpenAI 调用
puzzles-data.mjs    私有题库，包含汤底和关键事实，不会被服务器静态公开
```

## 发布到 GitHub Pages

GitHub Pages 只能托管前端静态页面，不能运行 `server.mjs`，也不能安全保存 API Key。完整 AI 版需要：

1. 前端上传到 GitHub Pages
2. 后端 `server.mjs` 和 `puzzles-data.mjs` 部署到 Render、Railway、Vercel、Fly.io 等平台
3. 在后端平台配置环境变量：

```text
OPENAI_API_KEY=你的 OpenAI API Key
OPENAI_MODEL=gpt-5.2
```

4. 把 `config.js` 改成你的后端地址：

```js
window.TURTLE_SOUP_API_BASE = "https://your-backend.example.com";
```

前端 GitHub Pages 设置：

```text
Settings -> Pages -> Deploy from a branch -> main -> / root
```

发布后网址会类似：

```text
https://YOUR_USERNAME.github.io/YOUR_REPOSITORY_NAME/
```

## 说明

当前版本已经把完整汤底和关键事实移动到后端。前端公开接口只返回汤名、分类、预览、完整汤面和必要的进度数量；真正的汤底只在胜利或主动放弃时由后端返回。
