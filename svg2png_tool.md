---
layout: default
title: "SVG to PNG Converter"
lang: "en"
custom_js: "/assets/js/svg2png.js"

custom_css: 
    - "/assets/css/svg2png.css"
    - "/assets/css/alert.css"

---
<!--
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link rel="stylesheet" href="/res/alert.css">

</head>
-->

# SVG to PNG Converter

ようこそ **SVG to PNG Converter** のページへ。
**SVG to PNG Converter**は**SVGテキスト**を**PNG画像**にして表示するWebツールです。
<style  type="text/css">
  .box {
    display: inline-block;
  }

  /* ボタンのレイアウト配置 */
  .btn-group {
    display: flex;
    justify-content: flex-start;
    gap: 8px;
    margin-bottom: 6px;
  }

  .btn-group button {
    padding: 4px 10px;
    font-size: 12px;
    cursor: pointer;
    border-radius: 8px;

  }
</style>

<!-- 操作ボタンエリア -->
<div class="btn-group">
    <button id="convert-btn">SVGをイメージに変換して表示</button>
    <button type="button" id="paste-btn">クリップボードからペースト</button>
    <button type="button" id="clear-btn">消去</button>
</div>

<div class="display-area">
  <div class="box">
    <h3>1. 元のSVGエレメント</h3>

    <textarea placeholder="ここにSVGテキストを入力してください" id="svg-text" cols="40" rows="5">
<svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 400 400">
<rect x="0" y="0" width="200" height="200" fill="#fff0ff" />
</svg>
    </textarea>
      
  </div>
  <div class="box">
    <h3>2. 変換後のImageオブジェクト</h3>
    <div id="result-container">
      <p style="color: #999; padding-top: 80px;">ボタンを押すと表示されます</p>
    </div>
  </div>

</div>

  <script>
    const textarea = document.getElementById('svg-text');
    const clearBtn = document.getElementById('clear-btn');
    const pasteBtn = document.getElementById('paste-btn');
    // 1. テキスト消去機能
    clearBtn.addEventListener('click', () => {
      textarea.value = '';
      textarea.focus(); // 消去後にフォーカスを当てる
    });

    // 2. クリップボードからのペースト機能
    pasteBtn.addEventListener('click', async () => {
      try {
        // Async Clipboard API を使用してクリップボードから読み込み
        const text = await navigator.clipboard.readText();
        textarea.value += text; // 現在の入力値の後ろに追記（上書きしたい場合は textarea.value = text;）
        textarea.focus();
      } catch (err) {
        alert('クリップボードからの読み込みに失敗しました。\nブラウザのアクセス許可を確認してください。');
        console.error(err);
      }
    });

    //not use
    function normal_svg2img() {
      // 1. SVGエレメントを取得
      //const svg = document.getElementById('arc-slider');
      
      // 2. SVGを文字列（XML）にシリアライズ
      //const svgString = new XMLSerializer().serializeToString(svg);
      //const svgString = document.getElementById('svg-text').innerText;
      const svgString = document.getElementById('svg-text').value;
      console.log(svgString)
      if (/<!DOCTYPE/i.test(svgString)) {
        alert('SVGs containing a DOCTYPE declaration are not allowed.');
        return;
      }
      // 先頭の <?xml ... ?> と、その直後の改行・空白を削除
      const result = svgString.replace(/<\?xml[\s\S]*?\?>\s*/i, '');
      //console.log(result)
      
      // 3. Blob（バイナリデータ）を作成
      const svgBlob = new Blob([result], { type: 'image/svg+xml;charset=utf-8' });
      const maxBytes = 2 * 1024 * 1024; // 例: 2MB 制限
      if (svgBlob.size > maxBytes) {
        alert('The SVG size is too large!!');
        return;
      }
      
      // 4. Blobからブラウザで読み込める一時的なURL（Object URL）を生成
      const blobURL = URL.createObjectURL(svgBlob);
      
      // 5. 新しい Image オブジェクトを作成
      const img = new Image();
      
      // 6. 読み込みが完了したときのアクションを定義
      img.onload = () => {
        const container = document.getElementById('result-container');
        container.innerHTML = ''; // 中身をクリア
        container.appendChild(img); // 生成したイメージ（img要素）を画面に追加
        
        // メモリリークを防ぐため、使い終わったURLを解放。ブラウザで保存とか表示などは以後、失敗する。
        URL.revokeObjectURL(blobURL);
      };
      
      // 7. ソースにBlobのURLを代入して読み込みを開始させる
      img.src = blobURL;

    }
    
    // SVGから2倍の解像度でイメージを作っている。
    document.getElementById('convert-btn').addEventListener('click', () => {
      // 1. SVGエレメントを取得
      //const svg = document.getElementById('arc-slider');
      
      // 2. SVGを文字列（XML）にシリアライズ
      //const svgString = new XMLSerializer().serializeToString(svg);
      //const svgString = document.getElementById('svg-text').innerText;
      const svgString = document.getElementById('svg-text').value;
      //console.log(svgString)
      if (/<!DOCTYPE/i.test(svgString)) {
        alert('SVGs containing a DOCTYPE declaration are not allowed.');
        return;
      }
      // 先頭の <?xml ... ?> と、その直後の改行・空白を削除
      const result = svgString.replace(/<\?xml[\s\S]*?\?>\s*/i, '');

      // 3. Blob（バイナリデータ）を作成
      const svgBlob = new Blob([result], { type: 'image/svg+xml;charset=utf-8' });
      const maxBytes = 2 * 1024 * 1024; // 例: 2MB 制限
      if (svgBlob.size > maxBytes) {
        alert('The SVG size is too large!!');
        return;
      }
      
      /*SVGはベクター形式のため、「元となるSVGの表示サイズ（または width / height 属性）」 を
      2倍にしてから Blob 化（および Image 化）することで、真の意味で
      解像度（ピクセル数・描画密度）を2倍に高めることができます。*/
      // 1. Blob から SVG テキストを取得
      const svgText = result;

      // 2. DOMParser で SVG を操作可能な状態にする
      const parser = new DOMParser();
      const svgDoc = parser.parseFromString(svgText, 'image/svg+xml');
      const svgElement = svgDoc.querySelector('svg');

      // 3. 元のサイズを取得し、2倍に変更する（数値またはpx単位に対応）
      let currentWidth = parseFloat(svgElement.getAttribute('width')) || svgElement.clientWidth;
      let currentHeight = parseFloat(svgElement.getAttribute('height')) || svgElement.clientHeight;

      if (currentWidth == 0 || currentHeight == 0) {
        const bbox = svgElement.getBBox();

        currentWidth = bbox.width || 150;
        currentHeight = bbox.height || 150;
      }


      svgElement.setAttribute('width', currentWidth * 2);
      svgElement.setAttribute('height', currentHeight * 2);

      // viewBoxが未設定の場合は元の描画領域を保つために設定しておく（崩れ防止）
      if (!svgElement.getAttribute('viewBox')) {
        svgElement.setAttribute('viewBox', `0 0 ${currentWidth} ${currentHeight}`);
      }

      console.log(svgElement.getAttribute("xmlns"))

      // 4. 2倍にしたSVGから新しく Blob と BlobURL を生成
      const doubleSvgText = new XMLSerializer().serializeToString(svgDoc);


      //  * SVGテキストの xmlns をチェックし、必要であれば修正した新しいSVGテキストを返す
      // 1. パースする前に、文字列の段階で不完全な xmlns を置換する
      const fixedSvgText = (/xmlns=/.test(doubleSvgText))?
        doubleSvgText.replace('xmlns="http://w3.org"', 'xmlns="http://www.w3.org/2000/svg"'):
        doubleSvgText.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
      //console.log(fixedSvgText);

      const doubleSvgBlob = new Blob([fixedSvgText], { type: 'image/svg+xml;charset=utf-8' });
      const blobURL = URL.createObjectURL(doubleSvgBlob);
      //console.log(blobURL)

      /*
      PCのブラウザ（ChromeやSafariなど）は、<canvas> に対しても上記の「ブラウザ・ネイティブ階層の
      C++層でのコンテキストメニュー生成」が組み込まれています。
      しかし、スマホ（iOS SafariやAndroid Chrome）のタッチインターフェースでは、以下の理由により
      長押しメニューの対象が 「DOM上の <img> 要素や <a> タグ」 に限定して実装されています。
      */
      // 5. 新しい Image オブジェクトを作成
      const img = new Image();
      
      // 6. 読み込みが完了したときのアクションを定義
      img.onload = () => {

        // Canvasの準備（SVGの描画サイズに合わせる）
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || 500;   // SVG側に width がない場合の予備
        canvas.height = img.naturalHeight || 500; // SVG側に height がない場合の予備

        const ctx = canvas.getContext('2d');

        // 背景を透明ではなく「白」にしたい場合はここで塗ります
        // ctx.fillStyle = '#ffffff';
        // ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Canvas要素にSVGを描画
        ctx.drawImage(img, 0, 0);

        /*
        const container = document.getElementById('result-container');
        container.innerHTML = ''; // 中身をクリア
        container.appendChild(canvas); // 生成したイメージ（img要素）を複写したCanvasを画面に追加
        */

        // メモリリークを防ぐため、使い終わったURLを解放
        URL.revokeObjectURL(blobURL);
        console.log('URL.revokeObjectURL: done.')
        
        /******************************************
        なぜスマホではこれが自動で動作しないのか？  
        PCのブラウザ（ChromeやSafariなど）は、<canvas> に対しても上記の「ブラウザ・ネイティブ階層の
        C++層でのコンテキストメニュー生成」が組み込まれています。
        しかし、スマホ（iOS SafariやAndroid Chrome）のタッチインターフェースでは、以下の理由により
        長押しメニューの対象が 「DOM上の <img> 要素や <a> タグ」 に限定して実装されています。
        1. タッチ操作の競合防止
        2. OSコンテキストメニューの仕様の違い: モバイルOSのコンテキストメニュー（UI）は、
        Webページ内の「画像オブジェクト（<img>）」に対してのみネイティブダイアログをトリガーするように設計されていること。
        *******************************************/
        // 1. Canvas 要素 の描画内容をData URL(PNG)に変換。 ブラウザはキャンバス上の
        // 描画結果を1枚の完成された PNG/JPEG形式のBase64文字列（data:image/png;base64,...） に焼き付けます。
        const dataUrl = canvas.toDataURL('image/png');

        // 2. スマホで長押しメニューを出すため img 要素を生成
        const resultImg = document.createElement('img');
        resultImg.src = dataUrl;
        resultImg.alt = '描画結果';

        // CSSでタッチ動作や長押しメニューを阻害しないよう指定
        resultImg.style.webkitTouchCallout = 'default';
        resultImg.style.userSelect = 'auto';

        // 3. コンテナに追加
        const imageContainer = document.getElementById('result-container');
        imageContainer.innerHTML = ''; // 中身をクリア
        imageContainer.appendChild(resultImg);

      };
      // 画像の読み込みを開始
      //img.src = 'path/to/your-image.png'; // 実際の画像パス
      img.src = blobURL;

    });


  </script>


**本Webツール**はWEBページ上で動作するため、どなたでも自由に使っていただけます。 
<hr />


## SVGからPNGに変換するツール の使い方

ここでは **本Webツール** の使用法をご説明します。

1. **元のSVGエレメント** 入力欄に**SVGテキスト**を入力し、
1. **Imageオブジェクトに変換して表示** ボタンを押すと、
1. **変換後のImageオブジェクト** の下に**PNG画像**が表示されます。
1. 完成したPNG画像はSVG画像が定義する大きさの**2倍の大きさ**で作成しています。

**SVG**はテキストコードで記述された高度な表現力を持つ、イラストの表現形式です。**テキストエディタ**で自由に記述を変更して、自分のアイデアをイラストで表現することができます。
**SVGをImageオブジェクトに変換して表示するツール** は完全に**Webブラウザ内**のみで動作するため、**PCデスクトップ**、**タブレット**、**スマートフォン**などのデバイスで同じように使用できます。
自分のアイデアを直感的に表現するための**SVG**記述を、すぐに**PNG**画像フォーマットのイメージにして確認したり、それを**保存**して再度利用することができます。
設計、作図、デザイン、学習、新しい発見のために、このツールをぜひご利用ください。
---



## 内部動作: 本WEBツールの動作概要

ここでは **SVG**を**Imageオブジェクト**に変換して表示するツール の内部動作を順を追ってご説明します。

1 .  実行ボタンが押されると、**SVG形式の文字列**を**Blog**に変換
```
const doubleSvgText = new XMLSerializer().serializeToString(svgDoc);
const doubleSvgBlob = new Blob([doubleSvgText], { type: 'image/svg+xml;charset=utf-8' });
```
2 .  **Blog**の**URL**を作成し、**Imageオブジェクト**に**SVGイメージ**を作成します
```
const blobURL = URL.createObjectURL(doubleSvgBlob);
const img = new Image();
img.src = blobURL;
```

3 .  イメージ読み込みが**完了したら**、**onload()**を実行
```
img.onload = () => {
//ここに変換処理を記述する
};
```
4 .  **Canvasオブジェクト**を作成
```
const canvas = document.createElement('canvas');
canvas.width = img.naturalWidth || 500; 
canvas.height = img.naturalHeight || 500;
const ctx = canvas.getContext('2d');
```
5 .  **Canvas**に **Imageオブジェクト**の**SVGイメージ**を**複写**する
```
ctx.drawImage(img, 0, 0);
```
6 .  **Canvas要素**を**ブラウザ**の結果表示コンテナに**追加**し**画面表示**
```
const container = document.getElementById('result-container');
container.innerHTML = '';
container.appendChild(canvas); // Imageオブジェクトを複写したCanvasを追加
```

---

## 内部動作: 画像変換とファイル保存
ブラウザの機能を使いデバイス内で処理を完結させています。SVG画像、PNG画像はお使いのブラウザ内のみに保存されます。

SVGとPNGの違いを、本ツールの内部動作に関係した事項についてのみ簡潔にまとめます。実際には他にも考慮すべき点があります。

- **ブラウザの動作における相違点**　
本ツールはSVGを生成し、必要に応じてPNGに変換するという処理をしています。ブラウザの機能のみで処理できるように、JavaScriptの実装の違いやブラウザの動作が異なる点に注意して実装しました。
- **解像度・DPI**(Dots Per Inch)　
ピクセルと物理的な長さの比、画面の解像度は72DPIであるとしています。PNG画像の利用目的を考慮して画像大きさを決めることが重要です。
- **HTMLでの画面表示**
静的なHTML文を書いて画像を表示する方法について比較しています。
- **JavaScriptによる画面表示**
JavaScriptを使って画像を動的に表示する方法について比較しています。表示した画像をブラウザで操作するとき、動作が異なる場合があります。
- **クリップボードにコピーする**　
画面表示された画像をブラウザ機能を使ってクリップボードに保存し、他のグラフィックアプリへ渡すときの内部データについて述べています。
- **ファイルに保存する**　
画面表示された画像をブラウザ機能を使ってファイルに保存するとき、そのファイルに格納された画像形式について言及しています。

| 比較対象 | SVG | PNG |
| ---- | ---- |---- |
| フォーマットの特性 | ベクター形式:スケーラブル | ラスター形式 |
| 画像データの表現形式 | テキスト文書 | バイナリーデータ |
| 解像度 | 画像の大きさは**自由に可変**できる<br>出力デバイスのDPIに合わせて画像を拡縮して、目的に適した大きさにコントロールできる。**本ツールは2倍**に拡大している | **固定サイズ**<br>出力デバイスのDPIが画像の見た目の大きさを決定する |
| HTML文での画面表示方法 | SVGエレメントの埋め込み | imgエレメントに画像のURLを指定 |
| JavaScriptでの表示方法| **SVG形式Blob**のURLを**Imageオブジェクト**が参照して画像を生成する<br>**Imageオブジェクト**を document に追加して表示する  | PNG画像のURLを**Imageオブジェクト**が参照して画像を生成する<br>**Imageオブジェクト**を document に追加して表示する|
| クリップボードへの**画像のコピー** | ブラウザの機能で画像をコピーする<br>**PNG形式画像**がクリップボードにできる | 左に同じ |
| **`Imageオブジェクト`**を表示し、ブラウザで**名前をつけて画像を保存** | **`SVGファイル`**ができる<br>**SVG形式Blob**から生成したイメージは**SVG**形式になる | **`PNGファイル`**ができる |
| **`Canvasオブジェクト`**を表示し、ブラウザで**名前をつけて画像を保存** | **`PNGファイル`**ができる<br>**Imageオブジェクト**を転写して作成したイメージは**PNG**形式になる | **`PNGファイル`**ができる |

        /******************************************
        なぜスマホではこれが自動で動作しないのか？  
        PCのブラウザ（ChromeやSafariなど）は、<canvas> に対しても上記の「ブラウザ・ネイティブ階層の
        C++層でのコンテキストメニュー生成」が組み込まれています。
        しかし、スマホ（iOS SafariやAndroid Chrome）のタッチインターフェースでは、以下の理由により
        長押しメニューの対象が 「DOM上の <img> 要素や <a> タグ」 に限定して実装されています。
        1. タッチ操作の競合防止
        2. OSコンテキストメニューの仕様の違い: モバイルOSのコンテキストメニュー（UI）は、
        Webページ内の「画像オブジェクト（<img>）」に対してのみネイティブダイアログをトリガーするように設計されていること。
        *******************************************/
### ◎つまり、Canvas要素 では、スマホの場合は、イメージ保存できない。なので、Image要素にイメージをコピーする必要あり。
### Canvas要素 は、高速描画、例えばゲームなどで使用する。イメージ保存は速度が遅くなるのでできない。

----


## SVG画像をPNG画像に変換してファイルに保存する方法

- 次のテキストを**HTML**ファイルとして作成し、**ブラウザ**で表示します。
- イラストが表示され、そのイラストをクリックして **画像としてコピー**、**名前をつけて画像を保存**が実行できます。

<blockquote class="markdown-alert-note">
<p>JavaScriptソースにSVGコードを<b>文字列</b>として埋め込んで画像形式を変換しています。</p>
</blockquote>



<!---->
```javascript
<meta charset="UTF-8">
<script>
svgText = `
<!--START-->
<svg xmlns="http://www.w3.org/2000/svg" 
width="120" height="116" viewBox="-10 -106 120 116">
<path stroke="#9C27B0" fill="none" stroke-width="3" 
d="M49.99 -0.88 A50 50 0 0 0 13.78  -48.07 "/>
<path stroke="#9C27B0" fill="none" stroke-width="2" 
d="M100 0 L0 0  25.88 -96.6 "/>
<text x="59" y="-45" font-family="sans-serif" font-size="22" fill="#263238" 
font-weight="500" text-anchor="middle" dominant-baseline="central" >75°</text>
</svg>
<!--END-->
`;
// SVGからバイナリデータを作り、その場所をURLとして取得
const svgBlob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
const blobURL = URL.createObjectURL(svgBlob);

const img = new Image();

img.onload = () => {
  // Canvasの準備（SVGの描画サイズに合わせる）
  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth || 500;   // SVG側に width がない場合の予備
  canvas.height = img.naturalHeight || 500; // SVG側に height がない場合の予備
  const ctx = canvas.getContext('2d');

  // 背景を透明ではなく「白」にしたい場合はここで塗ります
  // ctx.fillStyle = '#ffffff';
  // ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Canvas要素にSVGを複写
  ctx.drawImage(img, 0, 0);
  // 使い終わったURLを解放
  URL.revokeObjectURL(blobURL);

  // Canvas 要素 の描画内容をData URL(PNG)に変換。 
  // ブラウザはキャンバス上の描画結果を1枚の完成された
  //  PNG/JPEG形式のBase64文字列（data:image/png;base64,...） に焼き付けます。
  const dataUrl = canvas.toDataURL('image/png');

  // スマホで長押しメニューを出すため img 要素を生成
  const resultImg = document.createElement('img');
  resultImg.src = dataUrl;
  resultImg.alt = '描画結果';

  // CSSでタッチ動作や長押しメニューを阻害しないよう指定
  resultImg.style.webkitTouchCallout = 'default';
  resultImg.style.userSelect = 'auto';

  // <body>に追加して表示
  document.body.appendChild(resultImg);
  // 上で revokeObjectURL(blobURL) を読んでいるが、
  // img要素からメニュー操作で画像保存ができる。
};
//SVGをimgで描画する
img.src = blobURL;
</script>
```

<a href="/assets/res/svg2clipboard_local_test12.html" target="_blank">ソースコードへのリンク</a>

<a href="/assets/res/svg2clipboard_local_test11.html" target="_blank">ソースコードへのリンク</a>

<a href="/assets/res/svg2clipboard_local_test10.html" target="_blank">ソースコードへのリンク</a>

### 作業手順: 上のテキストをそのまま貼り付けると画像に変換できます。

1. 新しいファイル `newimg.html` を作ります。ファイルの拡張子は **`.html`** にしてください
1. 空のファイル `newimg.html` をエディターなどで開き、中身を編集していきます。
1. 上のテキストをそのままコピーして、新しいhtmlファイルにペーストします。
1. 上のテキスト中の、  **`<!--START-->`**と **`<!--END-->`** の間にある **`<svg>`**から**`</svg>`**までを削除します。
1. **`角度生成ツール`** が生成したイラストの左下にある**`SVGボタン`**を押してSVGを**コピー**します。
1. 手順**4.**で削除した**`<svg>`****`</svg>`**の位置に、手順**5.** でコピーしたSVGコードを**ペースト**します。
1. ファイル `newimg.html` を保存します。
1. ファイル `newimg.html` をブラウザで開きます。置き換えたSVGコードが画像として表示されます。
1. 右マウスボタンクリック、画像の長押しなど、ブラウザの機能を使って、**画像を保存**や**画像をコピー**が可能になります。


<img src="/assets/res/saveimg-jp.png" width="250" /><img src="/assets/res/saveimg-en.png"  width="250" />


----
## 画像を2倍の大きさに拡大するときは:

1. 上の手順で作ったファイル `newimg.html` をエディターなどで開き、編集していきます。
1. 上のテキスト中にある、`<svg` の後ろにある  `width="`**`120`**`" height="`**`116`**`"` を探します。この部分はSVG画像が画面に表示される大きさを表しています。
1. **2倍**の大きさにするため、`width="`**`240`**`" height="`**`232`**`"`のように**幅**と**高さ**を**2倍**に書き換えます。
1. 保存してブラウザで開くと拡大した画像が表示されます。


<blockquote class="markdown-alert-tip">
<p>SVG画像を改造したいときも同じようにテキスト編集で修正することができます。</p>
</blockquote>

<a href="#gallery">ここをクリック</a>







---

## まとめ
- **SVGからPNGに変換するツール** を使って、SVGテキストからPNG画像に変換しファイルに保存する方法をご紹介しました。また、JavaScriptコードの主な流れをご説明し、コード実装によりブラウザの動作に差異が出ることをご報告しました。
- **SVGからPNGに変換するツール** が扱うSVGテキストやPNG画像、保存するファイルはお使いのデバイス内のみで処理され、保存されます。
- 本ツール は 100% 自由にお使いいただけます。内部での課金、ユーザー登録、機能制限などはありません。必要なだけ何度でもご利用ください。機能追加、修正点などのご要望をお気軽にお寄せください。
- 本ツール がお役に立ちましたら、ぜひ当サイトの他の関連ページもご覧ください。

---

## 関連ページ

- [角度生成 ツール](/atanyangle/anglegen_4_jp.md)
- [角度シミュレーター](/atanyangle/spiral_1_jp.md)
- [方位ナビゲーター](/atanyangle/compass_rose_1-jp.md)
- [SVGからPNGに変換するツール ](/atanyangle/svg2png_tool-jp.md)
- [角度シミュレーター【続編】](/atanyangle/spiral_2_jp.md)


----

© 2026 drawangle.com. All rights reserved.
[ホーム](../index.html) | [概要](../about.html) | [プライバシーポリシー](../privacy.html) | [利用規約 / 免責事項](../terms.html) | [お問い合わせ](../contact.html)

