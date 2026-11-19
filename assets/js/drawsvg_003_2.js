function check_side(A, B, X) {
    /*"""
    点Aから点Bへ向かう線分に対して、点Xがどちら側にあるかを判定する
    A, B, X はそれぞれ (x, y) のタプル
    """*/
    // ベクトル AB と ベクトル AX の成分を計算
    ab_x = B[0] - A[0]
    ab_y = B[1] - A[1]
    ax_x = X[0] - A[0]
    ax_y = X[1] - A[1]
    
    // 2次元の外積（クロス積）を計算
    cross_product = (ab_x * ax_y) - (ab_y * ax_x)
    
    if (cross_product > 0) {
        return -1 //"左側 (Left)"
    } else if ( cross_product < 0) {
        return 1 //"右側 (Right)"
    } else {
        return 0 //"線上 (On the line)"
    }
}

var math = {
  pi: Math.PI,
  cos: function (t) { return Math.cos(t) },
  sin: function (t) { return Math.sin(t) },
  sqrt: function (t) { return Math.sqrt(t) }
   
};


//矢印と弧を描く。半径、弧の角度、開始角度、矢じりの長さ　=> d属性文字列
function point_yajirushi(r, _degree, _start, ylen) { 

    var degree = -_degree;
    var start = -_start;
    var sweep = (pythonMod(degree, 360) > 180) ? 0 : 1;
    
    // 弧の長さが矢印の矢じりの長さより短い時は矢じりの長さを短くする
    if (ylen > 0.8 * r * math.pi * Math.abs(degree) / 360) {
        //print(ylen, r * math.pi * degree / 360)
        ylen = 0.8 * r * math.pi * Math.abs(degree) / 360;
    }

    let rdg = start / 180 * math.pi;
    let [rcos, rsin] = [math.cos(rdg), math.sin(rdg)];
    let [x0, y0] = [r * rcos - 0, r * rsin + 0];
    let P = [x0, y0];
    let [_x1, _y1] = [(r - ylen / 3) * rcos - (-ylen) * rsin, (r - ylen / 3) * rsin + (-ylen) * rcos];
    let [_x2, _y2] = [(r + ylen / 3) * rcos - (-ylen) * rsin, (r + ylen / 3) * rsin + (-ylen) * rcos];


    let th = -ylen / r * 0.4;

    let [trcos, trsin] = [math.cos(th), math.sin(th)];

    let [x1, y1] = [(_x1 - r * rcos) * trcos - (_y1 - r * rsin) * trsin + r * rcos, (_x1 - r * rcos) * trsin + (_y1 - r * rsin) * trcos + r * rsin];
    let [x2, y2] = [(_x2 - r * rcos) * trcos - (_y2 - r * rsin) * trsin + r * rcos, (_x2 - r * rcos) * trsin + (_y2 - r * rsin) * trcos + r * rsin];

    //p = draw.Path(fill='none', stroke='#E91E63', stroke_width=swidth,stroke_linejoin="round",
    let pdsc = `M${x1} ${y1}L${x0} ${y0} ${x2} ${y2}`


    th = -th
    ylen = -ylen

    rdg = (degree + start) / 180 * math.pi;
    ;[rcos, rsin] = [math.cos(rdg), math.sin(rdg)];
    ;[x0, y0] = [r * rcos - 0, r * rsin + 0];
    let Q = [x0, y0];
    ;[_x1, _y1] = [(r - ylen / 3) * rcos - (-ylen) * rsin, (r - ylen / 3) * rsin + (-ylen) * rcos];
    ;[_x2, _y2] = [(r + ylen / 3) * rcos - (-ylen) * rsin, (r + ylen / 3) * rsin + (-ylen) * rcos]; 

    ;[trcos, trsin] = [math.cos(th), math.sin(th)];

    ;[x1, y1] = [(_x1 - r * rcos) * trcos - (_y1 - r * rsin) * trsin + r * rcos, (_x1 - r * rcos) * trsin + (_y1 - r * rsin) * trcos + r * rsin];
    ;[x2, y2] = [(_x2 - r * rcos) * trcos - (_y2 - r * rsin) * trsin + r * rcos, (_x2 - r * rcos) * trsin + (_y2 - r * rsin) * trcos + r * rsin];

    //#p = draw.Path(fill='none', stroke='#E91E63', stroke_width=swidth,stroke_linejoin="round",
    pdsc += `M${x1} ${y1}L${x0} ${y0} ${x2} ${y2}`

    pdsc += `M${P[0]} ${P[1]}A${r} ${r} 0 ${sweep} 0 ${Q[0]} ${Q[1]}`

    return pdsc;
}




//svg = arc003_1(a, start_deg, 100, 80, 2, 28, 16, 0)

// 角度　開始角　フレーム長　ポンタ−位置　ポインタ幅　文字サイズ
export function drawsvg_003_2(degree, frameR, start) {
    let funcName = drawsvg_003_2.name;

    //start = 0
    let r = frameR - 50
    let s = 22
    let yr = 16
    let clockwise = 0
    let swidth = 2
    if (degree < 0) {
        degree += 360;
    }
    
    // transform="rotate( start ) scale(1 -1)" を使わない。
    let rad = degree / 180 * Math.PI
    let rad_alpha = start / 180 * Math.PI
    let rad_beta = (start + degree) / 180 * Math.PI

    let clockwise_flg = -1;
    let counter_c_flg = 1;
    if (clockwise == 0) { // 上下反転する＝sin()を＋180°
    } else { // 左右反転＋上下反転＝sin() cos() ともに反転＝ともに+180
        clockwise_flg = -1
        counter_c_flg = -1
    }
    let acos = counter_c_flg * Math.cos(rad_alpha);
    let asin = clockwise_flg * Math.sin(rad_alpha);
    let bcos = counter_c_flg * Math.cos(rad_beta);
    let bsin = clockwise_flg * Math.sin(rad_beta);
    let [sx, sy] = [frameR * acos, frameR * asin];
    let [ex, ey] = [frameR * bcos, frameR * bsin];


    let padding = 10
    let color = '#9C27B0'
    
    //g = draw.Group()//transform=f"translate({0}, {0})")
    let g = createSVGElement("g", {});

    //p = draw.Path(stroke = color, fill = 'none', stroke_width = 2)
    let p = createSVGElement('path', {
        'stroke': color, 'fill': 'none', 'stroke-width': `${swidth}`
        //'d': `M${sx} ${sy} L0 0 ${ex} ${ey}`
    });

    p.setAttribute('d', M(sx, sy) + LL(0, 0, ex, ey))



    //pp = draw.Path(stroke = color, fill = 'none', stroke_width = swidth, stroke_linejoin = 'miter')
    let pp = createSVGElement('path', {
        'stroke': color, 'fill': 'none', 'stroke-width': `${swidth/2}`,
        'stroke-linejoin': 'round'
        //'d': `M${sx} ${sy} L0 0 ${ex} ${ey}`
    });
    
    // 矢印の先端/弧を描く
    let ylen = frameR/10
    let pdsc = point_yajirushi(r, degree, start, ylen)
    pp.setAttribute('d', pdsc)



    /*
    qd = 1; // 矢印の長さ分、弧を短くする。1度減らす。

    [srx, sry] = [counter_c_flg * r * Math.cos(rad_alpha + qd / 180 * Math.PI), clockwise_flg * r * Math.sin(rad_alpha + qd / 180 * Math.PI)];
    [erx, ery] = [counter_c_flg * r * Math.cos(rad_beta - qd / 180 * Math.PI), clockwise_flg * r * Math.sin(rad_beta - qd / 180 * Math.PI)];

    large_arc = (degree > 180) ? 1 : 0; // short:0  or not:1
    sweep = clockwise // counterclockwise

    //p.M(sx, sy)
    //p.L(0, 0)
    //p.L(ex, ey)
    //p.setAttribute('d', `M${round(sx, 2)} ${round(sy, 2)} L0 0 ${round(ex, 2)} ${round(ey, 2)}`)
    p.setAttribute('d', M(sx, sy) + LL(0, 0, ex, ey))
    
    if (degree < 360) {
        //pp.M(srx, sry)
        //pp.A(r, r, 0, large_arc, sweep, erx, ery)
        //pp.setAttribute('d', `M${round(srx,2)} ${round(sry,2)} A${r} ${r} 0 ${large_arc} ${sweep} ${round(erx,2)} ${round(ery,2)}`)
        pp.setAttribute('d', M(srx, sry) + A(r, large_arc, sweep, erx, ery))
        //console.log(degree, srx, sry, erx, ery)

    } else {
        //pp.M(srx, sry)
        //pp.A(r, r, 0, large_arc, sweep, -srx, -sry)
        //pp.A(r, r, 0, large_arc, sweep, erx, ery)
        pp.setAttribute('d', M(srx, sry) +
            A(r, large_arc, sweep, -srx, -sry) +
            A(r, large_arc, sweep, erx, ery))
    }

    // マーカー（矢印の先端）の作成
    //rArrow = r + swidth/3; // 先端の原点からの距離
    rArrow = r ; // 先端の原点からの距離
    if (degree <= 22) {
        yr = yr / 4
        rArrow = r; 
    } else if (degree < 30) {
        yr = yr / 2
        rArrow = r; 
    } else if (degree <= 40) {
        yr = yr / 3 * 2;
        rArrow = r + swidth/6;
    }
    arrow = createSVGElement('path', {
        'stroke': color, 'fill': 'none', 'stroke-width': `${swidth}`,
        'stroke-linejoin': 'bevel',
        'd': M(-4, yr) + LL(0, 0, 4, yr)
    });

    th = Math.asin(yr / 2 / r) / Math.PI * 180 // 矢印の傾き。
    //print(yr, 'th: ', th)
    // 矢印はじめと終わり。矢印の長さが長いとき、傾きが大きくなる。
    //g_arraow_start = draw.Group(transform=f"translate({counter_c_flg * r*Math.cos(rad_alpha)}, {clockwise_flg * r*Math.sin(rad_alpha)}) rotate({180+(-1+2*clockwise)*start + (-1+2*clockwise)*th})")
    g_arraow_start = createSVGElement("g", {
        'transform': translate(counter_c_flg * rArrow * Math.cos(rad_alpha), clockwise_flg * rArrow * Math.sin(rad_alpha)) +
            rotate(180 + (-1 + 2 * clockwise) * start + (-1 + 2 * clockwise) * th)
    });
    g_arraow_start.appendChild(arrow)
    
    //g_arraow_end   = draw.Group(transform=f"translate({counter_c_flg * r*Math.cos(rad_beta)}, {clockwise_flg * r*Math.sin(rad_beta)}) rotate({(-1+clockwise*2)*(start + degree) -(-1+2*clockwise)*th})")
    g_arraow_end = createSVGElement("g", {
        'transform': translate(counter_c_flg * rArrow * Math.cos(rad_beta), clockwise_flg * rArrow * Math.sin(rad_beta)) +
            rotate((-1 + clockwise * 2) * (start + degree) - (-1 + 2 * clockwise) * th)
    });
    // g_arraow_end には arrow の複製（ディープコピー）を追加。ただ追加すると先に入れたほうが削除される
    //g_arraow_end.appendChild(arrow.cloneNode(true))//複製はやめた
    // a 要素に ID を設定
    uuid = getUuid()
    arrow.setAttribute('id', 'path' + uuid);
    // gEnd には <use> 要素を作って a を参照させる
    const useEl = document.createElementNS(SVG_NS, 'use');
    useEl.setAttribute('href', `#path${uuid}`); // 古いブラウザ対応なら 'http://www.w3.org/1999/xlink' の xlink:href
    g_arraow_end.appendChild(useEl);
    */






    g.appendChild(pp)
    g.appendChild(p)

    // 文字描画の位置を決める
    if (degree < 30) {
        r = frameR
    }
    //ss = `${Math.abs(degree)}°`
    let ss = `${Math.abs(degree)}`
    
    let tx = counter_c_flg * (r + s) * Math.cos((rad_alpha + rad_beta) / 2)
    let ty = clockwise_flg * (r + s) * Math.sin((rad_alpha + rad_beta) / 2)
    let col = '#263238'
    let id = `text003_2_${degree}`


    // テキストバウンディングボックスを計算する。
    let mojis = s
    let vertices = get_transformed_vertices(-mojis, -mojis / 2, 2 * mojis, mojis, tx, ty, 0) // 始点xy、幅、高さ、文字サイズ、移動座標xy、回転角度

    // 4つの頂点のうち、一番中心に近い頂点を探して、弧に乗るように調整する。
    let r_box_min = 10000 ** 2
    //for v in vertices:
    //    r_box_min = min(r_box_min, v[0] ** 2 + v[1] ** 2)
    vertices.forEach(v => {
        r_box_min = Math.min(r_box_min, v[0] ** 2 + v[1] ** 2)
    });
    
    let r_box = r_box_min ** 0.5 / r // 微調整する比率　
    // テキストバウンディングボックスが弧に乗るように、中心からの距離を微調整する
    tx = counter_c_flg * (r + s) * Math.cos((rad_alpha + rad_beta) / 2) / r_box
    ty = clockwise_flg * (r + s) * Math.sin((rad_alpha + rad_beta) / 2) / r_box
    vertices = get_transformed_vertices(-mojis, -mojis / 2, 2 * mojis, mojis, tx, ty, 0) // 始点xy、幅、高さ、文字サイズ、移動座標xy、回転角度
    
    // バウンディングボックス描画
    //    draw.Path(d = f'M{vertices[0][0]} {vertices[0][1]} ' +
    //    f'L{vertices[1][0]} {vertices[1][1]} {vertices[2][0]} {vertices[2][1]} {vertices[3][0]} {vertices[3][1]} Z',
    //    stroke='red', fill='none'))
    g.appendChild(
        createSVGElement('path', {
            'stroke': 'red', 'fill': 'none',
            'stroke-width': 1,
            'd': M(vertices[0][0], vertices[0][1]) +
                L(vertices[1][0], vertices[1][1]) + L(vertices[2][0], vertices[2][1]) + L(vertices[3][0], vertices[3][1]) + ' Z'
        }));

    //for v in vertices:
    //    g.append(draw.Circle(v[0], v[1], 2, fill='red'))
    //g.append(draw.Circle(tx, ty, 2, fill='red'))
    vertices.forEach(v => {
        g.appendChild(
            //createSVGElement('circle', {
            //    'cx': `${round(v[0], 2)}`, 'cy': `${round(v[1],2)}`, 'r': '2', 'fill': 'red'
            //})
            drawCircle(v[0], v[1], 2, 'red')
        )
    });
    g.appendChild(
        drawCircle(tx, ty, 2, 'red')
        //createSVGElement('circle', {
        //    'cx': `${round(tx, 2)}`, 'cy': `${round(ty, 2)}`, 'r': '2', 'fill': 'red'
        //})
    )
    
    // テキスト描画
    //text_element = draw.Text(
    //        ss, s, tx, ty,
    //        text_anchor='middle', font_family='sans-serif', font_weight='500', dominant_baseline='central',
    //        fill=col, id=id
    //    )
    /*
    const text_element = createSVGElement("text", {
        "x": `${round(tx, 2)}`,
        "y": `${round(ty, 2)}`,
        "text-anchor": "middle",
        "font-family": "sans-serif",
        "font-size": `${s}`,
        "font-weight": "500",
        'dominant_baseline': 'central',
        "fill": col,
        'id': id
    });
    text_element.textContent = ss;
    */
    const text_element = drawText(ss, s, tx, ty, 'middle', 'sans-serif', 500, 'central', col, id)
    g.appendChild(text_element);



    // 扇形のセクター（最小座標と、有効幅と高さ）を計算する。
    let [scx, scy] = sector(start, start + degree);
    //console.log('drawsvg_003_1: ', scx, scy);

    //print(scx, scy)
    [scy[0], scy[1]] = [-scy[1], -scy[0]];
    if (clockwise == 1) {
        [scx[0], scx[1]] = [-scx[1], -scx[0]];
    }
    // frameRで正規化したテキストバウンディングボックスを扇形のセクター結果に加える
    vertices.forEach(v => {
        let [vx, vy] = v;
        scx[0] = min(scx[0], vx / frameR)
        scx[1] = max(scx[1], vx / frameR)
        scy[0] = min(scy[0], vy / frameR)
        scy[1] = max(scy[1], vy / frameR)
    })
    //scx = [-1, 1];
    //scy = [-1, 1];
    //g.append(draw.Path(
    //    d=f'M{frameR*scx[0]} {frameR*scy[0]} L{frameR*scx[1]} {frameR*scy[0]} {frameR*scx[1]} {frameR*scy[1]} {frameR*scx[0]} {frameR*scy[1]} Z', 
    //    stroke='red', fill='none' ,stroke_width=1
    //))
    g.appendChild(
        createSVGElement('path', {
            'stroke': 'red', 'fill': 'none', 'stroke-width': '1',
            'd': M(frameR * scx[0], frameR * scy[0]) +
                LL(frameR * scx[1], frameR * scy[0], frameR * scx[1], frameR * scy[1]) +
                L(frameR * scx[0], frameR * scy[1])
        })
    )

    let w = round(frameR * Math.abs(scx[1] - scx[0]), 2)
    let h = round(frameR * Math.abs(scy[1] - scy[0]), 2)
    //d = draw.Drawing(w + 2 * padding, h + 2 * padding, origin = (round(frameR*scx[0]-padding, 2),round(frameR*scy[0]-padding, 2)))

    let wd = round(w + 2 * padding, 2);
    let ht = round(h + 2 * padding, 2);

    const d = document.createElementNS(SVG_NS, "svg");
    d.setAttribute('id', 'SVG-' + funcName),
        d.setAttribute("xmlns", SVG_NS);
    d.setAttribute("width", `${wd}`);
    d.setAttribute("height", `${ht}`);
    d.setAttribute("viewBox", `${round(frameR * scx[0] - padding, 2)} ${round(frameR * scy[0] - padding, 2)} ${wd} ${ht}`);
    
    /***'''
    w,h = 320,220
    d = draw.Drawing(w, h, origin='center') 
    '''**/

    
    d.appendChild(g)
    
    /*
    if (degree >= 15) {// 角度が小さい場合は矢印省略
        // 3. マーカーをCanvasの defs に追加
        d.appendChild(g_arraow_start)
        d.appendChild(g_arraow_end)
    }
    //    d.set_pixel_scale(1)  // Set number of pixels per geometry unit
    */
    
    return d;
}
//svg = arc003_1(a, start_deg, 100, 80, 2, 28, 16, 0)


