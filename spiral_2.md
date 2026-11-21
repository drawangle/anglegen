---
title: "Angle Simulator: A Follow-Up"
---

[ホーム](../index.html) | [概要](../about.html) | [プライバシーポリシー](../privacy.html) | [お問い合わせ](../contact.html)

---
# Angle Simulator: A Follow-Up — Intersection Calculations with SymPy

## Inside the Implementation

### Drawing the End of the Arc

Welcome back to **Angle Simulator**.
In this follow-up article, we'll take a closer look at how the [**Angle Simulator**](spiral_1_jp.md) is implemented to draw a 290° spiral. We'll explore the calculations behind it and see how they come together in the **JavaScript** drawing code.
[<img src="/atanyangle/angle_sim_tool-en.png">](spiral_1_jp.md)
Let's get started.

---

## The 290° Spiral: Exactly calculating the blue terminal point

The spiral drawn by this tool is constructed from a sequence of connected semicircles. The **upper** and **lower** halves form concentric arcs, but their **centers are offset** from each other. In contrast, the round knob and lever remain fixed at a single center point—they **do not shift**. The **angle** of the spiral corresponds to the **rotation angle** of the lever around that fixed center.

A 290° spiral consists of a semicircle followed by an additional ~**110° arc**, as shown by the purple solid line in the illustration below:

<img src="/atanyangle/spiral_arc290.png" width="50%">

The terminal point of this spiral is the **intersection** between the lower semicircle—whose center is offset—and the lever, whose center remains fixed.
This section explains how the tool computes and renders that intersection point, as well as the ~**110° arc** that forms the final portion of the spiral.
The focus of this article is the **exact calculation** of the **blue terminal point** shown in the figure.

For general arc‑rendering techniques, you may also refer to [top article](spiral_1_jp.md) that covers common approaches in more detail.

---

## Development Workflow: Designing in Python, Then Porting to JavaScript

SVG provides a powerful way to describe scalable vector graphics, supporting complex shapes and rich color expressions. In this project, Python was used to repeatedly generate SVG output and refine the design until it reached a stable, visually effective form.

The **Angle Simulator** was developed through the following steps:

- Use **matplotlib** to accurately plot lines, circles, and other geometric elements, determining their positions and sizes.

- Use **Sympy** to define equations symbolically and derive algebraic expressions needed for numerical coordinate calculations.

- Use **drawsvg**, a Python library for quickly generating SVG code, to iterate the design by repeatedly producing and reviewing SVG output.

- Implement the finalized SVG‑generation logic in **JavaScript** and integrate it into the web application.

From here, we will walk through how the **terminal portion** of the spiral—composed of a **semicircle and an arc**—is computed and rendered in the final implementation.

---

## Step 1: Deriving the Required Equations with Sympy

**Sympy** is a Python library that allows you to write mathematical expressions, construct **equations**, and solve them symbolically.
In this project, we use **Sympy** to derive the **coordinates of the intersection** between the lever (represented as a **line**) and the **arc** (a portion of a **semicircle**). Once the symbolic expressions are obtained, we later substitute actual numeric values to compute the final coordinates.

We derive the intersection algebraically, but you do **not need to follow** every symbolic step. The important part is that the final expression can be evaluated numerically in JavaScript.

Before starting the algebraic derivation, we visualize the equations using the **matplotlib** library. **Sympy** also supports plotting, but that approach is something we plan to explore separately.

## 1. Plotting with matplotlib

The upper half of the spiral consists of **concentric semicircles** centered at the **origin**.
The lower half also consists of concentric semicircles, but their **center is shifted** horizontally. By adjusting this offset, the upper and lower semicircles connect smoothly to form the spiral.

The lever, represented as a **straight line**, always passes through the origin because it indicates the **rotation angle**. However, the **lower semicircle** does **not** pass through the origin due to its shifted center. Plotting these elements helps verify the geometry before deriving equations.

The following Python code plots a spiral whose semicircle **radii** increase from **100** in **steps of 10**:

```python
import matplotlib.pyplot as plt
import math
import matplotlib.patches as patches

fig = plt.figure(figsize=(8,8))
ax = fig.add_subplot(1, 1, 1)
ax.set_xlim(-140, 140)
ax.set_ylim(-140, 140)
ax.set_aspect('equal')
ax.grid()

radius = 100

#円を描く
mp_circle = plt.Circle(po, float(radius), fill=False, edgecolor='black')
ax.add_patch(mp_circle)
#半円を描く
arc = patches.Arc( (0,0), 200, 200, theta1=0, theta2=180, edgecolor="black", linestyle="--", linewidth=6)
ax.add_patch(arc)

# radius + 20の円を描く
mp_circle_20 = plt.Circle((0,0), float(radius + 20), fill=False ,edgecolor='green')
ax.add_patch(mp_circle_20)
# radius + 20の半円を描く
arc = patches.Arc((0,0), 240, 240, theta1=0, theta2=180, edgecolor='green', linestyle="--", linewidth=6)
ax.add_patch(arc)

# 中心を10,0 にして radius + 10 の半円を描く
arc = patches.Arc( (10,0), 220, 220, theta1=180, theta2=360, edgecolor="#E65100", linestyle="--", linewidth=6)
ax.add_patch(arc)

# 直線を描く
poly = patches.Polygon([  
    [radius + 30, 0],[-radius - 30, 0]
], closed=False, edgecolor='black', linewidth=1, fill=None)
ax.add_patch(poly)

# 回転角を決める
degree = 290
radcos = math.cos(degree/180*math.pi)
radsin = math.sin(degree/180*math.pi)

# 回転角始まりと終わりを示す直線を描く
poly = patches.Polygon([
    [radius + 30, 0],[ 0, 0], [(radius + 30)*radcos, (radius + 30)*radsin]
], closed=False, edgecolor='#E65100', linewidth=2, fill=None)
ax.add_patch(poly)
# ずれた中心点(10,0) を通る 縦軸を描く
poly = patches.Polygon([
    [10, radius + 30],[10, -radius - 30]
], closed=False,  edgecolor='black', linewidth=0.5, fill=None)
ax.add_patch(poly)

# 点を描く
ax.add_patch(plt.Circle([0,0], 2, facecolor='black', linewidth=0)) # 中心
ax.add_patch(plt.Circle([10,0], 2, facecolor='red', linewidth=0)) # ずれた中心
# 文字を描く
ax.plot(-5, 8, marker='$O$', markersize=12, c='black') # 中心
ax.plot(17, 8, marker='$p2$', markersize=16, c='red') # ずれた中心

#
# これから求める交点を図示する。
#
# この点を計算で求める。ここでは仮の座標でプロットしている
ax.add_patch(plt.Circle([39,-106], 2, facecolor='blue', linewidth=0))
ax.plot(44, -98, marker='$q2$', markersize=16, c='blue') 
ax.text(30, -130, '290°',fontsize=18, c='black')

```
<!--
![png](/jupyter/spiral_arc_002_files/spiral_arc_002_1_1.png)
-->
<img src="/atanyangle/spiral_arc_002_1_1.png" width="80%">

In this diagram, the dotted curve represents a **one‑and‑a‑half‑turn spiral**, and the lever is set to **290°**.
The **intersection between the lever and the semicircle** is labeled **`q2`**, and **our goal** is to compute the exact coordinates of this point.
The shifted center of the lower semicircle is **`p2`**, located at **`(10, 0)`**.




## 2. Constructing the Circle and Line Equations in Sympy and Solving for Their Intersection

To compute the intersection between the lever and the lower semicircle, we first define the necessary symbolic variables and equations in **Sympy**:

- Define the variable `alpha` to represent the lever’s rotation angle **α°**.
- Define `line_alpha`, the line passing through the origin **(0, 0)** at angle α.
- Define `p2` as the x‑coordinate of the **shifted center** of the lower semicircle, and `r2` as its **radius**.
- Construct the circle `c10` with center `(p2, 0)` and radius `r2`, which corresponds to the lower semicircle.
- Compute the intersection points between `line_alpha` and `c10`, stored as **`c10_alpha_intersections`**.
- Verify that Sympy successfully derives the symbolic algebraic expressions for the intersection coordinates.

```python
from sympy.geometry import Point, Circle, Triangle, Segment, Line,Point2D
from sympy import symbols, cos, sin, Point2D, Line2D, Eq, solve
import sympy

# レバーに相当する直線を作る
# # 変数 alpha（回転角）を定義する
alpha = symbols('alpha', real=True)
# 原点(0, 0)と (cos(alpha), sin(alpha)) を通る直線を定義。
line_alpha = Line(Point2D(0, 0), Point2D(sympy.cos(alpha), sympy.sin(alpha)))
# 直線の方程式を確認する
print('line_alpha:', line_alpha.equation())
# line_alpha: -x*sin(alpha) + y*cos(alpha)

# 原点(10,0)、半径+10 の中心がずれた円を作る。これが渦巻きの部分弧になる
# 2つの変数を定義する。　p2:ずらした中心点のx座標、r2:ずらした半円の半径 
r2, p2 = symbols('r2 p2')
# 中心点(p2, 0) 、半径 r2 の円を定義する
c10 = Circle(Point2D(p2, 0), r2)
# 円の方程式を確認する
print('circle_10:', c10.equation())
# circle_10: -r2**2 + y**2 + (-p2 + x)**2

# 直線と円の交点 c10_alpha_intersections を求める
c10_alpha_intersections = line_alpha.intersection(c10)
print(c10_alpha_intersections) # x,y 座標の計算式が導出できた。
```

Sympy returns two intersection points, corresponding to the two possible solutions of the circle–line system:
```python
[Point2D((p2*cos(alpha) + sqrt(-p2**2*sin(alpha)**2 + r2**2))*cos(alpha), (p2*cos(alpha) + sqrt(-p2**2*sin(alpha)**2 + r2**2))*sin(alpha)),
 Point2D((p2*cos(alpha) - sqrt(-p2**2*sin(alpha)**2 + r2**2))*cos(alpha), (p2*cos(alpha) - sqrt(-p2**2*sin(alpha)**2 + r2**2))*sin(alpha))]
```

These symbolic expressions form the foundation for the numerical calculations performed later in the rendering logic.



## 3. Converting Sympy’s Algebraic Expressions into Python Function Form

**Sympy** has now produced symbolic expressions for the **intersection points**.

The symbolic expression is derived in Python, but the actual rendering happens in the browser.
Therefore, the intersection formula must be portable and executable in JavaScript.

Although Sympy’s `subs` function can substitute numeric values into these expressions to compute numerical results, we do not use `subs` here. The goal is to perform the numerical computation in **JavaScript**, so we instead convert the symbolic expressions into a form that can be embedded directly into code.

The process involves the following steps:

- Select the desired intersection point from **`c10_alpha_intersections`**, since the circle–line system yields two solutions.
- Use Sympy’s **common subexpression elimination (CSE)** to transform the symbolic expressions into a clean, function‑like Python representation.
- Output the resulting Python code as a **string** so it can later be embedded into the Python implementation.

```python
# 交点の座標値を求めるための計算式を作る。交点は2つある。どちらかを選ぶ
q2 = c10_alpha_intersections[0]
#q2_1 = c10_alpha_intersections[1]

# 共通部分式（CSE）を使って式を最適化
replacements, reduced_exprs = sympy.cse([q2.x, q2.y])
# def 関数のテキストを自動組み立て
lines = []
lines.append("import math\n")
lines.append("def get_c10_alpha_intersections(alpha, r2, p2):")

# 最適化された途中計算（x0 = ... など）をインデント付きで追加
for var, expr in replacements:
    # SymPyの式をPython標準の math.sin や math.sqrt に変換
    py_expr = sympy.pycode(expr)
    lines.append(f"    {var} = {py_expr}")

# 最終的な戻り値（X座標, Y座標）を追加
opt_x = sympy.pycode(reduced_exprs[0])
opt_y = sympy.pycode(reduced_exprs[1])
lines.append(f"    return {opt_x}, {opt_y}")
# 出力
code_text = "\n".join(lines)
print(code_text)
```



The resulting **function** for computing the intersection point **q2**,
**`get_c10_alpha_intersections(alpha, r2, p2)`**, is determined as follows:

```python
    import math
    
    def get_c10_alpha_intersections(alpha, r2, p2):
        x0 = math.cos(alpha)
        x1 = math.sin(alpha)
        x2 = p2*x0 + math.sqrt(-p2**2*x1**2 + r2**2)
        return x0*x2, x1*x2
```
---

## Step 2: Rendering SVG with drawsvg

The **A** command in SVG draws an **elliptical arc**. It requires several parameters (radius, rotation, flags, end point), but in this article we only need the simplest form.
To generate the **SVG** output, we use the Python library **drawsvg**.

- The completed function **`get_c10_alpha_intersections()`** is incorporated directly into the **python** code.
- Using **drawsvg**, we create a **Path** object and call its drawing methods to construct the shape.
- The **`M()`** method moves the cursor to the starting point, and the **`L()`** method draws straight lines.
- We pass the angle **`290`**, the **shifted radius** **`100 + 10`**, and the **shifted center’s x‑coordinate** **`10`** into **`get_c10_alpha_intersections()`** to compute the **numeric coordinates** of the intersection point.
- The **`A()`** method is used to draw the arc segment by specifying the start point, radius, and end point. This arc is added to the **`Path`** to forms the **final portion** of the spiral.
- An **SVG object** is created with the desired dimensions, and the **`Path`** is added to it.
- The resulting **SVG** is displayed for verification.

The **drawsvg version** is used **only** for prototyping and verifying the geometry.
The **JavaScript version** is the one used in the actual **web application**.


```python
# SVGを描画する
import math
import drawsvg as draw

def get_c10_alpha_intersections(rad_alpha, r_2, p_2):
    x0 = math.cos(rad_alpha)
    x1 = math.sin(rad_alpha)
    x2 = p_2 * x0 + math.sqrt(-p_2**2 * x1**2 + r_2**2)
    return x0 * x2, x1 * x2

# 渦巻き関数：角度　フレーム長　ポンタ−位置　ポインタ幅　文字サイズ
def spiral(degree, frameR = 100, r = 70, swidth = 4, s = 20): 

    # degree = 290 の渦巻きを描画するコード 
    # 線幅を 1 にしたパスを作成。このあと直線を描く 
    p = draw.Path(stroke='#9C27B0', fill='none', stroke_width=1) 
    # 線幅を swidth にしたパスを作成。このあと、半円と部分弧を描く
    pp = draw.Path(stroke='#9C27B0', fill='none', stroke_width=swidth)
    # 線幅 1 で点線を描くパスを作成。
    ppo = draw.Path(stroke='black', fill='none', stroke_width=1, stroke_dasharray="4 2")

    deg = -(degree % 360) # 角度の正方向を反時計回りにする
    erad = deg / 180 * math.pi # 単位をラジアンに変換
    exR,eyR = frameR * math.cos(erad), frameR * math.sin(erad) # 傾いた中心線の座標を計算
    shift_ex, shift_ey = 0, 0 # 弧の終端の座標

    large_arc = 0 # 長い弧・短い弧を選択する
    sweep = 0 # 正方向の向きを選択する

    # 中心を通る2本の直線を描く
    p.M(frameR, 0).L(0, 0).L(exR, eyR)

    # 0°から180°の半円を描く。半径は r
    pp.M(r, 0)
    pp.A(r, r, 0, large_arc, sweep, -r, 0)

    # 次の半円（360°から540°までの半円）との距離、同心円の間隔
    w = 20 
    # 下側は、中心がずれた半円を描く。ずれた中心は(10,0) になる
    # 弧を描く時に必要な終端の座標を計算する
    shift_ex, shift_ey = get_c10_alpha_intersections(erad, r + w / 2, w / 2) # rad, r2, p2
    pp.A(r + w / 2, r + w / 2, 0, large_arc, sweep, shift_ex, shift_ey)

    # 確認のために、中心がずれていない半円を点線で描く
    ppo.M(-r, 0)
    ppo.A(r, r, 0, large_arc, sweep, r, 0)

    # SVGオブジェクトを作成
    w = 240
    h = 240
    padding = 10
    d = draw.Drawing(w + 2 * padding, h + 2 * padding, origin = 'center')
    # SVGオブジェクトに パスを追加していく
    d.append(p) # 直線
    d.append(ppo) # 確認用の点線
    d.append(pp) # 渦巻き

    d.set_pixel_scale(1)  # Set number of pixels per geometry unit

    return d

# 290°の渦巻きを描画する: 角度　フレーム長　ポンタ−位置　ポインタ幅　文字サイズ
svg = spiral(290, 120, 100, 4,28)
display(svg)
print(svg.as_svg())
```


![svg](/atanyangle/spiral_arc_002_5_0.svg)


Below is the **SVG** output generated using **drawsvg**:

```
<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
     width="260" height="260" viewBox="-130.0 -130.0 260 260">
<defs>
</defs>
<path d="M120,0 L0,0 L41.042417199080276,112.763114494309" stroke="#9C27B0" fill="none" stroke-width="1" />
<path d="M-100,0 A100,100,0,0,0,100,0" stroke="black" fill="none" stroke-width="1" stroke-dasharray="4 2" />
<path d="M100,0 A100,100,0,0,0,-100,0 A110.0,110.0,0,0,0,38.65446427570475,106.20226775861408" stroke="#9C27B0" fill="none" stroke-width="4" />
</svg>
```

The computed intersection point **`q2`** for the angle `290°` is (x,y) = `(38.65..,106.20..)`.
Note that in standard **SVG coordinate space**, the positive **y‑axis** points downward, which is the **opposite** of the conventional Cartesian x‑y graph orientation.


---

## Step 3: Rendering SVG in JavaScript

The following **JavaScript** code generates the **same** SVG output as the **Python** version created with **drawsvg**.

1. Port the intersection‑calculation function **`get_c10_alpha_intersections()`** from **Python to JavaScript**.
1. Use the **DOM API** to create a **`path`** element and configure its stroke width and color.
1. Write the drawing commands into the **`d`** attribute of the **`path`** element.
1. Create the parent **SVG element** using the **DOM API**.
1. Append the **`path`** element to the **SVG element**.
1. Replace the contents of a target **`div`** in the HTML document with the completed **SVG element** to update the browser display.

```JavaScript
<script>
// SVG名前空間
const SVG_NS = "http://www.w3.org/2000/svg";
// SVG要素を作って属性をまとめて適用する汎用関数
function createSVGElement(tagName, attributes) {
    const el = document.createElementNS(SVG_NS, tagName);
    Object.entries(attributes).forEach(([key, value]) => el.setAttribute(key, value));
    return el;
}

//交点座標を計算する関数: 角度(ラジアン)、半径、ずれた中心のx座標
function get_c10_alpha_intersections(rad_alpha, r_2, p_2) {
    x0 = Math.cos(rad_alpha);
    x1 = Math.sin(rad_alpha);
    x2 = p_2 * x0 + Math.sqrt(-(p_2**2) * x1**2 + r_2**2);
    return [x0 * x2, x1 * x2];
}
// 渦巻きを生成する関数
function drawSpiral(degree, frameR, r, swidth) {
    console.log(degree)

    // 中の図形（path や circle）を名前空間付きで作成
    // パス：直線
    const p = createSVGElement("path", {
        "fill": "none",
        "stroke": "#9C27B0",
        "stroke-width": "1"
    });

    // パス：半円、弧
    const pp = createSVGElement("path", {
        "fill": "none",
        "stroke": "#9C27B0",
        "stroke-width": swidth
    });

    // パス：点線
    const ppo = createSVGElement("path", {
        "fill": "none",
        "stroke": "black",
        "stroke-width": 1,
        "stroke-dasharray": "4 2"
    });

    deg = -(degree % 360); // 角度の正方向を反時計回りにする
    erad = deg / 180 * Math.PI; // 単位をラジアンに変換
    exR = frameR * Math.cos(erad); // レバーに相当する線分の終端座標を計算
    eyR = frameR * Math.sin(erad); 
    shift_ex = 0; // 弧の終端座標:x
    shift_ey = 0; // 弧の終端座標:y

    large_arc = 0; // 長い弧/短い弧を選択する
    sweep = 0; // 正方向の向きを選択する

    // 中心を通る2本の直線を描く
    p.setAttribute("d", `M${frameR} 0 L0 0 L${exR} ${eyR}`);

    // 0°から180°の半円を描く。半径は r
    pp.setAttribute("d", `M${r} 0 A${r} ${r} 0 ${large_arc} ${sweep} ${-r}, ${0}`);

    // 次の半円（360°から540°までの半円）との距離、同心円の間隔
    w = 20;
    // 下側は、中心がずれた半円を描く。ずれた中心は(w / 2, 0) になる
    // 弧を描く時に必要な終端座標を計算する
    // パラメータ: 回転角(ラジアン), すれた半径, ずれた中心点のx座標 
    [shift_ex, shift_ey] = get_c10_alpha_intersections(erad, r + w / 2, w / 2) 
    // 上側半円と接続するように下部弧を描画
    pp.setAttribute("d", pp.getAttribute("d") +
        `A${r + w / 2} ${r + w / 2} 0 ${large_arc} ${sweep} ${shift_ex} ${shift_ey}`);

    // 確認のために、中心がずれていない下部半円を点線で描く
    ppo.setAttribute("d", `M${-r} ${0} A${r} ${r} 0 ${large_arc} ${sweep} ${r} ${0}`);

    // 親となるSVGエレメントを作成
    const svgElement = document.createElementNS(SVG_NS, "svg");
    svgElement.setAttribute("id", "spiral"); 
    svgElement.setAttribute("width", "260");
    svgElement.setAttribute("height", "260");
    svgElement.setAttribute("viewBox", "-130.0 -130.0 260 260");

    // 階層構造を組み立てる
    svgElement.appendChild(p);   // Path p  を svg の中に入れる
    svgElement.appendChild(pp);  // Path pp を svg の中に入れる
    svgElement.appendChild(ppo); // Path ppoを svg の中に入れる

    // 画面に追加
    const svgWrapper = document.getElementsByClassName("svg-wrapper");
    if (svgWrapper.length > 0) {
        svgWrapper[0].appendChild(svgElement); // SVGコードを<div>の中に入れる
    }
}
// 290°の渦巻きを作成する
drawSpiral(290, 120, 100, 4)

</script>
```
The **JavaScript** code is executed from the main **HTML** file:

```
<div class="svg-wrapper"></div>
<script>
    // 新しい 290° のSVGエレメントを作成する
    drawSpiral(290, 120, 100, 4)
</script>
```

When viewed in the browser, the **HTML** page displays the generated **SVG** as expected. [View HTML Source](/atanyangle/sample_spiral_arc.html)

<iframe
  id="sampleSpiralArcFrame"
  title="Inline Frame Example"
  width="100%" 
  height="290" 
  frameborder="0"
  src="/atanyangle/sample_spiral_arc.html">
</iframe>

---

## Conclusion & Related Tools

This article walked through the development process behind the terminal portion of the spiral, focusing on how its geometry is computed and rendered. A central part of this workflow was deriving the intersection function **`get_c10_alpha_intersections()`**. By defining the geometry symbolically in Sympy, refining it into a compact Python function, and porting it to JavaScript, we ensured that the spiral’s endpoint is calculated consistently across both environments. This intersection logic is ultimately what allows the final SVG to reproduce the intended shape with precise and predictable geometry.

Using **drawsvg** during the prototyping phase made it easy to visualize ideas quickly and iterate on the design. The JavaScript implementation then reproduced the same SVG directly in the browser, providing a reliable way to render high‑resolution vector graphics without depending on external tools or environments.

A separate document covers the process of converting SVG images into PNG format. Additional tools may be added over time as new features become useful.

If the **Angle Simulator** has been helpful, you are welcome to explore the other related pages available on this site.


- [Interactive Angle Generator](/atanyangle/anglegen_4_en.md)
- [Angle Simulator](/atanyangle/spiral_1_en.md)
- [SVG to PNG Converter](/atanyangle/svg2png_tool_en.md)
- [Angle Simulator: A Follow-Up — Intersection Calculations with SymPy](/atanyangle/spiral_2_en.md)
- [Latitude & Longitude Generator](/dev/latlngview.html)


----

© 2026 anglegen.com. All rights reserved.
[ホーム](../index.html) | [概要](../about.html) | [プライバシーポリシー](../privacy.html) | [利用規約 / 免責事項](../terms.html) | [お問い合わせ](../contact.html)

