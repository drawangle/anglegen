---
layout: default
title: "Regular Polygon & Angle Generator | Interactive Geometry Tool"
_permalink: /
lang: "en"
custom_css: "/assets/css/polygon-tool.css"
custom_js: "/assets/js/polygon-generator.js"
---

# Regular Polygon & Angle Generator

Welcome to the **Interactive Regular Polygon Generator**, a web-based tool designed for designers, educators, and students. Instantly generate, customize, and export precise geometric shapes and specific angles (such as 135-degree angles for octagons) for your projects and studies.

---

## 🛠️ Interactive Tool

<div class="polygon-tool-container">
  <!-- ここにJavaScriptで動作するツール本体（キャンバスやコントロールパネル）が描画されます -->
  <div id="polygon-app">
    <noscript>Please enable JavaScript to use this interactive polygon generator tool.</noscript>
  </div>
</div>

<div class="tool-actions" style="margin-top: 15px; text-align: center;">
  <button id="download-svg-btn" class="btn">Download SVG</button>
  <button id="copy-code-btn" class="btn">Copy SVG Code</button>
</div>

---

## 📐 Mathematical Background & Formulas

Understanding the geometry behind regular polygons helps in both digital design and academic learning. For any regular polygon with $n$ sides:

* **Interior Angle Formula:**
  $$\text{Interior Angle} = \frac{(n - 2) \times 180^\circ}{n}$$
  
* **Exterior Angle Formula:**
  $$\text{Exterior Angle} = \frac{360^\circ}{n}$$

For example, a **Regular Octagon** ($n = 8$) has an interior angle of:
$$\frac{(8 - 2) \times 180^\circ}{8} = \frac{6 \times 180^\circ}{8} = 135^\circ$$

---

## 📊 Regular Polygons Reference Table

| Polygon Name | Sides ($n$) | Interior Angle | Exterior Angle | Common Use / Notes |
| :--- | :---: | :---: | :---: | :--- |
| **Equilateral Triangle** | 3 | $60^\circ$ | $120^\circ$ | Tessellations, triangular grids |
| **Square** | 4 | $90^\circ$ | $90^\circ$ | Standard UI layouts, boxes |
| **Regular Pentagon** | 5 | $108^\circ$ | $72^\circ$ | Star geometries, badges |
| **Regular Hexagon** | 6 | $120^\circ$ | $60^\circ$ | Honeycomb patterns, tiles |
| **Regular Octagon** | 8 | **$135^\circ$** | $45^\circ$ | Stop signs, geometric logos |

---

## 💡 Who Is This Tool For?

1. **For Designers & Creators:** Quickly obtain clean vector shapes and precise angles without opening heavy CAD or design software. Use the SVG export for web design, vector art, and UI wireframing.
2. **For Students & Teachers:** Visualize polygon properties instantly. Use the reference tables and formulas to check homework or explain geometric theorems in the classroom.

---
[日本語の解説・ツールページはこちら (/ja/)](/ja/)