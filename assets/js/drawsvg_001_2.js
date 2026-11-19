
//# 角度　開始角　フレーム長　ポンタ−位置　ポインタ幅　文字サイズ
//#svg = arc001(340,0, 200, 100,150,28)
//# 角度　開始角　フレーム長　ポンタ−位置　ポインタ幅　文字サイズ
//svg = arc001_1(dg,start, R, R//2, R//2, R//5, 0)
//def arc001_1(degree, start, frameR = 100, r = 40,swidth = 50, s = 20, clockwise = 0): 

//# 角度　開始角　フレーム長　ポンタ−位置　ポインタ幅　文字サイズ
//def arc001_1(degree, start, frameR = 100, r = 40,swidth = 50, s = 20, clockwise = 0): 
export function drawsvg_001_2(degree, frameR, start) {
    let funcName = drawsvg_001_2.name;
    //console.log('drawsvg_001_2', degree, frameR, start);
    //start = 0
    //frameR = r
    let r = Math.floor(frameR / 2) + 0
    let swidth = Math.floor(frameR / 2)
    let s = 20
    let clockwise = 0
    if (degree < 0) {
        degree += 360;
    }

    let padding = 10
    //color = '#9C27B0' // Purple 500
    let color = '#F57F17' // Yellow 900


    let rad = degree / 180 * Math.PI
    let rad_alpha = start / 180 * Math.PI
    let rad_beta = (start + degree) / 180 * Math.PI

    let clockwise_flg = 1;
    let counter_c_flg = 1;
    if (clockwise == 0) { // 上下反転する＝sin()を＋180°
        clockwise_flg = -1
        counter_c_flg = 1
    } else { // 左右反転＋上下反転＝sin() cos() ともに反転＝ともに+180
        clockwise_flg = -1
        counter_c_flg = -1
    }
    let acos = counter_c_flg * Math.cos(rad_alpha);
    let asin = clockwise_flg * Math.sin(rad_alpha);
    let bcos = counter_c_flg * Math.cos(rad_beta);
    let bsin = clockwise_flg * Math.sin(rad_beta);

    // 弧を描く
    let [sx, sy] = [frameR * acos, frameR * asin];
    let [ex, ey] = [frameR * bcos, frameR * bsin];

    let [srx, sry] = [r * acos, r * asin];
    let [erx, ery] = [r * bcos, r * bsin];

    let large_arc = (degree > 180) ? 1 : 0; // short:0  or not:1
    let sweep = clockwise; // counterclockwise


    //g = draw.Group(transform=f"translate({0}, {0})")
    let g = createSVGElement("g", {
        "transform": "translate(0, 0)"
    });

    //p = draw.Path(stroke=color, fill='none', stroke_width=2)
    let p = createSVGElement('path', {
        'stroke': color, 'fill': 'none', 'stroke-width': '2',
        'd': `M${sx} ${sy} L0 0 ${ex} ${ey}`
    });

    let pp;
    if (degree < 360) {
        pp = createSVGElement('path', {
            'stroke': color, 'fill': 'none', 'stroke-width': `${swidth}`,
            'd': `M${srx} ${sry} A${r} ${r} 0 ${large_arc} ${sweep} ${erx} ${ery}`
        });
    }
    else {
        pp = createSVGElement('circle', {
            'cx': '0', 'cy': '0', 'r': `${r}`, 'fill': 'none', 'stroke': color, 'stroke-width': `${swidth}`
        });
    }

    // 4. 要素の組み立てとDOMへの追加
    //svg.appendChild(rect);

    g.appendChild(pp)
    g.appendChild(p)

    function get_4_centroid_diagonal_lenpow(alpha, beta, r, s) {
        // 扇形と対角線の交点と、バウンディングボックスの重心までの長さ（２乗）を返す
        let x0 = (1 / 2) * alpha + (1 / 2) * beta
        let x1 = Math.sin(x0)
        let x2 = r * x1
        let x3 = Math.sin(alpha) /* 0 2 */
        let x4 = 3 * x3
        let x5 = Math.cos(alpha)
        let x6 = 1 / (-x4 + 2 * x5) /* 0 */
        let x7 = 3 * x1
        let x8 = Math.cos(x0)
        let x9 = -x7 + 2 * x8 /* 0 1 */
        let x10 = r * x8
        let x11 = Math.sin(beta)
        let x12 = 3 * x11
        let x13 = Math.cos(beta)
        let x14 = 1 / (-x12 + 2 * x13)
        let x15 = 1 / (x4 + 2 * x5)
        let x16 = x7 + 2 * x8
        let x17 = 1 / (x12 + 2 * x13)
        return [
            (r * x3 * x6 * x9 - x2) ** 2 + (r * x5 * x6 * x9 - x10) ** 2,
            (r * x11 * x14 * x9 - x2) ** 2 + (r * x13 * x14 * x9 - x10) ** 2,
            (r * x3 * x15 * x16 - x2) ** 2 + (r * x5 * x15 * x16 - x10) ** 2,
            (r * x11 * x17 * x16 - x2) ** 2 + (r * x13 * x17 * x16 - x10) ** 2
        ];
    }

    let small_r = r
    color = 'white'
    let mojis = s
    if (degree < 45) {
        let dgA = start / 180 * Math.PI // 扇型のα角度
        let B = (start + degree) / 180 * Math.PI // 扇型のβ角度
        let R = frameR // 扇型の半径

        // intersection of the diagonals to a corner of Square
        let center_to_corner = 13 * mojis ** 2 / 16
        // 対角線とα線β線の交点から、対角線の交点、までの距離二乗を求める
        let iv_c_pow = get_4_centroid_diagonal_lenpow(dgA, B, small_r, mojis)
        let min_iv_c_cow = Math.min(...iv_c_pow) //4つのうちの最小を得る
        let reduced_s = mojis
        // α線β線からはみ出していたら、文字を小さくする
        if (center_to_corner > min_iv_c_cow) {
            reduced_s = mojis * (min_iv_c_cow ** 0.5) / center_to_corner ** 0.5
        }
        mojis = reduced_s
    }
    if (degree <= 10) {
        color = '#37474F'
        mojis = s / 2
        small_r += (swidth + s / 4)
    }
    //console.log('mojis', mojis, s, frameR)

    let ss = `${Math.abs(degree)}°`

    let mcos = counter_c_flg * Math.cos((rad_alpha + rad_beta) / 2);
    let msin = clockwise_flg * Math.sin((rad_alpha + rad_beta) / 2);
    let [x, y] = [small_r * mcos, small_r * msin];
    let id = `text_001_${degree}`;


    //text_element = draw.Text(
    //        ss, s, x, y - s/8, 
    //        text_anchor='middle', font_family='sans-serif', font_weight='bold', dominant_baseline='central', 
    //        fill=color, id=id
    //    )
    const text_element = createSVGElement("text", {
        "x": `${round(x, 2)}`,
        "y": `${round(y - mojis / 8, 2)}`,
        "text-anchor": "middle",
        "font-family": "sans-serif",
        "font-size": `${round(mojis, 2)}`,
        "font-weight": "bold",
        'dominant-baseline': 'central',
        "fill": color,
        'id': id
    });
    text_element.textContent = ss;

    g.appendChild(text_element);


    let [scx, scy] = sector(start, start + degree);
    [scy[0], scy[1]] = [-scy[1], -scy[0]];
    //console.log('drawsvg_001_2: ', scx, scy, start, start + degree);
    if (clockwise == 1) {
        [scx[0], scx[1]] = [-scx[1], -scx[0]];
    }

    let w = round(frameR * Math.abs(scx[1] - scx[0]), 2)
    let h = round(frameR * Math.abs(scy[1] - scy[0]), 2)

    const d = document.createElementNS(SVG_NS, "svg");
    d.setAttribute('id', 'SVG-' + funcName),
        d.setAttribute("xmlns", SVG_NS);
    d.setAttribute("width", `${round(w + 2 * padding, 2)}`);
    d.setAttribute("height", `${round(h + 2 * padding, 2)}`);
    d.setAttribute("viewBox", `${round(frameR * scx[0] - padding, 2)} ${round(frameR * scy[0] - padding, 2)} ${w + 2 * padding} ${h + 2 * padding}`);


    d.appendChild(g)

    return d;

}

