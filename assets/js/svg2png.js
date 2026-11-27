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



/*
MDN – Canvas.toBlob()

最重要
CanvasからPNGを生成してimgに表示する
公式Web APIドキュメント・英語

HTMLCanvasElement.toBlob() 
このページは、今回の用途に非常に近いサンプルコードを掲載しています。
特に重要なのが、次の説明です。
canvas.toBlob() でPNGを生成
URL.createObjectURL() で画像URLを作成
img要素に設定
画像を右クリックして保存する可能性があるため、すぐにURLを解放しない
今回の議論の中で、最も直接的に参考になるページです。
*/

let previousUrl = null;

function displayPng(canvas) {
  canvas.toBlob((pngBlob) => {
    if (!pngBlob) return;

    const newUrl = URL.createObjectURL(pngBlob);

    const resultImg = document.getElementById("result");

    resultImg.onload = () => {
      if (previousUrl) {
        URL.revokeObjectURL(previousUrl);
      }

      previousUrl = newUrl;
    };

    resultImg.src = newUrl;
  }, "image/png");
}

let currentPngUrl = null;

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
    const fixedSvgText = (/xmlns=/.test(doubleSvgText)) ?
        doubleSvgText.replace('xmlns="http://w3.org"', 'xmlns="http://www.w3.org/2000/svg"') :
        doubleSvgText.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    //console.log(fixedSvgText);

    const doubleSvgBlob = new Blob([fixedSvgText], { type: 'image/svg+xml;charset=utf-8' });
    const blobURL = URL.createObjectURL(doubleSvgBlob);
    //console.log(blobURL)

    /*
    PCのブラウザ（ChromeやSafariなど）は、<canvas> に対しても上記の「ブラウザ・ネイティブ階層の
    C++層でのコンテキストメニュー生成」が組み込まれています。
    しかし、スマホ（iOS SafariやAndroid Chrome）のタッチインターフェースでは、以下の理由により
    長押しメニューの対象が 「DOM上の <img> 要素や <a>         const bbox = svgElement.getBBox();

        currentWidth = bbox.width || 150;
        currentHeight = bbox.height || 150;
    タグ」 に限定して実装されています。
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
        console.log('URL.revokeObjectURL: done.');
    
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
        /*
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
        */
        
        //一般的には大きな画像を扱う場合にtoBlob方式を推奨します。MDNもtoDataURLについて、
        // 大きな画像ではメモリやURL長の問題が起こり得るため、toBlobを推奨しています。
        // CanvasをPNG Blobに変換
        canvas.toBlob((pngBlob) => {
            if (!pngBlob) {
                console.error('PNG Blobの生成に失敗しました。');
                return;
            }

            // PNG BlobからObject URLを生成
            const pngUrl = URL.createObjectURL(pngBlob);

            const resultImg = document.createElement('img');
            //直前に表示していたPNGURLを解放する
            const oldUrl = currentPngUrl;
            resultImg.onload = () => {
                if (oldUrl) {
                    URL.revokeObjectURL(oldUrl);
                }
                currentPngUrl = pngUrl;
            };
            //PNG画像をImage要素に描画開始
            resultImg.src = pngUrl;
            resultImg.alt = '描画結果';

            resultImg.style.webkitTouchCallout = 'default';
            resultImg.style.userSelect = 'auto';

            const imageContainer = document.getElementById('result-container');
            imageContainer.innerHTML = '';
            imageContainer.appendChild(resultImg);

            // pngUrlは画像表示中には解放しない
            console.log('PNG Blob URL:', pngUrl);

        }, 'image/png');








    };
    // 画像の読み込みを開始
    //img.src = 'path/to/your-image.png'; // 実際の画像パス
    img.src = blobURL;

});
    
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
    