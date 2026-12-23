(function(){
  var q=new URLSearchParams(location.search);
  var C=Object.assign({},window.CFG||{});
  if(q.get('t'))C.titulo=q.get('t');
  if(q.get('d'))C.data=q.get('d');
  if(q.get('c'))C.cor=q.get('c');
  if(!C.titulo)C.titulo='Contagem regressiva';
  if(!C.data){C.data=new Date(Date.now()+864e5*7).toISOString();}
  var alvo=new Date(/[zZ]|[+-]\d\d:\d\d$/.test(C.data)?C.data:C.data+'-03:00');
  var inicio=C.inicio?new Date(C.inicio):null;
  if(C.cor)document.documentElement.style.setProperty('--ac','#'+C.cor.replace('#',''));
  if(C.cor2)document.documentElement.style.setProperty('--ac2','#'+C.cor2.replace('#',''));

  var $=function(id){return document.getElementById(id)};
  // fundo com fotos alternando (CFG.fotos = ['f1.jpg',...] relativo à pasta)
  if(C.fotos&&C.fotos.length){
    var bg=document.createElement('div');bg.className='bg';
    var fs=C.fotos.map(function(src,i){var d=document.createElement('div');d.className='ph'+(i===0?' on':'');d.style.backgroundImage='url("'+src+'")';bg.appendChild(d);return d});
    document.body.prepend(bg);document.body.classList.add('fotos');
    var cur=0;if(fs.length>1)setInterval(function(){fs[cur].classList.remove('on');cur=(cur+1)%fs.length;fs[cur].classList.add('on')},C.intervalo||6000);
  }
  // destaca a última palavra do título
  var w=C.titulo.trim().split(' '),last=w.pop();
  $('t').innerHTML=(w.length?esc(w.join(' '))+' ':'')+'<em>'+esc(last)+'</em>';
  document.title=C.titulo;
  $('msg').textContent=C.fim||'Chegou!';
  $('dt').textContent=alvo.toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'long',year:'numeric',timeZone:'America/Sao_Paulo'})
    +(C.hora===false?'':' · '+alvo.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',timeZone:'America/Sao_Paulo'}));
  function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function p(n){return n<10?'0'+n:''+n}
  function tick(){
    var ms=alvo-Date.now();
    if(ms<=0){document.body.classList.add('done');return}
    var s=Math.floor(ms/1000);
    $('d').textContent=Math.floor(s/86400);
    $('h').textContent=p(Math.floor(s%86400/3600));
    $('m').textContent=p(Math.floor(s%3600/60));
    $('s').textContent=p(s%60);
    $('ld').textContent=Math.floor(s/86400)===1?'dia':'dias';
    if(inicio){var tot=alvo-inicio;$('bar').style.width=Math.min(100,Math.max(0,100*(1-ms/tot)))+'%'}
    else $('barw').style.display='none';
    setTimeout(tick,1000-Date.now()%1000);
  }
  tick();
})();
