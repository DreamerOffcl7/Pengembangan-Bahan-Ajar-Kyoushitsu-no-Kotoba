var D=[
["がくせい","gakusee","murid / mahasiswa",0],["せんせい","sensee","guru / dosen",0],["じゅこうしゃ","jukoosha","peserta",0],["みなさん","minasan","semuanya",0],["みんな","minna","semuanya (akrab)",0],["ともだち","tomodachi","teman",0],["となりの ひと","tonari no hito","orang di sebelahmu",0],["がっこう","gakkoo","sekolah",0],["じむしつ","jimushitsu","ruang tata usaha",0],["じゅぎょう","jugyoo","pelajaran",0],["クラス","kurasu","kelas / pelajaran",0],["きょうしつ","kyooshitsu","ruang kelas",0],
["いす","isu","kursi",1],["つくえ","tsukue","meja",1],["えんぴつ","enpitsu","pensil",1],["ペン","pen","pulpen",1],["けしごむ","keshigomu","penghapus",1],["ノート","nooto","buku catatan",1],["じしょ","jisho","kamus",1],["けいたいでんわ","keetai-denwa","ponsel",1],["きょうかしょ","kyookasho","buku pelajaran",1],["ページ","peeji","halaman",1],["コンピューター","konpyuutaa","komputer",1],["ホワイトボード","howaito-boodo","papan tulis putih",1],
["もんだい","mondai","soal / masalah",2],["こたえ","kotae","jawaban",2],["ばんごう","bangoo","nomor",2],["まる","maru","lingkaran (benar)",2],["ばつ","batsu","silang (salah)",2],["れい","ree","contoh",2],["かいわ（を）します","kaiwa (o) shimasu","bercakap-cakap",2],["いいます","iimasu","berkata",2],["ききます","kikimasu","mendengarkan",2],["みます","mimasu","melihat",2],["よみます","yomimasu","membaca",2],["はなします","hanashimasu","berbicara",2],["かきます","kakimasu","menulis / menggambar",2],["べんきょう（を）します","benkyoo (o) shimasu","belajar",2],["れんしゅう（を）します","renshuu (o) shimasu","berlatih",2],["よしゅう","yoshuu","persiapan sebelum pelajaran",2],["ふくしゅう","fukushuu","ulasan pelajaran",2],["しゅくだい","shukudai","pekerjaan rumah",2],["しけん","shiken","ujian",2],["テスト","tesuto","tes",2],["しつもん（を）します","shitsumon (o) shimasu","bertanya",2],["せつめい（を）します","setsumee (o) shimasu","menjelaskan",2],["そうだん（を）します","soodan (o) shimasu","berkonsultasi / berdiskusi",2],["チェック（を）します","chekku (o) shimasu","memeriksa",2],["コピー（を）します","kopii (o) shimasu","menyalin / memfotokopi",2],
["〜を おしえて ください","~ o oshiete kudasai","Tolong beri tahu saya ~",3],["〜って どういう いみですか","~ tte doo yuu imi desu ka","Apa arti “~”?",3],["〜を わすれました","~ o wasuremashita","Saya lupa / ketinggalan ~",3],["〜を みせて ください","~ o misete kudasai","Tolong perlihatkan ~",3],["〜を かして ください","~ o kashite kudasai","Boleh saya pinjam ~?",3],["まだです","mada desu","Belum",3],["おくれます","okuremasu","terlambat",3],["やすみます","yasumimasu","tidak masuk / istirahat",3],["もういちど いって ください","moo ichido itte kudasai","Tolong ulangi sekali lagi",3],["もうすこし ゆっくり いって ください","moo sukoshi yukkuri itte kudasai","Tolong bicara sedikit lebih pelan",3],["わかりました","wakarimashita","Saya mengerti",3],["わかりません","wakarimasen","Saya tidak mengerti",3]];
var C=["Orang & tempat","Benda di kelas","Kegiatan belajar","Ungkapan"];
var cat=-1,mode="k",deck=[],i=0,flip=false,known={},q={};
var $=function(s){return document.querySelector(s)};
function pool(){return D.filter(function(d){return cat<0||d[3]===cat})}
function shuffle(a){a=a.slice();for(var k=a.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1));var t=a[k];a[k]=a[j];a[j]=t}return a}
function speak(t){try{var u=new SpeechSynthesisUtterance(t.replace(/[（）]/g," ").replace(/〜/g,""));u.lang="ja-JP";u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function chips(){var h='<button aria-pressed="'+(cat<0)+'" data-c="-1">Semua ('+D.length+')</button>';C.forEach(function(n,k){h+='<button aria-pressed="'+(cat===k)+'" data-c="'+k+'">'+n+'</button>'});$("#chips").innerHTML=h}
function startDeck(){deck=shuffle(pool());i=0;flip=false}
function drawK(){
 var d=deck[i];var kn=known[d[0]];
 $("#view").innerHTML='<button class="board" id="bd" aria-label="Balik kartu"><span class="cat">'+C[d[3]]+'</span>'+(kn?'<span class="stamp">hafal</span>':'')+'<span class="jp">'+d[0]+'</span>'+(flip?'<span class="ro">'+d[1]+'</span><span class="id">'+d[2]+'</span>':'<span class="hint">Ketuk untuk melihat arti</span>')+'</button>'+
 '<div class="row"><button class="btn" id="pv"'+(i?'':' disabled')+'>Sebelumnya</button><span class="sp">'+(i+1)+' / '+deck.length+'</span><button class="btn" id="nx"'+(i<deck.length-1?'':' disabled')+'>Berikutnya</button></div>'+
 '<div class="row"><button class="btn" id="sn">Dengar</button><button class="btn" id="kn">'+(kn?'Belum hafal':'Sudah hafal')+'</button><button class="btn" id="sf">Acak ulang</button></div>';
 $("#bd").onclick=function(){flip=!flip;drawK()};
 $("#pv").onclick=function(){i--;flip=false;drawK()};
 $("#nx").onclick=function(){i++;flip=false;drawK()};
 $("#sn").onclick=function(){speak(d[0])};
 $("#kn").onclick=function(){known[d[0]]=!known[d[0]];drawK()};
 $("#sf").onclick=function(){startDeck();drawK()};
}
function startQ(){var p=shuffle(pool());q={list:p.slice(0,Math.min(10,p.length)),n:0,s:0,done:false}}
function drawQ(){
 if(pool().length<4){$("#view").innerHTML='<div class="card">Pilih kategori yang punya minimal 4 kata.</div>';return}
 if(q.n>=q.list.length){$("#view").innerHTML='<div class="card"><div>Skormu</div><div class="score">'+q.s+' / '+q.list.length+'</div><p>'+(q.s===q.list.length?'Sempurna!':q.s>=q.list.length*.7?'Bagus, tinggal sedikit lagi.':'Coba ulangi lewat kartu hafalan dulu.')+'</p><button class="btn main" id="rt">Main lagi</button></div>';$("#rt").onclick=function(){startQ();drawQ()};return}
 var d=q.list[q.n];var wrong=shuffle(pool().filter(function(x){return x!==d&&x[2]!==d[2]})).slice(0,3);var opts=shuffle(wrong.concat([d]));
 var h='<div class="q"><div class="ro">Soal '+(q.n+1)+' dari '+q.list.length+'</div><div class="jp">'+d[0]+'</div><div class="ro">'+d[1]+'</div></div><div class="opts">';
 opts.forEach(function(o,k){h+='<button class="opt" data-k="'+k+'">'+o[2]+'</button>'});
 $("#view").innerHTML=h+'</div><div class="row"><button class="btn" id="sn">Dengar</button><span class="sp" id="fb"></span><button class="btn main" id="nx" disabled>Lanjut</button></div>';
 $("#sn").onclick=function(){speak(d[0])};
 var done=false;
 document.querySelectorAll(".opt").forEach(function(b){b.onclick=function(){if(done)return;done=true;var ok=opts[+b.dataset.k]===d;if(ok)q.s++;
  document.querySelectorAll(".opt").forEach(function(x){if(opts[+x.dataset.k]===d)x.classList.add("ok")});if(!ok)b.classList.add("bad");
  $("#fb").textContent=ok?"Benar!":"Kurang tepat";$("#nx").disabled=false;$("#nx").onclick=function(){q.n++;drawQ()}}});
}
function render(){chips();$("#tK").setAttribute("aria-selected",mode==="k");$("#tQ").setAttribute("aria-selected",mode==="q");mode==="k"?drawK():drawQ()}
$("#chips").onclick=function(e){var b=e.target.closest("button");if(!b)return;cat=+b.dataset.c;startDeck();startQ();render()};
$("#tK").onclick=function(){mode="k";render()};
$("#tQ").onclick=function(){mode="q";startQ();render()};
startDeck();startQ();render();
