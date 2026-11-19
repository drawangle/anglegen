/***
 * 
const SVG_NS = "http://www.w3.org/2000/svg";
// SVG要素を作って属性をまとめて適用する汎用関数
function createSVGElement(tagName, attributes) {
    const el = document.createElementNS(SVG_NS, tagName);
    Object.entries(attributes).forEach(([key, value]) => el.setAttribute(key, value));
    return el;
}
 */
/*
function drawArc(Degree = Number(document.getElementById("anydegree").value)) {
    //console.log('drawArc', Degree)
    // 1. 親となるSVGコンテナを作成（事前に作成してあれば不要です）
    const svgElement = document.createElementNS(SVG_NS, "svg");
    svgElement.setAttribute("id", "arc-slider"); 
    svgElement.setAttribute("width", "400");
    svgElement.setAttribute("height", "400");
    svgElement.setAttribute("viewBox", "-200 -200 400 400");

    // 3. 中の図形（例: path や circle）も名前空間付きで作成
    // 横線
    const path = createSVGElement("path", {
        "d": "M0 0 H200",
        "fill": "none",
        "stroke": "#FF9800",
        "stroke-width": "2"
    });
    //<g id="slider-knob" transform="rotate(90, 200, 200)">
    const g = createSVGElement("g", {
        "id": "slider-knob"
        //"transform": "rotate(90, 200, 200)"
    });
    //<line x1="200" y1="200" x2="200" y2="35" stroke="#FF9800" stroke-width="8" stroke-linecap="round" />
    const line = createSVGElement("line", {
        "x1": "0",
        "y1": "0",
        "x2": "0",
        "y2": "-165",
        "stroke": "#FF9800", "stroke-width": "8", "stroke-linecap": "round"
    });
    g.appendChild(line);
    //<circle cx="200" cy="35" r="14" fill="#ffffff" stroke="#7B1FA2" stroke-width="4" filter="drop-shadow(0px 3px 5px rgba(0,0,0,0.3))" />
    const circle = createSVGElement("circle", {
        "cx": "0",
        "cy": "-165",
        "r": "14",
        "fill": "#ffffff",
        "stroke": "#7B1FA2",
        "stroke-width": "4",
        "filter": "drop-shadow(0px 3px 5px rgba(0,0,0,0.3))"
    });
    g.appendChild(circle);
    //<g id="spiral"  transform="rotate(0, 200, 200)"></g>
    const gspiral = createSVGElement("g", {
        "id": "spiral"
        //"transform": "rotate(0, 0, 0)"
    });
    //<g id="point" />
    const gpoint = createSVGElement("g", {
        "id": "point"
    });
    //<text x="200" y="215" text-anchor="middle" font-family="sans-serif" font-size="48" font-weight="bold" fill="#333" id="angle-display">0°</text>
    const text = createSVGElement("text", {
        "id": "angle-display",
        "x": "0",
        "y": "15",
        "text-anchor": "middle",
        "font-family": "sans-serif",
        "font-size": "48",
        "font-weight": "bold",
        "fill": "#333"
    });
    text.textContent = "0°";
    const lap_text = createSVGElement("text", {
        "id": "lap-text",
        "x": "0",
        "y": "35",
        "text-anchor": "middle",
        "font-family": "sans-serif",
        "font-size": "20",
        "font-weight": "bold",
        "fill": "#333"
    });
    lap_text.textContent = "";

 


    // 4. 階層構造を組み立てる
    svgElement.appendChild(path);   // path を svg の中に入れる
    svgElement.appendChild(g);   // g を svg の中に入れる
    svgElement.appendChild(gspiral);   // g を svg の中に入れる
    svgElement.appendChild(gpoint);   // g を svg の中に入れる
    svgElement.appendChild(text);   // text を svg の中に入れる
    svgElement.appendChild(lap_text);   // text を svg の中に入れる

    // 5. 画面に追加
    const svgWrapper = document.getElementsByClassName("svg-wrapper");
    if (svgWrapper.length > 0) {
        svgWrapper[0].appendChild(svgElement); // svg を div の中に入れる
    }

}


// 初めにSVGエレメントを作成する
//drawArc(135)
*/


const inputEl = document.getElementById('anydegree');
const clearBtn = document.getElementById('clear-btn');

const slider = document.getElementById('arc-slider');
const knob = document.getElementById('slider-knob');
const angle_display = document.getElementById('angle-display');
const start_angle_display = document.getElementById('start-angle-display');
const end_angle_display = document.getElementById('end-angle-display');
const spiral = document.getElementById('spiral');


let isDragging = false;
let isRectDragging = false;

// SVGの viewBox 内の中心座標
const centerX = 0;
const centerY = 0;
// 現在の角度
let angle = 135;
//let startAngle = 0;
let angleStart = 0;
let dir = 1; //半時計周り:1 時計回り　-1
//let nlap = 0;
let old_y = 0;


// --- 入力イベントの処理 ---

// Enterキーを検知して描画関数を呼び出す
inputEl.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        //drawArc(inputEl.value);
        drawangle_degree()
        inputEl.blur(); // 入力完了したらスマホのキーボードを閉じる
    }
});

// A. 入力欄に文字が入力されたら「×ボタン」を表示し、空なら非表示にする
inputEl.addEventListener('input', () => {
    if (inputEl.value.length > 0) {
        clearBtn.style.display = 'block'; // 文字があれば表示
    } else {
        clearBtn.style.display = 'none';  // 空なら非表示
    }
});

// B. ×ボタンがクリックされたら、数値をクリアしてボタン自身も隠す
clearBtn.addEventListener('click', () => {
    inputEl.value = '';             // 値をクリア
    clearBtn.style.display = 'none'; // ボタンを非表示にする
    inputEl.focus();                // クリア後、すぐ再入力できるようにフォーカスを戻す
});

// --- イベントリスナーの設定（Pointer Events） ---
//startRect 判定
const rectElement = document.querySelector('rect');
function isStartRect(target) {
    // マウスの下にある要素が rect かどうかを直接判定
    const isInside = (target === rectElement);
    if (isInside) {
        console.log('rect の中にあります');
        return true;
    }
    //console.log('rect の外です');
    return false;
}

// スライダーの上でクリック/タッチされた時
slider.addEventListener('pointerdown', (e) => {
    slider.setPointerCapture(e.pointerId); // マウスが要素外に出ても追跡を維持
    if (isStartRect(e.target)) {
        isRectDragging = true;
        updateAngle(e, true);
    }
    else {
        isDragging = true;
        updateAngle(e, false);
    }
});

// 動かしている時
slider.addEventListener('pointermove', (e) => {
    if (!isDragging && !isRectDragging) return;
    if (isRectDragging) {
        console.log('rect の中にあります');
    }
    //isStartRect(e.target);
    updateAngle(e, isRectDragging);
});

// 離された時
slider.addEventListener('pointerup', (e) => {
    isDragging = false;
    isRectDragging = false;
    lastX = 0
    lastY = 0
    slider.releasePointerCapture(e.pointerId);

    angle = +document.getElementById("current-angle").textContent;
    angleStart = +document.getElementById("current-angle-start").textContent;
});


/*
svgElement.addEventListener('pointermove', (event) => {
  // マウスの下にある要素が rect かどうかを直接判定
  const isInside = (event.target === rectElement);

  if (isInside) {
    console.log('rect の中にあります');
  } else {
    console.log('rect の外です');
  }
});
*/









// 初期状態として135度の円弧を最初に描画しておく
//drawangle_degree(135);

function floor3(fval) {
    return Math.floor(fval * 1000) / 1000;
}
function floor2(fval) {
    return Math.floor(fval * 100) / 100;
}


export function draw_nob_tool(new_angle, new_start_angle = angleStart) {
    console.log('draw_nob_tool():', new_angle, new_start_angle, )
    if (+document.getElementById("current-angle-start").textContent != new_start_angle) {
        document.getElementById("current-angle-start").textContent = new_start_angle;
    }
    // 5. SVGのツマミを回転させ、テキストを更新
    //knob.setAttribute('transform', `rotate(${ 90 - new_angle}, ${centerX}, ${centerY})`);
    knob.setAttribute('transform', `rotate(${ 0 - new_angle - new_start_angle})`);
    angle_display.textContent = `${Math.abs(new_angle-0)}°`;
    start_angle_display.textContent = `${Math.trunc(new_start_angle)}°`;
    end_angle_display.textContent = `${Math.trunc(new_angle + new_start_angle)}°`;

    // SVGの描画
    //angleStart = 0;
    dir = 0;
    
    console.log('3:draw_nob_tool()')
    drawAngleTool(new_angle, new_start_angle, dir);

    // グローバル angle を初期化
    angle = new_angle;
    angleStart = new_start_angle;
}

function drawangle_degree(any_degree = Number(document.getElementById("anydegree").value)) {
    
    if (Number.isNaN(any_degree)) {
        console.log("有効な数字ではありません。何もしません。");
        return;
    }
    
    
    //finalAngle = any_degree;
    angle = any_degree % 360;
    //angle = pythonMod(any_degree, 360);

    //console.log("何周もする finalAngle angle:", any_degree, angle); //, finalAngle); 
    if (any_degree == 360) {
        angle = 360;
    }

    // 何周もするので周回数を記録しておく。
    //nlap = Math.floor(finalAngle / 360);
    old_y = 0;


    console.log('drawangle_degree():', any_degree)
    // 5. SVGのツマミを回転させ、テキストを更新
    //knob.setAttribute('transform', `rotate(${ 90 - angle}, ${centerX}, ${centerY})`);
    knob.setAttribute('transform', `rotate(${ 0 - angle})`);
    angle_display.textContent = `${Math.abs(angle-0)}°`;
    start_angle_display.textContent = `${0}°`;
    end_angle_display.textContent = `${angle}°`;

    /*
    if (Math.trunc(finalAngle/360) != 0) {
        // "750° = 2 rot. + 30°" （※rot. は rotations の略）を表示する
        document.getElementById('lap-text').textContent = `${Math.trunc(Math.abs(finalAngle) / 360)} rot. ${Math.trunc(Math.abs(finalAngle) % 360)}°`;
    } else {
        document.getElementById('lap-text').textContent = '';
    }
        549577344
    */


    // spiralの描画
    angleStart = 0;
    dir = 0;
    console.log('1:drawangle_degree')
    drawAngleTool(angle, angleStart, dir);


    // SVG 再作成 小数点以下を四捨五入するのを辞める
    //document.getElementById("current-angle").textContent = Math.trunc(angle);
    //Degree = Math.trunc(angle);
    document.getElementById("current-angle").textContent = angle;
    Degree = angle;
    document.getElementById("current-angle-start").textContent = angleStart;
    updateGallery();

    if (typeof macy == 'undefined') {return}
    // Macyに再計算させる
    // 画像の読み込み完了後に自動で再計算を実行
    macy.runOnImageLoad(function () {
        macy.recalculate();
    }, true); // 第2引数を true にすると、読み込み完了時だけでなく即時実行も試みます

}

function unsign(value) {
    return -Math.sign(value); // 値が正なら-1、負なら1を返す
}



let old_angle = 0;
let old_start = 0;
// 回転角と、スタート角度（右端を0、半時計回りを正方向）
//function drawAngleTool(扇型の角度、扇型の開始角、方向は0):
function drawAngleTool(_angle, _start, _dir) {
    if (old_angle == _angle && old_start == _start) {
        return;
    }
    old_start = _start;
    old_angle = _angle;
    console.log('drawAngleTool: _angle _start _dir=',_angle, _start, _dir)

    // 3. SVG要素の作成 (名前空間の指定が必須)
    const svgNS = "http://www.w3.org/2000/svg";
    const path = document.createElementNS(svgNS, "path");
    // 1. パスのコマンドを格納する配列を作る
    const dSegments = [];
    // 2. 最初の移動と直線をいれる
    const [cx, cy] = [centerX, centerY]; // 中心
    const r = 60;
    let [sx, sy] = [cx + r, cy] // 中心から右に60の位置が開始点(初期状態)
    let rad_arc = ((_angle + _start) * Math.PI) / 180; // 度をラジアンに変換
    let rad_start = (_start * Math.PI) / 180; // 度をラジアンに変換
    
    [sx, sy] = [cx + r * Math.cos(rad_start), cy - r * Math.sin(rad_start)] 

    // 開始角度矩形を回転させておく
    const startRectElement = document.getElementById('start-rect');
    startRectElement.setAttribute('transform', `rotate(${-_start}, 0, 0)`);

    // 3. 後から好きなタイミングで追加していく
    // 反時計回りはプラス角度方向、時計回りはマイナス方向
    let _sx = sx;

    const drift_a = 0.001
    let drift_angle = 0

    let [ex, ey] = [sx, sy];

    let i = 0;
    let w = 0;
    //半径
    let _r = r;
    //中心x
    let _cx = 0;
    ex = floor3(_cx + _r * Math.cos(rad_arc));
    ey = floor3(cy - _r * Math.sin(rad_arc));
    // 弧の大小、向き
    const large = Number(Math.abs((_angle) > 180));
    const sweep = _dir;
    if (_angle != 360) {
        dSegments.push(`M ${sx} ${sy}`);
        dSegments.push(`A ${_r} ${_r}  0 ${large} ${sweep}  ${ex} ${ey}`);
    }
    else {
        dSegments.push(`M ${_r} ${0}`);
        dSegments.push(`A ${_r} ${_r}  0 ${large} ${sweep}  ${-r} ${0}`);
        dSegments.push(`A ${_r} ${_r}  0 ${large} ${sweep}  ${r} ${0}`);
    }
   

    // 4. 配列をスペース区切りの文字列にして、d属性に一気にセットする
    path.setAttribute("d", dSegments.join(" "));
    path.setAttribute("stroke", "#ff4081");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke-width", "6");
    path.setAttribute("filter", "drop-shadow(0px 3px 5px rgba(0,0,0,0.3))");

    // 5. 要素を組み立てて画面に配置する
    spiral.innerHTML = ""; // いま中にある path をすべて消去
    spiral.appendChild(path); // svg g の中にpathを入れる

    /*
    if (_angle == 0) {
        const point = document.getElementById('point');
        point.innerHTML = "";
        return;
    }*/

    // 矢印のやじり(point)を描画する
    // 反時計回りプラス方向は右端では上、左端は下向き。時計回りは右端下、左端上方向
    const point = document.getElementById('point');
    const path_p = document.createElementNS(svgNS, "path");
    // 矢印のやじり(point)を描画する
    // 点H
    let frameR = _r;
    let t_a = Math.min(0.3, 20/_r); //羽の長さ
    let t = Math.min(0.05, 5/_r); //左右の広がり
    let hx = floor3(frameR * Math.cos(rad_arc));
    let hy = floor3(-frameR * Math.sin(rad_arc));
    /*
    let hx1 = floor3( frameR*(1-t) * Math.cos(rad_arc + unsign(_angle)*t_a));
    let hy1 = floor3(-frameR*(1-t) * Math.sin(rad_arc + unsign(_angle)*t_a));
    let hx2 = floor3( frameR*(1+t) * Math.cos(rad_arc + unsign(_angle)*t_a));
    let hy2 = floor3(-frameR * (1 + t) * Math.sin(rad_arc + unsign(_angle) * t_a));
    */
    let hx1 = floor3(frameR * (1 - t) * Math.cos(rad_arc + ((dir == 0)?-1:1) * t_a));
    let hy1 = floor3(-frameR*(1-t) * Math.sin(rad_arc + ((dir == 0)?-1:1)*t_a));
    let hx2 = floor3( frameR*(1+t) * Math.cos(rad_arc + ((dir == 0)?-1:1)*t_a));
    let hy2 = floor3(-frameR * (1 + t) * Math.sin(rad_arc + ((dir == 0)?-1:1) * t_a));
    
    //やじりを実際の位置に移動させるためのずれを計算する
    let d_x = ex - hx;
    let d_y = ey - hy;

    //g.append( draw.Lines(hx1, hy1, hx, hy, hx2, hy2, stroke='blue', stroke_width=1, close=False, fill='none'))
    path_p.setAttribute("d", `M${hx1+d_x} ${hy1+d_y} L${hx+d_x} ${hy+d_y} L${hx2+d_x} ${hy2+d_y}`);
    path_p.setAttribute("stroke", "#ff4081");
    path_p.setAttribute("fill", "none");
    path_p.setAttribute("stroke-width", "4");
    path_p.setAttribute("stroke-linejoin", "round");
    point.innerHTML = "";
    point.appendChild(path_p);
}

// 前回のマウス位置を保持する変数（原点からの相対座標）
let lastX = 0;
let lastY = 0;

// マウスが動いたときに呼ばれる関数
function onMouseMove(currentMouseX, currentMouseY, originX, originY) {
    //console.log(currentMouseX, currentMouseY);
    
    // 1. 原点を基準とした現在の相対座標に変換
    const curX = currentMouseX - originX;
    const curY = currentMouseY - originY;
    
    // 初回フレーム時は前回位置を更新して終了
    if (lastX === 0 && lastY === 0) {
        lastX = curX;
        lastY = curY;
        return 0;
    }

    // 2. 2つのベクトルの長さの平方（2乗）を計算
    // Math.sqrt() を避けるため、2乗のまま計算に使います
    const lastLengthSq = lastX * lastX + lastY * lastY;
    const curLengthSq = curX * curX + curY * curY;
    
    // 原点付近でのゼロ除算（NaN）を防ぐ安全弁
    if (lastLengthSq < 0.0001 || curLengthSq < 0.0001) return 0;

    // 3. 外積（クロス積）を計算
    const crossProduct = lastX * curY - lastY * curX;

    // 4. 【超軽量】微小角近似による角度増減（ラジアン）の計算
    // 外積をそれぞれの長さで割ることで sin(Δθ) を抽出し、それをそのまま角度(rad)とする
    const deltaAngleRad = crossProduct / Math.sqrt(lastLengthSq * curLengthSq);
    
    // 次のフレームのために現在の座標を保存
    lastX = curX;
    lastY = curY;

    // 度数法（degree）が必要な場合は、最後に掛け算を1回するだけ
    return deltaAngleRad * (180 / Math.PI);
}

// 反時計回り＋方向。時計回りー方向は考えないことにする
// 角度を計算してUIを更新する関数。
// 終了角で弧の大きさ（角度）を決め、開始角は扇型の回転角とする
// isStartChange が真なら、開始角の四角をドラッグしている状態
function updateAngle(event, isStartChange) {

    //console.log('startFlg=', isStartChange);

    //let angle = document.getElementById("anydegree").value; // 現在の値


    // 1. スライダー（SVG）の画面上の位置とサイズを取得
    const rect = slider.getBoundingClientRect();
    
    // 2. クリック/タッチされた位置を、SVG内の相対座標に変換
    const x = event.clientX - rect.left - (rect.width / 2);
    const y = -(event.clientY - rect.top - (rect.height / 2));
    // ハンドラを呼ぶ
    let d_angle = onMouseMove(x, y, 0, 0);

    //中心からの角度変化差分が得られた。これは、終了角か開始角のどちらかの変化分。
    if (!isStartChange) {
        /*
        let v = x ** 2 + y ** 2;
        if (v < 80 ** 2 && v > 60 ** 2) {
            // 5度ごとにする。角度が増加方向なら+1、減少方向なら-1する Math.sign() を使う
            angle = (Math.sign(d_angle) + Math.trunc(angle / 5)) * 5; //小数点以下を切り捨てて5倍
        }
        else {
            angle += d_angle
        }
        */
        angle += d_angle
        // -360 to 360 
        angle = angle % 360;

       
    }
    else {
        // 開始角度を変える.
        angleStart += d_angle;

        // -360 to 360
        angleStart = angleStart % 360;
        //console.log('""""',angle, angleStart, diff);
    }
    //console.log('====',angle, angleStart);

    dir = 0;//方向は固定

    //console.log(event.clientX, event.clientY, "x y angle:", x, y, Math.trunc(angle), Math.trunc(finalAngle), d_angle, lastX, lastY, ' v=',v); //小数部の桁を取り除く

    old_y = y;

    // 終了角度を5°おきにする
    //console.log(angle);
    let _angle = angle;
    if (!isStartChange) {
        let v = x ** 2 + y ** 2;
        //console.log(v ** 0.5);
        /*
        if (v < 80 ** 2 && v > 60 ** 2) { //丸の中は5度おき
            // 5度ごとにする。
            _angle = Math.trunc(_angle / 5) * 5; //小数点以下を切り捨て後5倍
        }
        */
    }
    // 開始角度は15°おきにする
    let _start = angleStart;

    //_start = Math.trunc(_start / 15) * 15; //小数点以下を切り捨て後15倍
    _start = Math.trunc(_start); //小数点以下を切り捨て

    //console.log('====', angle, _start);
    if (_angle < 0) {
        _angle += 360;
    }

    // 5. SVGのツマミを回転させ、テキストを更新
    knob.setAttribute('transform', `rotate(${ 0 - _angle - _start}, ${centerX}, ${centerY})`);
    const old_value = document.getElementById("anydegree").value;
    const old_value_start = end_angle_display.textContent;
    end_angle_display.textContent = `${Math.trunc(_angle + _start)}°`;


    start_angle_display.textContent = `${Math.trunc(_start)}°`;
    angle_display.textContent = `${Math.trunc(Math.abs(_angle))}°`;
    const now_value = Math.trunc(_angle);
    document.getElementById("anydegree").value = now_value;


    console.log('2:updateAngle():',_angle, _start, isStartChange)
    drawAngleTool(_angle, _start, dir);

    clearBtn.style.display = 'block'; // 文字があれば消去☓を表示


    /////////////////////////////////////////////
    // ここで目的の数値をJavaScriptの他の処理に渡せます
    /////////////////////////////////////////////
    // console.log("現在の中心角:", angle);
    // spiralの描画
    const current_deg = document.getElementById("anydegree").value;
    const current_start = end_angle_display.textContent;
    if (old_value != current_deg || old_value_start != current_start) {
        //console.log('0.updateAngle', old_value, current_deg, _start);
        document.getElementById("current-angle").textContent = current_deg;
        Degree = +current_deg; //  数値にしてグローバル変数に格納
        document.getElementById("current-angle-start").textContent = _start;
        //console.log('updateAngle', old_value, current_deg, angle, angleStart, _start, dir);
        
        // SVG再作成
        updateGallery();

        if (typeof macy == 'undefined') {return}
        // Macyに再計算させる
        // 画像の読み込み完了後に自動で再計算を実行
        macy.runOnImageLoad(function () {
            macy.recalculate();
        }, true); // 第2引数を true にすると、読み込み完了時だけでなく即時実行も試みます

    }


}

function getRandomInt(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
}

