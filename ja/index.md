---
layout: default
title: "正多角形ジェネレーター"
lang: "ja"
# 必要に応じて日本語版固有のスタイルやスクリプトを指定
custom_css: "/assets/css/polygon-tool.css"
custom_js: "/assets/js/polygon-generator.js"
---

permalink: /ja/

# 正多角形ジェネレーター

正多角形の描画、頂点数に応じた各種公式の計算、SVGコードのコピーやエクスポートがブラウザ上で手軽に行えるインタラクティブツールです。

<div class="polygon-tool-container">
  <!-- ツールのUI描画エリア -->
  <div class="control-panel">
    <label for="sides-input">頂点数 (3 〜 20):</label>
    <input type="number" id="sides-input" min="3" max="20" value="5">
  </div>
  
  <div class="canvas-output-area">
    <svg id="polygon-svg" viewBox="0 0 400 400" width="100%" height="100%"></svg>
  </div>
</div>

## 主な機能と計算公式

* **リアルタイム生成:** 頂点数を変更すると、内角や中心角、外角が瞬時に再計算されます。
* **簡単エクスポート:** 生成した多角形のSVGコードをワンクリックでコピーできます。

| 項目 | 公式 / 説明 |
| :--- | :--- |
| **内角** | $\frac{(n - 2) \times 180^\circ}{n}$ |
| **中心角** | $\frac{360^\circ}{n}$ |

---
[English Version (英語版に戻る)](/)