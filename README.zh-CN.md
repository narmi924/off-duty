# Off Duty

[English](README.md) / 简体中文

[57 件能放进 GitHub README 的交互作品](https://narmi924.github.io/off-duty/)，每件只需一个 Mermaid 代码块。

<p>
  <a href="https://narmi924.github.io/off-duty/#mine"><picture><source media="(prefers-reduced-motion: reduce)" srcset="images/mine.png"><img src="images/mine.svg" width="32%" alt="鼠标归我。拼成 MINE 的光标散开，露出一只小老鼠。"></picture></a>
  <a href="https://narmi924.github.io/off-duty/#borrowed-light"><picture><source media="(prefers-reduced-motion: reduce)" srcset="images/borrowed-light.png"><img src="images/borrowed-light.svg" width="32%" alt="借一天光。群山间日落，流星掠过湖面上空，天又亮了。"></picture></a>
  <a href="https://narmi924.github.io/off-duty/#sequins"><picture><source media="(prefers-reduced-motion: reduce)" srcset="images/sequins.png"><img src="images/sequins.svg" width="32%" alt="亮片。亮片逐个翻到黑面，写出 hi，再依次翻回。"></picture></a>
</p>

打开一件作品，点 **源码 → 复制 Markdown**，粘贴到 `README.md`。建议用鼠标或触控板。玩[《鼠标归我》](https://narmi924.github.io/off-duty/#mine)时，被围住了就按住鼠标。

## 原理

GitHub 把 Mermaid 图渲染成 SVG。图里一个节点的 HTML 标签就是画布。把画布分成小块，图中的 CSS 就能用 `:hover` 和 `:active` 响应鼠标经过和按下。

[《环湖散步》](https://narmi924.github.io/off-duty/#lake)把画面分成 192 个竖条，对应影片的 192 帧。鼠标移到第 75 条时，CSS 显示第 3 张拼图第 2 行第 3 格。

[![光标横移时，8 列 4 行的拼图中相应的一格亮起，右侧显示对应的影片画面。](images/lake.svg)](works/lake.md)

[湖景代码块](works/lake.md)会加载我的影片并链接到[个人网站](https://imranjan.cn)。其余 56 件的素材都在代码块里。

## 本地预览

在仓库目录运行 `python -m http.server 8000`，打开 [localhost:8000](http://localhost:8000)。展厅使用 [Mermaid 12.3.0](vendor/LICENSE)。GitHub 的渲染方式可能变化，手机 App 里可能会显示源码。

代码和 Markdown 代码块采用 [MIT 许可](LICENSE)。链接中的影片及其截图除外。
