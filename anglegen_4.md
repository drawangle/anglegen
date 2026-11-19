---
layout: default
title: "Interactive Angle Visualizer"
lang: "en"
custom_js: "/assets/js/angle-visualizer.js"

custom_css: 
    - "/assets/css/angle-visualizer.css"
    - "/assets/css/alert.css"
    - "/assets/css/arc_slider.css"

---
<div id='top'></div>


permalink: /

# Interactive Angle Visualizer

Welcome to the **Interactive Angle Visualizer**, a web-based tool designed for designers, students, and creators. Instantly generate, customize, and export precise geometric shapes and specific angles (such as a 135-degree angle) for your projects and studies.

## An intuitive tool to explore angles, protractor readings, and compass headings.

Rotate the lever to the desired angle or enter a value below to instantly generate diverse visual styles—from glossy colored sectors and directional arrows to precise geometric angles.

> **Whether you are learning the basics of angles in school, working on a math project, or designing a technical layout, this tool provides a clear and interactive way to master spatial concepts.**

---

## 🛠️ Interactive Tool & Generated Illustrations
<!--[ここにツール本体およびイラスト展示領域が展開されます]-->
<div hidden id="current-angle">0</div>
<div hidden id="current-angle-start">0</div>

<div id="gallery" class="gallery">


<div class="app-container gallery-item fixed-card">

  <div class="svg-wrapper">
    <svg id="arc-slider" viewBox="-120 -120 240 240" xmlns="http://www.w3.org/2000/svg">
      <g id="start-rect" transform="rotate(0, 0, 0)">
        <path d="M0,0 L100,0" fill="none" stroke="#FF9800" stroke-width="2" />
        <rect x=95 y=-1 width=24 height=26 fill='#ffffff' stroke="#7B1FA2" stroke-width="2"
            filter="drop-shadow(0px 3px 5px rgba(0,0,0,0.3))" id="start-rect13"/>
      </g>
      <g id="slider-knob" transform="rotate(-135, 0, 0)"      >
        <line x1="0" y1="0" x2="85" y2="0" stroke="#FF9800" stroke-width="8" stroke-linecap="round" />
        <circle cx="85" cy="0" r="14" fill="#ffffff" stroke="#7B1FA2" stroke-width="4" filter="drop-shadow(0px 3px 5px rgba(0,0,0,0.3))" />
      </g>
      <g id="spiral"  />
      <g id="point" />
      <text x="0" y="15" text-anchor="middle" font-family="sans-serif" font-size="48" font-weight="bold" fill="#333" id="angle-display">135°</text>
      <text x="-80" y="110" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#333" id="start-text">start:</text>
      <text x="-20" y="110" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#333" id="start-angle-display">0°</text>
      <text x="40" y="110" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#333" id="end-text">end:</text>
      <text x="90" y="110" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#333" id="end-angle-display">135°</text>
    </svg>
  </div>

  <div class="control-panel">
    <div class="control-label" id="control-label">Input Number</div>
    <div class="input-container">
      <input type="text" inputmode="numeric" id="anydegree" placeholder="135" maxlength="8">
      <button type="button" id="clear-btn">&times;</button>
    </div>
  </div>

</div>


</div>



<!--「横から順に並べたい」「隙間なく完璧に敷き詰めたい」場合は、Macy.js などの軽量ライブラリが最適です。-->
<script src="https://cdn.jsdelivr.net/npm/macy@2"></script>

<script>
  // グローバル変数として保持（後から再描画で呼び出せるようにする）
  let macy;

  // 1. 初期化処理を関数にまとめる
  function initGallery() {
    macy = Macy({
      container: '#gallery',
      trueOrder: true,
      margin: 8,
      columns: 4,
      breakAt: {
        940: 3,
        520: 2,
        400: 1
      }
    });
  }

  // 2. DOMの構築完了時に実行する
  //document.addEventListener('DOMContentLoaded', initPage);
</script>


<!-- 右上の先頭へ戻るリンク -->
<div class="back-to-top-wrap">
  <a href="#top" class="back-to-top" aria-label="Back to top">
    <span aria-hidden="true">↑</span>
    <span>TOP</span>
  </a>
</div>



## 主な角度

| 名称 | 意味 |
| --- | --- |
|<a href="#30">30</a>°| 90°（直角）を3等分した角度　 |
|<a href="#45" >45</a>°| 90°（直角）を2等分した角度 |
|<a href="#60" >60</a>°| 180°（平角）を3等分した角度 |
|<a href="#acute-angle" class='variousAngle'><ruby>鋭角<rp>(</rp><rt>えいかく</rt><rp>)</rp> </ruby></a>（えいかく）| 90°より小さい角度 |
|<a href="#right-angle"  class='variousAngle'>直角</a>（ちょっかく）| 90°  : 180°（平角）を2等分した角度
|<a href="#obtuse-angle"  class='variousAngle'>鈍角</a>（どんかく）| 90°より大きく180°より小さい角度 |
|<a href="#120" >120</a>°| 360°（周角）を3等分した角度 |
|<a href="#straight-angle"  class='variousAngle'>平角</a>| 180° : 360°（周角）を2等分した角度 |
|<a href="#minor-angle"  class='variousAngle'>劣角</a>| 0°より大きく180°より小さい角度 |
|<a href="#reflex-angle"  class='variousAngle'>優角</a>| 180°より大きく360°より小さい角度 |
|<a href="#full-angle"  class='variousAngle'>周角</a>| 360° |

<!--
|  |  |
|<a href="?degree=60#gallery" >60°</a>|  |
|<a href="?degree=70#gallery" >70°</a>|  |
|<a href="anglegen_4_jp.md?degree=80#gallery" >80°</a>|  |
|<a href="anglegen_4_jp.md?degree=90#gallery" >90°</a>|  |
-->

## 360度までのすべての角度（1以上の整数）

### 1°から180°までの角度

| 1°〜180° | 名前 | 種類 | 
| ------ | --- | --- | 
|<a href="#1">1</a> <a href="#2">2</a> <a href="#3">3</a> <a href="#4">4</a> <a href="#5">5</a> <a href="#6">6</a> <a href="#7">7</a> <a href="#8">8</a> <a href="#9">9</a> <a href="#10">10</a> <a href="#11">11</a> <a href="#12">12</a> <a href="#13">13</a> <a href="#14">14</a> <a href="#15">15</a> <a href="#16">16</a> <a href="#17">17</a> <a href="#18">18</a> <a href="#19">19</a> <a href="#20">20</a> <a href="#21">21</a> <a href="#22">22</a> <a href="#23">23</a> <a href="#24">24</a> <a href="#25">25</a> <a href="#26">26</a> <a href="#27">27</a> <a href="#28">28</a> <a href="#29">29</a> <a href="#30">30</a> <a href="#31">31</a> <a href="#32">32</a> <a href="#33">33</a> <a href="#34">34</a> <a href="#35">35</a> <a href="#36">36</a> <a href="#37">37</a> <a href="#38">38</a> <a href="#39">39</a> <a href="#40">40</a> <a href="#41">41</a> <a href="#42">42</a> <a href="#43">43</a> <a href="#44">44</a> <a href="#45">45</a> <a href="#46">46</a> <a href="#47">47</a> <a href="#48">48</a> <a href="#49">49</a> <a href="#50">50</a> <a href="#51">51</a> <a href="#52">52</a> <a href="#53">53</a> <a href="#54">54</a> <a href="#55">55</a> <a href="#56">56</a> <a href="#57">57</a> <a href="#58">58</a> <a href="#59">59</a> <a href="#60">60</a> <a href="#61">61</a> <a href="#62">62</a> <a href="#63">63</a> <a href="#64">64</a> <a href="#65">65</a> <a href="#66">66</a> <a href="#67">67</a> <a href="#68">68</a> <a href="#69">69</a> <a href="#70">70</a> <a href="#71">71</a> <a href="#72">72</a> <a href="#73">73</a> <a href="#74">74</a> <a href="#75">75</a> <a href="#76">76</a> <a href="#77">77</a> <a href="#78">78</a> <a href="#79">79</a> <a href="#80">80</a> <a href="#81">81</a> <a href="#82">82</a> <a href="#83">83</a> <a href="#84">84</a> <a href="#85">85</a> <a href="#86">86</a> <a href="#87">87</a> <a href="#88">88</a> <a href="#89">89</a> |鋭角|劣角|
|<a href="#90">90</a> | 直角|劣角|
<a href="#91">91</a> <a href="#92">92</a> <a href="#93">93</a> <a href="#94">94</a> <a href="#95">95</a> <a href="#96">96</a> <a href="#97">97</a> <a href="#98">98</a> <a href="#99">99</a> <a href="#100">100</a> <a href="#101">101</a> <a href="#102">102</a> <a href="#103">103</a> <a href="#104">104</a> <a href="#105">105</a> <a href="#106">106</a> <a href="#107">107</a> <a href="#108">108</a> <a href="#109">109</a> <a href="#110">110</a> <a href="#111">111</a> <a href="#112">112</a> <a href="#113">113</a> <a href="#114">114</a> <a href="#115">115</a> <a href="#116">116</a> <a href="#117">117</a> <a href="#118">118</a> <a href="#119">119</a> <a href="#120">120</a> <a href="#121">121</a> <a href="#122">122</a> <a href="#123">123</a> <a href="#124">124</a> <a href="#125">125</a> <a href="#126">126</a> <a href="#127">127</a> <a href="#128">128</a> <a href="#129">129</a> <a href="#130">130</a> <a href="#131">131</a> <a href="#132">132</a> <a href="#133">133</a> <a href="#134">134</a> <a href="#135">135</a> <a href="#136">136</a> <a href="#137">137</a> <a href="#138">138</a> <a href="#139">139</a> <a href="#140">140</a> <a href="#141">141</a> <a href="#142">142</a> <a href="#143">143</a> <a href="#144">144</a> <a href="#145">145</a> <a href="#146">146</a> <a href="#147">147</a> <a href="#148">148</a> <a href="#149">149</a> <a href="#150">150</a> <a href="#151">151</a> <a href="#152">152</a> <a href="#153">153</a> <a href="#154">154</a> <a href="#155">155</a> <a href="#156">156</a> <a href="#157">157</a> <a href="#158">158</a> <a href="#159">159</a> <a href="#160">160</a> <a href="#161">161</a> <a href="#162">162</a> <a href="#163">163</a> <a href="#164">164</a> <a href="#165">165</a> <a href="#166">166</a> <a href="#167">167</a> <a href="#168">168</a> <a href="#169">169</a> <a href="#170">170</a> <a href="#171">171</a> <a href="#172">172</a> <a href="#173">173</a> <a href="#174">174</a> <a href="#175">175</a> <a href="#176">176</a> <a href="#177">177</a> <a href="#178">178</a> <a href="#179">179</a> | 鈍角|劣角|
|<a href="#180">180</a> | 平角||

<!-- 右上の先頭へ戻るリンク -->
<div class="back-to-top-wrap">
  <a href="#top" class="back-to-top" aria-label="Back to top">
    <span aria-hidden="true">↑</span>
    <span>TOP</span>
  </a>
</div>



### 180°から360°までの角度

| 180°〜360° | 名前 | 
| ------ | --- |  
|<a href="#180">180</a> | 平角|
<a href="#181">181</a> <a href="#182">182</a> <a href="#183">183</a> <a href="#184">184</a> <a href="#185">185</a> <a href="#186">186</a> <a href="#187">187</a> <a href="#188">188</a> <a href="#189">189</a> <a href="#190">190</a> <a href="#191">191</a> <a href="#192">192</a> <a href="#193">193</a> <a href="#194">194</a> <a href="#195">195</a> <a href="#196">196</a> <a href="#197">197</a> <a href="#198">198</a> <a href="#199">199</a> <a href="#200">200</a> <a href="#201">201</a> <a href="#202">202</a> <a href="#203">203</a> <a href="#204">204</a> <a href="#205">205</a> <a href="#206">206</a> <a href="#207">207</a> <a href="#208">208</a> <a href="#209">209</a> <a href="#210">210</a> <a href="#211">211</a> <a href="#212">212</a> <a href="#213">213</a> <a href="#214">214</a> <a href="#215">215</a> <a href="#216">216</a> <a href="#217">217</a> <a href="#218">218</a> <a href="#219">219</a> <a href="#220">220</a> <a href="#221">221</a> <a href="#222">222</a> <a href="#223">223</a> <a href="#224">224</a> <a href="#225">225</a> <a href="#226">226</a> <a href="#227">227</a> <a href="#228">228</a> <a href="#229">229</a> <a href="#230">230</a> <a href="#231">231</a> <a href="#232">232</a> <a href="#233">233</a> <a href="#234">234</a> <a href="#235">235</a> <a href="#236">236</a> <a href="#237">237</a> <a href="#238">238</a> <a href="#239">239</a> <a href="#240">240</a> <a href="#241">241</a> <a href="#242">242</a> <a href="#243">243</a> <a href="#244">244</a> <a href="#245">245</a> <a href="#246">246</a> <a href="#247">247</a> <a href="#248">248</a> <a href="#249">249</a> <a href="#250">250</a> <a href="#251">251</a> <a href="#252">252</a> <a href="#253">253</a> <a href="#254">254</a> <a href="#255">255</a> <a href="#256">256</a> <a href="#257">257</a> <a href="#258">258</a> <a href="#259">259</a> <a href="#260">260</a> <a href="#261">261</a> <a href="#262">262</a> <a href="#263">263</a> <a href="#264">264</a> <a href="#265">265</a> <a href="#266">266</a> <a href="#267">267</a> <a href="#268">268</a> <a href="#269">269</a> |優角|
|<a href="#270">270</a> | 優角|
|<a href="#271">271</a> <a href="#272">272</a> <a href="#273">273</a> <a href="#274">274</a> <a href="#275">275</a> <a href="#276">276</a> <a href="#277">277</a> <a href="#278">278</a> <a href="#279">279</a> <a href="#280">280</a> <a href="#281">281</a> <a href="#282">282</a> <a href="#283">283</a> <a href="#284">284</a> <a href="#285">285</a> <a href="#286">286</a> <a href="#287">287</a> <a href="#288">288</a> <a href="#289">289</a> <a href="#290">290</a> <a href="#291">291</a> <a href="#292">292</a> <a href="#293">293</a> <a href="#294">294</a> <a href="#295">295</a> <a href="#296">296</a> <a href="#297">297</a> <a href="#298">298</a> <a href="#299">299</a> <a href="#300">300</a> <a href="#301">301</a> <a href="#302">302</a> <a href="#303">303</a> <a href="#304">304</a> <a href="#305">305</a> <a href="#306">306</a> <a href="#307">307</a> <a href="#308">308</a> <a href="#309">309</a> <a href="#310">310</a> <a href="#311">311</a> <a href="#312">312</a> <a href="#313">313</a> <a href="#314">314</a> <a href="#315">315</a> <a href="#316">316</a> <a href="#317">317</a> <a href="#318">318</a> <a href="#319">319</a> <a href="#320">320</a> <a href="#321">321</a> <a href="#322">322</a> <a href="#323">323</a> <a href="#324">324</a> <a href="#325">325</a> <a href="#326">326</a> <a href="#327">327</a> <a href="#328">328</a> <a href="#329">329</a> <a href="#330">330</a> <a href="#331">331</a> <a href="#332">332</a> <a href="#333">333</a> <a href="#334">334</a> <a href="#335">335</a> <a href="#336">336</a> <a href="#337">337</a> <a href="#338">338</a> <a href="#339">339</a> <a href="#340">340</a> <a href="#341">341</a> <a href="#342">342</a> <a href="#343">343</a> <a href="#344">344</a> <a href="#345">345</a> <a href="#346">346</a> <a href="#347">347</a> <a href="#348">348</a> <a href="#349">349</a> <a href="#350">350</a> <a href="#351">351</a> <a href="#352">352</a> <a href="#353">353</a> <a href="#354">354</a> <a href="#355">355</a> <a href="#356">356</a> <a href="#357">357</a> <a href="#358">358</a> <a href="#359">359</a> |優角|
|<a href="#360">360</a> | 周角 |

<!-- 右上の先頭へ戻るリンク -->
<div class="back-to-top-wrap">
  <a href="#top" class="back-to-top" aria-label="Back to top">
    <span aria-hidden="true">↑</span>
    <span>TOP</span>
  </a>
</div>


# 使い方: 角度をイラストにできます

- **丸いノブ**を動かすとレバーが回転し、その傾きに連動して、インタラクティブにイラストの角度が増減します。
- **`入力してEnter`**の入力欄に数字をいれて **`Enter`** を押すことでも生成できます。
- イラストの**右下**、**左下**に ２つの **ボタン**があります。
<img src="/assets/res/icon_SVG.svg" width="44" height="22" alt="SVG" style="vertical-align: middle;"/>ボタンを押すとSVG画像を、<img src="/assets/res/icon_PNG.svg" width="44" height="22" alt="PNG"  style="vertical-align: middle;"/>ボタンを押すとPNG画像をクリップボードにコピーします。
- コピーしたイラストは自由にご利用いただけます。
- このツールはWEBブラウザのみで動作し、完全に無料です。

<!-- 右上の先頭へ戻るリンク -->
<div class="back-to-top-wrap">
  <a href="#top" class="back-to-top" aria-label="Back to top">
    <span aria-hidden="true">↑</span>
    <span>TOP</span>
  </a>
</div>


----
## まとめ

- 任意の角度を入力すると、角度が確認できるイラストを、簡単に生成するツールをご紹介しました。
- 完成したイラストはSVG形式、PNG形式の画像として保存し、自由に使用できます。
- **角度ジェネレーター** は 100% 自由にお使いいただけます。内部での課金、ユーザー登録、機能制限などはありません。何度でもご利用いただけます。
- **角度ジェネレーター** がお役に立ちましたら、ぜひ当サイトの他の関連ページもご覧ください。
- 本ツールが生成するイラストの、新しいデザイン案について、ご要望をお待ちしています。

## 関連ツール

- [方位ナビゲーター](/atanyangle/compass_rose_1-jp.md)
- [角度ジェネレーター](/atanyangle/anglegen_4_jp.md)
- [角度シミュレーター](/atanyangle/spiral_1_jp.md)
- [【続編】角度シミュレーター](/atanyangle/spiral_2_jp.md)
- [SVGからPNGに変換するツール ](/atanyangle/svg2png_tool_jp.md)
- [正多角形ジェネレーター](/Projects/anglegen/dev/atanyangle/regularPolygon.md)



----



