---
layout: default
title: "Interactive Regular Polygon Generator"
lang: "en"
# このページだけで使う固有のスタイルやスクリプトを指定
custom_css: "/assets/css/polygon-tool.css"
custom_js: "/assets/js/polygon-generator.js"
---


# Regular Polygon Generator

permalink: /

Welcome to the interactive tool for generating, calculating, and exporting regular polygons. 

<div class="polygon-tool-container">
  <!-- ここにツールのUIやキャンバスが描画されます -->
  <div class="control-panel">
    <label for="sides-input">Number of Sides (3 - 20):</label>
    <input type="number" id="sides-input" min="3" max="20" value="5">
  </div>
  
  <div class="canvas-output-area">
    <!-- ツール用のプレビュー表示エリア -->
    <svg id="polygon-svg" viewBox="0 0 400 400" width="100%" height="100%"></svg>
  </div>
</div>

## Features & Formulas

* **Instant Generation:** Modify the number of sides to instantly recalculate interior angles, side lengths, and circumradius.
* **Export Options:** Easily copy the generated SVG code or export high-resolution PNG images for your projects.

| Metric | Formula / Description |
| :--- | :--- |
| **Interior Angle** | $\frac{(n - 2) \times 180^\circ}{n}$ |
| **Central Angle** | $\frac{360^\circ}{n}$ |

---
[Switch to Japanese Version (日本語版)](/ja/)
