/* Condado Gadgets: paneles, implementar, planificar y pruebas. Todo corre en el navegador. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s);};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));};
function num(v){if(v==null)return NaN;v=String(v).trim().replace(/\$/g,'').replace(/\s/g,'');if(!v)return NaN;
  if(/,\d{1,2}$/.test(v)||(/,/.test(v)&&!/\./.test(v)&&!/,\d{3}(,|$)/.test(v)))v=v.replace(/\./g,'').replace(',','.');else v=v.replace(/\./g,'').replace(/,/g,'');
  return parseFloat(v);}
function nv(id){return num(($('#'+id)||{}).value);}
function fm(n,d){if(!isFinite(n))return '—';return n.toLocaleString('es-CL',{minimumFractionDigits:d||0,maximumFractionDigits:d||0});}
function clp(n){return isFinite(n)?(n<0?'-$':'$')+fm(Math.abs(Math.round(n))):'—';}
function pct(n,d){return isFinite(n)?fm(n,d==null?1:d)+' %':'—';}
function x(n){return isFinite(n)?fm(n,1)+'x':'—';}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function store(k,v){try{if(v===undefined){var r=localStorage.getItem(k);return r?JSON.parse(r):null;}localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}}
function copy(txt,btn){var done=function(){if(!btn)return;var o=btn.textContent;btn.textContent='Copiado ✓';setTimeout(function(){btn.textContent=o;},1600);};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done,function(){fb();});}else fb();
  function fb(){var t=document.createElement('textarea');t.value=txt;document.body.appendChild(t);t.select();try{document.execCommand('copy');done();}catch(e){}t.remove();}}
function download(name,txt,type){try{window.dispatchEvent(new CustomEvent('cd:gx-descarga',{detail:{archivo:name}}));}catch(e){}var b=new Blob(['\ufeff'+txt],{type:type||'text/csv;charset=utf-8'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}
function slug(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ñ/g,'n').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');}
window.CGX={num:num,fm:fm,clp:clp,pct:pct,esc:esc,copy:copy,slug:slug,store:store,download:download};

/* ---------- pestañas genéricas ---------- */
$$('[data-gx-tabs]').forEach(function(bar){var g=bar.getAttribute('data-gx-tabs');
  $$('.gx-tab',bar).forEach(function(b){b.addEventListener('click',function(){
    $$('.gx-tab',bar).forEach(function(o){o.setAttribute('aria-selected',o===b?'true':'false');});
    $$('[data-panel="'+g+'"]').forEach(function(p){p.hidden=p.getAttribute('data-t')!==b.getAttribute('data-t');});});});});
function openTab(g,t){var b=$('[data-gx-tabs="'+g+'"] [data-t="'+t+'"]');if(b)b.click();}

/* ---------- PANEL DE CRECIMIENTO ---------- */
var PK='cg-panel-v4';
var EJ={mes:[
 {n:'Septiembre',inv:1800000,imp:620000,cli:7400,lea:210,opo:120,ven:28,cn:24,ing:3900000,baj:2},
 {n:'Octubre',inv:2100000,imp:700000,cli:8100,lea:255,opo:140,ven:33,cn:28,ing:4600000,baj:3},
 {n:'Noviembre',inv:2600000,imp:910000,cli:8600,lea:262,opo:135,ven:36,cn:26,ing:5000000,baj:4}],
 canal:[
 {n:'Meta',inv:1300000,imp:560000,cli:5200,lea:170,opo:80,ven:14,cn:10,ing:2000000},
 {n:'Google',inv:1000000,imp:180000,cli:2900,lea:80,opo:52,ven:21,cn:15,ing:2850000},
 {n:'TikTok',inv:300000,imp:170000,cli:500,lea:12,opo:3,ven:1,cn:1,ing:150000}]};
var ESC0={h:6,s:[{k:'pes',n:'Pesimista',g:0,cpl:15,cie:-15,tk:-5,ch:6},{k:'mod',n:'Moderado',g:5,cpl:5,cie:0,tk:0,ch:4},{k:'opt',n:'Optimista',g:10,cpl:-10,cie:15,tk:5,ch:2.5}]};
var BIZ_IDS=['pn-tk','pn-cprod','pn-cenv','pn-com','pn-freq','pn-perm','pn-fijo','pn-act','pn-gan','pn-mcpl','pn-mcpa','pn-mctr'];
var PS=store(PK)||{};var P={mes:PS.mes||JSON.parse(JSON.stringify(EJ.mes)),canal:PS.canal||JSON.parse(JSON.stringify(EJ.canal)),cfg:PS.cfg||null,esc:PS.esc||JSON.parse(JSON.stringify(ESC0)),vista:'mes'};
var COLS={mes:[['n','Mes'],['inv','Inversión'],['imp','Impresiones'],['cli','Clics'],['lea','Leads'],['opo','Oportunidades'],['ven','Ventas'],['cn','Clientes nuevos'],['ing','Ingresos'],['baj','Bajas']],
 canal:[['n','Canal'],['inv','Inversión'],['imp','Impresiones'],['cli','Clics'],['lea','Leads'],['opo','Oportunidades'],['ven','Ventas'],['cn','Clientes nuevos'],['ing','Ingresos']]};
var HELP={inv:'Lo que gastaste en anuncios.',imp:'Veces que se mostró el anuncio.',cli:'Clics al enlace.',lea:'Personas que dejaron sus datos.',opo:'Leads que tu equipo contactó y calificó: cotizaciones o reuniones.',ven:'Todas las ventas del período, nuevas y recompras.',cn:'De esas ventas, cuántas son de clientes que compran por primera vez.',ing:'Todo lo que entró por esas ventas.',baj:'Clientes que dejaron de comprarte o se dieron de baja.'};
function biz(){var v=function(i){var n=nv(i);return isFinite(n)?n:0;};var tk=v('pn-tk'),cp=v('pn-cprod'),ce=v('pn-cenv'),com=tk*v('pn-com')/100;var cost=cp+ce+com,mg=tk-cost;
  var gan=tk*v('pn-gan')/100;var freq=v('pn-freq')||1,perm=v('pn-perm')||1;
  return {tk:tk,cp:cp,ce:ce,com:com,comp:v('pn-com'),cost:cost,mg:mg,mgp:tk?mg/tk*100:NaN,beq:mg>0?tk/mg:NaN,bobj:(mg-gan)>0?tk/(mg-gan):NaN,ganp:v('pn-gan'),
    freq:freq,perm:perm,fijo:v('pn-fijo'),act:v('pn-act'),ltv:mg*freq*perm/12,mgMes:mg*freq/12,cpl:v('pn-mcpl'),cpa:v('pn-mcpa'),ctr:v('pn-mctr')};}
function margenDe(r,Bz){return r.ing-r.ven*(Bz.cp+Bz.ce)-r.ing*Bz.comp/100;}
function calc(r,Bz,meses){Bz=Bz||biz();var fijo=Bz.fijo*(meses||1);var cac=r.cn?(r.inv+fijo)/r.cn:NaN;
  return {ctr:r.imp?r.cli/r.imp*100:NaN,cpc:r.cli?r.inv/r.cli:NaN,cpm:r.imp?r.inv/r.imp*1000:NaN,cvr:r.cli?r.lea/r.cli*100:NaN,cpl:r.lea?r.inv/r.lea:NaN,
    lo:r.lea&&r.opo?r.opo/r.lea*100:NaN,ov:r.opo?r.ven/r.opo*100:NaN,cierre:r.lea?r.ven/r.lea*100:NaN,
    cpa:r.ven?r.inv/r.ven:NaN,cac:cac,tk:r.ven?r.ing/r.ven:NaN,roas:r.inv?r.ing/r.inv:NaN,gan:margenDe(r,Bz)-r.inv-fijo,rec:r.ven?(r.ven-r.cn)/r.ven*100:NaN,
    ltvcac:isFinite(cac)&&cac>0?Bz.ltv/cac:NaN,pay:isFinite(cac)&&Bz.mgMes>0?cac/Bz.mgMes:NaN};}
function actives(Bz){var a=Bz.act,out=[];P.mes.forEach(function(r){var ini=a;a=a+(+r.cn||0)-(+r.baj||0);out.push({ini:ini,fin:a,churn:ini>0?(+r.baj||0)/ini*100:NaN});});return out;}
function x2(n){return isFinite(n)?fm(n,2)+'x':'—';}
function sem(v,meta,menor){if(!isFinite(v)||!isFinite(meta)||!meta)return 'na';var r=menor?v/meta:meta/v;return r<=1?'ok':r<=1.2?'mid':'bad';}
function semRoas(v,Bz){if(!isFinite(v)||!isFinite(Bz.beq))return 'na';return v<Bz.beq?'bad':(isFinite(Bz.bobj)&&v<Bz.bobj)?'mid':'ok';}
function dot(c){return '<span class="gx-dot '+c+'" aria-hidden="true"></span>';}
function saveP(){var c={};BIZ_IDS.forEach(function(i){c[i]=$('#'+i).value;});P.cfg=c;store(PK,{mes:P.mes,canal:P.canal,cfg:P.cfg,esc:P.esc});}
function sum(rows){var t={inv:0,imp:0,cli:0,lea:0,opo:0,ven:0,cn:0,ing:0,baj:0};rows.forEach(function(r){for(var k in t)t[k]+=+r[k]||0;});return t;}
function drawUnit(){var Bz=biz();
  var box=function(l,v,cls){return '<div class="pn-eq '+(cls||'')+'"><span>'+l+'</span><b>'+v+'</b></div>';};
  $('#pn-unit').innerHTML='<div class="pn-unit"><p class="pn-ut">Lo que te queda por cada venta</p><div class="pn-eqs">'+box('Ticket',clp(Bz.tk))+'<i>−</i>'+box('Producto',clp(Bz.cp))+'<i>−</i>'+box('Envío',clp(Bz.ce))+'<i>−</i>'+box('Comisión '+fm(Bz.comp)+' %',clp(Bz.com))+'<i>=</i>'+box('Te queda (margen)',clp(Bz.mg)+' <small>'+pct(Bz.mgp,0)+'</small>','hl')+'</div>'+
   '<div class="pn-big"><div class="pn-bk red"><span>ROAS de equilibrio</span><b>'+x2(Bz.beq)+'</b><p>Debajo de esto pierdes plata en cada venta pagada.</p></div>'+
   '<div class="pn-bk grn"><span>ROAS objetivo</span><b>'+x2(Bz.bobj)+'</b><p>Para que te quede '+fm(Bz.ganp)+' % limpio de cada venta.</p></div>'+
   '<div class="pn-bk"><span>LTV (valor del cliente)</span><b>'+clp(Bz.ltv)+'</b><p>Margen que deja un cliente en '+fm(Bz.perm)+' meses comprando '+fm(Bz.freq,Bz.freq%1?1:0)+' '+(Bz.freq===1?'vez':'veces')+' al año.</p></div>'+
   '<div class="pn-bk"><span>Costo por venta máximo</span><b>'+clp(Bz.mg)+'</b><p>Lo más que puedes pagar en anuncios por venta sin perder.</p></div></div></div>';}
function drawTable(){var rows=P[P.vista],C=COLS[P.vista];
  var h='<div class="gx-tbl-wrap"><table class="gx-tbl pn-in"><thead><tr>';
  C.forEach(function(c){h+='<th'+(HELP[c[0]]?' title="'+esc(HELP[c[0]])+'"':'')+'>'+c[1]+'</th>';});
  h+='<th></th></tr></thead><tbody>';
  rows.forEach(function(r,i){h+='<tr data-i="'+i+'">';
    C.forEach(function(c){var v=r[c[0]];h+='<td><input aria-label="'+c[1]+' fila '+(i+1)+'" data-k="'+c[0]+'" value="'+(c[0]==='n'?esc(v):fm(v||0))+'"'+(c[0]==='n'?'':' inputmode="decimal"')+'></td>';});
    h+='<td><button type="button" class="gx-x" aria-label="Quitar fila '+(i+1)+'" data-del="'+i+'">×</button></td></tr>';});
  h+='</tbody></table></div><p class="pn-leg">Pasa el cursor sobre cada columna para ver qué va ahí.'+(P.vista==='mes'?' Oportunidades = leads que tu equipo contactó y calificó.':'')+'</p>';
  $('#pn-tabla').innerHTML=h;
  $$('#pn-tabla input').forEach(function(inp){inp.addEventListener('change',function(){var i=+inp.closest('tr').getAttribute('data-i'),k=inp.getAttribute('data-k');P[P.vista][i][k]=k==='n'?inp.value:(num(inp.value)||0);saveP();drawAll();});});
  $$('#pn-tabla [data-del]').forEach(function(b){b.addEventListener('click',function(){P[P.vista].splice(+b.getAttribute('data-del'),1);saveP();drawAll();});});}
function metTable(G,rows,Bz,first,mesesFn){var h='<div class="gx-tbl-wrap"><table class="gx-tbl pn-mtab"><thead><tr><th rowspan="2">'+first+'</th>';
  G.forEach(function(g){h+='<th colspan="'+g[1].length+'" class="pn-g">'+g[0]+'</th>';});h+='</tr><tr>';
  G.forEach(function(g){g[1].forEach(function(c,j){h+='<th'+(j===0?' class="pn-gs"':'')+'>'+c[0]+'</th>';});});h+='</tr></thead><tbody>';
  rows.forEach(function(r,i){var k=calc(r,Bz,mesesFn(i));k.i=i;h+='<tr><td>'+esc(r.n)+'</td>';G.forEach(function(g){g[1].forEach(function(c,j){h+='<td class="num'+(j===0?' pn-gs':'')+'">'+c[1](k)+'</td>';});});h+='</tr>';});
  return h+'</tbody></table></div>';}
var LEG=function(){return '<p class="pn-leg">'+dot('ok')+'en meta '+dot('mid')+'hasta 20 % fuera (ROAS: entre equilibrio y objetivo) '+dot('bad')+'más de 20 % fuera (ROAS: bajo el equilibrio).</p>';};
function spark(vals,good){var v=vals.filter(isFinite);if(v.length<2)return '';var mn=Math.min.apply(0,v),mx=Math.max.apply(0,v),r=mx-mn||1;var pts=vals.map(function(x,i){return (i/(vals.length-1)*100).toFixed(1)+','+(28-(x-mn)/r*24).toFixed(1);}).join(' ');
  return '<svg viewBox="0 0 100 30" preserveAspectRatio="none" class="pn-spark '+good+'" aria-hidden="true"><polyline points="'+pts+'"/></svg>';}
function drawMes(){var rows=P.mes,Bz=biz(),A=actives(Bz);var K=rows.map(function(r){return calc(r,Bz,1);});var n=rows.length;
  var card=function(t,vals,fmt,up){var a=vals[n-1],b=vals[n-2];var d=isFinite(a)&&isFinite(b)&&b?(a-b)/Math.abs(b)*100:NaN;var good=!isFinite(d)?'na':(d>=0)===up?'ok':'bad';
    return '<div class="pn-kc"><span>'+t+'</span><b>'+fmt(a)+'</b><em class="'+good+'">'+(isFinite(d)?(d>=0?'▲ ':'▼ ')+pct(Math.abs(d),0)+' vs. mes anterior':'—')+'</em>'+spark(vals,good)+'</div>';};
  var col=function(f){return K.map(f);};
  var cards=[['Marketing',[card('Leads',rows.map(function(r){return r.lea;}),function(v){return fm(v);},true),card('Costo por lead',col(function(k){return k.cpl;}),clp,false),card('CTR',col(function(k){return k.ctr;}),function(v){return pct(v,2);},true)]],
   ['Comercial',[card('Ventas',rows.map(function(r){return r.ven;}),function(v){return fm(v);},true),card('Tasa de cierre',col(function(k){return k.cierre;}),function(v){return pct(v,1);},true),card('Ingresos',rows.map(function(r){return r.ing;}),clp,true)]],
   ['Growth',[card('ROAS',col(function(k){return k.roas;}),x2,true),card('CAC',col(function(k){return k.cac;}),clp,false),card('Clientes activos',A.map(function(a){return a.fin;}),function(v){return fm(v);},true)]]];
  var last=rows[n-1]||{};var F=[['Impresiones',last.imp],['Clics',last.cli],['Leads',last.lea],['Oportunidades',last.opo],['Ventas',last.ven]];var mx=Math.log10(Math.max(F[0][1]||10,10));
  var fun='<div class="pn-fun"><p class="pn-mt">Embudo de '+esc(last.n||'—')+'</p>'+F.map(function(f,i){var w=Math.max(14,Math.log10(Math.max(f[1]||1,1))/mx*100);var nx=F[i+1];var cv=nx&&f[1]?nx[1]/f[1]*100:NaN;
    return '<div class="pn-fs"><div class="pn-fb" style="width:'+w+'%"><b>'+fm(f[1]||0)+'</b><span>'+f[0]+'</span></div>'+(nx?'<em>↓ '+pct(cv,cv<1?2:1)+' pasa a '+nx[0].toLowerCase()+'</em>':'')+'</div>';}).join('')+'</div>';
  var h='<p class="pn-mt">Cómo va cada área, mes a mes</p><div class="pn-kgs">'+cards.map(function(g){return '<div class="pn-kg"><p>'+g[0]+'</p>'+g[1].join('')+'</div>';}).join('')+'</div>'+fun;
  var G=[['Marketing',[['CTR',function(k){return dot(sem(k.ctr,Bz.ctr,false))+pct(k.ctr,2);}],['CPC',function(k){return clp(k.cpc);}],['Clic a lead',function(k){return pct(k.cvr,1);}],['CPL',function(k){return dot(sem(k.cpl,Bz.cpl,true))+clp(k.cpl);}]]],
   ['Comercial',[['Lead a oportunidad',function(k){return pct(k.lo,0);}],['Oportunidad a venta',function(k){return pct(k.ov,0);}],['Tasa de cierre',function(k){return pct(k.cierre,1);}],['Ticket real',function(k){return clp(k.tk);}]]],
   ['Growth',[['CPA',function(k){return dot(sem(k.cpa,Bz.cpa,true))+clp(k.cpa);}],['CAC',function(k){return clp(k.cac);}],['ROAS',function(k){return dot(semRoas(k.roas,Bz))+x2(k.roas);}],['Ganancia',function(k){return '<span class="'+(k.gan<0?'neg':'pos')+'">'+clp(k.gan)+'</span>';}],['Recompra',function(k){return pct(k.rec,0);}],['Bajas',function(k){return pct(A[k.i]&&A[k.i].churn,1);}],['Clientes activos',function(k){return fm(A[k.i]&&A[k.i].fin);}],['LTV/CAC',function(k){return x2(k.ltvcac);}],['Payback',function(k){return isFinite(k.pay)?fm(k.pay,1)+' m':'—';}]]]];
  h+='<p class="pn-mt">Métricas calculadas</p>'+metTable(G,rows,Bz,'Mes',function(){return 1;})+LEG();
  $('#pn-met').innerHTML=h;}
function drawCanal(){var rows=P.canal,Bz=biz();var t=sum(rows);var nR=rows.length||1;
  var share=rows.map(function(r){var si=t.inv?r.inv/t.inv*100:0,sv=t.ven?r.ven/t.ven*100:0,sg=t.ing?r.ing/t.ing*100:0;var tag=si>sg+8?['bad','Recibe más plata de la que devuelve']:sg>si+8?['ok','Devuelve más de lo que recibe']:['na','Parejo'];
    return '<div class="pn-sh"><div class="pn-shh"><b>'+esc(r.n)+'</b><em class="'+tag[0]+'">'+tag[1]+'</em></div>'+[['Inversión',si,'i'],['Ventas',sv,'v'],['Ingresos',sg,'g']].map(function(z){return '<div class="pn-shr"><span>'+z[0]+'</span><div class="pn-sht"><i class="'+z[2]+'" style="width:'+z[1]+'%"></i></div><b>'+pct(z[1],0)+'</b></div>';}).join('')+'</div>';}).join('');
  var G=[['Paid media',[['CPM',function(k){return clp(k.cpm);}],['CTR',function(k){return dot(sem(k.ctr,Bz.ctr,false))+pct(k.ctr,2);}],['CPC',function(k){return clp(k.cpc);}],['CPL',function(k){return dot(sem(k.cpl,Bz.cpl,true))+clp(k.cpl);}],['CPA',function(k){return dot(sem(k.cpa,Bz.cpa,true))+clp(k.cpa);}],['ROAS',function(k){return dot(semRoas(k.roas,Bz))+x2(k.roas);}]]],
   ['Comercial',[['Lead a oportunidad',function(k){return pct(k.lo,0);}],['Tasa de cierre',function(k){return pct(k.cierre,1);}],['Ticket real',function(k){return clp(k.tk);}]]],
   ['Growth',[['CAC',function(k){return clp(k.cac);}],['LTV/CAC',function(k){return x2(k.ltvcac);}],['Payback',function(k){return isFinite(k.pay)?fm(k.pay,1)+' m':'—';}],['Ganancia',function(k){return '<span class="'+(k.gan<0?'neg':'pos')+'">'+clp(k.gan)+'</span>';}]]]];
  /* reasignación sugerida */
  var K=rows.map(function(r){return calc(r,Bz,1/nR);});var free=0,sug=rows.map(function(r,i){var k=K[i];if(isFinite(k.roas)&&k.roas<Bz.beq){var cut=r.inv*(r.ven<3?0.5:0.25);free+=cut;return r.inv-cut;}return r.inv;});
  var win=rows.map(function(r,i){return isFinite(K[i].roas)&&K[i].roas>=Bz.beq&&r.ven>=3?K[i].roas:0;});var ws=win.reduce(function(a,b){return a+b;},0);
  var noWin=ws===0&&free>0;if(ws>0)sug=sug.map(function(v,i){return v+free*win[i]/ws;});else sug=rows.map(function(r){return r.inv;});
  var re='<div class="gx-tbl-wrap"><table class="gx-tbl pn-rea"><thead><tr><th>Canal</th><th>Inversión actual</th><th>Sugerida</th><th>Cambio</th><th>Por qué</th></tr></thead><tbody>'+rows.map(function(r,i){var d=sug[i]-r.inv;var why=isFinite(K[i].roas)&&K[i].roas<Bz.beq?(r.ven<3?'Pocas ventas y ROAS bajo el equilibrio: prueba con menos.':'ROAS bajo el equilibrio: pierde plata.'):win[i]?'Rinde sobre el equilibrio: recibe lo que se libera.':'Se mantiene.';
    return '<tr><td>'+esc(r.n)+'</td><td class="num">'+clp(r.inv)+'</td><td class="num"><b>'+clp(sug[i])+'</b></td><td class="num"><span class="'+(d<0?'neg':d>0?'pos':'')+'">'+(Math.abs(d)<1?'—':(d>0?'+':'')+clp(d))+'</span></td><td>'+why+'</td></tr>';}).join('')+'</tbody></table></div>';
  $('#pn-met').innerHTML='<p class="pn-mt">Participación de cada canal</p><p class="pn-leg" style="margin-top:0">Compara cuánto de tu inversión se lleva cada canal con cuánto de tus ventas e ingresos trae.</p><div class="pn-shs">'+share+'</div>'+
   '<p class="pn-mt">Métricas por canal</p>'+metTable(G,rows,Bz,'Canal',function(){return 1/nR;})+LEG()+
   '<p class="pn-mt">Reasignación sugerida del presupuesto</p>'+(noWin?'<div class="gx-note warn">Ningún canal supera el ROAS de equilibrio, así que no hay dónde mover la plata. Antes de reasignar, mejora el margen o la conversión.</div>':'')+re+'<p class="pn-leg">Regla simple: a los canales bajo el ROAS de equilibrio se les quita 25 % (50 % si tienen menos de 3 ventas) y eso pasa a los que rinden, en proporción a su ROAS. Antes de mover plata, confirma que cada canal mide la venta igual: los de descubrimiento suelen ayudar a los de cierre.</p>';}
function drawTotal(){var rows=P[P.vista];var t=sum(rows),Bz=biz(),k=calc(t,Bz,P.vista==='mes'?rows.length:1);
  var titulo=P.vista==='mes'?'Total del período ('+rows.length+' meses)':'Total de todos los canales';
  var max=Math.max(k.roas||0,Bz.bobj||0,Bz.beq||0)*1.25||1;var pos=function(v){return Math.min(100,Math.max(0,v/max*100));};
  var kp=function(l,v,c){return '<div class="gx-kpi"><span>'+l+'</span><b'+(c?' class="'+c+'"':'')+'>'+v+'</b></div>';};
  var A=P.vista==='mes'?actives(Bz):null;var last=A&&A[A.length-1];
  $('#pn-total').innerHTML='<small>'+titulo+'</small><div class="big">'+x2(k.roas)+' <span style="font-size:16px;color:#B8C2CC;font-family:DM Sans,sans-serif">ROAS real</span></div>'+
   '<div class="pn-bar"><div class="pn-fill '+semRoas(k.roas,Bz)+'" style="width:'+pos(k.roas)+'%"></div><span class="pn-mk" style="left:'+pos(Bz.beq)+'%"><em>Equilibrio '+x2(Bz.beq)+'</em></span><span class="pn-mk g" style="left:'+pos(Bz.bobj)+'%"><em>Objetivo '+x2(Bz.bobj)+'</em></span></div>'+
   '<div class="gx-kpis pn-kpis">'+kp('Inversión',clp(t.inv))+kp('Ingresos',clp(t.ing))+kp('Ganancia después de anuncios',clp(k.gan),k.gan<0?'neg':'pos')+kp('Leads',fm(t.lea))+kp('Costo por lead',clp(k.cpl))+kp('Tasa de cierre',pct(k.cierre))+
   kp('CAC',clp(k.cac))+kp('LTV/CAC',x2(k.ltvcac),isFinite(k.ltvcac)&&k.ltvcac<3?'warn':'')+kp('Payback',isFinite(k.pay)?fm(k.pay,1)+' meses':'—')+(last?kp('Clientes activos',fm(last.fin))+kp('Bajas del último mes',pct(last.churn,1))+kp('Recompra',pct(k.rec,0)):'')+'</div>';
  var d=[];
  if(isFinite(k.roas)&&isFinite(Bz.beq)){if(k.roas<Bz.beq)d.push(['bad','El ROAS real ('+x2(k.roas)+') está bajo el de equilibrio ('+x2(Bz.beq)+'). Por cada venta pagada pierdes plata. Sube el ticket, baja costos o mejora la conversión antes de invertir más.']);
    else if(isFinite(Bz.bobj)&&k.roas<Bz.bobj)d.push(['mid','El ROAS real ('+x2(k.roas)+') cubre los costos, pero no llega al objetivo ('+x2(Bz.bobj)+').']);
    else d.push(['ok','El ROAS real ('+x2(k.roas)+') supera tu objetivo ('+x2(Bz.bobj)+'). Hay espacio para escalar con cuidado.']);}
  if(isFinite(k.ltvcac)&&k.ltvcac<3)d.push([k.ltvcac<1?'bad':'mid','LTV/CAC de '+x2(k.ltvcac)+'. Una referencia muy citada, que viene del mundo de las suscripciones, es 3 a 1 calculado con margen: trabaja la recompra o baja el CAC.']);
  if(P.vista==='mes'&&rows.length>=2){var a=calc(rows[rows.length-2],Bz),b=calc(rows[rows.length-1],Bz),nb=rows[rows.length-1].n;var ch=function(v1,v2){return (v2-v1)/v1*100;};
    var dcpl=ch(a.cpl,b.cpl),dctr=ch(a.ctr,b.ctr),dlo=ch(a.lo,b.lo),dov=ch(a.ov,b.ov);
    if(isFinite(dcpl)&&dcpl>10)d.push(['bad','Marketing: el costo por lead subió '+pct(dcpl,0)+' en '+esc(nb)+(isFinite(dctr)&&dctr<-10?', porque el CTR cayó '+pct(-dctr,0)+'. Renueva los anuncios.':'.')]);
    if(isFinite(dlo)&&dlo<-10)d.push(['mid','Comercial: menos leads pasan a oportunidad ('+pct(-dlo,0)+' menos). Revisa la calidad del lead y la velocidad de contacto.']);
    if(isFinite(dov)&&dov<-10)d.push(['mid','Comercial: las oportunidades cierran menos ('+pct(-dov,0)+' menos). El problema está en la venta, no en los anuncios.']);
    if(last&&isFinite(last.churn)&&last.churn>100/Bz.perm)d.push(['mid','Growth: perdiste '+pct(last.churn,1)+' de tus clientes el último mes; con una permanencia de '+fm(Bz.perm)+' meses lo esperable es cerca de '+pct(100/Bz.perm,1)+'.']);}
  if(P.vista==='canal'){rows.forEach(function(r){var c=calc(r,Bz,1/rows.length);if(c.lo<20&&r.lea>=10)d.push(['mid',esc(r.n)+' trae leads que casi no avanzan: solo '+pct(c.lo,0)+' llega a oportunidad. Revisa la segmentación y el formulario.']);});}
  $('#pn-diag').innerHTML='<p class="gx-lab" style="margin:0 0 8px">Qué revisar primero</p>'+(d.length?d.map(function(z){return '<div class="gx-note '+(z[0]==='bad'?'err':z[0]==='mid'?'warn':'')+'" style="margin-top:8px">'+z[1]+'</div>';}).join(''):'<div class="gx-note">Agrega al menos dos filas para ver el diagnóstico.</div>');}
/* ---------- escenarios ---------- */
function escBase(Bz){var r=P.mes[P.mes.length-1]||EJ.mes[2];var A=actives(Bz);var a=A[A.length-1]||{fin:Bz.act,churn:4};
  return {n:r.n,inv:r.inv,cpl:r.lea?r.inv/r.lea:0,cie:r.lea?r.cn/r.lea:0,rep:Math.max(0,(r.ven||0)-(r.cn||0)),tk:r.ven?r.ing/r.ven:Bz.tk,act:a.fin,churn:a.churn,lo:r.lea?r.opo/r.lea:0};}
function simular(sc,B,Bz,H){var act=B.act,acum=0,rows=[],T={inv:0,lea:0,cn:0,ven:0,ing:0,gan:0},pos=null;
  for(var m=1;m<=H;m++){var inv=B.inv*Math.pow(1+sc.g/100,m);var cpl=B.cpl*(1+sc.cpl/100)*(1+0.25*Math.max(0,inv/B.inv-1));var lea=inv/cpl;var cn=lea*B.cie*(1+sc.cie/100);
    var rep=B.act>0?B.rep*act/B.act:0;var tk=B.tk*(1+sc.tk/100);var ven=cn+rep;var ing=ven*tk;var mg=ing-ven*(Bz.cp+Bz.ce)-ing*Bz.comp/100;var gan=mg-inv-Bz.fijo;
    act=act*(1-sc.ch/100)+cn;acum+=gan;if(pos===null&&acum>0)pos=m;
    T.inv+=inv;T.lea+=lea;T.cn+=cn;T.ven+=ven;T.ing+=ing;T.gan+=gan;rows.push({m:m,inv:inv,lea:lea,cn:cn,ven:ven,ing:ing,gan:gan,acum:acum,act:act});}
  T.act=act;T.roas=T.inv?T.ing/T.inv:NaN;T.cac=T.cn?(T.inv+Bz.fijo*H)/T.cn:NaN;T.pos=pos;T.cpl=T.lea?T.inv/T.lea:NaN;return {rows:rows,T:T};}
function drawEsc(){var Bz=biz(),B=escBase(Bz),E=P.esc,H=E.h;
  var base='<div class="pn-base"><p class="pn-ut">Punto de partida: tu último mes ('+esc(B.n)+')</p><div class="pn-bchips">'+[['Inversión',clp(B.inv)],['Costo por lead',clp(B.cpl)],['Leads que se vuelven clientes',pct(B.cie*100,1)],['Ticket real',clp(B.tk)],['Clientes activos',fm(B.act)],['Bajas al mes',pct(B.churn,1)]].map(function(z){return '<span><small>'+z[0]+'</small><b>'+z[1]+'</b></span>';}).join('')+'</div><p class="pn-leg">Sale de la vista «Mes a mes» y de «Tu negocio». Cambia esos datos y los escenarios se recalculan.</p></div>';
  var hz='<div class="pn-hz"><span>Proyectar a</span>'+[3,6,12].map(function(n){return '<button type="button" data-h="'+n+'" aria-pressed="'+(H===n)+'">'+n+' meses</button>';}).join('')+'</div>';
  var AS=[['g','Crecimiento de la inversión','% al mes'],['cpl','Cambio del costo por lead','%'],['cie','Cambio en la tasa de cierre','%'],['tk','Cambio en el ticket','%'],['ch','Bajas de clientes','% al mes']];
  var sup='<div class="gx-tbl-wrap"><table class="gx-tbl pn-sup"><thead><tr><th>Supuesto</th>'+E.s.map(function(s){return '<th class="sc-'+s.k+'">'+s.n+'</th>';}).join('')+'</tr></thead><tbody>'+AS.map(function(a){return '<tr><td>'+a[1]+' <small>('+a[2]+')</small></td>'+E.s.map(function(s,i){return '<td><input inputmode="decimal" data-s="'+i+'" data-a="'+a[0]+'" value="'+fm(s[a[0]],s[a[0]]%1?1:0)+'" aria-label="'+a[1]+' '+s.n+'"></td>';}).join('')+'</tr>';}).join('')+'</tbody></table></div>';
  var R=E.s.map(function(s){return simular(s,B,Bz,H);});
  var cards=E.s.map(function(s,i){var T=R[i].T;return '<div class="pn-sc sc-'+s.k+'"><p>'+s.n+'</p><b class="'+(T.gan<0?'neg':'pos')+'">'+clp(T.gan)+'</b><small>Ganancia acumulada en '+H+' meses</small><ul>'+
    [['Inversión',clp(T.inv)],['Leads',fm(T.lea)],['Clientes nuevos',fm(T.cn)],['Ventas (nuevas + recompras)',fm(T.ven)],['Ingresos',clp(T.ing)],['ROAS',x2(T.roas)],['CAC',clp(T.cac)],['Clientes activos al final',fm(T.act)+' <em>('+(T.act>=B.act?'+':'')+fm(T.act-B.act)+')</em>'],['Ganancia acumulada positiva',T.pos?'desde el mes '+T.pos:'no en el período']].map(function(z){return '<li><span>'+z[0]+'</span><b>'+z[1]+'</b></li>';}).join('')+'</ul></div>';}).join('');
  /* gráfico */
  var all=[];R.forEach(function(r){r.rows.forEach(function(x){all.push(x.acum);});});all.push(0);var mn=Math.min.apply(0,all),mx=Math.max.apply(0,all),rg=(mx-mn)||1;var cw=($('#pn-esc')&&$('#pn-esc').clientWidth)||900;var W=Math.max(300,Math.min(1100,cw-32)),Hh=W<600?230:280,pl=W<600?58:76,pr=W<600?14:24,pt=14,pb=30;var mM=function(v){if(!v)return '$0';var a=Math.abs(v),s=v<0?'-':'';return a>=1e6?s+'$'+(a/1e6).toFixed(1).replace('.',',')+' M':s+'$'+Math.round(a/1e3)+' mil';};
  var X=function(m){return pl+(m/H)*(W-pl-pr);},Y=function(v){return pt+(1-(v-mn)/rg)*(Hh-pt-pb);};
  var lines=R.map(function(r,i){return '<polyline class="sc-'+E.s[i].k+'" points="'+[X(0)+','+Y(0)].concat(r.rows.map(function(x){return X(x.m)+','+Y(x.acum);})).join(' ')+'"/>';}).join('');
  var yl='';[mx,0,mn].filter(function(v,i,a){return a.indexOf(v)===i&&(v===0||Math.abs(Y(v)-Y(0))>16);}).forEach(function(v){yl+='<text class="yl" x="'+(pl-8)+'" y="'+(Y(v)+4)+'">'+mM(v)+'</text>'+(v!==0?'<line class="g" x1="'+pl+'" x2="'+(W-pr)+'" y1="'+Y(v)+'" y2="'+Y(v)+'"/>':'');});var ticks='';for(var m=0;m<=H;m+=(H>6||W<600)?(H>6?3:2):1)ticks+='<text x="'+X(m)+'" y="'+(Hh-6)+'">'+(m?'Mes '+m:'Hoy')+'</text>';
  var chart='<div class="pn-chart"><p class="pn-mt" style="margin-top:0">Ganancia acumulada mes a mes</p><svg viewBox="0 0 '+W+' '+Hh+'" role="img" aria-label="Ganancia acumulada por escenario"><line class="z" x1="'+pl+'" x2="'+(W-pr)+'" y1="'+Y(0)+'" y2="'+Y(0)+'"/>'+yl+lines+ticks+'</svg><div class="pn-lg">'+E.s.map(function(s){return '<span class="sc-'+s.k+'"><i></i>'+s.n+'</span>';}).join('')+'<span class="z"><i></i>Punto cero</span></div></div>';
  $('#pn-esc').innerHTML=base+'<p class="pn-mt">Supuestos de cada escenario</p>'+hz+sup+'<p class="pn-leg">Puedes cambiar cada número. Supuesto fijo: cuando la inversión crece, el costo por lead sube un cuarto de ese crecimiento (rendimientos decrecientes). Las recompras crecen o bajan con tu base de clientes activos.</p><p class="pn-mt">Resultado en '+H+' meses</p><div class="pn-scs">'+cards+'</div>'+chart+'<p class="pn-leg">Es una proyección para conversar y decidir, no una promesa: el mercado, la competencia y la estacionalidad pueden mover estos números.</p>';
  $$('#pn-esc [data-h]').forEach(function(b){b.addEventListener('click',function(){P.esc.h=+b.getAttribute('data-h');saveP();drawEsc();});});
  $$('#pn-esc .pn-sup input').forEach(function(inp){inp.addEventListener('change',function(){var v=num(inp.value);if(isFinite(v)){P.esc.s[+inp.getAttribute('data-s')][inp.getAttribute('data-a')]=v;saveP();}drawEsc();});});}
function drawAll(){var v=P.vista,isE=v==='esc';drawUnit();['#pn-tabla','#pn-acc','#pn-met','#pn-s3','#pn-s2','#pn-metas'].forEach(function(s){$(s).hidden=isE;});$('#pn-esc').hidden=!isE;$('#pn-diag').parentNode.hidden=isE;
  var s3=$('#pn-s3 b');if(s3)s3.textContent=v==='mes'?'Tus números de cada mes':'Tus números por canal';
  if(isE){drawEsc();return;}drawTable();if(v==='mes')drawMes();else drawCanal();drawTotal();}
if($('#panel')){
  (function(){var v=new URLSearchParams(location.search).get('v');if(v==='canal'||v==='esc'){P.vista=v;$$('#panel [data-pv]').forEach(function(o){o.setAttribute('aria-selected',o.getAttribute('data-pv')===v?'true':'false');});}})();
  if(P.cfg){BIZ_IDS.forEach(function(i){if(P.cfg[i]!=null&&$('#'+i))$('#'+i).value=P.cfg[i];});}
  $$('#panel [data-pv]').forEach(function(b){b.addEventListener('click',function(){$$('#panel [data-pv]').forEach(function(o){o.setAttribute('aria-selected',o===b?'true':'false');});P.vista=b.getAttribute('data-pv');drawAll();});});
  BIZ_IDS.forEach(function(i){var e=$('#'+i);if(e)e.addEventListener('input',function(){saveP();drawAll();});});
  $('#pn-add').addEventListener('click',function(){var o={n:P.vista==='mes'?'Nuevo mes':'Nuevo canal'};COLS[P.vista].slice(1).forEach(function(c){o[c[0]]=0;});P[P.vista].push(o);saveP();drawAll();});
  $('#pn-reset').addEventListener('click',function(){P[P.vista]=JSON.parse(JSON.stringify(EJ[P.vista]));saveP();drawAll();});
  $('#pn-csv').addEventListener('click',function(){var rows=P[P.vista],Bz=biz(),C=COLS[P.vista];var L=[C.map(function(c){return c[1];}).concat(['CTR %','CPC','Costo por lead','Lead a oportunidad %','Tasa de cierre %','Costo por venta','CAC','ROAS','Ganancia','LTV/CAC','Payback meses']).join(';')];
    rows.forEach(function(r){var k=calc(r,Bz);L.push(C.map(function(c){return r[c[0]];}).concat([(k.ctr||0).toFixed(2),Math.round(k.cpc||0),Math.round(k.cpl||0),(k.lo||0).toFixed(1),(k.cierre||0).toFixed(1),Math.round(k.cpa||0),Math.round(k.cac||0),(k.roas||0).toFixed(2),Math.round(k.gan||0),(k.ltvcac||0).toFixed(2),(k.pay||0).toFixed(1)]).join(';'));});
    download('panel-crecimiento-'+P.vista+'.csv',L.join('\n'));});
  drawAll();}

/* ---------- NOMENCLATURAS ---------- */
var NM={pais:{cl:'Chile',pe:'Perú',co:'Colombia',mx:'México',ar:'Argentina'},plat:{meta:'Meta',google:'Google',tiktok:'TikTok',linkedin:'LinkedIn',pinterest:'Pinterest'},obj:{leads:'clientes potenciales',ventas:'ventas',trafico:'tráfico',alcance:'alcance',interaccion:'interacción'},etapa:{tofu:'descubrimiento',mofu:'consideración',bofu:'decisión',remarketing:'remarketing'}};
NM.seg={general:'general (sin segmentar)',intereses:'intereses',remarketing:'remarketing',lookalike:'similares (lookalike)',clientes:'lista de clientes'};
NM.gen={hm:'hombres y mujeres',h:'solo hombres',m:'solo mujeres'};
var NMF=['video','imagen','carrusel','ugc','coleccion'];
function nmLv(){var r=document.querySelector('input[name="nm-nivel"]:checked');return r?r.value:'camp';}
function nmBuild(){var V=function(id){return $('#'+id).value;};
  var c=[V('nm-pais'),V('nm-plat'),V('nm-obj'),slug(V('nm-prod'))||'producto',V('nm-etapa'),V('nm-fecha')||'aaaa-mm'];
  var seg=V('nm-seg'),det={general:'abierto',intereses:slug(V('nm-int'))||'intereses',remarketing:V('nm-rorig')+'-'+V('nm-rdias'),lookalike:V('nm-lfu')+'-'+V('nm-lpct'),clientes:slug(V('nm-lista'))||'lista'}[seg];
  var e1=+V('nm-edad'),e2=+V('nm-edad2');if(e1>e2){var t=e1;e1=e2;e2=t;}
  var j=[seg,det,V('nm-gen'),e1+'-'+e2,V('nm-ubi')];
  var a=[V('nm-fmt'),V('nm-ang'),V('nm-prop'),slug(V('nm-ver'))||'v1'];
  var N={camp:c.join('_'),conj:j.join('_'),anun:a.join('_')};
  ['camp','conj','anun'].forEach(function(k){$('#nm-o-'+k).textContent=N[k];});
  $('#nm-r-camp').textContent='Se lee: '+NM.pais[c[0]]+', '+NM.plat[c[1]]+', objetivo '+(NM.obj[c[2]]||c[2])+', producto «'+c[3]+'», etapa de '+NM.etapa[c[4]]+', desde '+c[5]+'.';
  $('#nm-r-conj').textContent='Se lee: público '+NM.seg[seg]+(seg==='general'?'':' «'+det+'»')+', '+NM.gen[j[2]]+', de '+e1+' a '+(e2>=65?'65 o más':e2)+' años, ubicación '+j[4]+'.';
  $('#nm-r-anun').textContent='Se lee: '+a[0]+' con ángulo «'+a[1]+'», en formato '+a[2].replace('x',':')+', versión '+a[3]+'.';
  return N[nmLv()];}
function nmAll(){nmBuild();var N={};['camp','conj','anun'].forEach(function(k){N[k]=$('#nm-o-'+k).textContent;});return N;}
function nmVal(){var v=$('#nm-val').value.trim(),o=$('#nm-valout');if(!v){o.innerHTML='';return;}var e=[],ok=[];var p=v.split('_');
  if(/\s/.test(v))e.push('Tiene espacios: cámbialos por guiones.');
  if(/[A-ZÁÉÍÓÚÑ]/.test(v))e.push('Tiene mayúsculas: en informes «Meta» y «meta» se cuentan separados.');
  if(/[áéíóúñü]/i.test(v))e.push('Tiene tildes o ñ: algunas herramientas las rompen.');
  if(/[^A-Za-z0-9_\-ÁÉÍÓÚáéíóúÑñüÜ\s]/.test(v))e.push('Tiene símbolos raros: usa solo letras, números, guion y guion bajo.');
  var x=p[0];
  if(NM.pais[x]){ok.push('Es un nombre de campaña.');if(p.length!==6)e.push('Tiene '+p.length+' piezas; una campaña lleva 6: país, plataforma, objetivo, producto, etapa y mes.');
    if(p[1]&&!NM.plat[p[1]])e.push('La pieza 2 («'+esc(p[1])+'») debería ser la plataforma: meta, google, tiktok…');
    if(p[4]&&!NM.etapa[p[4]])e.push('La pieza 5 («'+esc(p[4])+'») debería ser la etapa: tofu, mofu o bofu.');
    if(p[5]&&!/^\d{4}-\d{2}$/.test(p[5]))e.push('La pieza 6 («'+esc(p[5])+'») debería ser el mes como aaaa-mm, por ejemplo 2026-12.');}
  else if(NM.seg[x]){ok.push('Es un nombre de conjunto.');if(p.length!==5)e.push('Tiene '+p.length+' piezas; un conjunto lleva 5: público, detalle, género, edad y ubicación.');
    if(p[2]&&!NM.gen[p[2]])e.push('La pieza 3 («'+esc(p[2])+'») debería ser el género: hm, h o m.');
    if(p[3]&&!/^\d{2}-\d{2}$/.test(p[3]))e.push('La pieza 4 («'+esc(p[3])+'») debería ser la edad, por ejemplo 25-55.');}
  else if(NMF.indexOf(x)>=0){ok.push('Es un nombre de anuncio.');if(p.length!==4)e.push('Tiene '+p.length+' piezas; un anuncio lleva 4: formato, ángulo, proporción y versión.');
    if(p[2]&&!/^\d+x\d+$/.test(p[2]))e.push('La pieza 3 («'+esc(p[2])+'») debería ser la proporción: 9x16, 4x5, 1x1 o 16x9.');
    if(p[3]&&!/^v\d+$/.test(p[3]))e.push('La pieza 4 («'+esc(p[3])+'») debería ser la versión: v1, v2…');}
  else e.push('No reconozco la primera pieza («'+esc(x)+'»). Una campaña empieza por el país (cl, pe…), un conjunto por el tipo de público (general, remarketing…) y un anuncio por el formato (video, imagen…).');
  o.innerHTML=e.length?'<div class="gx-note err">'+(ok.length?ok.join(' ')+'<br>':'')+e.map(function(z){return '• '+z;}).join('<br>')+'</div>':'<div class="gx-note">✓ Cumple la regla. '+ok.join(' ')+'</div>';}
if($('#nm-o-camp')){$$('[data-t="nom"] .gx-in, [data-t="nom"] input[type=radio]').forEach(function(i){i.addEventListener('input',nmBuild);i.addEventListener('change',nmBuild);});nmBuild();
  $('#nm-val').addEventListener('input',nmVal);
  $('#nm-copy').addEventListener('click',function(){copy(nmBuild(),this);});
  $('#nm-toutm').addEventListener('click',function(){var N=nmAll();var plat=N.camp.split('_')[1];if(!$('#utm-out')){location.href=(window.cdUtmUrl||'/constructor-de-utm')+'?c='+encodeURIComponent(N.camp)+'&ct='+encodeURIComponent(N.anun)+'&t='+encodeURIComponent(N.conj)+'&p='+plat;return;}$('#utm-campaign').value=N.camp;$('#utm-content').value=N.anun;$('#utm-term').value=N.conj;if(PRE[plat])applyPre(plat,true);openTab('impl','utm');utm();$('#implementar').scrollIntoView({behavior:'smooth'});});}

/* ---------- UTM ---------- */
var PRE={meta:{source:'facebook',medium:'paid-social',dyn:'En Meta puedes usar parámetros dinámicos en el campo «Parámetros de URL» del anuncio: utm_source={{site_source_name}}&utm_medium=paid-social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&utm_term={{adset.name}}. Meta los reemplaza solo por cada anuncio.'},
 google:{source:'google',medium:'cpc',dyn:'Si tienes el etiquetado automático activado y Google Ads vinculado con GA4, no necesitas UTM. Si los usas igual, puedes poner {campaignid} y {keyword} en la plantilla de seguimiento.'},
 tiktok:{source:'tiktok',medium:'paid-social',dyn:'TikTok tiene su propio constructor de parámetros en el anuncio («Crear parámetros de URL») con valores dinámicos como __CAMPAIGN_NAME__ y __AID_NAME__.'},
 email:{source:'newsletter',medium:'email',dyn:'En correos, usa utm_content para distinguir botones o enlaces dentro del mismo envío.'},
 linkedin:{source:'linkedin',medium:'paid-social',dyn:''},pinterest:{source:'pinterest',medium:'paid-social',dyn:''}};
function applyPre(k,keep){var p=PRE[k];$('#utm-source').value=p.source;$('#utm-medium').value=p.medium;var d=$('#utm-dyn');d.hidden=!p.dyn;d.innerHTML=esc(p.dyn||'').replace(/(utm_source=\S+?)(\.\s|\.?$)/,'<code class="ux-dc">$1</code>');utm();}
function utm(){var url=$('#utm-url').value.trim();var f=['source','medium','campaign','content','term'];var q=[],w=[];
  f.forEach(function(k){var v=$('#utm-'+k).value.trim();var el=$('#utm-'+k);el.classList.toggle('bad',!!v&&(/[A-Z\s]/.test(v)||/[áéíóúñ]/i.test(v)));
    if(v){if(/[A-Z]/.test(v))w.push('utm_'+k+' tiene mayúsculas.');if(/\s/.test(v))w.push('utm_'+k+' tiene espacios.');if(/[áéíóúñ]/i.test(v))w.push('utm_'+k+' tiene tildes o ñ.');q.push('utm_'+k+'='+encodeURIComponent(v));}});
  if(!/^https?:\/\//i.test(url))w.push('La URL debe partir con https://');
  ['source','medium','campaign'].forEach(function(k){if(!$('#utm-'+k).value.trim())w.push('Falta utm_'+k+': es obligatorio para que Analytics agrupe bien.');});
  var hash='';var hi=url.indexOf('#');if(hi>=0){hash=url.slice(hi);url=url.slice(0,hi);}
  var out=url+(q.length?(url.indexOf('?')>=0?'&':'?')+q.join('&'):'')+hash;
  var sep=url.indexOf('?')>=0?'&':'?';$('#utm-out').innerHTML='<span class="ux-u">'+esc(url)+'</span>'+q.map(function(z,i){var k=z.split('=')[0].slice(4);return '<span class="ux-s">'+(i?'&amp;':sep)+'</span><span class="ux-p '+k+'">'+esc(z)+'</span>';}).join('')+(hash?'<span class="ux-u">'+esc(hash)+'</span>':'');
  var V=function(k){return $('#utm-'+k).value.trim();};var src=V('source').toLowerCase(),med=V('medium').toLowerCase();
  var soc=/^(facebook|fb|instagram|ig|tiktok|linkedin|twitter|x|pinterest|threads|snapchat|reddit|meta)$/.test(src),eng=/^(google|bing|yahoo|duckduckgo|ecosia)$/.test(src),vid=/^(youtube|vimeo|twitch)$/.test(src);
  var ch='—';if(med){if(/^e[-_ ]?mail$/.test(med))ch='Correo (Email)';else if(/^(.*cp.*|ppc|retargeting|paid.*)$/.test(med))ch=soc?'Redes sociales pagadas (Paid Social)':eng?'Búsqueda pagada (Paid Search)':vid?'Video pagado (Paid Video)':'Otro pagado (Paid Other)';else if(med==='organic')ch='Búsqueda orgánica (Organic Search)';else if(/^(social|social-network|social-media|sm|social network|social media)$/.test(med))ch='Redes sociales orgánicas (Organic Social)';else if(med==='referral')ch='Referencia (Referral)';else if(/^(display|banner|expandable|interstitial|cpm)$/.test(med))ch='Display';else ch='Sin asignar (Unassigned)';}
  var row=function(c,l,v){return '<div class="ux-gr"><span class="ux-d '+c+'"></span><span class="ux-gl">'+l+'</span><b>'+(v?esc(v):'<i>(vacío)</i>')+'</b></div>';};
  $('#utm-ga').innerHTML=row('source','Fuente de la sesión',V('source'))+row('medium','Medio de la sesión',V('medium'))+row('campaign','Campaña de la sesión',V('campaign'))+row('content','Contenido del anuncio',V('content'))+row('term','Término',V('term'))+'<div class="ux-ch"><span>Canal donde caerá la visita</span><b>'+ch+'</b></div>';
  $('#utm-warn').innerHTML=w.length?'<div class="gx-note err">'+w.map(function(z){return '• '+esc(z);}).join('<br>')+'</div>':'<div class="gx-note">✓ Tu enlace está limpio y listo para usar.</div>';return out;}
if($('#utm-out')){$$('[data-t="utm"] .gx-in').forEach(function(i){i.addEventListener('input',utm);});
  $$('#utm-pre [data-pre]').forEach(function(b){b.addEventListener('click',function(){applyPre(b.getAttribute('data-pre'));});});
  $('#utm-copy').addEventListener('click',function(){copy(utm(),this);});var qs=new URLSearchParams(location.search);applyPre(PRE[qs.get('p')]?qs.get('p'):'meta');if(qs.get('c')){$('#utm-campaign').value=qs.get('c');if(qs.get('ct'))$('#utm-content').value=qs.get('ct');if(qs.get('t'))$('#utm-term').value=qs.get('t');utm();}}

/* ---------- WHATSAPP ---------- */
function wa(){var cc=$('#wa-pais').value;var n=$('#wa-num').value.replace(/\D/g,'').replace(/^0+/,'');if(n.indexOf(cc)===0&&n.length>cc.length+8)n=n.slice(cc.length);
  var msg=$('#wa-msg').value.trim();var ref=slug($('#wa-ref').value);if(ref)msg+=(msg?' ':'')+'[ref: '+ref+']';
  var L={56:9,51:9,57:10,52:10,54:10},pais=$('#wa-pais').selectedOptions[0].text.split(' ')[0];
  /* «Probar» solo abre wa.me con un número válido escrito por la persona; nunca con el de ejemplo (9 1234 5678) */
  var aviso=!n?'Escribe tu número para generar el enlace.':(cc+n==='56912345678'?'Ese es el número de ejemplo: escribe el tuyo.':(n.length<L[cc]-1||n.length>L[cc]+1?'El número tiene '+n.length+' dígitos; en '+pais+' un celular suele tener '+L[cc]+'. Revísalo.':''));
  var link=aviso?'':'https://wa.me/'+cc+n+(msg?'?text='+encodeURIComponent(msg):'');
  var t=$('#wa-test'),cp=$('#wa-copy');
  $('#wa-out').textContent=link||'Tu enlace aparecerá aquí cuando escribas un número válido.';
  if(link){t.href=link;t.removeAttribute('aria-disabled');t.removeAttribute('tabindex');}else{t.removeAttribute('href');t.setAttribute('aria-disabled','true');t.setAttribute('tabindex','-1');}
  cp.disabled=!link;
  var w=[];if(aviso)w.push(aviso);
  if(msg.length>300)w.push('El mensaje es largo: muchas personas lo borran antes de enviar. Apunta a una o dos frases.');
  $('#wa-warn').innerHTML=w.length?'<div class="gx-note warn" role="status">'+w.map(esc).join('<br>')+'</div>':'';return link;}
if($('#wa-out')){$$('[data-t="wa"] .gx-in').forEach(function(i){i.addEventListener('input',wa);});$('#wa-copy').addEventListener('click',function(){var l=wa();if(l)copy(l,this);});wa();}

/* ---------- PLAN DE MEDICIÓN ---------- */
var PLAN={leads:[
 ['Ve la página clave','page_view','PageView','Pageview','Secundaria','Base para remarketing'],
 ['Ve el producto o plan','view_item','ViewContent','ViewContent','Secundaria','Mide interés real'],
 ['Hace clic en contactar o WhatsApp','contact (personalizado)','Contact','Contact','Secundaria','Separa a quien prefiere chat'],
 ['Envía el formulario','generate_lead','Lead','SubmitForm','Principal','Envía también correo y teléfono cifrados por CAPI'],
 ['El lead queda calificado en el CRM','qualify_lead','Lead calificado (evento offline o CRM)','Evento offline','Principal cuando tengas volumen','Enseña a las plataformas qué lead vale'],
 ['Se convierte en cliente','close_convert_lead','Purchase (offline)','CompletePayment (offline)','Para medir el retorno','Súbelo desde el CRM con el valor']],
 ecom:[
 ['Ve una página','page_view','PageView','Pageview','Secundaria','Base para remarketing'],
 ['Ve un producto','view_item','ViewContent','ViewContent','Secundaria','Envía id, precio y moneda'],
 ['Agrega al carro','add_to_cart','AddToCart','AddToCart','Secundaria','Detecta fugas en la ficha'],
 ['Inicia el pago','begin_checkout','InitiateCheckout','InitiateCheckout','Secundaria','Mide abandono del checkout'],
 ['Agrega datos de pago','add_payment_info','AddPaymentInfo','AddPaymentInfo','Secundaria','Opcional'],
 ['Compra','purchase','Purchase','CompletePayment','Principal','Con valor, moneda e id de pedido para no duplicar']],
 wa:[
 ['Ve la página o el anuncio','page_view','PageView','Pageview','Secundaria','Base para remarketing'],
 ['Hace clic en WhatsApp','contact (personalizado)','Contact','Contact','Secundaria','Solo indica intención'],
 ['Inicia conversación','—','Conversación iniciada (anuncios clic a WhatsApp)','Conversación (mensajes)','Principal al partir','Se mide dentro de la plataforma'],
 ['Pide cotización en el chat','generate_lead (desde el CRM)','Lead (API de conversiones para mensajes)','Evento offline','Principal con volumen','Etiqueta el chat en tu CRM o WhatsApp Business'],
 ['Compra','purchase (offline)','Purchase (offline o API de conversiones)','CompletePayment (offline)','Para medir el retorno','Súbelo con el valor de la venta']]};
var PH=['Acción del usuario','GA4','Meta','TikTok','Tipo de conversión','Nota'];
function plan(){var r=PLAN[$('#pl-tipo').value];$('#pl-tbl').innerHTML='<thead><tr>'+PH.map(function(h){return '<th>'+h+'</th>';}).join('')+'</tr></thead><tbody>'+r.map(function(z){return '<tr>'+z.map(function(c,i){return '<td style="white-space:normal'+(i>0&&i<4?';font-family:ui-monospace,Menlo,monospace;font-size:13px':'')+'">'+esc(c)+'</td>';}).join('')+'</tr>';}).join('')+'</tbody>';}
if($('#pl-tbl')){$('#pl-tipo').addEventListener('change',plan);plan();
  $('#pl-copy').addEventListener('click',function(){var r=PLAN[$('#pl-tipo').value];copy([PH.join('\t')].concat(r.map(function(z){return z.join('\t');})).join('\n'),this);});
  $('#pl-csv').addEventListener('click',function(){var r=PLAN[$('#pl-tipo').value];download('plan-de-medicion.csv',[PH.join(';')].concat(r.map(function(z){return z.join(';');})).join('\n'));});}

/* ---------- CHECKLIST ---------- */
var CK=[['Base',[['Tienes acceso de administrador a tu Business Manager, Google Ads y TikTok Ads','Las cuentas a nombre de tu empresa, no de la agencia.'],['Tu dominio está verificado en Meta',''],['Google Tag Manager o la etiqueta de Google está instalada en todas las páginas','Revísalo con Tag Assistant.'],['Tienes un banner de cookies que respeta el consentimiento','']]],
 ['Píxeles',[['El píxel de Meta dispara PageView en todo el sitio','Compruébalo con Meta Pixel Helper o en Probar eventos.'],['El píxel de TikTok está instalado','Si inviertes o vas a invertir en TikTok.'],['El evento principal (Lead o Purchase) dispara una sola vez por conversión','Sin duplicados al recargar la página de gracias.'],['La compra envía valor, moneda e id de pedido','']]],
 ['API de conversiones',[['La API de conversiones de Meta está activa','Por Gateway, socio (Shopify, WooCommerce) o servidor.'],['Píxel y API comparten el mismo event_id para deduplicar','Si no, Meta cuenta doble.'],['Envías correo y teléfono cifrados (coincidencias avanzadas)','Sube la calidad de coincidencia del evento.'],['La calidad de coincidencia del evento principal es buena o superior','La ves en el Administrador de eventos.']]],
 ['Google y analítica',[['GA4 está vinculado con Google Ads',''],['La conversión principal de Google Ads está marcada como principal y las secundarias como secundarias',''],['Las conversiones mejoradas de Google están activadas',''],['Revisaste que las conversiones de los últimos 7 días cuadren con tu CRM','Una diferencia de hasta un 10 a 20 % es normal.']]]];
var CKK='cg-check-v1';var CKS=store(CKK)||{};
function ck(){var all=$$('#ck-list input'),on=all.filter(function(i){return i.checked;});var p=all.length?Math.round(on.length/all.length*100):0;$('#ck-pct').textContent=p+' %';$('#ck-bar').style.width=p+'%';
  $('#ck-msg').textContent=p===100?'Todo listo: tu medición está sana. Revísala una vez al mes.':p>=70?'Vas bien. Lo pendiente suele ser la API de conversiones y la deduplicación.':'Antes de subir presupuesto, cierra los pendientes de Base y Píxeles.';
  var s={};all.forEach(function(i){s[i.id]=i.checked;});store(CKK,s);}
if($('#ck-list')){var h='',n=0;CK.forEach(function(g){h+='<h4>'+g[0]+'</h4>';g[1].forEach(function(it){var id='ck-'+(n++);h+='<label for="'+id+'"><input type="checkbox" id="'+id+'"'+(CKS[id]?' checked':'')+'><span>'+esc(it[0])+(it[1]?'<small>'+esc(it[1])+'</small>':'')+'</span></label>';});});
  $('#ck-list').innerHTML=h;$$('#ck-list input').forEach(function(i){i.addEventListener('change',ck);});ck();
  $('#ck-copy').addEventListener('click',function(){var t=$$('#ck-list input').filter(function(i){return !i.checked;}).map(function(i){return '☐ '+i.nextElementSibling.firstChild.textContent;});copy(t.length?'Pendientes de medición:\n'+t.join('\n'):'Sin pendientes de medición.',this);});
  $('#ck-reset').addEventListener('click',function(){$$('#ck-list input').forEach(function(i){i.checked=false;});ck();});}

/* ---------- PUNTO DE EQUILIBRIO ---------- */
function pe(){var p=nv('pe-precio'),iva=parseFloat($('#pe-iva').value)||0,c=nv('pe-costo')||0,o=nv('pe-envio')||0,r=nv('pe-roas');
  var neto=p/(1+iva/100);var m=neto-c-o;var mp=m/p*100;var be=m>0?p/m:NaN;
  $('#pe-out').textContent=m>0?x(be):'Sin margen';$('#pe-m').textContent=clp(m);$('#pe-mp').textContent=pct(mp);$('#pe-cpa').textContent=clp(m);
  var g=isFinite(r)&&r>0?m-p/r:NaN;$('#pe-g').textContent=clp(g);
  var t=m<=0?'Con estos costos pierdes plata incluso sin anuncios. Revisa precio o costos antes de invertir.':'Cada peso en anuncios debe traer al menos '+x(be).replace('x','')+' pesos en ventas (con IVA) para no perder. Puedes pagar hasta '+clp(m)+' por venta.';
  if(isFinite(r)&&m>0)t+=r>=be?' Tu ROAS de '+x(r)+' está sobre el mínimo: ganas cerca de '+clp(g)+' por venta.':' Tu ROAS de '+x(r)+' está bajo el mínimo: pierdes cerca de '+clp(-g)+' por venta. Sube el ticket, baja costos o mejora la conversión.';
  $('#pe-txt').textContent=t;}
/* ---------- CUÁNTO INVERTIR ---------- */
function inv(){var v=nv('iv-meta'),ci=nv('iv-cierre'),cpl=nv('iv-cpl'),tk=nv('iv-ticket'),cj=Math.max(1,nv('iv-conj')||1);
  var leads=v/(ci/100);var I=leads*cpl;$('#iv-out').textContent=clp(I);$('#iv-dia').textContent=clp(I/30.4);$('#iv-leads').textContent=fm(leads);$('#iv-cpa').textContent=clp(I/v);$('#iv-roas').textContent=x(v*tk/I);
  var sem=leads/4.345/cj;var t='Para '+fm(v)+' ventas necesitas unos '+fm(leads)+' leads al mes. ';
  t+=sem>=50?'Cada conjunto recibiría unos '+fm(sem)+' leads por semana: suficiente para que el algoritmo aprenda.':'Cada conjunto recibiría unos '+fm(sem)+' leads por semana. Meta recomienda cerca de 50 resultados semanales por conjunto para salir del aprendizaje: concentra en menos conjuntos u optimiza por un evento más frecuente.';
  $('#iv-txt').textContent=t;}
/* ---------- TAMAÑO DE MUESTRA ---------- */
function ss(){var p1=nv('n-base')/100,l=nv('n-lift')/100,za=parseFloat($('#n-conf').value),zb=0.8416,tr=nv('n-trafico');var p2=p1*(1+l);
  if(!(p1>0&&p1<1&&l>0&&p2<1)){$('#n-out').textContent='—';return;}
  var pb=(p1+p2)/2;var n=Math.pow(za*Math.sqrt(2*pb*(1-pb))+zb*Math.sqrt(p1*(1-p1)+p2*(1-p2)),2)/Math.pow(p2-p1,2);n=Math.ceil(n);
  $('#n-out').textContent=fm(n);$('#n-tot').textContent=fm(n*2);var d=Math.ceil(n*2/tr);$('#n-dias').textContent=isFinite(d)?fm(d):'—';$('#n-conv').textContent=fm(n*p1);
  $('#n-txt').textContent=(isFinite(d)?(d>42?'Más de 6 semanas: prueba un cambio más grande (para detectar mejoras mayores) o una métrica más frecuente, como el clic.':d<7?'Aunque llegues antes, deja correr la prueba al menos 7 días para cubrir todos los días de la semana.':'Deja correr la prueba los '+fm(d)+' días completos y no la cortes antes aunque una versión vaya ganando.'):'')+' Pasar de '+pct(p1*100,2)+' a '+pct(p2*100,2)+'.';}
/* ---------- A/B ---------- */
function ncdf(z){var t=1/(1+.2316419*Math.abs(z)),d=.3989423*Math.exp(-z*z/2),p=d*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p;}
var ABL={pag:['Visitas','Conversiones','visitas'],anu:['Impresiones','Clics','impresiones'],cor:['Correos enviados','Clics','correos']};
function abTipo(){var r=document.querySelector('input[name="ab-tipo"]:checked');return ABL[r?r.value:'pag'];}
function ab(){var L=abTipo();$$('[data-ab-l="v"]').forEach(function(e){e.textContent=L[0];});$$('[data-ab-l="c"]').forEach(function(e){e.textContent=L[1];});
  var va=nv('ab-va'),ca=nv('ab-ca'),vb=nv('ab-vb'),cb=nv('ab-cb'),dias=nv('ab-dias');var ra=ca/va,rb=cb/vb;
  var na=($('#ab-na').value||'').trim()||'Versión A',nb=($('#ab-nb').value||'').trim()||'Versión B';
  var out=$('#ab-out'),box=out.closest('.ab-out');
  if(!(va>0&&vb>0&&ca>=0&&cb>=0&&ca<=va&&cb<=vb)){out.textContent='Revisa los datos';$('#ab-sub').textContent='Las conversiones no pueden ser más que las '+L[2]+'.';return;}
  var p=(ca+cb)/(va+vb);var se=Math.sqrt(p*(1-p)*(1/va+1/vb));var z=se?(rb-ra)/se:0;var pv=2*(1-ncdf(Math.abs(z)));var conf=Math.min((1-pv)*100,99.9);var lift=(rb-ra)/ra*100;
  var win=rb>ra?'B':'A',wn=win==='B'?nb:na;var st,t,sub;
  if(ca<30||cb<30){st='wait';out.textContent='Aún no se sabe';sub='Faltan conversiones para decidir.';t='Con menos de 30 conversiones por versión el resultado es muy inestable. Deja correr la prueba.';}
  else if(conf>=95){st='win';out.textContent='Ganó '+win;sub='«'+wn+'» convierte mejor, y no es suerte.';t='Hay solo un '+pct(100-conf)+' de probabilidad de ver una diferencia así si las dos versiones fueran iguales. Quédate con «'+wn+'» y prueba una idea nueva contra ella.';}
  else if(conf>=90){st='almost';out.textContent='Casi gana '+win;sub='Hay una señal a favor de «'+wn+'», pero todavía no es firme.';t='La confianza es '+pct(conf)+': le falta para llegar a 95 %. Junta más datos antes de declarar ganador.';}
  else{st='tie';out.textContent='Empate';sub='Con estos datos, ninguna versión gana.';t='La confianza es '+pct(conf)+'. La diferencia puede ser casualidad. Usa «¿Cuántos datos necesito?» para saber cuánto tráfico te falta, o prueba un cambio más grande.';}
  box.setAttribute('data-st',st);$('#ab-sub').textContent=sub;$('#ab-txt').textContent=t;
  var mx=Math.max(ra,rb)*1.15||1;var bar=function(k,n,r,c,v,w){return '<div class="ab-rr'+(w?' w':'')+'"><div class="ab-rl"><span class="ab-badge">'+k+'</span><b>'+esc(n)+'</b>'+(w?'<em>Mejor tasa</em>':'')+'<span class="ab-rv">'+pct(r*100,2)+'</span></div><div class="ab-rt"><i style="width:'+(r/mx*100)+'%"></i></div><small>'+fm(c)+' de '+fm(v)+' '+L[2]+'</small></div>';};
  $('#ab-race').innerHTML=bar('A',na,ra,ca,va,win==='A'&&ra!==rb)+bar('B',nb,rb,cb,vb,win==='B'&&ra!==rb);
  $('#ab-conf').textContent=pct(conf);$('#ab-pin').style.left=Math.max(0,Math.min(100,(conf-50)/50*100))+'%';
  $('#ab-lift').textContent=isFinite(lift)?(lift>0?'+':'')+pct(lift):'—';
  var ex=(rb-ra)*10000;$('#ab-extra').textContent=isFinite(ex)?(ex>=0?'+':'−')+fm(Math.abs(ex))+' '+L[1].toLowerCase():'—';$('#ab-exl').textContent='Cada 10.000 '+L[2]+', B '+(ex>=0?'suma':'resta');
  var ck=[];var ok=function(b,txt){ck.push('<li class="'+(b?'ok':'no')+'"><span>'+(b?'✓':'!')+'</span>'+txt+'</li>');};
  ok(ca>=30&&cb>=30,'Al menos 30 '+L[1].toLowerCase()+' por versión <small>(A: '+fm(ca)+' · B: '+fm(cb)+')</small>');
  var bal=Math.min(va,vb)/Math.max(va,vb);ok(bal>=0.8,'Tráfico repartido parejo <small>('+pct(va/(va+vb)*100,0)+' / '+pct(vb/(va+vb)*100,0)+')</small>');
  ok(dias>=7,'Corrió al menos una semana completa <small>('+(isFinite(dias)?fm(dias):'—')+' días)</small>');
  $('#ab-chk').innerHTML='<p>Antes de creerle al resultado</p><ul>'+ck.join('')+'</ul>';}
/* ---------- FATIGA ---------- */
var FT=store('cg-fatiga-v1')||[{f:1.4,ctr:1.9,cpm:4200,cpa:9800},{f:1.9,ctr:1.7,cpm:4500,cpa:10400},{f:2.6,ctr:1.3,cpm:4900,cpa:12900},{f:3.3,ctr:1.0,cpm:5300,cpa:15800}];
function ftDraw(){var h='<thead><tr><th>Semana</th><th>Frecuencia</th><th>CTR (%)</th><th>CPM</th><th>Costo por resultado</th><th></th></tr></thead><tbody>';
  FT.forEach(function(r,i){h+='<tr data-i="'+i+'"><td>Semana '+(i+1)+'</td>'+['f','ctr','cpm','cpa'].map(function(k){return '<td><input inputmode="decimal" data-k="'+k+'" aria-label="'+k+' semana '+(i+1)+'" value="'+fm(r[k],k==='f'||k==='ctr'?2:0)+'"></td>';}).join('')+'<td><button type="button" class="gx-x" data-del="'+i+'" aria-label="Quitar semana '+(i+1)+'">×</button></td></tr>';});
  $('#ft-tbl').innerHTML=h+'</tbody>';
  $$('#ft-tbl input').forEach(function(inp){inp.addEventListener('change',function(){FT[+inp.closest('tr').getAttribute('data-i')][inp.getAttribute('data-k')]=num(inp.value)||0;store('cg-fatiga-v1',FT);ftCalc();});});
  $$('#ft-tbl [data-del]').forEach(function(b){b.addEventListener('click',function(){FT.splice(+b.getAttribute('data-del'),1);store('cg-fatiga-v1',FT);ftDraw();});});ftCalc();}
function ftCalc(){if(FT.length<2){$('#ft-out').textContent='—';$('#ft-txt').textContent='Agrega al menos dos semanas.';$('#ft-sig').innerHTML='';return;}
  var a=FT[0],b=FT[FT.length-1];var s=[];var ch=function(k){return (b[k]-a[k])/a[k]*100;};
  var sF=b.f>=2.5&&b.f>a.f, sC=ch('ctr')<=-20, sA=ch('cpa')>=20, sM=ch('cpm')>=15;
  s.push([sF,'Frecuencia','Pasó de '+fm(a.f,1)+' a '+fm(b.f,1)+(b.f>=2.5?': la misma persona ya lo vio varias veces.':'.')]);
  s.push([sC,'CTR','Cambió '+fm(ch('ctr'),0)+' % desde la primera semana.']);
  s.push([sA,'Costo por resultado','Cambió '+fm(ch('cpa'),0)+' % desde la primera semana.']);
  s.push([sM,'CPM','Cambió '+fm(ch('cpm'),0)+' %. Si sube solo el CPM, puede ser la temporada y no el anuncio.']);
  var n=[sF,sC,sA].filter(Boolean).length;
  $('#ft-out').textContent=n>=3?'Fatigado':n===2?'Cansándose':'Sano';
  $('#ft-txt').textContent=n>=3?'Las tres señales se encendieron. Prepara un anuncio nuevo con otro gancho y baja la inversión de este de a poco.':n===2?'Dos señales encendidas. Ten listo el reemplazo y súbelo antes de que el costo se dispare.':sM&&!sC?'El costo sube por la subasta, no por el anuncio. Revisa la temporada antes de cambiar el creativo.':'Por ahora el anuncio rinde. Revisa de nuevo la próxima semana.';
  $('#ft-sig').innerHTML='<p class="gx-lab" style="margin:0 0 8px">Señales</p>'+s.map(function(z){return '<div class="gx-note '+(z[0]?'err':'')+'" style="margin-top:8px">'+(z[0]?'● ':'○ ')+'<b>'+z[1]+'.</b> '+esc(z[2])+'</div>';}).join('');}
['pe-precio','pe-iva','pe-costo','pe-envio','pe-roas'].forEach(function(i){var e=$('#'+i);if(e){e.addEventListener('input',pe);e.addEventListener('change',pe);}});
['iv-meta','iv-cierre','iv-cpl','iv-ticket','iv-conj'].forEach(function(i){var e=$('#'+i);if(e)e.addEventListener('input',inv);});
['n-base','n-lift','n-conf','n-trafico'].forEach(function(i){var e=$('#'+i);if(e){e.addEventListener('input',ss);e.addEventListener('change',ss);}});
['ab-va','ab-ca','ab-vb','ab-cb','ab-na','ab-nb','ab-dias'].forEach(function(i){var e=$('#'+i);if(e)e.addEventListener('input',ab);});$$('input[name="ab-tipo"]').forEach(function(e){e.addEventListener('change',ab);});
if($('#pe-out'))pe();if($('#iv-out'))inv();if($('#n-out'))ss();if($('#ab-out'))ab();
if($('#ft-tbl')){ftDraw();$('#ft-add').addEventListener('click',function(){var l=FT[FT.length-1]||{f:1,ctr:1,cpm:4000,cpa:10000};FT.push({f:l.f,ctr:l.ctr,cpm:l.cpm,cpa:l.cpa});store('cg-fatiga-v1',FT);ftDraw();});}
/* abrir pestaña desde el hash, p. ej. #utm */
var HM={'#nomenclaturas':['impl','nom'],'#utm':['impl','utm'],'#whatsapp':['impl','wa'],'#plan-de-medicion':['impl','plan'],'#checklist':['impl','chk'],'#punto-de-equilibrio':['plan','pe'],'#cuanto-invertir':['plan','inv'],'#tamano-de-muestra':['plan','n'],'#prueba-ab':['test','ab'],'#fatiga':['test','fat']};
function fromHash(){var m=HM[location.hash];if(m){openTab(m[0],m[1]);var s=$('[data-gx-tabs="'+m[0]+'"]');if(s)s.scrollIntoView();}}
window.addEventListener('hashchange',fromHash);fromHash();
/* el navegador salta solo al id del panel al cargar: se vuelve a dejar visible la barra de pestañas */
if(HM[location.hash])window.addEventListener('load',function(){setTimeout(fromHash,0);});
})();
