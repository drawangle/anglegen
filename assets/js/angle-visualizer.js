/*
<script src="drawsvg_main.js"></script>
<script src="set_degree_tool.js"></script> 
<script src="drawsvg_001_2.js"></script>
<script src="drawsvg_003_2.js"></script>
<script src="drawsvg_006_2.js"></script>
<script src="drawsvg_007_2.js"></script>
<script src="drawsvg_008_2.js"></script>
<script src="drawsvg_012_2.js"></script>
<script src="drawsvg_014_2.js"></script>
<script src="drawsvg_015_2.js"></script>
*/


// 1. 必要なモジュールやスクリプトをインポート
import './drawsvg_main.js';
import { draw_nob_tool } from './set_degree_tool.js';
import { drawsvg_001_2 } from './drawsvg_001_2.js';
import { drawsvg_003_2 } from './drawsvg_003_2.js';
import { drawsvg_006_2 } from './drawsvg_006_2.js';
import { drawsvg_007_2 } from './drawsvg_007_2.js';
import { drawsvg_008_2 } from './drawsvg_008_2.js';
import { drawsvg_012_2 } from './drawsvg_012_2.js';
import { drawsvg_014_2 } from './drawsvg_014_2.js';
import { drawsvg_015_2 } from './drawsvg_015_2.js';

import { angle_gen_04 } from './angle_gen_04.js';
import { angle_gen_04_fat } from './angle_gen_04fat.js';
import { angle_gen_05 } from './angle_gen_05.js';
import { angle_gen_05_fat } from './angle_gen_05fat.js';

//<!-- クリップボードにイメージをコピーするツール -->
import "./clip_tools.js"



function checkAndFallbackHash() {
console.log('checkAndFallbackHash',window.location.hash)

if (window.location.hash) {
    // # を除いたID名を取得
    const targetId = decodeURIComponent(window.location.hash.slice(1));
    const targetElement = document.getElementById(targetId);
    console.log('checkAndFallbackHash_1',targetId)
    console.log('checkAndFallbackHash_1->targetElement',targetElement)

    // 指定されたIDの要素が存在しない場合
    if (!targetElement) {
    const fallbackElement = document.getElementById('gallery');
    if (fallbackElement) {
        // ハッシュを #myfunction に書き換えてフォールバック
        console.log('checkAndFallbackHash_2',targetId)
        //window.location.hash = '#svg-gallary';
        // location.replace を使うことで、#myfunction30 の履歴を #myfunction に上書きす         
        //location.replace('#svg-gallary');
        //fallbackElement.scrollIntoView();

        window.paramDegree = targetId;

        //e.preventDefault(); // 存在しないIDへの遷移（履歴追加）をキャンセル
        // 履歴を追加せずにURLのハッシュだけを変更し、要素へスクロール
        
        //history.replaceState(null, '', 'anglegen_4_jp.md');
        history.replaceState(null, '', '#gallery');

        console.log('checkAndFallbackHash_3 paramDegree =',window.paramDegree)
        updateGallery();
        if (typeof macy == 'undefined') {return}
        // Macyに再計算させる
        // 画像の読み込み完了後に自動で再計算を実行
        macy.runOnImageLoad(function () {
            macy.recalculate();
        }, true); // 第2引数を true にすると、読み込み完了時だけでなく即時実行も試みます


        fallbackElement.scrollIntoView();
    }
    }
}
}
// 1. ページ直接アクセス時（読み込み完了時）に実行
window.addEventListener('DOMContentLoaded', checkAndFallbackHash);
//document.addEventListener('DOMContentLoaded', checkAndFallbackHash);


// 2. ページ内の <a href="#..."> クリックなどでハッシュが変わった時に実行
window.addEventListener('hashchange', checkAndFallbackHash);





function isValidDegree(value) {
if (value === '' || value === null) return false;
const num = Number(value);
return Number.isInteger(num) && num >= 0 && num <= 360;
}

const gallery = document.getElementById('gallery');
// 半径
let r = 100;
// 初期角度
window.Degree = 15;
const urlParams = new URLSearchParams(window.location.search);

//var paramDegree = '';


//
// ページ初期表示 
//
function initPage() {
console.log('initPage()->parameter degree: ',urlParams.get('degree'),' hash: ', window.location.hash)
//str -> int()
//const paramDegree = urlParams.get('degree')
Degree = +urlParams.get('degree') || 135; // 指定がない場合は 135 にする.
if (-360 > Degree || Degree > 360) {
    Degree = 135;
}


// location.hashに数字があったらそれは角度とみなす
// # を除いたhash名を取得
const hashDegree = window.location.hash.slice(1);
if (isValidDegree(hashDegree)) {
    Degree = Number(hashDegree);
    window.location.hash = '';
    history.replaceState(null, '', '#gallery');

}

if (window.location.search) {
    //window.location.search = ''; //これはダメ。強制的にリロードされる。無限ループ
    // パス（/mypage.html）と ハッシュ（#myfunction）だけを結合して、クエリ（?〜）を除外したURLを作成
    const cleanUrl = window.location.pathname + window.location.hash;
    // 履歴を増やさずにアドレスバーのURLだけを更新する
    history.replaceState(null, '', cleanUrl);
}
//console.log(Degree);
//const paramDegree = window.location.hash
//console.log(paramDegree);
//window.location.hash = "#svg-garally";


setupGallery();

initGallery();

}


// タスクリスト
const taskList = [
    { fn: drawsvg_001_2, args: [Degree, r, 0] },
    { fn: drawsvg_003_2, args: [Degree, r, 0] },
    { fn: drawsvg_006_2, args: [Degree, r, 0] },
    { fn: drawsvg_007_2, args: [Degree, r, 0] },
    { fn: drawsvg_008_2, args: [Degree, r, 0] },
    { fn: drawsvg_012_2, args: [Degree, r, 0] },
    { fn: drawsvg_014_2, args: [Degree, r, 0] },
    { fn: angle_gen_04, args: [Degree, r, 0] },
    { fn: angle_gen_04_fat, args: [Degree, r, 0, 132, 66,40,25] },
    { fn: angle_gen_05, args: [Degree, r, 0] },
    { fn: angle_gen_05_fat, args: [Degree, r, 0, 132, 66,40,25] },
    { fn: drawsvg_015_2, args: [Degree, r, 0] }

];





window.setupGallery = function() {


    const finalAngle = Degree;
    console.log('setupGallery(): Degree= ', Degree)
    document.getElementById('anydegree').value = Degree // 入力欄の数値を更新する
    //Degree = document.getElementById('anydegree').value;
    document.getElementById('current-angle').textContent = Degree // divに埋めている数値も更新する



    draw_nob_tool(Degree); // ページを最初に開いたときのノブを指定の角度に変更

    // forEachで実行と後処理を行う
    taskList.forEach(task => {
        // 1. ラッパー要素の作成
        const wrapper = document.createElement('div');
        wrapper.className = 'gallery-item';
        // 1. style プロパティ経由で背景色を設定する（最も一般的）
        wrapper.style.backgroundColor = '#ECEFF1'; //Blue Grey 50
        // id を付与
        wrapper.id = task.fn.name;
        // 関数を実行する前にパラメータを設定する
        task.args[0] = Degree;
        // 1. 関数を実行して結果を受け取る
        const result = task.fn(...task.args);

        const buttons = document.createElement('div');
        buttons.className = 'container'
        //buttons.insertAdjacentHTML(
        //'beforeend',
        //'<button class="copy-svg-btn" data-tooltip="SVGをクリップボードにコピー">To SVG</button>' +
        //'<button class="copy-png-btn" data-tooltip="PNGをクリップボードにコピー">To PNG</button>')
        buttons.insertAdjacentHTML(
        'beforeend',
        '<button class="copy-svg-btn" data-tooltip="Copy the SVG to the clipboard.>To SVG</button>' +
        '<button class="copy-png-btn" data-tooltip="Copy the PNG to the clipboard.">To PNG</button>')
        wrapper.appendChild(buttons);

        // 2. 受け取った結果を使って後処理を行う
        wrapper.appendChild(result);
        gallery.appendChild(wrapper);
    });

    console.log('setupGallery end', Degree)

};

window.Degree;
function setDegree(deg) {
    Degree = Number(deg); // 角度をこの数値に変更する
    document.getElementById("current-angle-start").textContent = 0; //開始角度は0に戻しておく
    document.getElementById('anydegree').value = Degree; // 角度表示も新しい角度にする
    document.getElementById('current-angle').textContent = Degree // divに埋めている数値も更新する
}

//function updateGallery() {
window.updateGallery = function() {
    console.log('updateGallery()_0: Degree', Degree, ' ,paramDegree:', window.paramDegree)
    Degree = +document.getElementById('anydegree').value;
    //console.log('updateGallery', Degree)
    console.log('updateGallery()_1: Degree', Degree, ' ,paramDegree:', window.paramDegree)

    if (isValidDegree(window.paramDegree)){
        // #ハッシュが数字なので角度が指定されている。
        console.log('updateGallery()_3: hash is degree Number', window.paramDegree )
        setDegree(window.paramDegree);
    }

    // 入力欄に文字を表示したい。
    //let inputEl = document.getElementById('anydegree');
    let inputEl = {};
    // paramDegree が数字でなく角度種別の場合
    if (window.paramDegree == 'acute-angle') {
        draw_nob_tool(20, 0);
        setDegree(20);
        inputEl.value = '鋭角'
        taskList.forEach(task => {
        task.args[0] = getRandomInt(1, 90); //ランダムな角度 鋭角
        task.args[2] = 0; // start=0
        });
        //console.log('ランダムな角度 鋭角', taskList[0].args[0]);
    }
    else if (window.paramDegree == 'right-angle') {
        draw_nob_tool(90, 0);
        setDegree(90);
        inputEl.value = '直角'
        taskList.forEach(task => {
        task.args[0] = 90; //90度 鋭角
        task.args[2] = 0; // start=0
        });
    }
    else if (window.paramDegree == 'obtuse-angle') {
        draw_nob_tool(110, 0);
        setDegree(110);
        inputEl.value = '鈍角'
        taskList.forEach(task => {
        task.args[0] = getRandomInt(91, 180); //ランダムな角度 鈍角
        task.args[2] = 0; // start=0
        });
    }
    else if (window.paramDegree == 'reflex-angle') {
        draw_nob_tool(290, 0);
        setDegree(290);
        inputEl.value = '優角'
        taskList.forEach(task => {
        task.args[0] = getRandomInt(181, 360); //ランダムな角度 優角
        task.args[2] = 0; // start=0
        });
    }
    else if (window.paramDegree == 'minor-angle') {
        draw_nob_tool(70, 0);
        setDegree(70);
        inputEl.value = '劣角'
        taskList.forEach(task => {
        task.args[0] = getRandomInt(1, 180); //ランダムな角度 劣角
        task.args[2] = 0; // start=0
        });
    }
    else if (window.paramDegree == 'straight-angle') {
        draw_nob_tool(180, 0);
        setDegree(180);
        inputEl.value = '平角'
        taskList.forEach(task => {
        task.args[0] = 180; //180度 平角
        task.args[2] = 0; // start=0
        });
    }
    else if (window.paramDegree == 'full-angle') {
        setDegree(360);
        draw_nob_tool(360, 0);
        inputEl.value = '周角'
        taskList.forEach(task => {
        task.args[0] = 360; //360度 周角
        task.args[2] = 0; // start=0
        });
    }
    else{
        taskList.forEach(task => {
        // パラメータ Degree を更新する
        task.args[0] = Degree;
        if (task.args.length >= 3) {
            task.args[2] = +document.getElementById("current-angle-start").textContent;
        }
        });
        draw_nob_tool(Degree, +document.getElementById("current-angle-start").textContent)
    }
    inputEl.paramDegree = window.paramDegree;
    window.paramDegree = '';


    //最新の degree でSVGを再作成する
    taskList.forEach(task => {
        //console.log('updateGallery', task.fn.name)
        const wrapper = document.getElementById(task.fn.name);
        var oldElement = wrapper.lastChild;
        // パラメータ Degree を更新する
        //task.args[0] = Degree;
        //if (task.args.length >= 3) {
        //    task.args[2] = +document.getElementById("current-angle-start").textContent;
        //}

        // 1. 関数を実行して結果を受け取る
        const result = task.fn(...task.args);
        wrapper.removeChild(oldElement);
        wrapper.appendChild(result);
        //console.log('updateGallery task end', task.fn.name)
    });
    console.log('updateGallery end', Degree);

    if (inputEl.value) {
        document.getElementById('anydegree').value = '';
        if (document.getElementById('control-label').textContent == "Input Number") {
            // 英語の場合
            document.getElementById('anydegree').placeholder = inputEl.paramDegree.replace(/\-/g, " ");;
            console.log('window.paramDegree', inputEl.paramDegree);
        } else {
            document.getElementById('anydegree').placeholder = inputEl.value;
        }
    }
};







// 2. グローバル変数の設定（元のコードの再現）
const mes = {};
window.mes = mes;
/*
mes["tosvg_success"] = "SVGコードがクリップボードにコピーされました。";
mes["topng_success"] = "画像がクリップボードにコピーされました！他のアプリに貼り付けることができます。";
mes["copy_error"] = "コピーに失敗しました";
mes["svg_notfound"] = "SVG要素が見つかりません。";
mes["png_error"] = "PNGへの変換に失敗しました。";
*/
mes["tosvg_success"] = "The SVG code has been copied to the clipboard!";
mes["topng_success"] = "The image has been copied to the clipboard! You can paste it into other apps.";
mes["copy_error"] = "Copy failed:";
mes["svg_notfound"] = "SVG element not found.";
mes["png_error"] = "Conversion to PNG failed.";


// もし他のファイルから angle_gen_04 を呼ぶ必要がある場合は window に登録しておく
window.angle_gen_04 = angle_gen_04;

// 3. DOM構築完了時の実行処理
// type="module" はデフォルトで DOM 構築後に実行されますが、念のため分岐を入れておくと安全です
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    if (typeof initPage === 'function') {
      initPage();
    }
  });
} else {
  // すでに DOMContentLoaded が終わっている場合は即座に実行
  if (typeof initPage === 'function') {
    initPage();
  }
}



// 2. DOMの構築完了時に実行する
//document.addEventListener('DOMContentLoaded', initPage);



