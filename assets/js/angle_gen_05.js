"use strict";
var math = {
  pi: Math.PI,
  cos: function(t) {return Math.cos(t)},
  sin: function(t) {return Math.sin(t)},
  sqrt: function (t) { return Math.sqrt(t) }

};
export var get_inter_gen_01 = function (deg, r, R) {
  var x0 = (1 / 180) * deg;
  var x1 = math.pi * x0;
  var x2 = math.sin(x1);
  var x3 = math.sqrt(2);
  var x4 = (1 / 90) * deg;
  var x5 = math.cos(x1);
  var x6 = Math.pow(r, 2);
  var x7 = 2 * x6;
  var x8 = x3 * math.cos(math.pi * (x0 + 1 / 4));
  var x9 = math.sqrt(
    Math.pow(R, 2) + x6 * math.sin(math.pi * x4) - x7 * x8 - x7,
  );
  return tuple([
    -r * x2 -
      (1 / 2) * r * x3 * math.sin(math.pi * (x4 + 1 / 4)) +
      (1 / 2) * r +
      x5 * x9,
    r * x5 * (x8 + 1) + x2 * x9,
  ]);
};
export var get_p0 = function (deg, r, R) {
  var radn2 = ((-90 + deg) / 180) * math.pi;
  var p0 = tuple([-r + r * math.cos(radn2), r + r * math.sin(radn2)]);
  return p0;
};
export var get_pointer_points = function (Ix, Iy, deg, k, m) {
  var x0 = math.pi * ((1 / 180) * deg + (1 / 180) * k);
  var x1 = math.pi * ((1 / 180) * deg - (1 / 180) * k);
  return tuple([
    tuple([Ix - m * math.cos(x0), Iy - m * math.sin(x0)]),
    tuple([Ix - m * math.cos(x1), Iy - m * math.sin(x1)]),
  ]);
};
export var sector = function (sdeg, edeg) {
  var __left0__ = tuple([(sdeg / 180) * math.pi, (edeg / 180) * math.pi]);
  var srad = __left0__[0];
  var erad = __left0__[1];
  var scx = [0, 0];
  var scy = [0, 0];
  for (var th of (function () {
    var __accu0__ = [];
    for (var x of [0, 1 / 2, 1, 3 / 2, 2, 5 / 2, 3, 7 / 2])
      __accu0__.push(math.pi * x);
    return __accu0__;
  })() + [srad, erad])
    if (srad <= th && th <= erad) {
      scx[0] = min(scx[0], math.cos(th));
      scx[1] = max(scx[1], math.cos(th));
      scy[0] = min(scy[0], math.sin(th));
      scy[1] = max(scy[1], math.sin(th));
    }
  return tuple([scx, scy]);
};
export var get_centroid = function (a, b, c) {
  return [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3];
};
export var get_point_on_similar01 = function (pt_s, n) {
  var __left0__ = np.array(pt_s);
  var P = __left0__[0];
  var Q = __left0__[1];
  var B = __left0__[2];
  return tuple([
    ((1 - n) * (P + Q)) / 2 + n * B,
    ((1 - n) * (Q + B)) / 2 + n * P,
    ((1 - n) * (B + P)) / 2 + n * Q,
  ]);
};
export var get_point_on_similar0 = function (pt_s, n) {
  var __left0__ = np.array(pt_s);
  var P = __left0__[0];
  var Q = __left0__[1];
  var R = __left0__[2];
  var v_P = R - Q;
  var v_Q = P - R;
  var v_R = Q - P;
  var p_approx = np.sum(np.abs(v_P));
  var q_approx = np.sum(np.abs(v_Q));
  var r_approx = np.sum(np.abs(v_R));
  var total_w = p_approx + q_approx + r_approx;
  var I_approx = (p_approx * P + q_approx * Q + r_approx * R) / total_w;
  return tuple([
    (1 - n) * I_approx + n * R,
    (1 - n) * I_approx + n * P,
    (1 - n) * I_approx + n * Q,
  ]);
};


// ベクトル演算のヘルパー関数
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const mul = (a, scalar) => [a[0] * scalar, a[1] * scalar];
const sumAbs = (v) => Math.abs(v[0]) + Math.abs(v[1]); // np.sum(np.abs(v))

function get_point_on_similar(pt_s, n) {
  const [P, Q, R] = pt_s;

  // 各頂点の対辺ベクトル
  const v_P = sub(R, Q); // R - Q
  const v_Q = sub(P, R); // P - R
  const v_R = sub(Q, P); // Q - P

  // マンハッタン距離による近似長
  const p_approx = sumAbs(v_P);
  const q_approx = sumAbs(v_Q);
  const r_approx = sumAbs(v_R);

  const total_w = p_approx + q_approx + r_approx;

  // 重み付き重心（近似内心）I_approx の計算
  const weighted_P = mul(P, p_approx);
  const weighted_Q = mul(Q, q_approx);
  const weighted_R = mul(R, r_approx);
  
  const sum_weighted = add(add(weighted_P, weighted_Q), weighted_R);
  const I_approx = mul(sum_weighted, 1 / total_w);

  // 内分点の計算: (1 - n) * I_approx + n * Point
  const interpolate = (Pt) => add(mul(I_approx, 1 - n), mul(Pt, n));

  return [
    interpolate(R), // wP に対応
    interpolate(P), // wQ に対応
    interpolate(Q)  // wR に対応
  ];
}


export var __kwargtrans__ = function (anObject) {
    //anObject.__kwargtrans__ = null;
    return anObject;
};

// SVG作成関数の追加
var draw = {
  Circle: function (...args) {
    if (args.length === 1) {
      const wparam = args[0];
      return createSVGElement('circle', wparam);
    } else if (args.length === 4) {
      const [x, y, r, wparam] = args;
      //console.log("引数4つの処理:", a, b, c, param);
      wparam['cx'] = round(x, 2);
      wparam['cy'] = round(y, 2);
      wparam['r'] = round(r, 2);
      return createSVGElement('circle', wparam);
    } else {
      throw new Error("引数の数が正しくありません");
    }
  },
  Text: function (str, sz, x, y, wparam) {
    wparam['x'] = `${round(x, 2)}`;
    wparam['y'] = `${round(y, 2)}`;
    wparam["font-size"] = `${round(sz, 2)}`;
    const text_element = createSVGElement("text", wparam);
    text_element.textContent = str;
    return text_element;
  },
  Group: function (wparam) {
    return createSVGElement("g", wparam);
  },
  Path: function (wparam) {
    return createSVGElement("path", wparam);
  },
  Drawing: function (w, h, wparam) {
    wparam['width'] = `${w}`;
    wparam['height'] = `${h}`;
    //console.log(wparam)
    return createSVGElement("svg", wparam);
  }
}

// 1. タプルを表すカスタムクラス（配列を拡張）
export function __Tuple__ (iterable) {
    var self = [];
    if (iterable) {
        for (var item of iterable) {
            self.push (item);
        }
    }
    self.__class__ = __Tuple__; // Pythonの型判定（type()やisinstance()）のための識別マーク
    return self;
}

// 2. Pythonの tuple() 呼び出しに対応するヘルパー関数
export function tuple (iterable) {
    if (iterable) {
        if (iterable.__class__ === __Tuple__) {
            return iterable; // すでにタプルの場合はそのまま返す
        }
        else {
            return __Tuple__ (iterable); // 新しくタプル化して返す
        }
    }
    else {
        return __Tuple__ ([]); // 引数なしの場合は空のタプルを返す
    }
}
// Stringのプロトタイプに format メソッドを定義
String.prototype.format = function (...args) {
  let index = 0;
  // {} を順番に引数の値に置き換える
  return this.replace(/\{\}/g, () => args[index++]);
};


//------------------------------------------
//
// angle_gen_03    
//
//------------------------------------------



export var angle_gen_05 = function (_degree, _frameR, start) {
  var funcName = angle_gen_05.name;
  var degree = pythonMod(_degree, 360);
  degree = (_degree == 360) ? 360 : degree;
  var g_root = drawGroup();
  var vertices = [];
  var R_val_0 = _frameR;
  var frame = (_frameR * 180) / 200;
  var r = _frameR / 5;
  var swidth = (20 * _frameR) / 200;
  var k_val = 25;
  var m_val = (15 * _frameR) / 200;
  var moji_size = (24 * _frameR) / 200;
  var p = draw.Path(__kwargtrans__({ fill: "none" }));
  var pdesc = ''
  // text の横にArcを描く
  var ptxt = createSVGElement('path', { fill: "none" });
  var ptxt_desc = ''

  //--------------------------------
  // 0 to 180
  //--------------------------------
  if (degree <= 180) {
    var r_val = r / 2;
    var R_val = frame;
    var p0 = get_p0(degree, r_val, R_val);
    var deg = 180 - degree;
    var _q = get_inter_gen_01(deg, r_val, R_val);
    var q = [-_q[0], _q[1]];
    var tpt = get_centroid(
      tuple([0, 0]),
      tuple([q[0], -q[1]]),
      tuple([frame, 0]),
    );
    g_root.append(
      draw.Circle(tpt[0], tpt[1], 2, __kwargtrans__({ fill: "red" })),
    );
    vertices.push(tuple([-R_val_0, swidth / 2]));
    vertices.push(tuple([-R_val_0, -swidth / 2]));
    vertices.push(tuple([swidth / 2, swidth / 2]));
    vertices.push(tuple([swidth / 2, -r -swidth / 2]));
    pdesc += M(-R_val_0, 0) + H(-r_val);
    var __left0__ = p0;
    var ex = __left0__[0];
    var ey = __left0__[1];
    pdesc += A(r_val, r_val, 0, 0, 0, ex, -ey);
    pdesc += L(q[0], -q[1]);
    g_root.append(draw.Circle(ex, -ey, 2, __kwargtrans__({ fill: "red" })));
    g_root.append(draw.Circle(q[0], -q[1], 2, __kwargtrans__({ fill: "red" })));
    vertices.push(tuple([ex, -ey]));
    vertices.push(tuple([q[0], -q[1]]));
    var __left0__ = get_pointer_points(q[0], q[1], degree, k_val, m_val);
    var pts = __left0__[0];
    var ptt = __left0__[1];
    g_root.append(
      draw.Circle(pts[0], -pts[1], 2, __kwargtrans__({ fill: "red" })),
    );
    g_root.append(
      draw.Circle(ptt[0], -ptt[1], 2, __kwargtrans__({ fill: "red" })),
    );
    vertices.push(tuple([pts[0], -pts[1]]));
    vertices.push(tuple([ptt[0], -ptt[1]]));
    pdesc += M(q[0], -q[1]) + L(pts[0], -pts[1]) + L(ptt[0], -ptt[1])  + Z();
    var __left0__ = get_point_on_similar(
      [
        [q[0], -q[1]],
        [pts[0], -pts[1]],
        [ptt[0], -ptt[1]],
      ],
      swidth / (_frameR/100*2+1),
    );
    var wP = __left0__[0];
    var wQ = __left0__[1];
    var wR = __left0__[2];
    vertices.push(wP);
    vertices.push(wQ);
    vertices.push(wR);
    g_root.append(draw.Circle(...wP, 2, __kwargtrans__({ fill: "red" })));
    g_root.append(draw.Circle(...wQ, 2, __kwargtrans__({ fill: "red" })));
    g_root.append(draw.Circle(...wR, 2, __kwargtrans__({ fill: "red" })));
    /*
    var tpx = -r;
    var tpy = -r_val + moji_size / 10 - r_val * math.sin((degree / 180) * math.pi);
    var startmod = pythonMod(start, 360);
    var rotate_str = rotate(-start);
    if (startmod > 90 && startmod < 270) {
      rotate_str = `rotate(${-startmod+180}) translate(${-tpx*2} ${-tpy*2}) `
    }
    var degree_text = draw.Text(
      "{}".format(degree),
      moji_size,
      tpx,
      tpy,
      __kwargtrans__({
        'font-weight': 800,
        fill: "black",
        'letter-spacing': 0,
        'text-anchor': "middle",
        'dominant-baseline': "middle",
        'font-family': "sans-serif",
        transform: rotate_str,
      }),
    );
    vertices.push([tpx, tpy - swidth]);
    g_root.append(
      draw.Circle(tpx, tpy - swidth, 2, __kwargtrans__({ fill: "green" })),
    );
    */
    // end of 0 to 180 degree section
  } else {
    //--------------------------------
    // 180 to 360
    //--------------------------------
    var deg = degree;
    var r_val = r / 2;
    var R_val = frame;
    var p0 = get_p0(-deg, r_val, R_val);
    var _q = get_inter_gen_01(degree - 180, r_val, R_val);
    var q = [-_q[0], _q[1]];
    var tpt = get_centroid(
      tuple([0, 0]),
      tuple([q[0], q[1]]),
      tuple([frame, 0]),
    );
    g_root.append(
      draw.Circle(tpt[0], tpt[1], 2, __kwargtrans__({ fill: "red" })),
    );
    vertices.push(tuple([-R_val_0, -swidth / 2]));
    vertices.push(tuple([-R_val_0, swidth / 2]));
    vertices.push(tuple([swidth / 2, -swidth / 2]));
    vertices.push(tuple([swidth / 2, 2 * r_val]));
    pdesc += M(-R_val_0, 0) + H(-r_val);
    var __left0__ = p0;
    var ex = __left0__[0];
    var ey = __left0__[1];
    pdesc += A(r_val, r_val, 0, 0, 1, ex, ey);
    pdesc += L(q[0], q[1]);
    g_root.append(draw.Circle(ex, ey, 2, __kwargtrans__({ fill: "green" })));
    g_root.append(draw.Circle(q[0], q[1], 2, __kwargtrans__({ fill: "red" })));
    vertices.push(tuple([ex, ey]));
    vertices.push(tuple([q[0], q[1]]));
    var __left0__ = get_pointer_points(q[0], q[1], -deg, k_val, m_val);
    var pts = __left0__[0];
    var ptt = __left0__[1];
    g_root.append(
      draw.Circle(pts[0], pts[1], 2, __kwargtrans__({ fill: "red" })),
    );
    g_root.append(
      draw.Circle(ptt[0], ptt[1], 2, __kwargtrans__({ fill: "red" })),
    );
    vertices.push(tuple([pts[0], pts[1]]));
    vertices.push(tuple([ptt[0], ptt[1]]));
    pdesc += M(q[0], q[1]) + L(pts[0], pts[1]) + L(ptt[0], ptt[1])  + Z();
    var __left0__ = get_point_on_similar(
      [
        [q[0], q[1]],
        [pts[0], pts[1]],
        [ptt[0], ptt[1]],
      ],
      swidth / (_frameR/100*2+1),
    );
    var wP = __left0__[0];
    var wQ = __left0__[1];
    var wR = __left0__[2];
    vertices.push(wP);
    vertices.push(wQ);
    vertices.push(wR);
    g_root.append(draw.Circle(...wP, 2, __kwargtrans__({ fill: "red" })));
    g_root.append(draw.Circle(...wQ, 2, __kwargtrans__({ fill: "red" })));
    g_root.append(draw.Circle(...wR, 2, __kwargtrans__({ fill: "red" })));
    /*
    var tpx = -r;
    var tpy = r_val - r_val * math.sin((degree / 180) * math.pi);
    var startmod = pythonMod(start, 360);
    var rotate_str = rotate(-start);
    if (startmod > 90 && startmod < 270) {
      rotate_str = `rotate(${-startmod+180}) translate(${-tpx*2} ${-tpy*2}) `
    }
    var degree_text = draw.Text(
      "{}".format(degree),
      moji_size,
      tpx,
      tpy,
      __kwargtrans__({
        'font-weight': 800,
        fill: "black",
        'letter-spacing': 0,
        'text-anchor': "middle",
        'dominant-baseline': "middle",
        'font-family': "sans-serif",
        transform: rotate_str,
      }),
    );
    vertices.push([tpx, tpy + swidth / 2]);
    g_root.append(draw.Circle(tpx, tpy, 2, __kwargtrans__({ fill: "green" })));
    */
    // end of 180 to 360 degree
  }
  var g = draw.Group(
    __kwargtrans__({
      stroke: "#FF9800",
      'stroke-width': swidth,
      'stroke-miterlimit': 5,
    }),
  );
  p.setAttribute('d', pdesc);
  g.append(p);
  
  
  //
  // TEXT
  //
  var tpx = -frame / 2;
  var tpy = -frame / 2;
  var rr = frame / 8;
  var startrr = frame / 3;
  var text_anchor = 'middle';

    
  if (degree > 90 && degree <= 180) {
    tpx = -tpx*1.5;
    tpy = tpy/2;
    startrr = frame / 2.5;
    //text_anchor = 'middle';
  }
  else if (degree > 180 && degree <= 270) {
    tpx = -tpx*1.5;
    tpy = -tpy/2;
    startrr = frame / 2.5;
    //text_anchor = 'middle';
  }
  else if (degree > 270) {
    tpx = tpx/2;
    tpy = -tpy;
    startrr = frame / 2.5;
    //text_anchor = 'middle';
  }

  var startmod = pythonMod(start, 360);
  var rotate_str = rotate(-start);
  if (startmod > 90 && startmod < 270) {
    rotate_str = `rotate(${-startmod+180}) translate(${-tpx*2} ${-tpy*2}) `
  }

  // 領域マーク
  vertices.push(tuple([tpx + moji_size, tpy]));
  vertices.push(tuple([tpx - startrr - 2 * rr, tpy]));
  vertices.push(tuple([tpx - startrr, tpy - 2 * rr]));
  vertices.push(tuple([tpx - startrr, tpy + 2 * rr]));

  /*
  if (degree < 90) {
    if (startmod > 90 && startmod < 270) {
      vertices.push(tuple([tpx + moji_size, tpy]));
      vertices.push(tuple([tpx - startrr - 2 * rr, tpy]));
      vertices.push(tuple([tpx - startrr, tpy + 2 * rr]));
    } else {
      vertices.push(tuple([tpx + moji_size, tpy]));
      vertices.push(tuple([tpx - startrr - 2 * rr, tpy]));
      vertices.push(tuple([tpx - startrr, tpy - 2 * rr]));
    }
  }
  else if (degree > 90 && degree <= 180) {
    if (startmod > 90 && startmod < 270) {
      vertices.push(tuple([tpx + moji_size, tpy]));
      vertices.push(tuple([tpx - startrr - 2 * rr, tpy]));
      vertices.push(tuple([tpx - startrr - 2 * rr, tpy + 2 * rr]));
    } else {
      vertices.push(tuple([tpx + moji_size, tpy]));
      vertices.push(tuple([tpx - startrr - 2 * rr, tpy]));
      vertices.push(tuple([tpx - startrr, tpy - 2 * rr]));
    }
  }
  else if (degree > 180 && degree <= 270) {
    vertices.push(tuple([tpx + moji_size, tpy]));
    vertices.push(tuple([tpx - startrr - 2 * rr, tpy]));
    vertices.push(tuple([tpx - startrr, tpy - 2 * rr]));
    vertices.push(tuple([tpx - startrr, tpy + 2 * rr]));
  }
  else if (degree > 270) {
    vertices.push(tuple([tpx + moji_size, tpy]));
    vertices.push(tuple([tpx - startrr - 2 * rr, tpy]));
    vertices.push(tuple([tpx - startrr, tpy - 2 * rr]));
    vertices.push(tuple([tpx - startrr, tpy + 2 * rr]));
  }
  */


  var degree_text = draw.Text(
    "{}".format(degree),
    moji_size,
    tpx,
    tpy,
    __kwargtrans__({
      'font-weight': 800,
      fill: "black",
      'letter-spacing': 0,
      'text-anchor': text_anchor,
      'dominant-baseline': 'middle',
      'font-family': "sans-serif",
      transform: rotate_str,
    }),
  );
  var radtx = degree / 180 * math.pi;
  var txcos = math.cos(radtx);
  var txsin = math.sin(radtx);
  var t_x = tpx - startrr;
  /*
  if (startmod > 90 && startmod < 270) {
    t_x = tpx + startrr + 2 * rr;
    if (degree > 90 && degree < 360) {
      t_x = tpx + startrr + rr/2;
    }
  }
  */
  var t_y = tpy;
  ptxt_desc += `M${t_x + 2*rr} ${t_y}L${t_x} ${t_y} ${t_x + 2*rr*txcos} ${t_y - 2*rr*txsin}`;
  ptxt_desc += `M${t_x + rr} ${t_y}A${rr} ${rr} 0 ${(degree > 180)?1:0} 0 ${t_x + rr*txcos} ${t_y - rr*txsin}`;
  //ptxt_desc += `M${t_x - 2*rr} ${t_y}A${2*rr} ${2*rr} 0 0 1 ${t_x - 2*rr*txcos} ${t_y - 2*rr*txsin}`;
  ptxt.setAttribute('d', ptxt_desc);
  ptxt.setAttribute('fill', 'none');
  ptxt.setAttribute('stroke', '#9C27B0');
  ptxt.setAttribute('stroke-width', 2);
  ptxt.setAttribute('transform', rotate(-start));



  vertices.push([tpx, tpy]);
  g_root.append(
    draw.Circle(tpx, tpy, 4, __kwargtrans__({ fill: "green" })),
  );






  var clockwise = 0;
  var __left0__ = sector(180, 180 + 0);
  var scx = __left0__[0];
  var scy = __left0__[1];

  function rotate_vertices(v, dg) {
    let rdg = dg / 180 * Math.PI;
    let rcos = Math.cos(rdg);
    let rsin = Math.sin(rdg);
    v.forEach((p, i) => {
      let _x = p[0];
      v[i][0] = p[0] * rcos - p[1] * rsin;
      v[i][1] = _x * rsin + p[1] * rcos;
    });

  }
  rotate_vertices(vertices, -start);




  

  const frameR = _frameR;
  for (var v of vertices) {
    var __left0__ = v;
    var vx = __left0__[0];
    var vy = __left0__[1];
    scx[0] = min(scx[0], vx / frameR);
    scx[1] = max(scx[1], vx / frameR);
    scy[0] = min(scy[0], vy / frameR);
    scy[1] = max(scy[1], vy / frameR);
  }
  
  //scx = [-1, 1];
  //scy = [-1,1];
  
  var w = round(frameR * abs(scx[1] - scx[0]), 2);
  var h = round(frameR * abs(scy[1] - scy[0]), 2);
  var padding = 10;
  var d = draw.Drawing(
    w + 2 * padding,
    h + 2 * padding,
    __kwargtrans__({
      viewBox: tuple([
        round(frameR * scx[0] - padding, 2),
        round(frameR * scy[0] - padding, 2),
        w + 2 * padding,
        h + 2 * padding,
      ]),
      id: 'SVG-' + funcName,
    }),
  );
  var gBase = drawGroup();
  gBase.append(g);
  gBase.append(g_root);
  gBase.append(
    draw.Path(
      __kwargtrans__({
        d: "M200 0H-200M0 200V-200",
        fill: "none",
        stroke: "blue",
        'stroke-width': "0.1",
      }),
    ),
  );
  gBase.append(
    draw.Circle(
      __kwargtrans__({
        cx: 0,
        cy: 0,
        r: _frameR,
        fill: "none",
        stroke: "pink".format(),
        'stroke-width': "2",
      }),
    ),
  );
  gBase.append(
    draw.Circle(
      __kwargtrans__({
        cx: r / 2,
        cy: -r / 2,
        r: r / 2,
        fill: "none",
        stroke: "black".format(),
        'stroke-width': 0.1,
      }),
    ),
  );
  gBase.append(
    draw.Circle(
      __kwargtrans__({
        cx: r / 2,
        cy: r / 2,
        r: r / 2,
        fill: "none",
        stroke: "black".format(),
        'stroke-width': 0.1,
      }),
    ),
  );
  gBase.append(
    draw.Circle(
      __kwargtrans__({
        cx: -r / 2,
        cy: -r / 2,
        r: r / 2,
        fill: "none",
        stroke: "black".format(),
        'stroke-width': 0.1,
      }),
    ),
  );
  gBase.append(
    draw.Circle(
      __kwargtrans__({
        cx: -r / 2,
        cy: r / 2,
        r: r / 2,
        fill: "none",
        stroke: "black".format(),
        'stroke-width': 0.1,
      }),
    ),
  );
  gBase.setAttribute('transform', rotate(-start));
  d.append(gBase);
  d.append(degree_text);
  d.append(ptxt);



  vertices.forEach((p, i) => {
    d.append(
      draw.Circle(
        __kwargtrans__({
          cx: p[0],
          cy: p[1],
          r: 2,
          fill: "green",
          stroke: "none"
        }),
      ),
    )
  });
  return d;
};
