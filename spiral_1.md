---
layout: default
title: "Angle Simulator"
lang: "en"
custom_js: "/assets/js/spiral-main.js"

custom_css: 
    - "/assets/css/spiral-arc-main.css"
    - "/assets/css/alert.css"

---

# Angle Simulator
## See Angles in Motion
### How far does 1,440° really rotate?
Stop imagining angles from numbers alone. Angle Simulator turns any angle into an interactive visual, so you can instantly see the rotation, number of turns, and final position.
From **90° to 1,440° and beyond**, explore angles in a way that's simple, visual, and intuitive.
### Calculate less. See more.

<div class="app-container" id="spiralFrame">
<!--  <h1 id="spiral-head">Angle Simulator</h1> -->

  <div class="svg-wrapper" id='draw-spiral'>
    <div class="container">
        <button id="copy-svg-btn" class="copy-svg-btn">To SVG</button>
        <button id="copy-png-btn" class="copy-png-btn">To PNG</button>
    </div>
  </div>


  <div class="control-panel">
    <div class="control-label" id="control-label">Enter the angle</div>
    <div class="input-container">
      <input type="text" inputmode="numeric" id="anydegree" placeholder="135" maxlength="8">
      <button type="button" id="clear-btn">&times;</button>
    </div>
  </div>
</div>

<script>
var mes = {};
mes["tosvg_success"] = "The SVG code has been copied to the clipboard!";
mes["topng_success"] = "The image has been copied to the clipboard! You can paste it into other apps.";
mes["copy_error"] = "Copy failed:";
mes["svg_notfound"] = "SVG element not found.";
mes["png_error"] = "Conversion to PNG failed.";
</script>

<!--
Welcome to **Angle Simulator**—a free tool that runs right in your web browser.
Simply enter any angle, and Angle Simulator will turn it into a visual illustration, helping you see exactly how the angle rotates.
Whether you're **designing, drawing, engineering, studying mathematics, or just curious about angles**, feel free to explore and discover something new.
-->

<!-- 右上の先頭へ戻るリンク -->
<div class="back-to-top-wrap">
  <a href="#top" class="back-to-top" aria-label="Back to top">
    <span aria-hidden="true">↑</span>
    <span>TOP</span>
  </a>
</div>

---

## What Is Angle Simulator? See Any Angle at a Glance

Here’s a quick overview of **Angle Simulator**.

It’s easy to understand familiar angles such as 90°, 180°, or 360°. But what does **720°, 1,080°, or 1,440°** actually look like? When an angle makes multiple full rotations, it can be surprisingly difficult to imagine the exact amount of rotation from the number alone.

That’s why we created **Angle Simulator**: a simple tool that lets you **see and understand angles instantly** through visual illustrations.

Choose any angle and visualize its rotation intuitively. You can also download the result as an **SVG or PNG image**, making it easy to save for later or use as a visual element in presentations, documents, teaching materials, and designs.

**Angle Simulator runs entirely in your web browser**, so you can use it on a desktop computer, tablet, or smartphone without installing anything.

<!-- 右上の先頭へ戻るリンク -->
<div class="back-to-top-wrap">
  <a href="#top" class="back-to-top" aria-label="Back to top">
    <span aria-hidden="true">↑</span>
    <span>TOP</span>
  </a>
</div>

---

## How to Use Angle Simulator: Save and Reuse Your Illustrations

**Angle Simulator** is easy to use. Follow these simple steps to create an angle illustration and copy it for use in other applications.

1. **Move the lever**
Drag the **lever with the round knob** up, down, left, or right. As you move the lever, the angle changes continuously.

1. Set the desired angle
Adjust the **angle display** until it shows the angle you want.

1. Copy the illustration
Click **Copy SVG** or **Copy PNG** to copy the illustration to your **clipboard** in SVG or PNG format. You can then paste it directly into another application as needed.

1. Enter an angle directly
Type the desired angle into the input field and press **Enter** (or **➔** on a smartphone). The illustration will immediately update to show the new angle.

<!-- 右上の先頭へ戻るリンク -->
<div class="back-to-top-wrap">
  <a href="#top" class="back-to-top" aria-label="Back to top">
    <span aria-hidden="true">↑</span>
    <span>TOP</span>
  </a>
</div>

---

## Editing a Generated Illustration

If you want to customize the illustration, click **Copy SVG** to copy the SVG to your clipboard, then paste it into a tool such as our [**SVG to PNG Converter**](/svg2png_tool.html). You can also edit the SVG source text directly to customize the illustration to your needs.

## Browser Requirements

Angle Simulator runs entirely **on the client side in your web browser**. **JavaScript must be enabled** in your browser for the tool to work properly.


---

## How Angle Simulator Works

So far, we have focused on how to use Angle Simulator. In this section, let's take a closer look at **how the illustrations are created behind the scenes**.

The drawings may look simple, but creating them dynamically requires a few interesting ideas from geometry, graphics, and programming. For example, when you enter a large angle such as 1,440°, the application needs to determine the correct rotation and translate that calculation into the shapes and lines you see on the screen.

To make the process easier to understand, we will take a closer look at **individual parts of the illustration** and explain how each shape is calculated and drawn. Along the way, we will introduce the mathematical concepts and programming techniques used by Angle Simulator, including examples with **Python and JavaScript**.

You don't need to be an experienced programmer to follow the initial explanation. The examples are presented step by step, with the goal of showing **how a mathematical idea can be turned into a visual illustration in a web browser**.

Let's start by looking at one small part of the illustration and see how it is constructed.

<!-- 右上の先頭へ戻るリンク -->
<div class="back-to-top-wrap">
  <a href="#top" class="back-to-top" aria-label="Back to top">
    <span aria-hidden="true">↑</span>
    <span>TOP</span>
  </a>
</div>

---

## A Simple Explanation of the Spiral: Offset Centers for the Upper and Lower Halves

The angle of the spiral generated by this tool corresponds to the **rotation angle** of the **knob and lever** around the center. The lever is fixed at the center, so its position does not move as it rotates.

The generated **spiral**, however, is constructed by connecting an upper semicircle and a lower semicircle. The **upper and lower halves have different radii, and their centers are offset from each other**.

For example, a 290° spiral consists of a **semicircle** connected to an **arc of approximately 110°**, as shown by the solid purple line in the illustration below.

<img src="/assets/res/spiral_arc290.png" width="30%" alt="A 290-degree spiral made from a semicircle and an arc">

The endpoint of the spiral is the **intersection between the lower semicircle, whose center is offset, and the lever, whose center remains fixed**.

In the next part of this series, we will take a closer look at [**how the approximately 110° arc is drawn**](/atanyangle/spiral_2_jp.md). 
The details are covered in the rest of this article, where we will explore the APIs used to draw arcs with Python and JavaScript.

<!-- 右上の先頭へ戻るリンク -->
<div class="back-to-top-wrap">
  <a href="#top" class="back-to-top" aria-label="Back to top">
    <span aria-hidden="true">↑</span>
    <span>TOP</span>
  </a>
</div>

---

## Different Ways to Draw an Arc: matplotlib, SymPy, drawsvg, and JavaScript

In this section, we compare how to draw an **arc** using four different environments: the Python libraries **matplotlib, SymPy**, and **drawsvg**, as well as **JavaScript**.

Although the goal is the same—to draw an arc—the way you specify the arc is different in each environment. Understanding these differences is useful when developing applications efficiently and choosing the appropriate approach for each task.




| Environment | 	Code | 	How it works | 	Key difference |
| ---- | ---- |---- |---- |
| **matplotlib** | 	**matplotlib.patches.Arc((X, Y),<br> 2R, 2R, theta1=t1, theta2=t2)**	 | Specify the **center** **`(X, Y)`**, the **radius** **`R`**, and the **start and end angles** **`t1`** **and** **`t2`**. | 	The arc is defined by its **start angle** **`t1`** and **end angle** **`t2`**. |
| **SymPy** | 	No dedicated arc-drawing function.<br> The **sympy.plotting** module can be used to plot the equation of a circle.	 | First, use the **equations of a circle and a line** to calculate their **intersection points algebraically**. Then restrict the plotted circle to the desired range between the intersection points to create an arc.	 | Algebraic expressions can be used to calculate the **coordinate values** from a desired radius and angle. |
| **drawsvg** | **drawsvg.Path()<br>.M(x, y)<br>.A(r, r, 0, 0, 0, ex, ey)**	 | Create a **Path** object, use **`M()`** to move to the **starting point** **`(x, y)`**, and then use **`A()`** to draw an arc with radius **`r`** to the **endpoint** **`(ex, ey)`**.	 | The **start and end points are supplied directly as coordinates**. |
| **JavaScript** | 	**document.createElementNS(<br>"http://www.w3.org/2000/svg", "path")<br>.setAttribute("d", \`M ${x} ${y} A ${r} ${r} 0 0 0 ${ex}, ${ey}\`);** | Create an SVG **Path** element in the SVG namespace, construct a command string that moves to the **starting point** **`(x, y)`** and draws an arc with radius **`r`** to the **endpoint** **`(ex, ey)`**, and then assign the string to the Path element's **`d`** attribute.	 | The **start and end coordinates must be embedded in an SVG command string**. |

<!-- 右上の先頭へ戻るリンク -->
<div class="back-to-top-wrap">
  <a href="#top" class="back-to-top" aria-label="Back to top">
    <span aria-hidden="true">↑</span>
    <span>TOP</span>
  </a>
</div>


## The Main Difference

The most important difference is **how each API describes an arc**.

With **matplotlib**, you can specify an arc directly using its center, radius, start angle, and end angle. With **drawsvg** and JavaScript's SVG API, an arc is described using its **start point, radius, and endpoint**. **SymPy** takes a different approach: rather than providing a dedicated arc primitive, it can use mathematical equations and plotting ranges to represent the desired portion of a circle.

This difference becomes particularly important when implementing Angle Simulator. The angle used by the application is naturally expressed as an **angle value**, while some drawing APIs require the corresponding **coordinates of the arc's endpoints**. Converting between these representations is an important part of the drawing process.

<!-- 右上の先頭へ戻るリンク -->
<div class="back-to-top-wrap">
  <a href="#top" class="back-to-top" aria-label="Back to top">
    <span aria-hidden="true">↑</span>
    <span>TOP</span>
  </a>
</div>

---

## **matplotlib**

Here is an example of how to draw an **arc** using **matplotlib**.

The example draws a 135° arc from a circle centered at **`(0, 0)`**, with a width and height of **`100`**. The arc starts at **`0°`** and ends at **`135°`**.

```python
import matplotlib.pyplot as plt
import matplotlib.patches as patches

fig, ax = plt.subplots(figsize=(5, 5))
ax.axis([-110, 110, -110, 110])
arc = patches.Arc( (0,0), 100,100, theta1=0, theta2=135)
ax.add_patch(arc)
```
The resulting image looks like this:
<img src="/assets/res/simple_matplotlib.png" width="30%">

<!-- 右上の先頭へ戻るリンク -->
<div class="back-to-top-wrap">
  <a href="#top" class="back-to-top" aria-label="Back to top">
    <span aria-hidden="true">↑</span>
    <span>TOP</span>
  </a>
</div>

---

## drawsvg

Here is an example of how to draw a **135° arc** using **drawsvg**.

In this example, the rightmost point, **`(r, 0)`**, is used as the starting point, and the endpoint is calculated from the angle. The endpoint coordinates can be calculated using the trigonometric functions provided by Python's **`math`** library:

`(r * math.cos(math.radians(t)), -r * math.sin(math.radians(t)))`

The negative sign before the y-coordinate is necessary because, in SVG, the **y-axis increases downward**, unlike the usual Cartesian coordinate system.


```python
#!pip install drawsvg
import math #sin, cos, radians関数 を使うため
import drawsvg as draw

p = draw.Path(stroke='black', fill='None')
r = 100 #半径
t = 135 #角度
p.M(r, 0) \
 .A(r,r,0,0,0, r * math.cos(math.radians(t)), -r * math.sin(math.radians(t)))
w = 220 # SVG画像の幅
h = 220 # SVG画像の高さ
svg = draw.Drawing(w,  h, origin = 'center')
svg.append(p)
display(svg)
```
The resulting image looks like this:
<img src="/assets/res/simple_javascript.png" width="30%">

<!-- 右上の先頭へ戻るリンク -->
<div class="back-to-top-wrap">
  <a href="#top" class="back-to-top" aria-label="Back to top">
    <span aria-hidden="true">↑</span>
    <span>TOP</span>
  </a>
</div>

---

## JavaScript

The same 135° **arc** can also be drawn using **JavaScript**.

As with the drawsvg example, the rightmost point, **(r, 0)**, is used as the starting point, and the endpoint is calculated from the angle.

JavaScript provides the **Math** object for trigonometric calculations, so the endpoint can be calculated as follows:

`(r * Math.cos(t / 180 * Math.PI), -r * Math.sin(t / 180 * Math.PI))`

Again, the negative sign before the y-coordinate is needed because the **SVG y-axis increases downward**.

The following example creates an SVG **<path>** element and uses an SVG arc command to draw the arc.

```HTML
<body>
  <div id="svg-arc"></div>
  <script type="text/javascript">
    const SVG_NS = "http://www.w3.org/2000/svg";
    const p = document.createElementNS(SVG_NS, "path");
    p.setAttribute("stroke", "black");
    p.setAttribute("fill", "none");
    
    r = 100;//半径
    t = 135;//角度
    p.setAttribute("d", `M${r} ${0} A${r} ${r} 0 0 0 \
        ${r*Math.cos(t/180*Math.PI)}, \
        ${-r*Math.sin(t/180*Math.PI)}`);
    const svgElement = document.createElementNS(SVG_NS, "svg");
    svgElement.setAttribute("width", "220");
    svgElement.setAttribute("height", "220");
    svgElement.setAttribute("viewBox", "-110.0 -110.0 220 220");
    svgElement.appendChild(p);   // path を svg の中に入れる

    const svgWrapper = document.getElementById("svg-arc");
    svgWrapper.appendChild(svgElement); // svg を div の中に入れる
  </script>
</body>
```
When this HTML source is opened in a web browser, the result looks like this:
<img src="/assets/res/simple_javascript.png" width="30%">


These examples show how the same geometric idea can be expressed differently depending on the drawing environment. **matplotlib** lets us work directly with angles, while **drawsvg** and **JavaScript/SVG** require us to work with the coordinates of the starting and ending points.

With the basic arc-drawing techniques established, we can now look at how these pieces were combined to develop **Angle Simulator**.

<!-- 右上の先頭へ戻るリンク -->
<div class="back-to-top-wrap">
  <a href="#top" class="back-to-top" aria-label="Back to top">
    <span aria-hidden="true">↑</span>
    <span>TOP</span>
  </a>
</div>

---


## Development Method 1: Designing SVGs with Python's drawsvg

To create high-quality SVGs, iterative prototyping is key to finding the most effective visual approach. Python’s drawsvg library was invaluable for this process. Additionally, using SymPy for algebraic calculations made it easy to compute the precise coordinates needed for drawing arcs.




## Development Method 2: Dynamically Generating SVGs with JavaScript

This tool dynamically generates SVGs using JavaScript and renders them on-screen as illustrations. When users adjust the angle, the SVG updates in real time to reflect the change.

As noted earlier, rendering SVGs with JavaScript involves creating elements within the HTML DOM, updating their attributes, and appending child nodes like <path>. Attribute updates rely on string manipulation, while adding or modifying nodes requires direct DOM operations.

To keep the workflow efficient, we only wrote the JavaScript implementation after fully finalizing the tool's design.

<!-- 右上の先頭へ戻るリンク -->
<div class="back-to-top-wrap">
  <a href="#top" class="back-to-top" aria-label="Back to top">
    <span aria-hidden="true">↑</span>
    <span>TOP</span>
  </a>
</div>

---

## Development Workflow for **Angle Simulator**

The development of this tool followed four main steps:

1. Designing with **Matplotlib**
I started by using **Matplotlib** to draft the initial shapes and experiment with the visual design.

2. Deriving Formulas with **SymPy**
Once the design was clear, I used **SymPy** to establish the core mathematical equations and model the geometric relationships. I then converted these equations into **Python functions**.

3. Prototyping **SVGs with drawsvg**
Next, I generated **SVGs using drawsvg**. This allowed me to visually verify the dynamic output and fine-tune parameter values in **Python** before moving implementation to the browser.

4. Porting to **JavaScript** for the Web
Once the geometry and SVG structure were working as intended, I translated the logic into **JavaScript** to build the final interactive web tool.

For a deeper dive into how I combined **Matplotlib**, **SymPy**, and **drawsvg** for **SVG** generation, check out my companion article [here](spiral_2_en.md).

<!-- 右上の先頭へ戻るリンク -->
<div class="back-to-top-wrap">
  <a href="#top" class="back-to-top" aria-label="Back to top">
    <span aria-hidden="true">↑</span>
    <span>TOP</span>
  </a>
</div>
---

## Frequently Asked Questions (FAQ)

### Q1: Is this angle simulator completely free to use?
**A:** _Yes, it is 100% free with no feature limits, hidden costs, or sign-up required. Feel free to use it as much as you like!_

### Q2: Is my data safe and private?
**A:** _Absolutely. All calculations and graphics processing happen entirely in your browser (client-side). Your data is never sent to or stored on any external servers._

### Q3: Does it work on mobile devices?
**A:** _Yes! The tool is fully responsive and optimized for smartphones, tablets, and desktops. As long as you have a modern web browser, you’re good to go._

### Q4: How can I report a bug or request a feature?
**A:** _We’d love to hear your feedback! If you find any issues or have ideas for new features, please reach out through our Contact Us page._

<!-- 右上の先頭へ戻るリンク -->
<div class="back-to-top-wrap">
  <a href="#top" class="back-to-top" aria-label="Back to top">
    <span aria-hidden="true">↑</span>
    <span>TOP</span>
  </a>
</div>

---
## Conclusion & Related Tools

This article covered **Angle Simulator** development process, with a focus on SVG rendering. This approach works well for building lightweight mathematical or graphical web apps.
Additional technical details are available in the related articles below. More tools will be added over time!

- [Interactive Angle Visualizer](/anglegen_4)
- [Angle Simulator](/spiral_1)
- [SVG to PNG Converter](/svg2png_tool)
- [Angle Simulator: A Follow-Up — Intersection Calculations with SymPy](/spiral_2)
- [Regular Polygon Generator](/regularPolygon)
- [Compass Rose Navigator](/compass_rose_1)
