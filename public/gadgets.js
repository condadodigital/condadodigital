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
var PK='cg-panel-v5';
var EJ={
 unica:{mes:[
  {n:'Septiembre',inv:1800000,imp:620000,cli:7400,lea:210,opo:120,ven:28,cn:24,ing:3900000},
  {n:'Octubre',inv:2100000,imp:700000,cli:8100,lea:255,opo:140,ven:33,cn:28,ing:4600000},
  {n:'Noviembre',inv:2600000,imp:910000,cli:8600,lea:262,opo:135,ven:36,cn:26,ing:5000000}],
  canal:[
  {n:'Meta',inv:1300000,imp:560000,cli:5200,lea:170,opo:80,ven:14,cn:10,ing:2000000},
  {n:'Google',inv:1000000,imp:180000,cli:2900,lea:80,opo:52,ven:21,cn:15,ing:2850000},
  {n:'TikTok',inv:300000,imp:170000,cli:500,lea:12,opo:3,ven:1,cn:1,ing:150000}]},
 sub:{mes:[
  {n:'Septiembre',inv:600000,imp:240000,cli:3000,lea:90,opo:40,cn:12,baj:4,ing:2039320},
  {n:'Octubre',inv:700000,imp:280000,cli:3400,lea:105,opo:44,cn:14,baj:5,ing:2309230},
  {n:'Noviembre',inv:800000,imp:330000,cli:3700,lea:110,opo:46,cn:15,baj:7,ing:2549150}],
  canal:[
  {n:'Meta',inv:450000,imp:210000,cli:2100,lea:70,opo:26,cn:7},
  {n:'Google',inv:300000,imp:80000,cli:1400,lea:34,opo:18,cn:7},
  {n:'TikTok',inv:50000,imp:40000,cli:200,lea:6,opo:2,cn:1}]}};
var ESC0={unica:{h:6,s:[{k:'pes',n:'Pesimista',g:0,cpl:15,cie:-15,tk:-5},{k:'mod',n:'Moderado',g:5,cpl:5,cie:0,tk:0},{k:'opt',n:'Optimista',g:10,cpl:-10,cie:15,tk:5}]},
 sub:{h:6,s:[{k:'pes',n:'Pesimista',g:0,cpl:15,cie:-15,tk:0,ch:10},{k:'mod',n:'Moderado',g:5,cpl:5,cie:0,tk:0,ch:7},{k:'opt',n:'Optimista',g:10,cpl:-10,cie:15,tk:5,ch:5}]}};
var DEF={unica:{'pn-tk':'139.000','pn-cprod':'32.000','pn-cenv':'6.000','pn-com':'8','pn-freq':'2','pn-perm':'24','pn-fijo':'150.000','pn-act':'60','pn-gan':'15','pn-mcpl':'8.000','pn-mcpa':'45.000','pn-mctr':'1'},
 sub:{'pn-tk':'29.990','pn-cprod':'9.000','pn-cenv':'0','pn-com':'3','pn-freq':'12','pn-perm':'12','pn-fijo':'150.000','pn-act':'60','pn-gan':'15','pn-mcpl':'8.000','pn-mcpa':'60.000','pn-mctr':'1'}};
var BIZ_IDS=['pn-tk','pn-cprod','pn-cenv','pn-com','pn-freq','pn-perm','pn-fijo','pn-act','pn-gan','pn-mcpl','pn-mcpa','pn-mctr'];
/* Etiqueta, qué es, ejemplo, unidad. null = el campo no se usa en ese modelo. */
var FL={unica:{
  'pn-tk':['Ticket promedio','Lo que paga un cliente en cada compra, en promedio. Es el precio con el que calculas cuánto te queda por venta.','Si vendes un producto a $139.000, ese es tu ticket.','$'],
  'pn-cprod':['Costo del producto','Lo que te cuesta a ti cada producto o servicio vendido: fabricarlo, comprarlo o prestarlo.','Un producto que vendes a $139.000 y te cuesta $32.000.','$'],
  'pn-cenv':['Costo de envío','Lo que pagas por despachar cada venta. Si no envías nada, déjalo en 0.','Courier a regiones: $6.000 por pedido.','$'],
  'pn-com':['Comisión por venta','El porcentaje que se va en cada venta: pasarela de pago, marketplace o comisión del vendedor.','Pasarela 3 % + vendedor 5 % = 8 %.','%'],
  'pn-freq':['Compras al año por cliente','Cuántas veces te compra un cliente en un año. Si compra una sola vez, pon 1.','Un cliente que vuelve a comprar dos veces al año: 2.',''],
  'pn-perm':['Meses que te sigue comprando','Cuántos meses sigue comprándote un cliente antes de dejar de hacerlo. Con esto se calcula el LTV.','Un cliente que te compra durante 2 años: 24 meses.','meses'],
  'pn-act':null,
  'pn-gan':['Ganancia que quieres por venta','Qué porcentaje del ticket quieres que te quede limpio después de pagar todo, incluida la publicidad.','Quieres ganar 15 % de cada venta.','%'],
  'pn-mcpa':['Meta de costo por venta','Lo máximo que quieres pagar en anuncios por cada venta.','$45.000 por venta.','$']},
 sub:{
  'pn-tk':['Precio mensual','Lo que te paga cada cliente al mes por su plan o membresía.','Un plan de $29.990 al mes.','$'],
  'pn-cprod':['Costo mensual por cliente','Lo que te cuesta atender a un cliente cada mes: insumos, plataforma, horas de tu equipo.','Atender a un cliente te cuesta $9.000 al mes.','$'],
  'pn-cenv':null,
  'pn-com':['Comisión por cobro','El porcentaje que se va en cada cobro mensual: pasarela de pago o plataforma de suscripciones.','La pasarela cobra 3 % de cada mensualidad.','%'],
  'pn-freq':null,
  'pn-perm':['Permanencia del cliente','Cuántos meses se queda pagando un cliente, en promedio, antes de darse de baja. Si no lo sabes: 100 dividido por tu % de bajas al mes.','Si cada mes se va el 5 % de tus clientes: 100 ÷ 5 = 20 meses.','meses'],
  'pn-act':['Clientes activos al inicio','Cuántos clientes te estaban pagando al comienzo del primer mes del panel. Con esto se calculan las bajas y tu base de clientes.','Si al 1 de septiembre tenías 60 suscriptores: 60.',''],
  'pn-gan':null,
  'pn-mcpa':['Meta de costo por cliente nuevo','Lo máximo que quieres pagar en anuncios y marketing por cada cliente que empieza a pagarte (CAC).','$60.000 por cliente nuevo.','$']}};
var MODTXT={unica:{hint:'<b>Venta única:</b> el cliente paga cada vez que compra. Puede volver a comprar, pero no hay cobro automático. Ej.: tiendas online, servicios por proyecto, cursos.',
  s1:'Con esto calculamos cuánto te queda por venta, el ROAS que necesitas para no perder plata y cuánto vale un cliente.',
  s2:'El semáforo compara cada mes o canal con estas metas. El ROAS se compara con el de equilibrio que calculamos arriba.'},
 sub:{hint:'<b>Suscripción:</b> el cliente paga todos los meses mientras siga contigo. Ej.: gimnasios, software, planes y membresías, cajas mensuales.',
  s1:'Con esto calculamos cuánto te deja cada cliente al mes, cuánto vale en toda su permanencia y lo máximo que puedes pagar por conseguirlo.',
  s2:'El semáforo compara cada mes o canal con estas metas. El CAC se compara también con lo que vale un cliente (LTV/CAC).'}};
function vacio(){return {unica:{mes:JSON.parse(JSON.stringify(EJ.unica.mes)),canal:JSON.parse(JSON.stringify(EJ.unica.canal)),cfg:null,esc:JSON.parse(JSON.stringify(ESC0.unica))},
  sub:{mes:JSON.parse(JSON.stringify(EJ.sub.mes)),canal:JSON.parse(JSON.stringify(EJ.sub.canal)),cfg:null,esc:JSON.parse(JSON.stringify(ESC0.sub))}};}
var PS=store(PK)||{};
/* Migración: los datos guardados con la versión anterior (cg-panel-v4) pasan a «Venta única». */
if(!PS.D){var V4=store('cg-panel-v4');if(V4&&(V4.mes||V4.canal||V4.cfg)){var d0=vacio();if(V4.mes)d0.unica.mes=V4.mes;if(V4.canal)d0.unica.canal=V4.canal;if(V4.cfg)d0.unica.cfg=V4.cfg;
  if(V4.esc&&V4.esc.h)d0.unica.esc.h=V4.esc.h;if(V4.esc&&V4.esc.s)V4.esc.s.forEach(function(s,i){var t=d0.unica.esc.s[i];if(t)['g','cpl','cie','tk'].forEach(function(a){if(isFinite(s[a]))t[a]=s[a];});});PS={modelo:'unica',D:d0};}}
var P={modelo:PS.modelo==='sub'?'sub':'unica',D:PS.D||vacio(),vista:'mes',Q:{c:0,p:0,k:1,b:0}};
var SUB=function(){return P.modelo==='sub';};
var DM=function(){return P.D[P.modelo];};
var ROWS=function(v){return DM()[v||P.vista];};
var COLS={unica:{mes:[['n','Mes'],['inv','Inversión'],['imp','Impresiones'],['cli','Clics'],['lea','Leads'],['opo','Oportunidades'],['ven','Ventas'],['cn','Clientes nuevos'],['ing','Ingresos']],
  canal:[['n','Canal'],['inv','Inversión'],['imp','Impresiones'],['cli','Clics'],['lea','Leads'],['opo','Oportunidades'],['ven','Ventas'],['cn','Clientes nuevos'],['ing','Ingresos']]},
 sub:{mes:[['n','Mes'],['inv','Inversión'],['imp','Impresiones'],['cli','Clics'],['lea','Leads'],['opo','Oportunidades'],['cn','Clientes nuevos'],['baj','Bajas'],['ing','Ingresos cobrados']],
  canal:[['n','Canal'],['inv','Inversión'],['imp','Impresiones'],['cli','Clics'],['lea','Leads'],['opo','Oportunidades'],['cn','Clientes nuevos']]}};
var HELP={unica:{inv:'Lo que gastaste en anuncios.',imp:'Veces que se mostró el anuncio.',cli:'Clics al enlace.',lea:'Personas que dejaron sus datos.',opo:'Leads que tu equipo contactó y calificó: cotizaciones o reuniones.',ven:'Todas las ventas del período, nuevas y recompras.',cn:'De esas ventas, cuántas son de clientes que compran por primera vez.',ing:'Todo lo que entró por esas ventas.'},
 sub:{inv:'Lo que gastaste en anuncios.',imp:'Veces que se mostró el anuncio.',cli:'Clics al enlace.',lea:'Personas que dejaron sus datos.',opo:'Leads que tu equipo calificó: pidieron demo, prueba o cotización.',cn:'Personas que empezaron a pagarte en el período.',baj:'Clientes que cancelaron o dejaron de pagar en el mes.',ing:'Todo lo que cobraste en el mes, a clientes nuevos y antiguos.'}};
function biz(){var v=function(i){var n=nv(i);return isFinite(n)?n:0;};
  if(SUB()){var tk=v('pn-tk'),cp=v('pn-cprod'),comp=v('pn-com'),com=tk*comp/100,mg=tk-cp-com,perm=v('pn-perm')||1,ltv=mg*perm;
    return {sub:true,tk:tk,cp:cp,ce:0,com:com,comp:comp,cost:cp+com,mg:mg,mgp:tk?mg/tk*100:NaN,beq:NaN,bobj:NaN,freq:12,perm:perm,fijo:v('pn-fijo'),act:v('pn-act'),
      ltv:ltv,mgMes:mg,cacMax:ltv,cacSano:ltv/3,chEsp:100/perm,cpl:v('pn-mcpl'),cpa:v('pn-mcpa'),ctr:v('pn-mctr')};}
  var tk2=v('pn-tk'),cp2=v('pn-cprod'),ce=v('pn-cenv'),com2=tk2*v('pn-com')/100;var cost=cp2+ce+com2,mg2=tk2-cost;
  var gan=tk2*v('pn-gan')/100;var freq=v('pn-freq')||1,perm2=v('pn-perm')||1;
  return {tk:tk2,cp:cp2,ce:ce,com:com2,comp:v('pn-com'),cost:cost,mg:mg2,mgp:tk2?mg2/tk2*100:NaN,beq:mg2>0?tk2/mg2:NaN,bobj:(mg2-gan)>0?tk2/(mg2-gan):NaN,ganp:v('pn-gan'),
    freq:freq,perm:perm2,fijo:v('pn-fijo'),act:0,ltv:mg2*freq*perm2/12,mgMes:mg2*freq/12,cpl:v('pn-mcpl'),cpa:v('pn-mcpa'),ctr:v('pn-mctr')};}
function margenDe(r,Bz){return r.ing-r.ven*(Bz.cp+Bz.ce)-r.ing*Bz.comp/100;}
function calc(r,Bz,meses){Bz=Bz||biz();var fijo=Bz.fijo*(meses||1);var cac=r.cn?(r.inv+fijo)/r.cn:NaN;
  var k={ctr:r.imp?r.cli/r.imp*100:NaN,cpc:r.cli?r.inv/r.cli:NaN,cpm:r.imp?r.inv/r.imp*1000:NaN,cvr:r.cli?r.lea/r.cli*100:NaN,cpl:r.lea?r.inv/r.lea:NaN,
    lo:r.lea&&r.opo?r.opo/r.lea*100:NaN,cac:cac,ltvcac:isFinite(cac)&&cac>0?Bz.ltv/cac:NaN,pay:isFinite(cac)&&Bz.mgMes>0?cac/Bz.mgMes:NaN};
  if(Bz.sub){k.ov=r.opo?r.cn/r.opo*100:NaN;k.cierre=r.lea?r.cn/r.lea*100:NaN;k.roas=NaN;
    if(r.ing!=null){var cobros=Bz.tk?r.ing/Bz.tk:0;k.gan=r.ing-r.ing*Bz.comp/100-cobros*Bz.cp-r.inv-fijo;k.vida=false;}
    else{k.gan=(r.cn||0)*Bz.ltv-r.inv-fijo;k.vida=true;}
    return k;}
  k.ov=r.opo?r.ven/r.opo*100:NaN;k.cierre=r.lea?r.ven/r.lea*100:NaN;k.cpa=r.ven?r.inv/r.ven:NaN;k.tk=r.ven?r.ing/r.ven:NaN;k.roas=r.inv?r.ing/r.inv:NaN;
  k.gan=margenDe(r,Bz)-r.inv-fijo;k.rec=r.ven?(r.ven-r.cn)/r.ven*100:NaN;return k;}
function actives(Bz){var a=Bz.act,out=[];DM().mes.forEach(function(r){var ini=a;a=a+(+r.cn||0)-(+r.baj||0);out.push({ini:ini,fin:a,churn:ini>0?(+r.baj||0)/ini*100:NaN});});return out;}
function x2(n){return isFinite(n)?fm(n,2)+'x':'—';}
function sem(v,meta,menor){if(!isFinite(v)||!isFinite(meta)||!meta)return 'na';var r=menor?v/meta:meta/v;return r<=1?'ok':r<=1.2?'mid':'bad';}
function semRoas(v,Bz){if(!isFinite(v)||!isFinite(Bz.beq))return 'na';return v<Bz.beq?'bad':(isFinite(Bz.bobj)&&v<Bz.bobj)?'mid':'ok';}
function semLc(v){if(!isFinite(v))return 'na';return v<1?'bad':v<3?'mid':'ok';}
function dot(c){return '<span class="gx-dot '+c+'" aria-hidden="true"></span>';}
function readCfg(){var c={};BIZ_IDS.forEach(function(i){c[i]=$('#'+i).value;});return c;}
function saveP(){DM().cfg=readCfg();store(PK,{modelo:P.modelo,D:P.D});}
function sum(rows){var t={inv:0,imp:0,cli:0,lea:0,opo:0,ven:0,cn:0,ing:0,baj:0};rows.forEach(function(r){for(var k in t)t[k]+=+r[k]||0;});if(!rows.length||rows[0].ing==null)delete t.ing;return t;}
/* ---------- ayudas «i» del panel ---------- */
var Q_='Qué es',C_='Cómo se calcula',L_='Cómo leerlo',E_='Ejemplo',U_='Para qué sirve';
var TIPS={
 'modelo':['Tipo de negocio',[['Venta única','El cliente paga cada vez que compra. Puede volver, pero no hay cobro automático.'],['Suscripción','El cliente paga todos los meses mientras siga contigo.'],['Por qué importa','Cambian las métricas que mandan. En venta única mandan el margen por venta y el ROAS; en suscripción, cuánto vale un cliente en el tiempo, las bajas y el LTV/CAC.']]],
 'paso-negocio':['Tu negocio',[[Q_,'Los datos fijos de tu negocio: precio, costos y cuánto tiempo te compra un cliente.'],[U_,'Con esto el panel sabe cuánto te queda de cada venta y cuánto puedes pagar en publicidad sin perder plata.']]],
 'paso-metas':['Tus metas',[[Q_,'Los límites que tú te pones: lo máximo que quieres pagar por un lead y por una venta o un cliente, y el CTR mínimo de tus anuncios.'],[U_,'El semáforo de cada mes o canal se pinta verde, naranja o rojo comparando con estas metas.']]],
 'paso-numeros':['Tus números',[[Q_,'Los resultados reales de cada mes o canal: lo que gastaste y lo que conseguiste.'],['De dónde salen','Inversión, impresiones y clics, del administrador de anuncios. Leads, ventas e ingresos, de tu CRM, tienda o planilla de ventas.']]],
 'paso-que':['¿Qué pasa si…?',[[Q_,'Un simulador rápido: mueves una palanca y ves cuánto cambiaría tu ganancia.'],[L_,'La tarjeta clara es tu situación hoy y la oscura, la que tendrías con los cambios.']]],
 'unit':['Lo que te queda por cada venta',[[Q_,'Tu margen: lo que sobra del ticket después de pagar el producto, el envío y la comisión.'],['Por qué importa','Con esa plata pagas la publicidad y ganas. Si es chica, cuesta mucho crecer con anuncios.']]],
 'ticket':['Ticket',[[Q_,'Lo que paga un cliente en cada compra, en promedio.']]],
 'producto':['Producto',[[Q_,'Lo que te cuesta a ti cada producto o servicio vendido.']]],
 'envio':['Envío',[[Q_,'Lo que pagas por despachar cada venta.']]],
 'comision':['Comisión',[[Q_,'La parte del precio que se queda la pasarela de pago, el marketplace o el vendedor.'],[C_,'Precio × porcentaje de comisión.']]],
 'margen':['Te queda (margen)',[[Q_,'Lo que sobra de cada venta después de pagar el producto, el envío y la comisión, antes de la publicidad.'],[C_,'Ticket − producto − envío − comisión. El porcentaje es sobre el ticket.']]],
 'roas-eq':['ROAS de equilibrio',[[Q_,'El ROAS con el que la publicidad se come justo todo tu margen: no ganas ni pierdes.'],[C_,'Ticket ÷ margen.'],[L_,'Si tu ROAS real está bajo este número, cada venta pagada te hace perder plata.']]],
 'roas-obj':['ROAS objetivo',[[Q_,'El ROAS que necesitas para que, después de pagar todo, incluida la publicidad, te quede la ganancia que pediste.'],[C_,'Ticket ÷ (margen − ganancia que quieres por venta).']]],
 'ltv':['LTV (valor del cliente)',[[Q_,'El margen total que te deja un cliente mientras te sigue comprando.'],[C_,'Margen × compras al año × meses que te sigue comprando ÷ 12.'],[L_,'Es el techo de lo que podrías pagar por conseguir un cliente.']]],
 'cpa-max':['Costo por venta máximo',[[Q_,'Lo más que puedes pagar en anuncios por una venta sin perder plata en esa venta.'],[C_,'Es igual a tu margen.']]],
 'total':['Total del período',[[Q_,'Suma todos tus meses, o todos tus canales, y muestra el resultado completo.'],[L_,'La barra compara tu resultado con el mínimo para no perder y con tu objetivo.']]],
 'area':['Cómo va cada área',[[Q_,'Las métricas más importantes de tu último mes, separadas en marketing, comercial y growth.'],[L_,'La flecha compara con el mes anterior: verde es buena noticia y rojo, mala. La línea muestra la tendencia de todos tus meses.']]],
 'embudo':['Embudo',[[Q_,'El camino desde que alguien ve tu anuncio hasta que compra, y cuántas personas pasan de cada paso al siguiente.'],[L_,'Busca el paso donde se cae más gente: ahí está el problema que conviene arreglar primero.']]],
 'metricas':['Métricas calculadas',[[Q_,'Todas las métricas de cada fila, calculadas con tus números.'],[L_,'El punto de color compara con tus metas. Cada columna tiene su propia «i».']]],
 'participacion':['Participación de cada canal',[[Q_,'Compara qué parte de tu inversión se lleva cada canal con qué parte de tus resultados trae.'],[L_,'Si un canal se lleva más plata de la que devuelve, es candidato a recibir menos.']]],
 'reasignacion':['Reasignación sugerida del presupuesto',[[Q_,'Una propuesta para mover tu plata: les quita a los canales que pierden y se lo da a los que rinden.'],['Cómo usarla','Como punto de partida, no como orden: muévelo de a poco y mide el resultado.']]],
 'sugerida':['Inversión sugerida',[[Q_,'Cuánto invertirías en ese canal si sigues la regla de reasignación.']]],
 'diag':['Qué revisar primero',[[Q_,'Los problemas más importantes que el panel encontró en tus números, para que sepas por dónde empezar.']]],
 'base':['Punto de partida',[[Q_,'Los números de tu último mes con los que se arman los tres escenarios.']]],
 'supuestos':['Supuestos de cada escenario',[[Q_,'Cómo crees que podría cambiar cada número en un caso malo, uno normal y uno bueno.'],['Cómo usarlo','Puedes cambiar cualquier número; el resultado se recalcula solo.']]],
 'resultado':['Resultado',[[Q_,'Lo que pasaría al final del período en cada escenario.']]],
 'gan-acum':['Ganancia acumulada',[[Q_,'La suma de la ganancia de todos los meses proyectados.']]],
 'gan-pos':['Ganancia acumulada positiva',[[Q_,'Desde qué mes la suma de tus ganancias pasa a ser positiva, es decir, cuándo recuperas lo invertido.']]],
 'grafico':['Ganancia acumulada mes a mes',[[Q_,'Cómo va sumando o restando la ganancia de cada escenario.'],[L_,'Mientras la línea esté bajo el punto cero, todavía no recuperas lo invertido.']]],
 'pes':['Pesimista',[[Q_,'Un caso en que las cosas salen peor: los leads cuestan más y se cierra menos.']]],
 'mod':['Moderado',[[Q_,'Un caso normal: todo sigue más o menos como en tu último mes.']]],
 'opt':['Optimista',[[Q_,'Un caso en que las cosas salen mejor: leads más baratos y más cierres.']]],
 's-g':['Crecimiento de la inversión',[[Q_,'Cuánto sube tu inversión en anuncios cada mes.'],[E_,'5 % al mes: si hoy inviertes $1.000.000, el próximo mes inviertes $1.050.000.']]],
 's-cpl':['Cambio del costo por lead',[[Q_,'Cuánto más caro o más barato te sale cada lead respecto de hoy. Negativo es más barato.']]],
 's-cie':['Cambio en la tasa de cierre',[[Q_,'Cuánto mejora o empeora la parte de tus leads que termina comprando. Negativo es peor.']]],
 's-tk':['Cambio en el ticket',[[Q_,'Cuánto sube o baja lo que paga cada cliente por compra.']]],
 'g-mk':['Marketing',[[Q_,'Métricas de los anuncios: si llaman la atención y traen personas interesadas.']]],
 'g-com':['Comercial',[[Q_,'Métricas de la venta: cuántos interesados terminan comprando.']]],
 'g-gr':['Growth',[[Q_,'Métricas del negocio: si crecer con publicidad te deja plata.']]],
 'g-pm':['Paid media',[[Q_,'Métricas de los anuncios en cada plataforma.']]],
 'inversion':['Inversión',[[Q_,'Lo que gastaste en anuncios, sumando todas las plataformas.']]],
 'impresiones':['Impresiones',[[Q_,'Las veces que se mostró tu anuncio. Una persona puede verlo varias veces.']]],
 'clics':['Clics',[[Q_,'Las veces que alguien hizo clic en el enlace de tu anuncio.']]],
 'leads':['Leads',[[Q_,'Personas que dejaron sus datos: formulario, WhatsApp o llamada.']]],
 'oportunidades':['Oportunidades',[[Q_,'Leads que tu equipo contactó y calificó como posibles clientes: pidieron cotización o una reunión.']]],
 'ventas':['Ventas',[[Q_,'Todas las ventas del período: de clientes nuevos y de clientes que vuelven a comprar.']]],
 'clientes-nuevos':['Clientes nuevos',[[Q_,'Personas que te compran por primera vez.']]],
 'ingresos':['Ingresos',[[Q_,'Todo lo que entró por ventas en el período.']]],
 'cpl':['Costo por lead (CPL)',[[Q_,'Cuánto pagaste en anuncios por cada persona que dejó sus datos.'],[C_,'Inversión ÷ leads.'],[L_,'Más bajo es mejor, pero un lead barato que no compra no sirve.']]],
 'ctr':['CTR',[[Q_,'De cada 100 personas que ven tu anuncio, cuántas hacen clic.'],[C_,'Clics ÷ impresiones × 100.'],[L_,'Si baja, el anuncio cansó o no llama la atención: renuévalo.']]],
 'cpc':['CPC (costo por clic)',[[Q_,'Cuánto pagaste en promedio por cada clic.'],[C_,'Inversión ÷ clics.'],[L_,'Por sí solo dice poco: míralo junto con cuántos de esos clics se vuelven leads.']]],
 'cpm':['CPM',[[Q_,'Cuánto pagas por cada 1.000 veces que se muestra tu anuncio.'],[C_,'Inversión ÷ impresiones × 1.000.'],[L_,'Si sube, mostrar tu anuncio a esa audiencia está más caro.']]],
 'clic-lead':['Clic a lead',[[Q_,'De cada 100 personas que hacen clic, cuántas dejan sus datos.'],[C_,'Leads ÷ clics × 100.'],[L_,'Si es bajo, el problema está en la página o el formulario, no en el anuncio.']]],
 'lead-opo':['Lead a oportunidad',[[Q_,'De cada 100 leads, cuántos tu equipo califica como posibles clientes.'],[C_,'Oportunidades ÷ leads × 100.'],[L_,'Si es bajo, llegan leads de mala calidad o los contactas tarde.']]],
 'opo-venta':['Oportunidad a venta',[[Q_,'De cada 100 oportunidades, cuántas terminan comprando.'],[C_,'Ventas ÷ oportunidades × 100.'],[L_,'Si baja, el problema está en la venta, no en los anuncios.']]],
 'cierre':['Tasa de cierre',[[Q_,'De cada 100 leads, cuántos terminan comprando.'],[C_,'Ventas ÷ leads × 100.']]],
 'ticket-real':['Ticket real',[[Q_,'Cuánto pagó en promedio cada compra en ese período.'],[C_,'Ingresos ÷ ventas.'],[L_,'Compáralo con el ticket que pusiste en «Tu negocio».']]],
 'cpa':['Costo por venta (CPA)',[[Q_,'Cuánto pagaste en anuncios por cada venta.'],[C_,'Inversión ÷ ventas.'],[L_,'Si es mayor que tu margen, pierdes plata en esa venta.']]],
 'cac':['CAC (costo por cliente nuevo)',[[Q_,'Cuánto te cuesta sumar un cliente nuevo, contando anuncios y costos fijos de marketing.'],[C_,'(Inversión + costos fijos) ÷ clientes nuevos.'],['Diferencia con el CPA','El CPA cuenta todas las ventas; el CAC, solo los clientes nuevos.']]],
 'roas':['ROAS',[[Q_,'Cuántos pesos vendiste por cada peso en anuncios.'],[C_,'Ingresos ÷ inversión.'],[L_,'Son ventas, no ganancia: compáralo con tu ROAS de equilibrio.']]],
 'ganancia':['Ganancia',[[Q_,'Lo que te queda después de pagar productos, envíos, comisiones, anuncios y costos fijos de marketing. No incluye arriendo ni sueldos.'],[C_,'Ingresos − producto y envío de cada venta − comisión − inversión − costos fijos.']]],
 'recompra':['Recompra',[[Q_,'De cada 100 ventas, cuántas son de clientes que ya te habían comprado.'],[C_,'(Ventas − clientes nuevos) ÷ ventas × 100.'],[L_,'Más alta es mejor: esos clientes vuelven sin que pagues anuncios de nuevo.']]],
 'ltvcac':['LTV/CAC',[[Q_,'Cuántas veces te devuelve un cliente lo que costó conseguirlo.'],[C_,'LTV ÷ CAC.'],[L_,'Bajo 1 pierdes plata; entre 1 y 3 ganas poco; 3 o más es sano.']]],
 'payback':['Payback',[[Q_,'Cuántos meses tarda un cliente en pagar con su margen lo que costó conseguirlo.'],[C_,'CAC ÷ margen que deja un cliente al mes.'],[L_,'Más corto es mejor: recuperas rápido y puedes reinvertir.']]],
 'q-costo':['Bajas tu costo por venta',[[Q_,'Qué pasaría si consigues cada venta más barata: mejores anuncios, mejor página o mejor segmentación.']]],
 'q-precio':['Subes tu precio',[[Q_,'Qué pasaría si cobras más por lo mismo.'],['Ojo','Supone que te compran igual; en la práctica puede bajar un poco la conversión.']]],
 'q-inv':['Inviertes en anuncios',[[Q_,'Qué pasaría si multiplicas tu presupuesto: × 2 es el doble.'],['Ojo','Al invertir más, cada venta cuesta un poco más.']]]};
var TIPS_S={
 'paso-negocio':['Tu negocio',[[Q_,'Los datos fijos de tu suscripción: precio mensual, lo que te cuesta atender a un cliente y cuántos meses se queda.'],[U_,'Con esto el panel sabe cuánto vale un cliente y cuánto puedes pagar por conseguirlo sin perder plata.']]],
 'paso-metas':['Tus metas',[[Q_,'Los límites que tú te pones: lo máximo que quieres pagar por un lead y por un cliente nuevo, y el CTR mínimo de tus anuncios.'],[U_,'El semáforo de cada mes o canal se pinta verde, naranja o rojo comparando con estas metas.']]],
 'paso-numeros':['Tus números',[[Q_,'Los resultados reales de cada mes o canal: lo que gastaste, cuántos clientes llegaron y cuántos se fueron.'],['De dónde salen','Inversión, impresiones y clics, del administrador de anuncios. Leads, clientes nuevos, bajas e ingresos, de tu CRM o tu sistema de cobros.']]],
 'unit':['Lo que te deja cada cliente al mes',[[Q_,'El precio mensual menos lo que te cuesta atender a ese cliente y la comisión del cobro.'],['Por qué importa','Multiplicado por los meses que se queda, es lo que vale un cliente.']]],
 'precio':['Precio mensual',[[Q_,'Lo que te paga cada cliente al mes.']]],
 'costo-atender':['Costo de atenderlo',[[Q_,'Lo que te cuesta atender a un cliente cada mes: insumos, plataforma, horas de tu equipo.']]],
 'margen':['Te queda al mes',[[Q_,'Lo que te deja cada cliente al mes, antes de la publicidad.'],[C_,'Precio mensual − costo de atenderlo − comisión.']]],
 'ltv':['LTV (valor del cliente)',[[Q_,'Lo que te deja un cliente durante todos los meses que se queda.'],[C_,'Lo que te queda al mes × meses de permanencia.'],[L_,'Es lo máximo que podrías pagar por conseguir un cliente sin perder plata.']]],
 'cac-max':['CAC máximo',[[Q_,'Lo más que puedes pagar por conseguir un cliente sin perder plata con él.'],[C_,'Es igual a su LTV.'],['Ojo','En ese punto no ganas nada: lo sano es pagar bastante menos.']]],
 'cac-sano':['CAC sano (3 a 1)',[[Q_,'Una referencia muy usada en suscripciones: que un cliente te deje al menos 3 veces lo que te costó conseguirlo.'],[C_,'LTV ÷ 3.']]],
 'bajas-esp':['Bajas esperadas al mes',[[Q_,'El porcentaje de clientes que normalmente se va cada mes, según la permanencia que pusiste.'],[C_,'100 ÷ meses de permanencia.'],[L_,'Si tus bajas reales son mayores, los clientes se van antes de lo que crees.']]],
 'total':['Total del período',[[Q_,'Suma todos tus meses, o todos tus canales, y muestra el resultado completo.'],[L_,'La barra muestra tu LTV/CAC: bajo 1 pierdes plata y desde 3 es sano.']]],
 'participacion':['Participación de cada canal',[[Q_,'Compara qué parte de tu inversión se lleva cada canal con qué parte de tus leads y clientes nuevos trae.'],[L_,'Si un canal se lleva más plata de la que devuelve en clientes, es candidato a recibir menos.']]],
 'oportunidades':['Oportunidades',[[Q_,'Leads que tu equipo calificó como posibles clientes: pidieron una demo, una prueba o una cotización.']]],
 'clientes-nuevos':['Clientes nuevos',[[Q_,'Personas que empezaron a pagarte en el período.']]],
 'ingresos':['Ingresos cobrados',[[Q_,'Todo lo que cobraste en el mes, a clientes nuevos y antiguos.']]],
 'opo-venta':['Oportunidad a cliente',[[Q_,'De cada 100 oportunidades, cuántas empezaron a pagarte.'],[C_,'Clientes nuevos ÷ oportunidades × 100.'],[L_,'Si baja, el problema está en la venta o en la prueba, no en los anuncios.']]],
 'cierre':['Tasa de cierre',[[Q_,'De cada 100 leads, cuántos se vuelven clientes que pagan.'],[C_,'Clientes nuevos ÷ leads × 100.']]],
 'ganancia':['Ganancia',[[Q_,'Lo que te queda del mes después de pagar comisiones, el costo de atender a tus clientes, los anuncios y los costos fijos de marketing. No incluye arriendo ni sueldos.'],[C_,'Ingresos − comisión − costo de atender a cada cliente que pagó − inversión − costos fijos.']]],
 'ganancia-vida':['Ganancia en su permanencia',[[Q_,'Lo que te dejarán los clientes nuevos durante todos los meses que se queden, menos lo que costó conseguirlos.'],[C_,'Clientes nuevos × LTV − inversión − costos fijos.']]],
 'bajas':['Bajas (churn)',[[Q_,'De cada 100 clientes que tenías al empezar el mes, cuántos se fueron.'],[C_,'Bajas ÷ clientes activos al inicio del mes × 100.'],[L_,'Compáralo con tus bajas esperadas: si es más alto, pregunta a los que se fueron por qué.']]],
 'bajas-col':['Bajas',[[Q_,'Clientes que cancelaron o dejaron de pagar en el mes.']]],
 'activos':['Clientes activos',[[Q_,'Cuántos clientes te están pagando al cierre del mes.'],[C_,'Clientes al inicio + nuevos − bajas.']]],
 'mrr':['Ingreso mensual recurrente (MRR)',[[Q_,'Lo que cobrarías el próximo mes si nadie se va ni llega nadie. Es tu piso de ingresos.'],[C_,'Clientes activos × precio mensual.']]],
 'leads-clientes':['Leads que se vuelven clientes',[[Q_,'De cada 100 leads de tu último mes, cuántos empezaron a pagarte.']]],
 's-tk':['Cambio en el precio mensual',[[Q_,'Cuánto sube o baja lo que paga cada cliente al mes.']]],
 's-ch':['Bajas de clientes',[[Q_,'Qué porcentaje de tus clientes activos se va cada mes en ese escenario.']]],
 'q-costo':['Bajas tu costo por cliente',[[Q_,'Qué pasaría si consigues cada cliente más barato: mejores anuncios, mejor página o una mejor oferta de entrada.']]],
 'q-inv':['Inviertes en anuncios',[[Q_,'Qué pasaría si multiplicas tu presupuesto: × 2 es el doble.'],['Ojo','Al invertir más, cada cliente cuesta un poco más.']]],
 'q-bajas':['Se te van menos clientes',[[Q_,'Qué pasaría si logras que menos clientes cancelen.'],[L_,'Si se va un 30 % menos, cada cliente se queda más meses y vale más (LTV).']]],
 'g-gr':['Growth',[[Q_,'Métricas del negocio: cuánto cuesta un cliente, cuántos se quedan y si crecer con publicidad te deja plata.']]]};
TIPS['leads-clientes']=['Leads que se vuelven clientes',[[Q_,'De cada 100 leads de tu último mes, cuántos se volvieron clientes nuevos.']]];
TIPS['recompra-mes']=['Ventas de recompra al mes',[[Q_,'Ventas de tu último mes que vinieron de clientes que ya te habían comprado. En los escenarios se mantienen iguales.']]];
var NAMES={'Tu negocio es de':'modelo','Ticket':'ticket','Producto':'producto','Envío':'envio','Comisión':'comision','Te queda (margen)':'margen','Te queda al mes':'margen','Precio mensual':'precio','Costo de atenderlo':'costo-atender',
 'Lo que te queda por cada venta':'unit','Lo que te deja cada cliente al mes':'unit','ROAS de equilibrio':'roas-eq','ROAS objetivo':'roas-obj','LTV (valor del cliente)':'ltv','Lo que deja un cliente (LTV)':'ltv','Costo por venta máximo':'cpa-max',
 'CAC máximo':'cac-max','CAC sano (3 a 1)':'cac-sano','Bajas esperadas al mes':'bajas-esp','Total del período':'total','Total de todos los canales':'total','ROAS real':'roas','Cómo va cada área, mes a mes':'area','Embudo de':'embudo',
 'Métricas calculadas':'metricas','Métricas por canal':'metricas','Participación de cada canal':'participacion','Reasignación sugerida del presupuesto':'reasignacion','Sugerida':'sugerida','Qué revisar primero':'diag',
 'Punto de partida':'base','Supuestos de cada escenario':'supuestos','Resultado en':'resultado','Ganancia acumulada en':'gan-acum','Ganancia acumulada positiva':'gan-pos','Ganancia acumulada mes a mes':'grafico',
 'Pesimista':'pes','Moderado':'mod','Optimista':'opt','Crecimiento de la inversión':'s-g','Cambio del costo por lead':'s-cpl','Cambio en la tasa de cierre':'s-cie','Cambio en el ticket':'s-tk','Cambio en el precio mensual':'s-tk','Bajas de clientes':'s-ch',
 'Marketing':'g-mk','Comercial':'g-com','Growth':'g-gr','Paid media':'g-pm','Inversión':'inversion','Impresiones':'impresiones','Clics':'clics','Leads':'leads','Oportunidades':'oportunidades','Ventas':'ventas','Ventas (nuevas + recompras)':'ventas',
 'Clientes nuevos':'clientes-nuevos','Ingresos':'ingresos','Ingresos cobrados':'ingresos','Costo por lead':'cpl','CPL':'cpl','CTR':'ctr','CPC':'cpc','CPM':'cpm','Clic a lead':'clic-lead','Lead a oportunidad':'lead-opo',
 'Oportunidad a venta':'opo-venta','Oportunidad a cliente':'opo-venta','Tasa de cierre':'cierre','Ticket real':'ticket-real','CPA':'cpa','Costo por venta':'cpa','CAC':'cac','Costo por cliente (CAC)':'cac','ROAS':'roas',
 'Ganancia':'ganancia','Ganancia después de anuncios':'ganancia','Ganancia en su permanencia':'ganancia-vida','Ganancia de esos clientes en su permanencia':'ganancia-vida','Recompra':'recompra','LTV/CAC':'ltvcac','Payback':'payback',
 'Bajas':'bajas','Bajas del mes':'bajas','Bajas del último mes':'bajas','Bajas al mes':'bajas','Clientes activos':'activos','Clientes activos al final':'activos','Ingreso mensual (MRR)':'mrr','Ingreso mensual al final (MRR)':'mrr',
 'Leads que se vuelven clientes':'leads-clientes','Ventas de recompra al mes':'recompra-mes','Bajas tu costo por venta':'q-costo','Bajas tu costo por cliente':'q-costo','Subes tu precio':'q-precio','Inviertes en anuncios':'q-inv','Se te van menos clientes':'q-bajas',
 'Tu negocio':'paso-negocio','Tus metas':'paso-metas','Tus números de cada mes':'paso-numeros','Tus números por canal':'paso-numeros','¿Qué pasa si…?':'paso-que'};
var PREF=['Embudo de','Resultado en','Ganancia acumulada en','Total del período','Comisión','Punto de partida'];
function tipOf(k){return (SUB()&&TIPS_S[k])||TIPS[k];}
function keyOf(t){t=String(t||'').replace(/\s+/g,' ').trim();if(NAMES[t])return NAMES[t];t=t.replace(/\s*\([^)]*\)\s*$/,'').replace(/:$/,'');if(NAMES[t])return NAMES[t];
  if(SUB()&&t==='Bajas')return 'bajas-col';for(var i=0;i<PREF.length;i++)if(t.indexOf(PREF[i])===0)return NAMES[PREF[i]];return null;}
function ownText(el){var s='';el.childNodes.forEach(function(n){if(n.nodeType===3)s+=n.nodeValue;});return s.trim()||el.textContent;}
var TIP_SEL='.pn-mod>span,.pn-step b,.pn-ut,.pn-eq>span,.pn-bk>span,.pn-mt,.pn-kc>span,.pn-in th,.pn-mtab th,.pn-rea th,.pn-shr>span,#pn-total>small,#pn-total .big>span,.gx-kpi>span,.gx-lab,.pn-sup th,.pn-sup td:first-child,.pn-bchips small,.pn-sc>small,.pn-sc li>span,.pn-ql label,.pn-qc li>span';
function decorate(root){$$(TIP_SEL,root||$('#panel')).forEach(function(el){if(el.querySelector('.pn-i'))return;var k=keyOf(ownText(el));if(!k||!tipOf(k))return;el.removeAttribute('title');
  var b=document.createElement('button');b.type='button';b.className='pn-i';b.setAttribute('data-tip',k);b.setAttribute('aria-label','Qué significa: '+tipOf(k)[0]);b.textContent='i';
  if(el.tagName==='LABEL')el.insertAdjacentElement('afterend',b);else{var sm=el.querySelector(':scope>small');if(sm)el.insertBefore(b,sm);else el.appendChild(b);}});}
var FP=null,FB=null,PIN=false;
function tipShow(b){var t=tipOf(b.getAttribute('data-tip'));if(!t)return;if(!FP){FP=document.createElement('div');FP.className='ux-pop pn-fpop';FP.id='pn-fpop';FP.setAttribute('role','tooltip');document.body.appendChild(FP);}
  if(FB&&FB!==b)FB.setAttribute('aria-expanded','false');FB=b;b.setAttribute('aria-expanded','true');b.setAttribute('aria-describedby','pn-fpop');
  FP.innerHTML='<span class="ux-pt">'+esc(t[0])+'</span>'+t[1].map(function(r){return '<span class="ux-pr"><b>'+esc(r[0])+'</b>'+esc(r[1])+'</span>';}).join('');
  FP.classList.add('on');var vw=document.documentElement.clientWidth,vh=window.innerHeight,r=b.getBoundingClientRect(),w=FP.offsetWidth,h=FP.offsetHeight;
  var left=Math.max(12,Math.min(vw-w-12,r.left+r.width/2-24)),up=r.bottom+10+h>vh-12&&r.top-10-h>12,top=up?r.top-10-h:r.bottom+10;
  FP.classList.toggle('up',up);FP.style.left=left+'px';FP.style.top=top+'px';FP.style.setProperty('--ax',Math.max(10,Math.min(w-22,r.left+r.width/2-left-6))+'px');}
function tipHide(){if(FP)FP.classList.remove('on');if(FB){FB.setAttribute('aria-expanded','false');FB.removeAttribute('aria-describedby');}FB=null;PIN=false;}
document.addEventListener('mouseover',function(e){var b=e.target.closest&&e.target.closest('.pn-i');if(b&&!PIN)tipShow(b);});
document.addEventListener('mouseout',function(e){var b=e.target.closest&&e.target.closest('.pn-i');if(b&&!PIN&&!(e.relatedTarget&&b.contains(e.relatedTarget)))tipHide();});
document.addEventListener('focusin',function(e){var b=e.target.closest&&e.target.closest('.pn-i');if(b&&b.matches(':focus-visible'))tipShow(b);});
document.addEventListener('focusout',function(e){if(e.target.closest&&e.target.closest('.pn-i')&&!PIN)tipHide();});
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.pn-i');if(b){e.preventDefault();e.stopPropagation();if(PIN&&FB===b){tipHide();return;}tipShow(b);PIN=true;return;}if(PIN)tipHide();},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape')tipHide();});
window.addEventListener('scroll',function(){if(FB)tipHide();},{passive:true});
window.addEventListener('resize',function(){if(FB)tipHide();});

/* ---------- tipo de negocio ---------- */
function applyModel(){var m=P.modelo,cfg=DM().cfg||DEF[m];
  BIZ_IDS.forEach(function(id){var e=$('#'+id);if(!e)return;if(cfg[id]!=null)e.value=cfg[id];var f=FL[m][id];var box=e.closest('.gx-f');
    if(f===null){box.style.display='none';return;}box.style.display='';if(!f)return;
    var lab=box.querySelector('label');if(lab)lab.textContent=f[0];var pop=box.querySelector('.ux-pop');
    if(pop){pop.querySelector('.ux-pt').textContent=f[0];var pr=pop.querySelectorAll('.ux-pr');if(pr[0])pr[0].innerHTML='<b>Qué es</b>'+esc(f[1]);if(pr[1])pr[1].innerHTML='<b>Ejemplo</b>'+esc(f[2]);}
    var w=box.querySelector('.pn-inw'),u=w.querySelector('span');if(f[3]){if(!u){u=document.createElement('span');w.appendChild(u);}u.textContent=f[3];}else if(u)u.remove();});
  $$('#panel [data-modelo]').forEach(function(b){b.setAttribute('aria-checked',b.getAttribute('data-modelo')===m?'true':'false');});
  $('#pn-modh').innerHTML=MODTXT[m].hint;$('#pn-s1p').textContent=MODTXT[m].s1;$('#pn-s2p').textContent=MODTXT[m].s2;}
function drawUnit(){var Bz=biz();
  var box=function(l,v,cls){return '<div class="pn-eq '+(cls||'')+'"><span>'+l+'</span><b>'+v+'</b></div>';};
  if(Bz.sub){$('#pn-unit').innerHTML='<div class="pn-unit"><p class="pn-ut">Lo que te deja cada cliente al mes</p><div class="pn-eqs">'+box('Precio mensual',clp(Bz.tk))+'<i>−</i>'+box('Costo de atenderlo',clp(Bz.cp))+'<i>−</i>'+box('Comisión '+fm(Bz.comp)+' %',clp(Bz.com))+'<i>=</i>'+box('Te queda al mes',clp(Bz.mg)+' <small>'+pct(Bz.mgp,0)+'</small>','hl')+'</div>'+
   '<div class="pn-big"><div class="pn-bk red"><span>CAC máximo</span><b>'+clp(Bz.cacMax)+'</b><p>Si pagas más que esto por conseguir un cliente, pierdes plata con él.</p></div>'+
   '<div class="pn-bk grn"><span>CAC sano (3 a 1)</span><b>'+clp(Bz.cacSano)+'</b><p>Lo recomendable: que un cliente te deje 3 veces lo que costó conseguirlo.</p></div>'+
   '<div class="pn-bk"><span>LTV (valor del cliente)</span><b>'+clp(Bz.ltv)+'</b><p>Margen que deja un cliente en '+fm(Bz.perm)+' meses pagando.</p></div>'+
   '<div class="pn-bk"><span>Bajas esperadas al mes</span><b>'+pct(Bz.chEsp,1)+'</b><p>Con '+fm(Bz.perm)+' meses de permanencia, es lo normal que se vaya cada mes.</p></div></div></div>';return;}
  $('#pn-unit').innerHTML='<div class="pn-unit"><p class="pn-ut">Lo que te queda por cada venta</p><div class="pn-eqs">'+box('Ticket',clp(Bz.tk))+'<i>−</i>'+box('Producto',clp(Bz.cp))+'<i>−</i>'+box('Envío',clp(Bz.ce))+'<i>−</i>'+box('Comisión '+fm(Bz.comp)+' %',clp(Bz.com))+'<i>=</i>'+box('Te queda (margen)',clp(Bz.mg)+' <small>'+pct(Bz.mgp,0)+'</small>','hl')+'</div>'+
   '<div class="pn-big"><div class="pn-bk red"><span>ROAS de equilibrio</span><b>'+x2(Bz.beq)+'</b><p>Debajo de esto pierdes plata en cada venta pagada.</p></div>'+
   '<div class="pn-bk grn"><span>ROAS objetivo</span><b>'+x2(Bz.bobj)+'</b><p>Para que te quede '+fm(Bz.ganp)+' % limpio de cada venta.</p></div>'+
   '<div class="pn-bk"><span>LTV (valor del cliente)</span><b>'+clp(Bz.ltv)+'</b><p>Margen que deja un cliente en '+fm(Bz.perm)+' meses comprando '+fm(Bz.freq,Bz.freq%1?1:0)+' '+(Bz.freq===1?'vez':'veces')+' al año.</p></div>'+
   '<div class="pn-bk"><span>Costo por venta máximo</span><b>'+clp(Bz.mg)+'</b><p>Lo más que puedes pagar en anuncios por venta sin perder.</p></div></div></div>';}
function drawTable(){var rows=ROWS(),C=COLS[P.modelo][P.vista],H=HELP[P.modelo];
  var h='<div class="gx-tbl-wrap"><table class="gx-tbl pn-in"><thead><tr>';
  C.forEach(function(c){h+='<th'+(H[c[0]]?' title="'+esc(H[c[0]])+'"':'')+'>'+c[1]+'</th>';});
  h+='<th></th></tr></thead><tbody>';
  rows.forEach(function(r,i){h+='<tr data-i="'+i+'">';
    C.forEach(function(c){var v=r[c[0]];h+='<td><input aria-label="'+c[1]+' fila '+(i+1)+'" data-k="'+c[0]+'" value="'+(c[0]==='n'?esc(v):fm(v||0))+'"'+(c[0]==='n'?'':' inputmode="decimal"')+'></td>';});
    h+='<td><button type="button" class="gx-x" aria-label="Quitar fila '+(i+1)+'" data-del="'+i+'">×</button></td></tr>';});
  h+='</tbody></table></div><p class="pn-leg">Toca o pasa el cursor por la «i» de cada columna para ver qué va ahí.'+(P.vista==='mes'?(SUB()?' Oportunidades = leads que pidieron demo, prueba o cotización. Bajas = clientes que cancelaron en el mes.':' Oportunidades = leads que tu equipo contactó y calificó.'):'')+'</p>';
  $('#pn-tabla').innerHTML=h;
  $$('#pn-tabla input').forEach(function(inp){inp.addEventListener('change',function(){var i=+inp.closest('tr').getAttribute('data-i'),k=inp.getAttribute('data-k');ROWS()[i][k]=k==='n'?inp.value:(num(inp.value)||0);saveP();drawAll();});});
  $$('#pn-tabla [data-del]').forEach(function(b){b.addEventListener('click',function(){ROWS().splice(+b.getAttribute('data-del'),1);saveP();drawAll();});});}
function metTable(G,rows,Bz,first,mesesFn){var h='<div class="gx-tbl-wrap"><table class="gx-tbl pn-mtab"><thead><tr><th rowspan="2">'+first+'</th>';
  G.forEach(function(g){h+='<th colspan="'+g[1].length+'" class="pn-g">'+g[0]+'</th>';});h+='</tr><tr>';
  G.forEach(function(g){g[1].forEach(function(c,j){h+='<th'+(j===0?' class="pn-gs"':'')+'>'+c[0]+'</th>';});});h+='</tr></thead><tbody>';
  rows.forEach(function(r,i){var k=calc(r,Bz,mesesFn(i));k.i=i;h+='<tr><td>'+esc(r.n)+'</td>';G.forEach(function(g){g[1].forEach(function(c,j){h+='<td class="num'+(j===0?' pn-gs':'')+'">'+c[1](k)+'</td>';});});h+='</tr>';});
  return h+'</tbody></table></div>';}
var LEG=function(){return SUB()?'<p class="pn-leg">'+dot('ok')+'en meta (LTV/CAC: 3 o más) '+dot('mid')+'hasta 20 % fuera (LTV/CAC: entre 1 y 3) '+dot('bad')+'más de 20 % fuera (LTV/CAC: bajo 1, pierdes plata).</p>'
  :'<p class="pn-leg">'+dot('ok')+'en meta '+dot('mid')+'hasta 20 % fuera (ROAS: entre equilibrio y objetivo) '+dot('bad')+'más de 20 % fuera (ROAS: bajo el equilibrio).</p>';};
function spark(vals,good){var v=vals.filter(isFinite);if(v.length<2)return '';var mn=Math.min.apply(0,v),mx=Math.max.apply(0,v),r=mx-mn||1;var pts=vals.map(function(x,i){return (i/(vals.length-1)*100).toFixed(1)+','+(28-(x-mn)/r*24).toFixed(1);}).join(' ');
  return '<svg viewBox="0 0 100 30" preserveAspectRatio="none" class="pn-spark '+good+'" aria-hidden="true"><polyline points="'+pts+'"/></svg>';}
var gan=function(k){return '<span class="'+(k.gan<0?'neg':'pos')+'">'+clp(k.gan)+'</span>';};
var payF=function(k){return isFinite(k.pay)?fm(k.pay,1)+' m':'—';};
function drawMes(){var rows=DM().mes,Bz=biz(),A=actives(Bz);var K=rows.map(function(r){return calc(r,Bz,1);});var n=rows.length;
  var card=function(t,vals,fmt,up){var a=vals[n-1],b=vals[n-2];var d=isFinite(a)&&isFinite(b)&&b?(a-b)/Math.abs(b)*100:NaN;var good=!isFinite(d)?'na':(d>=0)===up?'ok':'bad';
    return '<div class="pn-kc"><span>'+t+'</span><b>'+fmt(a)+'</b><em class="'+good+'">'+(isFinite(d)?(d>=0?'▲ ':'▼ ')+pct(Math.abs(d),0)+' vs. mes anterior':'—')+'</em>'+spark(vals,good)+'</div>';};
  var col=function(f){return K.map(f);},cnt=function(k){return rows.map(function(r){return r[k];});},fn=function(v){return fm(v);};
  var mk=[card('Leads',cnt('lea'),fn,true),card('Costo por lead',col(function(k){return k.cpl;}),clp,false),card('CTR',col(function(k){return k.ctr;}),function(v){return pct(v,2);},true)];
  var cards=SUB()?[['Marketing',mk],['Comercial',[card('Clientes nuevos',cnt('cn'),fn,true),card('Tasa de cierre',col(function(k){return k.cierre;}),function(v){return pct(v,1);},true),card('Ingresos',cnt('ing'),clp,true)]],
     ['Growth',[card('CAC',col(function(k){return k.cac;}),clp,false),card('Bajas del mes',A.map(function(a){return a.churn;}),function(v){return pct(v,1);},false),card('Clientes activos',A.map(function(a){return a.fin;}),fn,true)]]]
   :[['Marketing',mk],['Comercial',[card('Ventas',cnt('ven'),fn,true),card('Tasa de cierre',col(function(k){return k.cierre;}),function(v){return pct(v,1);},true),card('Ingresos',cnt('ing'),clp,true)]],
     ['Growth',[card('ROAS',col(function(k){return k.roas;}),x2,true),card('CAC',col(function(k){return k.cac;}),clp,false),card('Recompra',col(function(k){return k.rec;}),function(v){return pct(v,0);},true)]]];
  var last=rows[n-1]||{};var F=[['Impresiones',last.imp],['Clics',last.cli],['Leads',last.lea],['Oportunidades',last.opo],SUB()?['Clientes nuevos',last.cn]:['Ventas',last.ven]];var mx=Math.log10(Math.max(F[0][1]||10,10));
  var fun='<div class="pn-fun"><p class="pn-mt">Embudo de '+esc(last.n||'—')+'</p>'+F.map(function(f,i){var w=Math.max(14,Math.log10(Math.max(f[1]||1,1))/mx*100);var nx=F[i+1];var cv=nx&&f[1]?nx[1]/f[1]*100:NaN;
    return '<div class="pn-fs"><div class="pn-fb" style="width:'+w+'%"><b>'+fm(f[1]||0)+'</b><span>'+f[0]+'</span></div>'+(nx?'<em>↓ '+pct(cv,cv<1?2:1)+' pasa a '+nx[0].toLowerCase()+'</em>':'')+'</div>';}).join('')+'</div>';
  var h='<p class="pn-mt">Cómo va cada área, mes a mes</p><div class="pn-kgs">'+cards.map(function(g){return '<div class="pn-kg"><p>'+g[0]+'</p>'+g[1].join('')+'</div>';}).join('')+'</div>'+fun;
  var MK=['Marketing',[['CTR',function(k){return dot(sem(k.ctr,Bz.ctr,false))+pct(k.ctr,2);}],['CPC',function(k){return clp(k.cpc);}],['Clic a lead',function(k){return pct(k.cvr,1);}],['CPL',function(k){return dot(sem(k.cpl,Bz.cpl,true))+clp(k.cpl);}]]];
  var G=SUB()?[MK,['Comercial',[['Lead a oportunidad',function(k){return pct(k.lo,0);}],['Oportunidad a cliente',function(k){return pct(k.ov,0);}],['Tasa de cierre',function(k){return pct(k.cierre,1);}]]],
     ['Growth',[['CAC',function(k){return dot(sem(k.cac,Bz.cpa,true))+clp(k.cac);}],['Ganancia',gan],['Bajas',function(k){return pct(A[k.i]&&A[k.i].churn,1);}],['Clientes activos',function(k){return fm(A[k.i]&&A[k.i].fin);}],['Ingreso mensual (MRR)',function(k){return clp(A[k.i]?A[k.i].fin*Bz.tk:NaN);}],['LTV/CAC',function(k){return dot(semLc(k.ltvcac))+x2(k.ltvcac);}],['Payback',payF]]]]
   :[MK,['Comercial',[['Lead a oportunidad',function(k){return pct(k.lo,0);}],['Oportunidad a venta',function(k){return pct(k.ov,0);}],['Tasa de cierre',function(k){return pct(k.cierre,1);}],['Ticket real',function(k){return clp(k.tk);}]]],
     ['Growth',[['CPA',function(k){return dot(sem(k.cpa,Bz.cpa,true))+clp(k.cpa);}],['CAC',function(k){return clp(k.cac);}],['ROAS',function(k){return dot(semRoas(k.roas,Bz))+x2(k.roas);}],['Ganancia',gan],['Recompra',function(k){return pct(k.rec,0);}],['LTV/CAC',function(k){return x2(k.ltvcac);}],['Payback',payF]]]];
  h+='<p class="pn-mt">Métricas calculadas</p>'+metTable(G,rows,Bz,'Mes',function(){return 1;})+LEG();
  $('#pn-met').innerHTML=h;}
function drawCanal(){var rows=DM().canal,Bz=biz();var t=sum(rows);var nR=rows.length||1,S=SUB();
  var B3=S?[['Inversión','inv','i'],['Leads','lea','v'],['Clientes nuevos','cn','g']]:[['Inversión','inv','i'],['Ventas','ven','v'],['Ingresos','ing','g']];
  var share=rows.map(function(r){var sh=B3.map(function(z){return t[z[1]]?r[z[1]]/t[z[1]]*100:0;});var si=sh[0],sg=sh[2];var tag=si>sg+8?['bad','Recibe más plata de la que devuelve']:sg>si+8?['ok','Devuelve más de lo que recibe']:['na','Parejo'];
    return '<div class="pn-sh"><div class="pn-shh"><b>'+esc(r.n)+'</b><em class="'+tag[0]+'">'+tag[1]+'</em></div>'+B3.map(function(z,j){return '<div class="pn-shr"><span>'+z[0]+'</span><div class="pn-sht"><i class="'+z[2]+'" style="width:'+sh[j]+'%"></i></div><b>'+pct(sh[j],0)+'</b></div>';}).join('')+'</div>';}).join('');
  var G=S?[['Paid media',[['CPM',function(k){return clp(k.cpm);}],['CTR',function(k){return dot(sem(k.ctr,Bz.ctr,false))+pct(k.ctr,2);}],['CPC',function(k){return clp(k.cpc);}],['CPL',function(k){return dot(sem(k.cpl,Bz.cpl,true))+clp(k.cpl);}],['CAC',function(k){return dot(sem(k.cac,Bz.cpa,true))+clp(k.cac);}]]],
     ['Comercial',[['Lead a oportunidad',function(k){return pct(k.lo,0);}],['Tasa de cierre',function(k){return pct(k.cierre,1);}]]],
     ['Growth',[['LTV/CAC',function(k){return dot(semLc(k.ltvcac))+x2(k.ltvcac);}],['Payback',payF],['Ganancia en su permanencia',gan]]]]
   :[['Paid media',[['CPM',function(k){return clp(k.cpm);}],['CTR',function(k){return dot(sem(k.ctr,Bz.ctr,false))+pct(k.ctr,2);}],['CPC',function(k){return clp(k.cpc);}],['CPL',function(k){return dot(sem(k.cpl,Bz.cpl,true))+clp(k.cpl);}],['CPA',function(k){return dot(sem(k.cpa,Bz.cpa,true))+clp(k.cpa);}],['ROAS',function(k){return dot(semRoas(k.roas,Bz))+x2(k.roas);}]]],
     ['Comercial',[['Lead a oportunidad',function(k){return pct(k.lo,0);}],['Tasa de cierre',function(k){return pct(k.cierre,1);}],['Ticket real',function(k){return clp(k.tk);}]]],
     ['Growth',[['CAC',function(k){return clp(k.cac);}],['LTV/CAC',function(k){return x2(k.ltvcac);}],['Payback',payF],['Ganancia',gan]]]];
  /* reasignación sugerida: venta única por ROAS de equilibrio; suscripción por LTV/CAC */
  var K=rows.map(function(r){return calc(r,Bz,1/nR);});var pierde=function(k){return S?(isFinite(k.ltvcac)&&k.ltvcac<1):(isFinite(k.roas)&&k.roas<Bz.beq);};
  var pocas=function(r){return (S?r.cn:r.ven)<3;};var free=0,sug=rows.map(function(r,i){if(pierde(K[i])){var cut=r.inv*(pocas(r)?0.5:0.25);free+=cut;return r.inv-cut;}return r.inv;});
  var win=rows.map(function(r,i){var k=K[i];return !pierde(k)&&!pocas(r)&&isFinite(S?k.ltvcac:k.roas)?(S?k.ltvcac:k.roas):0;});var ws=win.reduce(function(a,b){return a+b;},0);
  var noWin=ws===0&&free>0;if(ws>0)sug=sug.map(function(v,i){return v+free*win[i]/ws;});else sug=rows.map(function(r){return r.inv;});
  var re='<div class="gx-tbl-wrap"><table class="gx-tbl pn-rea"><thead><tr><th>Canal</th><th>Inversión actual</th><th>Sugerida</th><th>Cambio</th><th>Por qué</th></tr></thead><tbody>'+rows.map(function(r,i){var d=sug[i]-r.inv;
    var why=pierde(K[i])?(pocas(r)?(S?'Pocos clientes y cada uno cuesta más de lo que deja: prueba con menos.':'Pocas ventas y ROAS bajo el equilibrio: prueba con menos.'):(S?'Cada cliente cuesta más de lo que deja (LTV/CAC bajo 1).':'ROAS bajo el equilibrio: pierde plata.')):win[i]?(S?'Sus clientes dejan más de lo que cuestan: recibe lo que se libera.':'Rinde sobre el equilibrio: recibe lo que se libera.'):'Se mantiene.';
    return '<tr><td>'+esc(r.n)+'</td><td class="num">'+clp(r.inv)+'</td><td class="num"><b>'+clp(sug[i])+'</b></td><td class="num"><span class="'+(d<0?'neg':d>0?'pos':'')+'">'+(Math.abs(d)<1?'—':(d>0?'+':'')+clp(d))+'</span></td><td>'+why+'</td></tr>';}).join('')+'</tbody></table></div>';
  $('#pn-met').innerHTML='<p class="pn-mt">Participación de cada canal</p><p class="pn-leg" style="margin-top:0">Compara cuánto de tu inversión se lleva cada canal con cuánto de tus '+(S?'leads y clientes nuevos':'ventas e ingresos')+' trae.</p><div class="pn-shs">'+share+'</div>'+
   '<p class="pn-mt">Métricas por canal</p>'+metTable(G,rows,Bz,'Canal',function(){return 1/nR;})+LEG()+
   '<p class="pn-mt">Reasignación sugerida del presupuesto</p>'+(noWin?'<div class="gx-note warn">'+(S?'En ningún canal un cliente deja más de lo que cuesta':'Ningún canal supera el ROAS de equilibrio')+', así que no hay dónde mover la plata. Antes de reasignar, mejora el margen o la conversión.</div>':'')+re+
   '<p class="pn-leg">Regla simple: a los canales '+(S?'donde un cliente cuesta más de lo que deja (LTV/CAC bajo 1) se les quita 25 % (50 % si trajeron menos de 3 clientes)':'bajo el ROAS de equilibrio se les quita 25 % (50 % si tienen menos de 3 ventas)')+' y eso pasa a los que rinden, en proporción a su '+(S?'LTV/CAC':'ROAS')+'. Antes de mover plata, confirma que cada canal mide igual: los de descubrimiento suelen ayudar a los de cierre.</p>';}
function drawTotal(){var rows=ROWS();var t=sum(rows),Bz=biz(),S=Bz.sub,k=calc(t,Bz,P.vista==='mes'?rows.length:1);
  var titulo=P.vista==='mes'?'Total del período ('+rows.length+' meses)':'Total de todos los canales';
  var kp=function(l,v,c){return '<div class="gx-kpi"><span>'+l+'</span><b'+(c?' class="'+c+'"':'')+'>'+v+'</b></div>';};
  var A=S&&P.vista==='mes'?actives(Bz):null;var last=A&&A[A.length-1];var big,bar;
  if(S){var max=Math.max(k.ltvcac||0,3)*1.25;var pos=function(v){return Math.min(100,Math.max(0,v/max*100));};
    big=x2(k.ltvcac)+' <span style="font-size:16px;color:#B8C2CC;font-family:DM Sans,sans-serif">LTV/CAC</span>';
    bar='<div class="pn-bar"><div class="pn-fill '+semLc(k.ltvcac)+'" style="width:'+pos(k.ltvcac)+'%"></div><span class="pn-mk" style="left:'+pos(1)+'%"><em>No pierdes 1,00x</em></span><span class="pn-mk g" style="left:'+pos(3)+'%"><em>Sano 3,00x</em></span></div>';}
  else{var max2=Math.max(k.roas||0,Bz.bobj||0,Bz.beq||0)*1.25||1;var pos2=function(v){return Math.min(100,Math.max(0,v/max2*100));};
    big=x2(k.roas)+' <span style="font-size:16px;color:#B8C2CC;font-family:DM Sans,sans-serif">ROAS real</span>';
    bar='<div class="pn-bar"><div class="pn-fill '+semRoas(k.roas,Bz)+'" style="width:'+pos2(k.roas)+'%"></div><span class="pn-mk" style="left:'+pos2(Bz.beq)+'%"><em>Equilibrio '+x2(Bz.beq)+'</em></span><span class="pn-mk g" style="left:'+pos2(Bz.bobj)+'%"><em>Objetivo '+x2(Bz.bobj)+'</em></span></div>';}
  var kpis=S?kp('Inversión',clp(t.inv))+(t.ing!=null?kp('Ingresos',clp(t.ing)):'')+kp(k.vida?'Ganancia de esos clientes en su permanencia':'Ganancia después de anuncios',clp(k.gan),k.gan<0?'neg':'pos')+kp('Leads',fm(t.lea))+kp('Costo por lead',clp(k.cpl))+kp('Tasa de cierre',pct(k.cierre))+
     kp('Clientes nuevos',fm(t.cn))+kp('CAC',clp(k.cac))+kp('Payback',isFinite(k.pay)?fm(k.pay,1)+' meses':'—')+(last?kp('Clientes activos',fm(last.fin))+kp('Ingreso mensual (MRR)',clp(last.fin*Bz.tk))+kp('Bajas del último mes',pct(last.churn,1)):'')
   :kp('Inversión',clp(t.inv))+kp('Ingresos',clp(t.ing))+kp('Ganancia después de anuncios',clp(k.gan),k.gan<0?'neg':'pos')+kp('Leads',fm(t.lea))+kp('Costo por lead',clp(k.cpl))+kp('Tasa de cierre',pct(k.cierre))+
     kp('CAC',clp(k.cac))+kp('LTV/CAC',x2(k.ltvcac),isFinite(k.ltvcac)&&k.ltvcac<3?'warn':'')+kp('Payback',isFinite(k.pay)?fm(k.pay,1)+' meses':'—')+kp('Recompra',pct(k.rec,0));
  $('#pn-total').innerHTML='<small>'+titulo+'</small><div class="big">'+big+'</div>'+bar+'<div class="gx-kpis pn-kpis">'+kpis+'</div>';
  var d=[];
  if(S){if(isFinite(k.ltvcac)){if(k.ltvcac<1)d.push(['bad','Cada cliente te cuesta más ('+clp(k.cac)+') de lo que te deja en toda su permanencia ('+clp(Bz.ltv)+'). Antes de invertir más, baja el CAC o logra que se queden más meses.']);
      else if(k.ltvcac<3)d.push(['mid','LTV/CAC de '+x2(k.ltvcac)+': ganas, pero con poco margen de error. Lo sano es 3 a 1 o más; si suben las bajas, empiezas a perder.']);
      else d.push(['ok','LTV/CAC de '+x2(k.ltvcac)+': cada cliente te deja más de 3 veces lo que cuesta. Recuperas la inversión en '+fm(k.pay,1)+' meses. Hay espacio para escalar con cuidado.']);}}
  else if(isFinite(k.roas)&&isFinite(Bz.beq)){if(k.roas<Bz.beq)d.push(['bad','El ROAS real ('+x2(k.roas)+') está bajo el de equilibrio ('+x2(Bz.beq)+'). Por cada venta pagada pierdes plata. Sube el ticket, baja costos o mejora la conversión antes de invertir más.']);
    else if(isFinite(Bz.bobj)&&k.roas<Bz.bobj)d.push(['mid','El ROAS real ('+x2(k.roas)+') cubre los costos, pero no llega al objetivo ('+x2(Bz.bobj)+').']);
    else d.push(['ok','El ROAS real ('+x2(k.roas)+') supera tu objetivo ('+x2(Bz.bobj)+'). Hay espacio para escalar con cuidado.']);
    if(isFinite(k.ltvcac)&&k.ltvcac<3)d.push([k.ltvcac<1?'bad':'mid','LTV/CAC de '+x2(k.ltvcac)+'. Una referencia muy citada, que viene del mundo de las suscripciones, es 3 a 1 calculado con margen: trabaja la recompra o baja el CAC.']);}
  if(P.vista==='mes'&&rows.length>=2){var a=calc(rows[rows.length-2],Bz),b=calc(rows[rows.length-1],Bz),nb=rows[rows.length-1].n;var ch=function(v1,v2){return (v2-v1)/v1*100;};
    var dcpl=ch(a.cpl,b.cpl),dctr=ch(a.ctr,b.ctr),dlo=ch(a.lo,b.lo),dov=ch(a.ov,b.ov);
    if(isFinite(dcpl)&&dcpl>10)d.push(['bad','Marketing: el costo por lead subió '+pct(dcpl,0)+' en '+esc(nb)+(isFinite(dctr)&&dctr<-10?', porque el CTR cayó '+pct(-dctr,0)+'. Renueva los anuncios.':'.')]);
    if(isFinite(dlo)&&dlo<-10)d.push(['mid','Comercial: menos leads pasan a oportunidad ('+pct(-dlo,0)+' menos). Revisa la calidad del lead y la velocidad de contacto.']);
    if(isFinite(dov)&&dov<-10)d.push(['mid','Comercial: las oportunidades cierran menos ('+pct(-dov,0)+' menos). El problema está en la venta, no en los anuncios.']);
    if(last&&isFinite(last.churn)&&last.churn>Bz.chEsp)d.push(['mid','Growth: perdiste '+pct(last.churn,1)+' de tus clientes el último mes; con una permanencia de '+fm(Bz.perm)+' meses lo esperable es cerca de '+pct(Bz.chEsp,1)+'. Pregunta a los que se fueron por qué.']);}
  if(P.vista==='canal'){rows.forEach(function(r){var c=calc(r,Bz,1/rows.length);if(c.lo<20&&r.lea>=10)d.push(['mid',esc(r.n)+' trae leads que casi no avanzan: solo '+pct(c.lo,0)+' llega a oportunidad. Revisa la segmentación y el formulario.']);});}
  $('#pn-diag').innerHTML='<p class="gx-lab" style="margin:0 0 8px">Qué revisar primero</p>'+(d.length?d.map(function(z){return '<div class="gx-note '+(z[0]==='bad'?'err':z[0]==='mid'?'warn':'')+'" style="margin-top:8px">'+z[1]+'</div>';}).join(''):'<div class="gx-note">Agrega al menos dos filas para ver el diagnóstico.</div>');}
/* ---------- ¿qué pasa si…? ---------- */
function queBase(){var rows=ROWS();return P.vista==='mes'?(rows[rows.length-1]||{}):sum(rows);}
function queCalc(q){var Bz=biz(),r=queBase(),k=q.k,sube=1+0.25*(k-1),inv=(r.inv||0)*k;
  if(Bz.sub){var cacA=r.cn?r.inv/r.cn:NaN,cac2=cacA*(1-q.c/100)*sube,cn=cac2?inv/cac2:0,pr=Bz.tk*(1+q.p/100),mg=pr-Bz.cp-pr*Bz.comp/100,perm=Bz.perm/(1-q.b/100),ltv=mg*perm,cac=cn?(inv+Bz.fijo)/cn:NaN;
    return {big:cn*ltv-inv-Bz.fijo,l:[['Clientes nuevos',fm(cn,cn%1&&cn<20?1:0)],['Costo por cliente (CAC)',clp(cac)],['Lo que deja un cliente (LTV)',clp(ltv)],['LTV/CAC',x2(cac?ltv/cac:NaN)]]};}
  var cpaA=r.ven?r.inv/r.ven:NaN,tk=r.ven?r.ing/r.ven:Bz.tk,cpa2=cpaA*(1-q.c/100)*sube,ven=cpa2?inv/cpa2:0,tk2=tk*(1+q.p/100),ing=ven*tk2,g=ing-ven*(Bz.cp+Bz.ce)-ing*Bz.comp/100-inv-Bz.fijo;
  return {big:g,l:[['Ventas',fm(ven,ven%1&&ven<20?1:0)],['Costo por venta',clp(cpa2)],['Ingresos',clp(ing)],['ROAS',x2(inv?ing/inv:NaN)]]};}
function drawQue(){var S=SUB(),Q=P.Q;if(!S)Q.b=0;
  var sl=function(id,lab,min,max,step,val){return '<div class="pn-ql"><label for="'+id+'">'+lab+'</label><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'"><output for="'+id+'" data-o="'+id+'"></output></div>';};
  $('#pn-que').innerHTML='<div class="pn-step"><span class="pn-n">4</span><div><b>¿Qué pasa si…?</b><p>Mueve una palanca y mira cuánto cambia tu ganancia. Parte de '+(P.vista==='mes'?'tu último mes':'el total de tus canales')+'.</p></div></div>'+
   '<div class="pn-qs">'+sl('pn-qc',S?'Bajas tu costo por cliente':'Bajas tu costo por venta',0,50,5,Q.c)+sl('pn-qp','Subes tu precio',0,30,5,Q.p)+sl('pn-qk','Inviertes en anuncios',1,3,0.5,Q.k)+(S?sl('pn-qb','Se te van menos clientes',0,50,5,Q.b):'')+'</div>'+
   '<div class="pn-qcmp" id="pn-qout"></div><p class="pn-leg">Es una estimación. Cuando la inversión crece, el costo por '+(S?'cliente':'venta')+' sube un cuarto de ese crecimiento, igual que en «Mi proyección a futuro». Supone que subir el precio no cambia cuántos te compran; en la práctica puede bajar un poco la conversión.</p>';
  [['pn-qc','c'],['pn-qp','p'],['pn-qk','k'],['pn-qb','b']].forEach(function(z){var e=$('#'+z[0]);if(e)e.addEventListener('input',function(){P.Q[z[1]]=+e.value;drawQueOut();});});
  drawQueOut();}
function drawQueOut(){var S=SUB(),Q=P.Q;var o=function(id,t){var e=$('[data-o="'+id+'"]');if(e)e.textContent=t;};
  o('pn-qc','−'+Q.c+' %');o('pn-qp','+'+Q.p+' %');o('pn-qk','× '+fm(Q.k,1));o('pn-qb','−'+Q.b+' % de bajas');
  var hoy=queCalc({c:0,p:0,k:1,b:0}),nue=queCalc(Q),dif=nue.big-hoy.big,lab=S?'Ganancia que dejan los clientes nuevos en su permanencia':'Ganancia del mes después de anuncios';
  var col=function(t,R,cls){return '<div class="pn-qc '+cls+'"><small>'+t+'</small><span>'+lab+'</span><b class="'+(R.big<0?'neg':'')+'">'+clp(R.big)+'</b><ul>'+R.l.map(function(z){return '<li><span>'+z[0]+'</span><b>'+z[1]+'</b></li>';}).join('')+'</ul></div>';};
  var msg=Math.abs(dif)<1?'Mueve una palanca para comparar.':'Con estos cambios '+(S?'los clientes nuevos de un mes te dejarían ':'ganarías ')+'<b>'+clp(Math.abs(dif))+(dif>0?' más':' menos')+'</b>'+(S?' en toda su permanencia.':' al mes.');
  $('#pn-qout').innerHTML=col('Hoy',hoy,'hoy')+col('Con estos cambios',nue,'nuevo')+'<p class="pn-qmsg '+(dif<0?'neg':'')+'">'+msg+'</p>';decorate($('#pn-qout'));}
/* ---------- escenarios ---------- */
function escBase(Bz){var r=DM().mes[DM().mes.length-1]||EJ[P.modelo].mes[2];
  if(Bz.sub){var A=actives(Bz);var a=A[A.length-1]||{fin:Bz.act,churn:Bz.chEsp};return {n:r.n,inv:r.inv,cpl:r.lea?r.inv/r.lea:0,cie:r.lea?r.cn/r.lea:0,tk:Bz.tk,act:a.fin,churn:a.churn};}
  return {n:r.n,inv:r.inv,cpl:r.lea?r.inv/r.lea:0,cie:r.lea?r.cn/r.lea:0,rep:Math.max(0,(r.ven||0)-(r.cn||0)),tk:r.ven?r.ing/r.ven:Bz.tk};}
function simular(sc,B,Bz,H){var act=B.act,acum=0,rows=[],T={inv:0,lea:0,cn:0,ven:0,ing:0,gan:0},pos=null;
  for(var m=1;m<=H;m++){var inv=B.inv*Math.pow(1+sc.g/100,m);var cpl=B.cpl*(1+sc.cpl/100)*(1+0.25*Math.max(0,inv/B.inv-1));var lea=inv/cpl;var cn=lea*B.cie*(1+sc.cie/100);var ing,gan,ven;
    if(Bz.sub){act=act*(1-sc.ch/100)+cn;var pr=B.tk*(1+sc.tk/100);ing=act*pr;ven=cn;gan=ing-ing*Bz.comp/100-act*Bz.cp-inv-Bz.fijo;}
    else{var tk=B.tk*(1+sc.tk/100);ven=cn+B.rep;ing=ven*tk;gan=ing-ven*(Bz.cp+Bz.ce)-ing*Bz.comp/100-inv-Bz.fijo;}
    acum+=gan;if(pos===null&&acum>0)pos=m;
    T.inv+=inv;T.lea+=lea;T.cn+=cn;T.ven+=ven;T.ing+=ing;T.gan+=gan;rows.push({m:m,inv:inv,lea:lea,cn:cn,ven:ven,ing:ing,gan:gan,acum:acum,act:act});}
  T.act=act;T.mrr=Bz.sub?act*B.tk*(1+sc.tk/100):NaN;T.roas=T.inv?T.ing/T.inv:NaN;T.cac=T.cn?(T.inv+Bz.fijo*H)/T.cn:NaN;T.pos=pos;T.cpl=T.lea?T.inv/T.lea:NaN;return {rows:rows,T:T};}
function drawEsc(){var Bz=biz(),S=Bz.sub,B=escBase(Bz),E=DM().esc,H=E.h;
  var chips=S?[['Inversión',clp(B.inv)],['Costo por lead',clp(B.cpl)],['Leads que se vuelven clientes',pct(B.cie*100,1)],['Precio mensual',clp(B.tk)],['Clientes activos',fm(B.act)],['Bajas al mes',pct(B.churn,1)]]
    :[['Inversión',clp(B.inv)],['Costo por lead',clp(B.cpl)],['Leads que se vuelven clientes',pct(B.cie*100,1)],['Ticket real',clp(B.tk)],['Ventas de recompra al mes',fm(B.rep)]];
  var base='<div class="pn-base"><p class="pn-ut">Punto de partida: tu último mes ('+esc(B.n)+')</p><div class="pn-bchips">'+chips.map(function(z){return '<span><small>'+z[0]+'</small><b>'+z[1]+'</b></span>';}).join('')+'</div><p class="pn-leg">Sale de «Mi negocio mes a mes» y de «Tu negocio». Cambia esos datos y los escenarios se recalculan.</p></div>';
  var hz='<div class="pn-hz"><span>Proyectar a</span>'+[3,6,12].map(function(n){return '<button type="button" data-h="'+n+'" aria-pressed="'+(H===n)+'">'+n+' meses</button>';}).join('')+'</div>';
  var AS=S?[['g','Crecimiento de la inversión','% al mes'],['cpl','Cambio del costo por lead','%'],['cie','Cambio en la tasa de cierre','%'],['tk','Cambio en el precio mensual','%'],['ch','Bajas de clientes','% al mes']]
    :[['g','Crecimiento de la inversión','% al mes'],['cpl','Cambio del costo por lead','%'],['cie','Cambio en la tasa de cierre','%'],['tk','Cambio en el ticket','%']];
  var sup='<div class="gx-tbl-wrap"><table class="gx-tbl pn-sup"><thead><tr><th>Supuesto</th>'+E.s.map(function(s){return '<th class="sc-'+s.k+'">'+s.n+'</th>';}).join('')+'</tr></thead><tbody>'+AS.map(function(a){return '<tr><td>'+a[1]+' <small>('+a[2]+')</small></td>'+E.s.map(function(s,i){return '<td><input inputmode="decimal" data-s="'+i+'" data-a="'+a[0]+'" value="'+fm(s[a[0]],s[a[0]]%1?1:0)+'" aria-label="'+a[1]+' '+s.n+'"></td>';}).join('')+'</tr>';}).join('')+'</tbody></table></div>';
  var R=E.s.map(function(s){return simular(s,B,Bz,H);});
  var cards=E.s.map(function(s,i){var T=R[i].T;var L=S?[['Inversión',clp(T.inv)],['Leads',fm(T.lea)],['Clientes nuevos',fm(T.cn)],['Ingresos',clp(T.ing)],['CAC',clp(T.cac)],['Ingreso mensual al final (MRR)',clp(T.mrr)],['Clientes activos al final',fm(T.act)+' <em>('+(T.act>=B.act?'+':'')+fm(T.act-B.act)+')</em>']]
      :[['Inversión',clp(T.inv)],['Leads',fm(T.lea)],['Clientes nuevos',fm(T.cn)],['Ventas (nuevas + recompras)',fm(T.ven)],['Ingresos',clp(T.ing)],['ROAS',x2(T.roas)],['CAC',clp(T.cac)]];
    L.push(['Ganancia acumulada positiva',T.pos?'desde el mes '+T.pos:'no en el período']);
    return '<div class="pn-sc sc-'+s.k+'"><p>'+s.n+'</p><b class="'+(T.gan<0?'neg':'pos')+'">'+clp(T.gan)+'</b><small>Ganancia acumulada en '+H+' meses</small><ul>'+L.map(function(z){return '<li><span>'+z[0]+'</span><b>'+z[1]+'</b></li>';}).join('')+'</ul></div>';}).join('');
  var all=[];R.forEach(function(r){r.rows.forEach(function(x){all.push(x.acum);});});all.push(0);var mn=Math.min.apply(0,all),mx=Math.max.apply(0,all),rg=(mx-mn)||1;var cw=($('#pn-esc')&&$('#pn-esc').clientWidth)||900;var W=Math.max(300,Math.min(1100,cw-32)),Hh=W<600?230:280,pl=W<600?58:76,pr=W<600?14:24,pt=14,pb=30;var mM=function(v){if(!v)return '$0';var a=Math.abs(v),s=v<0?'-':'';return a>=1e6?s+'$'+(a/1e6).toFixed(1).replace('.',',')+' M':s+'$'+Math.round(a/1e3)+' mil';};
  var X=function(m){return pl+(m/H)*(W-pl-pr);},Y=function(v){return pt+(1-(v-mn)/rg)*(Hh-pt-pb);};
  var lines=R.map(function(r,i){return '<polyline class="sc-'+E.s[i].k+'" points="'+[X(0)+','+Y(0)].concat(r.rows.map(function(x){return X(x.m)+','+Y(x.acum);})).join(' ')+'"/>';}).join('');
  var yl='';[mx,0,mn].filter(function(v,i,a){return a.indexOf(v)===i&&(v===0||Math.abs(Y(v)-Y(0))>16);}).forEach(function(v){yl+='<text class="yl" x="'+(pl-8)+'" y="'+(Y(v)+4)+'">'+mM(v)+'</text>'+(v!==0?'<line class="g" x1="'+pl+'" x2="'+(W-pr)+'" y1="'+Y(v)+'" y2="'+Y(v)+'"/>':'');});var ticks='';for(var m=0;m<=H;m+=(H>6||W<600)?(H>6?3:2):1)ticks+='<text x="'+X(m)+'" y="'+(Hh-6)+'">'+(m?'Mes '+m:'Hoy')+'</text>';
  var chart='<div class="pn-chart"><p class="pn-mt" style="margin-top:0">Ganancia acumulada mes a mes</p><svg viewBox="0 0 '+W+' '+Hh+'" role="img" aria-label="Ganancia acumulada por escenario"><line class="z" x1="'+pl+'" x2="'+(W-pr)+'" y1="'+Y(0)+'" y2="'+Y(0)+'"/>'+yl+lines+ticks+'</svg><div class="pn-lg">'+E.s.map(function(s){return '<span class="sc-'+s.k+'"><i></i>'+s.n+'</span>';}).join('')+'<span class="z"><i></i>Punto cero</span></div></div>';
  var leg=S?'Puedes cambiar cada número. Supuesto fijo: cuando la inversión crece, el costo por lead sube un cuarto de ese crecimiento (rendimientos decrecientes). Cada mes entran los clientes nuevos y se van las bajas del escenario; los ingresos son tus clientes activos por el precio mensual.'
    :'Puedes cambiar cada número. Supuesto fijo: cuando la inversión crece, el costo por lead sube un cuarto de ese crecimiento (rendimientos decrecientes). Las ventas de recompra se mantienen como en tu último mes.';
  $('#pn-esc').innerHTML=base+'<p class="pn-mt">Supuestos de cada escenario</p>'+hz+sup+'<p class="pn-leg">'+leg+'</p><p class="pn-mt">Resultado en '+H+' meses</p><div class="pn-scs">'+cards+'</div>'+chart+'<p class="pn-leg">Es una proyección para conversar y decidir, no una promesa: el mercado, la competencia y la estacionalidad pueden mover estos números.</p>';
  $$('#pn-esc [data-h]').forEach(function(b){b.addEventListener('click',function(){DM().esc.h=+b.getAttribute('data-h');saveP();drawEsc();});});
  $$('#pn-esc .pn-sup input').forEach(function(inp){inp.addEventListener('change',function(){var v=num(inp.value);if(isFinite(v)){DM().esc.s[+inp.getAttribute('data-s')][inp.getAttribute('data-a')]=v;saveP();}drawEsc();});});decorate($('#pn-esc'));}
function drawAll(){var v=P.vista,isE=v==='esc';drawUnit();['#pn-tabla','#pn-acc','#pn-met','#pn-s3','#pn-s2','#pn-metas','#pn-que'].forEach(function(s){$(s).hidden=isE;});$('#pn-esc').hidden=!isE;$('#pn-diag').parentNode.hidden=isE;
  var s3=$('#pn-s3 b');if(s3)s3.textContent=v==='mes'?'Tus números de cada mes':'Tus números por canal';
  if(isE){drawEsc();decorate();return;}drawTable();if(v==='mes')drawMes();else drawCanal();drawTotal();drawQue();decorate();}
if($('#panel')){
  (function(){var q=new URLSearchParams(location.search),v=q.get('v'),m=q.get('modelo');if(m==='suscripcion')P.modelo='sub';else if(m==='venta-unica')P.modelo='unica';
    if(v==='canal'||v==='esc'){P.vista=v;$$('#panel [data-pv]').forEach(function(o){o.setAttribute('aria-selected',o.getAttribute('data-pv')===v?'true':'false');});}})();
  applyModel();
  $$('#panel [data-modelo]').forEach(function(b){b.addEventListener('click',function(){var m=b.getAttribute('data-modelo');if(m===P.modelo)return;DM().cfg=readCfg();P.modelo=m;P.Q={c:0,p:0,k:1,b:0};applyModel();saveP();drawAll();});});
  $$('#panel [data-pv]').forEach(function(b){b.addEventListener('click',function(){$$('#panel [data-pv]').forEach(function(o){o.setAttribute('aria-selected',o===b?'true':'false');});P.vista=b.getAttribute('data-pv');drawAll();});});
  BIZ_IDS.forEach(function(i){var e=$('#'+i);if(e)e.addEventListener('input',function(){saveP();drawAll();});});
  $('#pn-add').addEventListener('click',function(){var o={n:P.vista==='mes'?'Nuevo mes':'Nuevo canal'};COLS[P.modelo][P.vista].slice(1).forEach(function(c){o[c[0]]=0;});ROWS().push(o);saveP();drawAll();});
  $('#pn-reset').addEventListener('click',function(){DM()[P.vista]=JSON.parse(JSON.stringify(EJ[P.modelo][P.vista]));saveP();drawAll();});
  $('#pn-csv').addEventListener('click',function(){var rows=ROWS(),Bz=biz(),C=COLS[P.modelo][P.vista],S=Bz.sub;
    var ex=S?['CTR %','CPC','Costo por lead','Lead a oportunidad %','Tasa de cierre %','CAC','LTV/CAC','Payback meses','Ganancia']:['CTR %','CPC','Costo por lead','Lead a oportunidad %','Tasa de cierre %','Costo por venta','CAC','ROAS','Ganancia','LTV/CAC','Payback meses'];
    var L=[C.map(function(c){return c[1];}).concat(ex).join(';')];
    rows.forEach(function(r){var k=calc(r,Bz);var v=S?[(k.ctr||0).toFixed(2),Math.round(k.cpc||0),Math.round(k.cpl||0),(k.lo||0).toFixed(1),(k.cierre||0).toFixed(1),Math.round(k.cac||0),(k.ltvcac||0).toFixed(2),(k.pay||0).toFixed(1),Math.round(k.gan||0)]
      :[(k.ctr||0).toFixed(2),Math.round(k.cpc||0),Math.round(k.cpl||0),(k.lo||0).toFixed(1),(k.cierre||0).toFixed(1),Math.round(k.cpa||0),Math.round(k.cac||0),(k.roas||0).toFixed(2),Math.round(k.gan||0),(k.ltvcac||0).toFixed(2),(k.pay||0).toFixed(1)];
      L.push(C.map(function(c){return r[c[0]];}).concat(v).join(';'));});
    download('panel-crecimiento-'+(S?'suscripcion':'venta-unica')+'-'+P.vista+'.csv',L.join('\n'));});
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
