# 云端之城 · The City Above the Clouds

用[同一份英文提示词](PROMPT.md)对比五个版本生成的实时 3D 城市。点击预览图即可进入对应的作品，建议使用支持 WebGL 2 的浏览器。

**[查看五模型横评与排名](https://lakenyao.github.io/cloud-city-3d-benchmark/review/)** · 12 项评分、6 组视角对照、30 张实测截图和帧率数据

| GPT 6.3 Astra High | Gemini 4 Helium High | Gemini 4 Neon High | Claude Opus 5.5 High | DeepSeek V4.1 Flash 1214 |
| :---: | :---: | :---: | :---: | :---: |
| [![AERIS 全景](previews/codex.jpg)](https://lakenyao.github.io/cloud-city-3d-benchmark/) | [![Aurelia 全景](previews/helium.jpg)](https://lakenyao.github.io/cloud-city-3d-benchmark/helium/) | [![Aethelgard 全景](previews/neon.jpg)](https://lakenyao.github.io/cloud-city-3d-benchmark/neon/) | [![云上之城全景](previews/claude.jpg)](https://lakenyao.github.io/cloud-city-3d-benchmark/claude/) | [![DeepSeek 版 Aurelia 全景](previews/deepseek.jpg)](https://lakenyao.github.io/cloud-city-3d-benchmark/deepseek/) |
| **AERIS** | **Aurelia** | **Aethelgard** | **云上之城** | **Aurelia** |
| [在线体验](https://lakenyao.github.io/cloud-city-3d-benchmark/) · [源码与操作指南](models/codex/) | [在线体验](https://lakenyao.github.io/cloud-city-3d-benchmark/helium/) · [源码与操作指南](models/gemini-4-helium-high/) | [在线体验](https://lakenyao.github.io/cloud-city-3d-benchmark/neon/) · [源码与操作指南](models/gemini-4-neon-high/) | [在线体验](https://lakenyao.github.io/cloud-city-3d-benchmark/claude/) · [源码与操作指南](models/claude-opus-5-5-high/) | [在线体验](https://lakenyao.github.io/cloud-city-3d-benchmark/deepseek/) · [源码与操作指南](models/deepseek-v4-1-flash-1214/) |

## 怎么比较

1. 在同一台设备上分别打开五个版本，保持窗口大小一致。先看全景中的城市轮廓、建筑层次和光照。
2. 拉近到钟楼或街道，观察模型细节、材质和遮挡，再转到浮岛底部，观察齿轮与连杆的运动。
3. 试试自动巡游、昼夜变化和引擎分解，比较镜头过渡、操作反馈和流畅度。具体按键见各版本的操作指南。

## 仓库结构

| 目录或文件 | 内容 |
| --- | --- |
| [PROMPT.md](PROMPT.md) | 英文评测提示词原文，可复制给其他模型 |
| [models/](models/) | 按模型和版本分组的源码、依赖配置、启动脚本和操作指南 |
| [previews/](previews/) | 五个版本的浏览器实拍截图 |
| [docs/](docs/) | GitHub Pages 发布目录，根页面对应 GPT 6.3 Astra High，Claude、DeepSeek 和两个 Gemini 版本分别使用独立子目录 |

## 更新在线版本

在对应的模型目录中操作。提交源码时一并提交对应的发布文件，GitHub Pages 会从 `main` 分支的 `docs/` 发布。

| 版本 | 操作 | 发布位置 |
| --- | --- | --- |
| [GPT 6.3 Astra High](models/codex/) | 依次运行 `npm install`、`npm test` 和 `npm run build`，构建脚本直接写入目标文件 | [docs/index.html](docs/index.html) |
| [Gemini 4 Helium High](models/gemini-4-helium-high/) | 将 `index.html`、`styles.css`、`src/`、`vendor/` 和 `THREE-LICENSE.txt` 原样同步到发布目录 | [docs/helium/](docs/helium/) |
| [Gemini 4 Neon High](models/gemini-4-neon-high/) | 运行 `npm ci` 和 `npm run build`，将 `dist/` 内的文件及项目的 `THREE-LICENSE.txt` 同步到发布目录 | [docs/neon/](docs/neon/) |
| [Claude Opus 5.5 High](models/claude-opus-5-5-high/) | 依次运行 `npm ci`、`npm test` 和 `npm run build`，将 `dist/` 内的文件及项目的 `THREE-LICENSE.txt` 同步到发布目录 | [docs/claude/](docs/claude/) |
| [DeepSeek V4.1 Flash 1214](models/deepseek-v4-1-flash-1214/) | 运行 `npm ci` 和 `npm run build`，将 `dist/` 内的文件同步到发布目录 | [docs/deepseek/](docs/deepseek/) |
