# Off Duty

English / [简体中文](README.zh-CN.md)

[57 interactive pieces for GitHub READMEs](https://narmi924.github.io/off-duty/). Each fits in one Mermaid block.

<p>
  <a href="https://narmi924.github.io/off-duty/#mine"><picture><source media="(prefers-reduced-motion: reduce)" srcset="images/mine.png"><img src="images/mine.svg" width="32%" alt="Mine. The pointers in MINE scatter to reveal a mouse."></picture></a>
  <a href="https://narmi924.github.io/off-duty/#borrowed-light"><picture><source media="(prefers-reduced-motion: reduce)" srcset="images/borrowed-light.png"><img src="images/borrowed-light.svg" width="32%" alt="Borrowed light. The sun sets over a mountain lake. Meteors cross the sky before dawn."></picture></a>
  <a href="https://narmi924.github.io/off-duty/#sequins"><picture><source media="(prefers-reduced-motion: reduce)" srcset="images/sequins.png"><img src="images/sequins.svg" width="32%" alt="Sequins. The sequins flip to spell hi, then turn back in the same order."></picture></a>
</p>

Open a piece, choose **Source → Copy Markdown**, and paste it into `README.md`. Try a mouse or trackpad. On [Mine.](https://narmi924.github.io/off-duty/#mine), hold the mouse button down when the cursors catch you.

## How it works

GitHub renders a Mermaid diagram as SVG. Inside it, an HTML label gives the drawing a surface. The diagram’s CSS responds to `:hover` and `:active` on small regions of that surface.

In [A walk around the lake](https://narmi924.github.io/off-duty/#lake), 192 vertical strips map to 192 frames. Hover over strip 75 and CSS shows the third tile in the second row of sheet 3.

[![A pointer moves across the strips. The selected tile on an 8 by 4 sprite sheet changes, revealing the corresponding film frame.](images/lake.svg)](works/lake.md)

The [lake block](works/lake.md) loads my film and links to [my site](https://imranjan.cn). The other 56 pieces are self-contained.

## Local preview

Run `python -m http.server 8000` in this directory and open [localhost:8000](http://localhost:8000). The gallery uses [Mermaid 12.3.0](vendor/LICENSE). GitHub’s renderer can change, and the mobile app may show the source.

[MIT](LICENSE) covers the code and Markdown blocks. The linked film and its stills are excluded.
