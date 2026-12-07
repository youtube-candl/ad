(function(){
var LP=["ad-nemureru.html","ad-virus.html","ad-coffee.html","ad-mattress.html","ad-sidejob.html","ad-lottery.html"];
var rnd=function(){return LP[Math.floor(Math.random()*LP.length)]};
var $=function(i){return document.getElementById(i)};
var h='<div id="float" class="ad"><small>PR</small>\ud83c\udf81 ついてくる広告です <a class="btn" href="'+rnd()+'">無視不可</a></div>'
+'<div id="sticky">\ud83d\udce2 今すぐ登録で10,000ポイント!! <a href="'+rnd()+'" style="color:#fff;background:#e33;padding:4px 12px;border-radius:20px;text-decoration:none">登録</a><button class="x" id="stx" title="閉じる">×</button></div>'
+'<div id="cookie">\ud83c\udf6a 当サイトは体験向上のため、第三者の広告配信パートナー 1,284社 にデータを提供します。<br><button class="yes" id="ck">すべて同意して続ける</button> <button class="rej" id="ckr">拒否(設定は1,284社分)</button></div>'
+'<div class="ov" id="o1"><div class="modal"><button class="close" id="c1">閉じる</button><div style="font-size:2.4rem">\ud83d\udce7</div><h3>メルマガに登録して<br>「睡眠の教科書」を無料ゲット!</h3><input placeholder="メールアドレス(ダミー・送信されません)"><a class="go" href="'+rnd()+'">今すぐ無料で受け取る</a><button class="no" id="n1">いいえ、睡眠の質は低いままでいいです</button></div></div>'
+'<div class="ov" id="o2"><div class="modal"><button class="close" id="c2" disabled>あと<span id="cd">5</span>秒</button><div style="font-size:2.4rem">\ud83c\udfb0</div><h3>おめでとうございます!<br>ルーレットに当選しました</h3><p>広告を最後まで見ないと閉じられません。</p><a class="go" href="ad-lottery.html">賞品を受け取る</a></div></div>';
var w=document.createElement('div');w.innerHTML=h;document.body.appendChild(w);
document.querySelectorAll('[data-rand]').forEach(function(a){a.href=rnd()});
function on(i){$(i).classList.add('on')}function off(i){$(i).classList.remove('on')}
function cd(){var n=5,e=$('cd'),b=$('c2');e.textContent=n;b.disabled=true;b.innerHTML='あと<span id="cd">5</span>秒';var t=setInterval(function(){n--;if(n<=0){clearInterval(t);b.disabled=false;b.textContent='閉じる'}else $('cd').textContent=n},1000)}
function second(d){off('o1');setTimeout(function(){on('o2');cd()},d)}
setTimeout(function(){on('o1')},3000);
$('c1').onclick=function(){second(1500)};$('n1').onclick=function(){second(1000)};
$('c2').onclick=function(){off('o2')};
$('ck').onclick=function(){$('cookie').style.display='none'};
$('ckr').onclick=function(){$('ckr').textContent='設定を読み込み中…';setTimeout(function(){$('cookie').style.display='none'},1800)};
$('stx').onclick=function(){var s=$('sticky');s.style.bottom='-200px';setTimeout(function(){s.style.bottom='0'},2500)};
setInterval(function(){$('float').style.top=(20+Math.random()*60)+'%'},3500);
setInterval(function(){if(!document.querySelector('.ov.on')&&Math.random()<.3){on('o2');cd()}},25000);
var t=document.getElementById('timer');if(t){var s=599;setInterval(function(){s=s<=0?599:s-1;t.textContent=('0'+Math.floor(s/60)).slice(-2)+':'+('0'+s%60).slice(-2)},1000)}
})();
