/* Simuladores de anuncios Condado Gadgets. Simulación aproximada; no está afiliada a Google, Meta ni TikTok.
   Los archivos se leen solo en el navegador (URL.createObjectURL); no se suben a ningún servidor. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s);};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function h(tag,attrs,html){var e=document.createElement(tag);for(var k in attrs||{})e.setAttribute(k,attrs[k]);if(html!=null)e.innerHTML=html;return e;}
var MAX_IMG=2*1024*1024, MAX_VID=5*1024*1024;
var IMG_T=['image/jpeg','image/png','image/webp','image/gif'], VID_T=['video/mp4','video/quicktime','video/webm'];
var RATIOS=[['1.91:1',1.91],['16:9',16/9],['1:1',1],['4:5',.8],['9:16',9/16],['4:1',4]];
function ratioName(w,hh){if(!w||!hh)return '';var r=w/hh,best=null;RATIOS.forEach(function(z){var d=Math.abs(r-z[1])/z[1];if(!best||d<best.d)best={n:z[0],d:d};});return best.d<=0.04?best.n:(Math.round(r*100)/100)+':1';}
function kb(b){return b>=1048576?(b/1048576).toFixed(1).replace('.',',')+' MB':Math.round(b/1024)+' KB';}

/* ---------- estado ---------- */
var S={plat:'google',mode:'prev',gsub:'search',dev:'movil',pv:{pmax:'search',dg:'shorts',disp:'display',meta:'fbfeed'},safe:true,media:[],sel:{},
 g:{url:'https://www.idiomasaustral.cl/clase-de-prueba',empresa:'Idiomas Austral',ruta1:'ingles',ruta2:'online',kw:'clases de inglés online, curso de inglés para adultos',
   tit:['Clases de Inglés Online','Tu Primera Clase Gratis','Profesores Nativos','Horarios a Tu Medida','Inglés Para Adultos'],desc:['Aprende inglés con clases en vivo y grupos pequeños. Agenda hoy tu clase de prueba.','Planes desde 4 clases al mes. Certificado al terminar cada nivel. Empieza esta semana.'],
   sl:['Ver planes','Niveles','Clase de prueba','Preguntas'],
   titl:['Aprende inglés online con profesores nativos y grupos de máximo 6 personas'],cta:'Automática'},
 dg:{tit:['Habla inglés en 6 meses','Tu clase de prueba gratis'],titl:['Clases de inglés online en vivo, grupos pequeños y horarios flexibles'],desc:['Agenda tu clase de prueba y descubre tu nivel en 20 minutos.'],cta:'Más información'},
 m:{pagina:'Idiomas Austral',texto:'¿Entiendes inglés pero te bloqueas al hablar? 🗣️\nEn Idiomas Austral practicas conversación desde la primera clase, en grupos de máximo 6 personas y con horarios que calzan con tu trabajo.\nAgenda tu clase de prueba gratis y conoce tu nivel real.',titulo:'Clase de prueba gratis',descr:'Grupos de máximo 6 personas',cta:'Registrarte',url:'https://www.idiomasaustral.cl/clase-de-prueba'},
 lv:{meta:'ad',tiktok:'ad'},
 mc:{nombre:'cl_meta_leads_clase-prueba_bofu_2026-12',cat:'Ninguna',obj:'leads',ab:false,cbo:false,ptipo:'Presupuesto diario',pres:'10.000',puja:'Volumen más alto'},
 ms:{nombre:'remarketing_web-30d_hm_25-45_auto',saved:true,open:'edad',pcont:false,ageSug:false,conv:'web',pres:'10.000',ptipo:'Presupuesto diario',fin:false,dyn:false,live:false,seg:'remarketing',emin:'25',emax:'45',gen:'todos',ubic:'auto',cpl:'8.000'},
 tc:{nombre:'cl_tiktok_leads_clase-prueba_tofu_2026-12',obj:'web',ab:false,smart:false,search:false,cbo:false,ptipo:'Diario',pres:'20.000'},
 ts:{nombre:'general_abierto_hm_25-44_manual',opt:'web',ev:'Enviar formulario',ubic:'man',seg:'general',inc:'',exc:'',ints:[],os:'todos',con:['todos'],pow:'todos',cal:'range',day:'all',gen:'todos',ages:['25-34','35-44'],emin:'25',emax:'44',ptipo:'Diario',pres:'20.000',puja:'max',cpl:'9.000'},
 t:{nombre:'Idiomas Austral',texto:'Yo también me bloqueaba al hablar inglés. Esto fue lo que me cambió 👇',cta:'Más información',url:'https://www.idiomasaustral.cl/clase-de-prueba'}};

var APP;
function render(){
  $$('[data-plat]').forEach(function(b){b.setAttribute('aria-selected',b.getAttribute('data-plat')===S.plat?'true':'false');});
  $$('[data-mode]').forEach(function(b){b.setAttribute('aria-selected',b.getAttribute('data-mode')===S.mode?'true':'false');});
  APP.innerHTML='';
  if(S.mode==='prac'){practice();return;}
  if(S.plat==='google')googleEd();else if(S.plat==='meta')metaEd();else tiktokEd();
}

/* ---------- biblioteca de archivos ---------- */
function uploader(host,opts){opts=opts||{};
  var box=h('div',{},'');var id='up-'+Math.random().toString(36).slice(2,7);
  box.innerHTML=(opts.compact?'<div class="sx-up cmp" role="button" tabindex="0" aria-label="'+esc(opts.label||'Subir imagen o video')+'"><span class="sx-upi" aria-hidden="true">+</span><span class="sx-upt"><b>'+esc(opts.label||'Subir imagen o video')+'</b><small>'+esc(opts.hint||'JPG, PNG o WebP hasta 2 MB · MP4, MOV o WebM hasta 5 MB')+'</small></span><span class="sx-upb">Subir</span></div>':'<div class="sx-up" role="button" tabindex="0" aria-label="Subir imágenes o videos"><b>Sube tus imágenes y videos</b><small>Imágenes JPG, PNG, WebP o GIF hasta 2 MB · Videos MP4, MOV o WebM hasta 5 MB. Quedan solo en esta sesión y se borran al cerrar la página.</small></div>')+'<input id="'+id+'" type="file" accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/quicktime,video/webm" multiple hidden><div class="sx-msg"></div><div class="sx-thumbs"></div>';
  host.appendChild(box);
  var lab=$('.sx-up',box),inp=$('input',box),msg=$('.sx-msg',box);lab.addEventListener('click',function(){inp.click();});lab.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();inp.click();}});
  function thumbs(){var t=$('.sx-thumbs',box);t.innerHTML='';S.media.forEach(function(m){var d=h('div',{'class':'sx-th'});
    d.innerHTML=(m.type==='img'?'<img alt="" src="'+m.url+'">':'<video src="'+m.url+'" muted playsinline preload="metadata"></video>')+'<span>'+esc(m.ratio||'…')+' · '+kb(m.size)+(m.type==='vid'&&m.dur?' · '+Math.round(m.dur)+' s':'')+'</span><button type="button" aria-label="Quitar '+esc(m.name)+'">×</button>';
    $('button',d).addEventListener('click',function(){URL.revokeObjectURL(m.url);S.media=S.media.filter(function(z){return z!==m;});for(var k in S.sel)if(S.sel[k]===m.id)delete S.sel[k];render();});t.appendChild(d);});}
  function add(files){var errs=[];Array.prototype.forEach.call(files,function(f){
    var isI=IMG_T.indexOf(f.type)>=0,isV=VID_T.indexOf(f.type)>=0;
    if(!isI&&!isV){errs.push(f.name+': formato no admitido.');return;}
    if(isI&&f.size>MAX_IMG){errs.push(f.name+' pesa '+kb(f.size)+': el máximo para imágenes es 2 MB.');return;}
    if(isV&&f.size>MAX_VID){errs.push(f.name+' pesa '+kb(f.size)+': el máximo para videos es 5 MB.');return;}
    if(S.media.length>=12){errs.push('Máximo 12 archivos a la vez.');return;}
    var m={id:'m'+Date.now()+Math.random().toString(36).slice(2,5),type:isI?'img':'vid',url:URL.createObjectURL(f),name:f.name,size:f.size};S.media.push(m);if(window.cdGxMedir)window.cdGxMedir('sim_archivo_subido',{plataforma:S.plat,tipo:isI?'imagen':'video'});
    if(isI){var im=new Image();im.onload=function(){m.w=im.naturalWidth;m.h=im.naturalHeight;m.ratio=ratioName(m.w,m.h);render();};im.src=m.url;}
    else{var v=document.createElement('video');v.preload='metadata';v.onloadedmetadata=function(){m.w=v.videoWidth;m.h=v.videoHeight;m.dur=v.duration;m.ratio=ratioName(m.w,m.h);render();};v.onerror=function(){m.ratio='?';render();};v.src=m.url;}});
    S.upErr=errs;showErr();thumbs();}
  function showErr(){msg.innerHTML=(S.upErr&&S.upErr.length)?'<div class="gx-note err">'+S.upErr.map(esc).join('<br>')+'</div>':'';}showErr();
  inp.addEventListener('change',function(){add(inp.files);inp.value='';});
  ['dragenter','dragover'].forEach(function(e){lab.addEventListener(e,function(ev){ev.preventDefault();lab.classList.add('drag');});});
  ['dragleave','drop'].forEach(function(e){lab.addEventListener(e,function(ev){ev.preventDefault();lab.classList.remove('drag');});});
  lab.addEventListener('drop',function(ev){add(ev.dataTransfer.files);});
  thumbs();return box;}
function byRatio(r,type){return S.media.filter(function(m){return (!type||m.type===type)&&m.ratio===r;});}
function pick(key,filter){var id=S.sel[key];var m=S.media.filter(function(z){return z.id===id;})[0];if(m&&(!filter||filter(m)))return m;return S.media.filter(filter||function(){return true;})[0]||null;}
var DEMO={b:'Idiomas Austral',t:'Habla inglés desde la primera clase',s:'Clase de prueba gratis'};
function demo(v,video){return '<div class="sx-demo'+(v?' v':' h')+'"><span class="dg"></span><span class="br"><i></i>'+esc(DEMO.b)+'</span><b>'+esc(DEMO.t)+'</b><span class="pl">'+esc(DEMO.s)+'</span>'+(video?'<span class="play"></span>':'')+'<span class="ej">Ejemplo · sube tu archivo</span></div>';}
function mediaEl(m,ph){if(!m)return demo(/9:16|vertical/i.test(ph||''),/video/i.test(ph||''));return m.type==='img'?'<img alt="" src="'+m.url+'">':'<video src="'+m.url+'" autoplay muted loop playsinline></video>';}
function mediaSelect(key,label,filter){var list=S.media.filter(filter||function(){return true;});var f=h('div',{'class':'gx-f'});
  f.innerHTML='<label>'+label+'</label><select class="gx-in"><option value="">'+(list.length?'Automático (el primero que calce)':'Sube archivos arriba')+'</option>'+list.map(function(m){return '<option value="'+m.id+'"'+(S.sel[key]===m.id?' selected':'')+'>'+esc(m.name)+' · '+esc(m.ratio||'')+'</option>';}).join('')+'</select>';
  $('select',f).addEventListener('change',function(){if(this.value)S.sel[key]=this.value;else delete S.sel[key];render();});return f;}

/* ---------- campos de texto con contador ---------- */
function field(label,val,max,onIn,opts){opts=opts||{};var f=h('div',{'class':'gx-f'+(opts.full?' full':'')});var id='f'+Math.random().toString(36).slice(2,8);
  var tag=opts.area?'textarea':'input';f.innerHTML='<label for="'+id+'">'+label+'</label><'+tag+' id="'+id+'" class="gx-in"'+(opts.area?'':' value="'+esc(val)+'"')+'>'+(opts.area?esc(val)+'</textarea>':'')+(max?'<span class="gx-cnt"></span>':'')+(opts.help?'<small>'+opts.help+'</small>':'');
  var inp=$(tag,f),c=$('.gx-cnt',f);function upd(){if(!c)return;var n=[...inp.value].length;var lim=opts.soft?' recomendado':'';c.textContent=n+'/'+max+lim;c.classList.toggle('over',n>max);inp.classList.toggle('bad',n>max&&!opts.soft);}
  inp.addEventListener('input',function(){upd();onIn(inp.value);});upd();return f;}
function list(label,arr,max,minN,maxN,onCh,help){var w=h('div',{'class':'gx-f full'});w.innerHTML='<span class="gx-lab">'+label+' <span style="font-weight:500;color:#55635B">('+arr.length+' de '+maxN+', mínimo '+minN+')</span></span>'+(help?'<small>'+help+'</small>':'');var l=h('div',{'class':'sx-list'});w.appendChild(l);
  arr.forEach(function(v,i){var r=h('div',{'class':'sx-li'});r.innerHTML='<input class="gx-in" aria-label="'+label+' '+(i+1)+'" value="'+esc(v)+'"><span class="gx-cnt"></span><button type="button" class="gx-x" aria-label="Quitar '+label+' '+(i+1)+'">×</button>';
    var inp=$('input',r),c=$('.gx-cnt',r);function upd(){var n=[...inp.value].length;c.textContent=n+'/'+max;c.classList.toggle('over',n>max);inp.classList.toggle('bad',n>max);}upd();
    inp.addEventListener('input',function(){arr[i]=inp.value;upd();onCh(false);});
    $('button',r).addEventListener('click',function(){if(arr.length<=1)return;arr.splice(i,1);onCh(true);});l.appendChild(r);});
  if(arr.length<maxN){var b=h('button',{type:'button','class':'gx-btn sm ghost'},'+ Agregar');b.style.alignSelf='flex-start';b.addEventListener('click',function(){arr.push('');onCh(true);});w.appendChild(b);}
  return w;}
function filled(a,max){return a.filter(function(v){return v.trim()&&[...v].length<=(max||999);});}

/* ---------- layout editor + vista previa ---------- */
function shell(intro){var w=h('div',{'class':'sx-ed'});APP.appendChild(h('p',{'class':'pf-edu sx-edu'},'Simulación educativa · interfaz de referencia: dic 2026'));var L=h('div',{'class':'gx-tool'}),R=h('div',{'class':'sx-pane'});if(intro){L.innerHTML=intro;}
  var fl=h('div',{'class':'gx-fields'});L.appendChild(fl);w.appendChild(L);w.appendChild(R);APP.appendChild(w);return {L:L,F:fl,R:R};}
var IC={i:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
 ok:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
 dn:'<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
 pin:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 17v5M5 17h14l-2-4V5H7v8z"/></svg>',
 spk:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 2l1.8 5.2L17 9l-5.2 1.8L10 16l-1.8-5.2L3 9l5.2-1.8zM18 13l.9 2.1L21 16l-2.1.9L18 19l-.9-2.1L15 16l2.1-.9z"/></svg>',
 net:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="6" cy="18" r="2"/><circle cx="6" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M6 8v8M8 6l8 12M18 8v8"/></svg>',
 exp:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>',
 shr:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 5l7 7-7 7v-4c-6 0-9 2-11 5 1-6 4-10 11-11z"/></svg>',
 fall:'<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="4" width="13" height="11" rx="2"/><rect x="14" y="8" width="7" height="12" rx="1.5" stroke="#fff" stroke-width="1.5"/><rect x="5" y="16" width="9" height="3" rx="1"/></svg>',
 fsq:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="1.5"/></svg>',
 fv:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="7" y="3" width="10" height="18" rx="2"/></svg>',
 fh:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="7" width="18" height="10" rx="2"/></svg>',
 ig:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>',
 post:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h10M7 14h6"/></svg>',
 cal:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M7 14h2M11 14h2M15 14h2M7 18h2M11 18h2"/></svg>',
 clk:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 f:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/></svg>'};
function pfShell(c){var w=h('div',{'class':'pf pf-'+c.plat+(c.stack?' stack':'')});
  w.innerHTML='<div class="pf-top"><div class="pf-crumb">'+c.crumb.map(function(x,i){return (i?'<span class="sep">›</span>':'')+'<span'+(i===(c.crumbOn==null?c.crumb.length-1:c.crumbOn)?' class="on"':'')+'>'+esc(x)+'</span>';}).join('')+'</div><span class="pf-tr"><span class="pf-edu" title="Simulación aproximada. No está afiliada a Google, Meta ni TikTok.">Simulación educativa · interfaz de referencia: dic 2026</span><span class="pf-st"><i></i>'+esc(c.status||'Borrador · cambios guardados')+'</span></span></div>'
   +'<div class="pf-body"><aside class="pf-side">'+c.side.map(function(x){var tg=x[4]&&c.go?'button':'div';return '<'+tg+(tg==='button'?' type="button" data-lv="'+x[4]+'"':'')+' class="pf-sd '+(x[1]||'')+(x[2]?' sub'+x[2]:'')+'">'+(x[1]==='done'?'<em>'+IC.ok+'</em>':x[3]?'<em class="lv">'+IC.f+'</em>':'<em></em>')+'<span>'+esc(x[0])+'</span></'+tg+'>';}).join('')+'</aside><div class="pf-main">'+(c.go?'<div class="pf-lvbar" role="tablist" aria-label="Nivel">'+c.side.filter(function(x){return x[4];}).map(function(x){return '<button type="button" role="tab" data-lv="'+x[4]+'" aria-selected="'+(x[1]==='on')+'">'+esc(x[5]||x[0])+'</button>';}).join('')+'</div>':'')+'</div></div>'
   +'<div class="pf-foot"><span class="pf-btn">Cerrar</span><span class="pf-sim">Simulación: no se publica nada</span><span class="pf-btn">Guardar borrador</span>'+(c.next?'<button type="button" class="pf-btn nx">Siguiente</button>':'<span class="pf-btn pri">'+esc(c.pub||'Publicar')+'</span>')+'</div>';
  APP.appendChild(w);var main=$('.pf-main',w),body=$('.pf-body',w);
  if(c.go)$$('[data-lv]',w).forEach(function(b){b.addEventListener('click',function(){c.go(b.getAttribute('data-lv'));});});
  if(c.next)$('.pf-btn.nx',w).addEventListener('click',c.next);var R=h('div',{'class':'sx-pane pf-pane'+(c.paneT!=null?' nt':'')});if(c.paneT)R.appendChild(h('p',{'class':'pf-pnt'},esc(c.paneT)));body.appendChild(R);
  if(c.tip){main.appendChild(h('div',{'class':'pf-tip'},'<b>Consejo</b> '+c.tip));}
  function sec(title,sub,right){var b=h('section',{'class':'pf-sec'});b.innerHTML='<div class="pf-sh"><h4>'+esc(title)+(sub!==false?' '+IC.i:'')+'</h4>'+(right||'')+'</div>'+(sub&&sub!==false?'<p class="pf-sub">'+sub+'</p>':'');var f=h('div',{'class':'gx-fields'});b.appendChild(f);main.appendChild(b);return f;}
  return {L:main,R:R,sec:sec,W:w};}
function radios(opts,cur,on,full){var d=h('div',{'class':'pf-radios'+(full?' full':'')});opts.forEach(function(o){var b=h('button',{type:'button','class':'pf-r'+(o[0]===cur?' on':'')+(o[3]?' dis':''),'aria-pressed':o[0]===cur?'true':'false'},'<i></i><span><b>'+esc(o[1])+'</b>'+(o[2]?'<small>'+esc(o[2])+'</small>':'')+'</span>');if(!o[3])b.addEventListener('click',function(){on(o[0]);});d.appendChild(b);});return d;}
/* Caja «Aquí van tus UTM» dentro del editor */
var UTMX={meta:{where:['Nivel de anuncio','Sección Seguimiento','Campo «Parámetros de URL»'],
  how:'Pega solo lo que va después del «?», no la URL completa. También puedes usar el enlace «Crear un parámetro de URL» que aparece debajo de la URL del sitio web.',
  str:'utm_source={{site_source_name}}&utm_medium=paid-social&utm_campaign={{campaign.name}}&utm_term={{adset.name}}&utm_content={{ad.name}}',
  leg:[['{{site_source_name}}','Dónde se vio: fb, ig, msg o an'],['{{campaign.name}}','Nombre de la campaña'],['{{adset.name}}','Nombre del conjunto'],['{{ad.name}}','Nombre del anuncio']],
  ej:'utm_source=ig&utm_medium=paid-social&utm_campaign=cl_meta_leads_clase-prueba_bofu_2026-12&utm_term=remarketing_web-30d_hm_25-45_auto&utm_content=video_precio_9x16_v1',
  btn:'Crear un parámetro de URL',
  nota:'Meta guarda los nombres al publicar: si cambias el nombre de la campaña después, sigue enviando el original. Nombra bien antes de publicar.'},
 tiktok:{where:['Nivel de anuncio','Sección Destino','Debajo del campo URL: «+ Crear parámetros de URL»'],
  how:'Ahí eliges cada UTM y TikTok los suma al final de tu URL. También puedes pegarlos directo al final de la URL, después de un «?».',
  str:'utm_source=tiktok&utm_medium=paid-social&utm_campaign=__CAMPAIGN_NAME__&utm_term=__AID_NAME__&utm_content=__CID_NAME__',
  leg:[['__CAMPAIGN_NAME__','Nombre de la campaña'],['__AID_NAME__','Nombre del grupo de anuncios'],['__CID_NAME__','Nombre de la creatividad (anuncio)']],
  ej:'utm_source=tiktok&utm_medium=paid-social&utm_campaign=cl_tiktok_leads_clase-prueba_tofu_2026-12&utm_term=general_abierto_hm_25-45_auto&utm_content=ugc_testimonio_9x16_v1',
  btn:'+ Crear parámetros de URL',
  nota:'En campañas Smart+ actualizadas, el nombre del anuncio se pide con __ADID_V2_NAME__.'}};
function utmBox(k,url){var x=UTMX[k];var b=h('div',{'class':'pf-utm full'});
  b.innerHTML='<div class="pf-utm-h"><span class="pf-utm-tag">Aquí van tus UTM</span><b>Parámetros de URL</b></div>'+
   '<ol class="pf-utm-path">'+x.where.map(function(w,i){return '<li><span>'+(i+1)+'</span>'+esc(w)+'</li>';}).join('')+'</ol>'+
   '<p class="pf-utm-how">'+esc(x.how)+'</p>'+
   '<div class="pf-utm-in"><span class="pf-utm-lab">Parámetros de URL</span><code>'+esc(x.str)+'</code></div>'+
   '<div class="pf-utm-row"><span class="pf-utm-btn">'+esc(x.btn)+'</span><a class="pf-utm-go" href="'+(window.cdUtmUrl||'/constructor-de-utm')+'">Ármalos en el Constructor de UTM →</a></div>'+
   '<div class="pf-utm-leg">'+x.leg.map(function(l){return '<div><code>'+esc(l[0])+'</code><span>'+esc(l[1])+'</span></div>';}).join('')+'</div>'+
   '<div class="pf-utm-ej"><span>Así llega cuando alguien hace clic</span><code><i>'+esc((url||'https://www.tusitio.cl/cotizar').split('?')[0])+'?</i>'+esc(x.ej)+'</code></div>'+
   '<p class="pf-utm-nota">'+esc(x.nota)+'</p>';
  return b;}
function tog(label,on,set,help){var f=h('div',{'class':'gx-f full pf-togf'});var b=h('button',{type:'button','class':'pf-tog'+(on?' on':''),'aria-pressed':on?'true':'false'},'<i></i>');b.addEventListener('click',function(){set(!on);});f.appendChild(h('div',{'class':'pf-togh'},'<span><b>'+esc(label)+'</b>'+(help?'<small>'+help+'</small>':'')+'</span>'));$('.pf-togh',f).appendChild(b);return f;}
function selF(label,opts,cur,on,full,help){var f=h('div',{'class':'gx-f'+(full?' full':'')});f.innerHTML='<label>'+esc(label)+'</label><select class="gx-in">'+opts.map(function(o){var v=o.push?o[0]:o,t=o.push?o[1]:o;return '<option value="'+esc(v)+'"'+(v===cur?' selected':'')+'>'+esc(t)+'</option>';}).join('')+'</select>'+(help?'<small>'+help+'</small>':'');$('select',f).addEventListener('change',function(){on(this.value);});return f;}
function chips(label,arr,full){return h('div',{'class':'gx-f'+(full?' full':'')},'<label>'+esc(label)+'</label><div class="pf-chips">'+arr.map(function(x){return '<span>'+esc(x)+'</span>';}).join('')+'<span class="add">+ Agregar</span></div>');}
function clpS(n){return '$'+Math.round(n).toLocaleString('es-CL');}
function numS(v){var n=parseFloat(String(v).replace(/\./g,'').replace(',','.'));return isFinite(n)?n:0;}
function lvParam(){var q=new URLSearchParams(location.search).get('nivel');return q==='campana'?'camp':q==='conjunto'?'set':null;}
function treeCard(items,cur){return '<div class="pf-tree">'+items.map(function(x,i){return '<div class="pf-tn'+(x[0]===cur?' on':'')+'" style="margin-left:'+(i*16)+'px"><span>'+esc(x[1])+'</span><code>'+esc(x[2])+'</code></div>';}).join('')+'</div>';}
function audGauge(pos,lbl,size){return '<div class="pf-aud"><div class="pf-gauge"><i style="left:'+pos+'%"></i></div><div class="pf-gl"><span>Específico</span><span>Amplio</span></div><p>Tu público es <b>'+lbl+'</b>.</p><p class="pf-sz">Tamaño estimado del público: <b>'+size+'</b></p></div>';}
function ro(label,val,help){var f=h('div',{'class':'gx-f'});f.innerHTML='<label>'+esc(label)+'</label><div class="pf-ro"><span>'+val+'</span>'+IC.dn+'</div>'+(help?'<small>'+help+'</small>':'');return f;}
function pvTabs(host,items,cur,on){var t=h('div',{'class':'sx-pv-tabs',role:'tablist'});items.forEach(function(it){var b=h('button',{type:'button',role:'tab','aria-selected':it[0]===cur?'true':'false'},it[1]);b.addEventListener('click',function(){on(it[0]);});t.appendChild(b);});host.appendChild(t);}
var SBAR='<span class="sx-sb-i"><i class="s1"></i><i class="s2"></i><i class="s3"></i><i class="s4"></i><span class="bat"><i></i></span></span>';
function phone(html,dark,full){return '<div class="sx-phone"><span class="sx-btn b1"></span><span class="sx-btn b2"></span><span class="sx-btn b3"></span><div class="sx-screen'+(dark?' dark':'')+(full?' full':'')+'"><div class="sx-sb"><b>9:41</b><span class="sx-island"></span>'+SBAR+'</div><div class="sx-scr">'+html+'</div><span class="sx-homebar"></span></div></div>';}
function browser(url,html){return '<div class="sx-browser"><div class="bar"><span class="dots"><i></i><i></i><i></i></span><span class="tab">'+esc(url)+'</span></div><div class="addr"><span class="nav"><i></i><i></i></span><span class="url"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>'+esc(url)+'</span></div><div class="pg">'+html+'</div></div>';}
var ORG=[['Cómo aprender inglés siendo adulto: guía práctica','Consejos para practicar conversación, elegir un curso y avanzar de nivel sin perder la motivación.'],
 ['Cursos de inglés online: qué comparar antes de inscribirte','Profesores, horarios, certificación y precio: lo que conviene revisar entre academias.'],
 ['¿Cuánto se demora en aprender inglés?','Depende de tu nivel de partida y de cuántas horas practiques a la semana. Te explicamos cómo calcularlo.']];
var PAA=['¿Cuál es la mejor forma de aprender inglés rápido?','¿Sirven las clases de inglés online?','¿Cuántas horas a la semana debo estudiar?'];
function serpPage(q,ad,desk){var org=ORG.map(function(o){return '<div class="sx-org"><div class="site"><span class="fv0"></span><span><i class="gb" style="width:90px"></i><i class="gb" style="width:130px"></i></span></div><div class="tt2">'+esc(o[0])+'</div><div class="ds2">'+esc(o[1])+'</div></div>';});
  var paa='<div class="sx-paa"><b>Otras preguntas de los usuarios</b>'+PAA.map(function(x){return '<div>'+esc(x)+'<span>⌄</span></div>';}).join('')+'</div>';
  var top='<div class="sx-sbox"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5f6368" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><span>'+esc(q)+'</span></div><div class="sx-tabs"><span class="on">Todo</span><span>Imágenes</span><span>Videos</span><span>Noticias</span><span>Más</span></div>';
  var body='<div class="sx-serp2">'+top+ad+org[0]+paa+org[1]+org[2]+'</div>';
  if(!desk)return body;
  return '<div class="sx-serp-d"><div class="main">'+body+'</div><div class="side"><i class="gb" style="width:60%"></i><i class="gb"></i><i class="gb" style="width:80%"></i><i class="gb" style="width:70%"></i></div></div>';}
function caption(t){return '<p class="sx-caption">'+t+'</p>';}
var DISC='Simulación aproximada. No está afiliada a Google, Meta ni TikTok.';

/* ======================= GOOGLE ======================= */
function googleEd(){
  var sub=h('div',{'class':'sx-sub',role:'tablist','aria-label':'Tipo de campaña de Google Ads'});
  [['search','Búsqueda'],['pmax','Máximo rendimiento'],['dg','Generación de demanda'],['disp','Display']].forEach(function(z){var b=h('button',{type:'button','class':'gx-tab',role:'tab','aria-selected':S.gsub===z[0]?'true':'false'},z[1]);b.addEventListener('click',function(){S.gsub=z[0];render();});sub.appendChild(b);});
  APP.appendChild(sub);
  if(S.gsub==='search')gSearch();else gAssets(S.gsub);}
function domain(u){try{return new URL(u).hostname.replace(/^www\./,'');}catch(e){return 'tusitio.cl';}}
function gSearch(){var g=S.g;
  var sh=pfShell({plat:'google',crumb:['Nueva campaña de Búsqueda','Leads-Search-1'],
    side:[['Ofertas','done'],['Configuración de la campaña','done'],['IA Max','done'],['Generación de palabras clave y recursos','done'],['Palabras clave y anuncios','on'],['Presupuesto'],['Revisar']],pub:'Publicar campaña',
    tip:'Google combina tus títulos y descripciones según cada búsqueda: entre 3 y 15 títulos de hasta 30 caracteres y entre 2 y 4 descripciones de hasta 90.'});
  var re=function(full){if(full)render();else pv();};
  var k1=sh.sec('Palabras clave','Ingresa una palabra clave por línea. Se usan para medir si tus títulos las incluyen.');k1.appendChild(field('',g.kw.split(',').map(function(x){return x.trim();}).join('\n'),0,function(v){g.kw=v.split('\n').join(',');pv();},{area:true,full:true}));
  var meter=h('div',{'class':'pf-meter full'});
  var F=sh.sec('Anuncios','Anuncio de búsqueda responsivo');F.appendChild(meter);
  F.appendChild(field('URL final',g.url,0,function(v){g.url=v;pv();},{full:true}));
  var rp=h('div',{'class':'gx-f full'});rp.innerHTML='<label>Ruta del anuncio gráfico '+IC.i+'</label><div class="pf-path"><span class="dom">'+esc(domain(g.url))+'</span><span>/</span></div>';var pth=$('.pf-path',rp);
  [['ruta1'],['ruta2']].forEach(function(z,i){var f=field('',g[z[0]],15,function(v){g[z[0]]=v;pv();});pth.appendChild(f);if(!i)pth.appendChild(h('span',{},'/'));});F.appendChild(rp);
  F.appendChild(list('Títulos',g.tit,30,3,15,re));
  F.appendChild(list('Descripciones',g.desc,90,2,4,re));
  var rs=sh.sec('Recursos','Mejora tu anuncio con información adicional. Se pueden mostrar junto a él.');
  rs.appendChild(field('Nombre de la empresa',g.empresa,25,function(v){g.empresa=v;pv();}));rs.appendChild(ro('Logotipos','Se toman de tu URL si no los agregas'));
  rs.appendChild(list('Vínculos a sitios',g.sl,25,1,6,re,'Recomendado: al menos 4.'));
  rs.appendChild(h('div',{'class':'pf-more full'},'<span>+ Textos destacados</span><span>+ Llamadas</span><span>+ Formularios de clientes potenciales</span><span>+ Más tipos de recursos (0/6)</span>'));

  var R=sh.R;if(S.dev==='desk')R.parentNode.classList.add('desk');var dv=h('div',{'class':'sx-dev',role:'tablist'});[['movil','Móvil'],['desk','Computador']].forEach(function(z){var b=h('button',{type:'button',role:'tab','aria-selected':S.dev===z[0]?'true':'false'},z[1]);b.addEventListener('click',function(){S.dev=z[0];render();});dv.appendChild(b);});R.appendChild(dv);
  var shuffle=h('button',{type:'button','class':'gx-btn sm ghost',style:'margin:0 0 12px 8px'},'Otra combinación');R.appendChild(shuffle);
  var box=h('div',{});R.appendChild(box);var seed=0;shuffle.addEventListener('click',function(){seed++;pv();});
  function pv(){var T=filled(g.tit,30),D=filled(g.desc,90),SL=filled(g.sl,25);
    var rot=function(a,n){var o=[];for(var i=0;i<Math.min(n,a.length);i++)o.push(a[(i+seed)%a.length]);return o;};
    var tt=rot(T,S.dev==='desk'?3:2).join(' - ')||'Tu título aparecerá aquí';var dd=rot(D,S.dev==='desk'?2:1).join(' ')||'Tu descripción aparecerá aquí';
    var path=[g.ruta1,g.ruta2].filter(Boolean).map(function(p){return p.slice(0,15);}).join(' › ');
    var ad='<div class="sx-ad"><div class="spon">Patrocinado</div><div class="site"><span class="fav">'+esc((g.empresa||'E')[0])+'</span><span><span class="nm">'+esc(g.empresa||domain(g.url))+'</span><br><span class="ul">'+esc(domain(g.url))+(path?' › '+esc(path):'')+'</span></span></div><div class="tt">'+esc(tt)+'</div><div class="ds">'+esc(dd)+'</div>'+(SL.length?'<div class="sl">'+SL.slice(0,S.dev==='desk'?4:4).map(function(s){return '<span>'+esc(s)+'</span>';}).join('')+'</div>':'')+'</div>';
    var q=(g.kw.split(',')[0]||'tu búsqueda').trim();
    box.innerHTML=(S.dev==='movil'?phone(serpPage(q,ad,false)):'<div class="sx-scalebox">'+browser('buscador · '+q,serpPage(q,ad,true))+'</div>')+caption('Una de las combinaciones posibles. '+DISC);
    var sb=$('.sx-scalebox',box);if(sb){var fit=function(){var w=sb.clientWidth||420,sc=Math.min(1,w/960);sb.firstChild.style.transform='scale('+sc+')';sb.style.height=(650*sc)+'px';};fit();setTimeout(fit,60);}
    // medidor
    var kws=g.kw.split(',').map(function(k){return k.trim().toLowerCase();}).filter(Boolean);var low=T.map(function(t){return t.toLowerCase();});
    var hasKw=kws.some(function(k){return low.some(function(t){return k.split(' ').filter(function(w){return w.length>3;}).some(function(w){return t.indexOf(w)>=0;});});});
    var uniq=new Set(low).size===low.length, uniqD=new Set(D.map(function(d){return d.toLowerCase();})).size===D.length;
    var tasks=[];var sc=0;sc+=Math.min(T.length,15)/15*40;sc+=Math.min(D.length,4)/4*20;if(hasKw)sc+=15;else tasks.push('Incluya palabras clave populares en sus títulos');if(uniq)sc+=10;else tasks.push('Utilice títulos únicos');if(uniqD)sc+=5;else tasks.push('Utilice descripciones únicas');if(SL.length>=4)sc+=10;else tasks.push('Agregue al menos 4 vínculos a sitios');
    if(T.length<8)tasks.unshift('Agregue más títulos (lleva '+T.length+'; apunte a 8 o más)');if(D.length<4)tasks.push('Agregue más descripciones');
    var over=g.tit.concat(g.desc).some(function(v){return v.length>90;})||g.tit.some(function(v){return [...v].length>30;});
    var lbl=T.length<3||D.length<2?'Incompleto':sc>=85?'Excelente':sc>=65?'Buena':sc>=45?'Promedio':'Deficiente';
    meter.innerHTML='<div class="sx-meter"><b>'+lbl+'</b><div class="gx-prog"><i style="width:'+Math.round(Math.min(sc,100))+'%"></i></div></div>'+(tasks.length?'<ul class="sx-tasks">'+tasks.map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ul>':'')+(over?'<div class="gx-note err">Hay textos sobre el límite: la plataforma no te dejaría guardarlos.</div>':'')+'<p class="gx-learn">Medidor aproximado, inspirado en la «calidad del anuncio». Profundiza: <a href="https://www.condadodigital.cl/como-crear-campana-google-ads">cómo crear una campaña en Google Ads</a>.</p>';}
  pv();}

var GCFG={
 pmax:{k:'Máximo rendimiento',h:'Grupo de recursos: Google arma los anuncios por ti.',w:'Performance Max mezcla tus recursos para Búsqueda, Display, YouTube, Gmail y Descubre. Pide nombre de la empresa (25), 3 a 15 títulos de 30, 1 a 5 títulos largos de 90, 2 a 5 descripciones de 90, imágenes horizontales 1,91:1 y cuadradas 1:1 (4:5 y 9:16 opcionales) y al menos un logotipo cuadrado.',
   tmax:30,tN:[3,15],tl:true,dN:[2,5],pv:[['search','Búsqueda'],['display','Display'],['yt','YouTube'],['gmail','Gmail'],['disc','Descubre']],link:['performance-max','Performance Max']},
 dg:{k:'Generación de demanda',h:'Anuncio multimedia combinado.',w:'Demand Gen muestra tus anuncios en YouTube (incluidos Shorts), Descubre, Gmail y Maps. Títulos de hasta 40 caracteres, título largo de 90 y descripciones de 90 (1 a 5 de cada uno), imágenes 1,91:1, 1:1, 4:5 o 9:16 y video opcional.',
   tmax:40,tN:[1,5],tl:true,dN:[1,5],pv:[['shorts','YouTube Shorts'],['disc','Descubre'],['gmail','Gmail']],link:['google-display-a-demand-gen','de Display a Demand Gen']},
 disp:{k:'Display',h:'Anuncio de display responsivo.',w:'Hasta 5 títulos de 30, un título largo de 90, hasta 5 descripciones de 90, nombre de la empresa y hasta 15 imágenes: exige al menos una horizontal y una cuadrada. Ojo: Google está trasladando Display a Demand Gen. Desde junio de 2026 hay una herramienta para migrar, más adelante las campañas nuevas de Display solo se podrán crear dentro de Demand Gen y la migración automática sigue hasta 2027.',
   tmax:30,tN:[1,5],tl:true,tlN:1,dN:[1,5],pv:[['display','Display'],['gmail','Gmail']],link:['google-display-a-demand-gen','de Display a Demand Gen']}};
function gAssets(type){var c=GCFG[type],g=S.g,d=type==='dg'?S.dg:g;var titles=type==='dg'?S.dg.tit:g.tit;var tl=type==='dg'?S.dg.titl:g.titl;var ds=type==='dg'?S.dg.desc:g.desc;
  var SIDE={pmax:[['Ofertas','done'],['Configuración de la campaña','done'],['Grupo de recursos','on'],['Presupuesto'],['Revisar']],
    dg:[['Campaña','done',0,1],['Grupo de anuncios 1','done',1,1],['Anuncio 1','on',2,1],['Revisar campaña']],
    disp:[['Configuración de la campaña','done'],['Presupuesto y ofertas','done'],['Segmentación','done'],['Anuncios','on'],['Revisar']]};
  var CR={pmax:['Nueva campaña de Máximo rendimiento','Grupo de recursos 1'],dg:['Generación de demanda: 2026-12-01','Anuncio 1'],disp:['Leads-Display-1','Anuncio de display responsivo']};
  var sh=pfShell({plat:'google',crumb:CR[type],side:SIDE[type],pub:'Publicar campaña',tip:c.w});var re=function(full){if(full)render();else pv();};
  var F=sh.sec(type==='pmax'?'Recursos':type==='dg'?'Anuncio':'Anuncio de display responsivo',type==='pmax'?'Títulos y descripciones que Google combina en todos los canales.':type==='dg'?'Anuncio multimedia combinado':false);
  F.appendChild(field('URL final',g.url,0,function(v){g.url=v;pv();},{full:true}));
  var up=h('div',{'class':'gx-f full'});up.innerHTML='<label>Imágenes, logotipos y videos '+IC.i+'</label>';uploader(up);F.appendChild(up);
  F.appendChild(mediaSelect('logo','Logotipo (cuadrado 1:1)',function(m){return m.type==='img'&&m.ratio==='1:1';}));
  F.appendChild(list('Títulos',titles,c.tmax,c.tN[0],c.tN[1],re));
  F.appendChild(list('Títulos largos',tl,90,1,c.tlN||5,re));
  F.appendChild(list('Descripciones',ds,90,c.dN[0],c.dN[1],re));
  var F2=sh.sec('Lineamientos de desarrollo de la marca',false);F2.appendChild(field('Nombre de la empresa',g.empresa,25,function(v){g.empresa=v;pv();}));
  var ctaF=h('div',{'class':'gx-f'});var CTAS=['Automática','Más información','Obtener una cotización','Aplicarlo ahora','Registrarse','Enviar un mensaje','Suscribirse','Descargar','Reservar ahora','Comprar ahora'];
  ctaF.innerHTML='<label>Llamado a la acción</label><select class="gx-in">'+CTAS.map(function(x){return '<option'+(x===g.cta?' selected':'')+'>'+x+'</option>';}).join('')+'</select>';$('select',ctaF).addEventListener('change',function(){g.cta=this.value;pv();});F2.appendChild(ctaF);
  F=F2;
  var need=h('div',{'class':'gx-f full'});F.appendChild(need);
  var R=sh.R;var cur=S.pv[type];pvTabs(R,c.pv,cur,function(k){S.pv[type]=k;render();});var box=h('div',{});R.appendChild(box);
  function pv(){var T=filled(titles,c.tmax),TL=filled(tl,90),D=filled(ds,90);var hor=byRatio('1.91:1','img')[0]||byRatio('16:9','img')[0],sq=byRatio('1:1','img').filter(function(m){return m.id!==S.sel.logo;})[0],ver=byRatio('9:16','vid')[0]||byRatio('9:16','img')[0]||byRatio('4:5','img')[0];
    var logo=pick('logo',function(m){return m.type==='img'&&m.ratio==='1:1';});var vid=S.media.filter(function(m){return m.type==='vid';})[0];
    var miss=[];if(!hor)miss.push('1 imagen horizontal 1,91:1');if(!sq)miss.push('1 imagen cuadrada 1:1');if(!logo)miss.push('1 logotipo cuadrado');
    if(T.length<c.tN[0])miss.push((c.tN[0]-T.length)+' título(s) más');if(D.length<c.dN[0])miss.push((c.dN[0]-D.length)+' descripción(es) más');if(!TL.length)miss.push('1 título largo');
    need.innerHTML=miss.length?'<div class="gx-note warn"><b>Para completar el grupo te falta:</b> '+miss.join(', ')+'.</div>':'<div class="gx-note">✓ Tienes los recursos mínimos. Más variedad (videos, imágenes 4:5 y 9:16) le da más ubicaciones a Google.</div>';
    var name=g.empresa||'Tu empresa',t0=T[0]||'Tu título',tl0=TL[0]||'Tu título largo',d0=D[0]||'Tu descripción',cta=g.cta==='Automática'?'Más información':g.cta;
    var lg='<span class="fav" style="width:28px;height:28px;border-radius:50%;overflow:hidden;display:inline-grid;place-items:center;background:#E6F2EC;color:#1E6B47;font-weight:700;font-size:12px;flex:none">'+(logo?'<img alt="" src="'+logo.url+'" style="width:100%;height:100%;object-fit:cover">':esc(name[0]))+'</span>';
    var lock=function(what){return '<div class="sx-lock"><b>Formato bloqueado</b>Para desbloquear este formato, agrega: '+what+'.</div>';};
    var k=S.pv[type],html='';var demoM=S.media.length===0;
    DEMO.b=name;DEMO.t=type==='dg'?t0:tl0;DEMO.s=cta;
    if(k==='search'){html=serpPage((g.kw.split(',')[0]||'').trim(),'<div class="sx-ad"><div class="spon">Patrocinado</div><div class="site">'+lg+'<span><span class="nm">'+esc(name)+'</span><br><span class="ul">'+esc(domain(g.url))+'</span></span></div><div class="tt">'+esc(T.slice(0,2).join(' - ')||t0)+'</div><div class="ds">'+esc(d0)+'</div></div>',false);}
    else if(k==='display'){html=(hor||demoM)?'<div class="sx-disp"><div class="sx-art"><small>Noticias · Emprendimiento</small><b>5 hábitos que te ayudan a avanzar en tu carrera</b><span><i class="gb"></i><i class="gb" style="width:92%"></i><i class="gb" style="width:76%"></i></span></div><div class="card" style="margin:16px 0"><div class="sx-media" style="aspect-ratio:1.91/1">'+mediaEl(hor)+'</div><div class="in"><b>'+esc(t0)+'</b><p>'+esc(d0)+'</p><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span style="display:flex;gap:6px;align-items:center;font-size:12px">'+lg+esc(name)+'</span><span class="sx-cta blue">'+esc(cta)+'</span></div></div></div><i class="gb"></i><i class="gb" style="width:88%"></i><i class="gb" style="width:94%"></i><i class="gb" style="width:60%"></i></div>':'<div class="sx-disp"><div class="card"><div class="in"><b>'+esc(t0)+'</b><p>'+esc(d0)+'</p><div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:12px">'+esc(name)+'</span><span class="sx-cta blue">'+esc(cta)+'</span></div></div></div>'+lock('1 imagen horizontal')+'</div>';}
    else if(k==='yt'){html=((logo&&(hor||vid))||demoM)?'<div style="background:#0f0f0f;color:#fff;min-height:620px"><div class="sx-media" style="aspect-ratio:16/9">'+mediaEl(vid||hor,'video')+'<span class="sx-tag">Anuncio · 0:05</span><span class="sx-skip">Saltar anuncio ›</span><span class="sx-prog"><i></i></span></div><div style="padding:12px;display:flex;gap:10px;align-items:flex-start">'+lg+'<div style="flex:1;min-width:0"><b style="display:block;font-size:15px">'+esc(tl0)+'</b><span style="font-size:12px;color:#aaa">Patrocinado · '+esc(name)+'</span></div></div><div style="padding:0 12px"><span class="sx-cta blue" style="display:block;text-align:center;border-radius:999px">'+esc(cta)+'</span></div><div class="sx-ytrec">'+[0,1,2].map(function(){return '<div><span class="th"></span><span><i class="gb dk"></i><i class="gb dk" style="width:70%"></i><i class="gb dk" style="width:45%"></i></span></div>';}).join('')+'</div></div>':lock((logo?'':'1 logotipo, ')+(hor||vid?'':'1 imagen horizontal o un video')).replace(', .','.');}
    else if(k==='gmail'){var SND=[['Equipo de tu banco','Tu estado de cuenta de noviembre ya está disponible'],['Newsletter de marketing','5 ideas para tus campañas de diciembre'],['Tienda online','Tu pedido va en camino'],['Comunidad de emprendedores','Invitación: encuentro de fin de año']];
      html='<div class="sx-gm"><div class="gmtop"><span class="mn"></span><span class="sr">Buscar en el correo</span><span class="av2"></span></div><div class="gmtabs"><span class="on">Principal</span><span>Promociones</span><span>Social</span></div><div class="row" style="background:#f6f8fc;border-radius:8px;padding:12px">'+lg+'<div><b>'+esc(name)+'</b> <span style="font-size:11px;border:1px solid #ccc;border-radius:3px;padding:0 4px">Anuncio</span><br><b>'+esc(t0)+'</b><br><span>'+esc(d0)+'</span></div></div>'+SND.map(function(x,i){return '<div class="row"><span class="fav" style="width:30px;height:30px;border-radius:50%;background:'+['#DBEAFE','#FDE68A','#FBCFE8','#C7F9E5'][i]+';flex:none"></span><div style="flex:1;min-width:0"><b>'+esc(x[0])+'</b><br><span>'+esc(x[1])+'</span></div><small style="color:#5f6368;font-size:11px">'+['10:24','9:02','ayer','28 nov'][i]+'</small></div>';}).join('')+'</div>';}
    else if(k==='disc'){var im=hor||sq||ver;html=(im||demoM)?'<div class="sx-disp"><div class="dsc-h"><b>Para ti</b><span>Actualizado hace 5 min</span></div><div class="card"><div class="sx-media" style="aspect-ratio:1.91/1">'+mediaEl(im)+'</div><div class="in"><span style="display:flex;gap:6px;align-items:center;font-size:12px;margin-bottom:8px">'+lg+esc(name)+' · Patrocinado</span><b>'+esc(type==='dg'?t0:tl0)+'</b><p style="margin:6px 0 0">'+esc(d0)+'</p></div></div><div class="card" style="margin-top:14px"><div class="ph2"></div><div class="in"><i class="gb" style="width:40%"></i><i class="gb"></i><i class="gb" style="width:80%"></i></div></div></div>':lock('1 imagen');}
    else if(k==='shorts'){var vm=byRatio('9:16','vid')[0]||vid||ver;html='<div class="sx-full">'+'<div class="sx-media">'+mediaEl(vm,'video vertical 9:16')+'</div><div class="sx-ttop"><b>Shorts</b></div><div class="rail"><i></i><i></i><i></i></div><div class="bot"><div style="display:flex;gap:8px;align-items:center">'+lg+'<b>'+esc(name)+'</b><span class="sx-tag" style="position:static">Patrocinado</span></div><p>'+esc(t0)+'</p><span class="ctab">'+esc(cta)+'</span></div></div>';}
    box.innerHTML=phone(html,k==='shorts',k==='shorts')+caption((demoM?'Ejemplo con un diseño de muestra: sube tus imágenes y logotipo para ver tu versión. ':'Vista aproximada de una de las combinaciones. ')+DISC);}
  pv();
  sh.L.appendChild(h('p',{'class':'gx-learn'},'Profundiza: <a href="https://www.condadodigital.cl/'+c.link[0]+'">'+c.link[1]+'</a>.'));}

/* ======================= META ======================= */
var META_CTA=['Sin botón','Registrarte','Descargar','Enviar solicitud','Reservar','Contactarnos','Obtener oferta','Cotizar','Ver detalles','Más información','Solicitar cita','Comprar','Suscribirte','Ver más'];
var CUT={fbfeed:[127,'… Ver más'],igfeed:[57,'… más'],igst:[64,'… más'],fbst:[69,'… Más'],igreels:[35,'…']};
function cut(t,k){var c=CUT[k];var a=[...t.replace(/\n+/g,' ')];if(a.length<=c[0])return esc(t);return esc(a.slice(0,c[0]).join('').trim())+'<span class="more">'+c[1]+'</span>';}
function metaAd(){var m=S.m;if(m.fmt==null){m.fmt='single';m.dest='web';m.conf='crear';m.vtx=1;}
  if(!m.enh)m.enh={orig:false,fmt:true,com:true,cta:true,txt:false,dest:false};if(m.multi==null)m.multi=true;if(m.web==null)m.web=true;
  var sd=metaSide('ad');var sh=pfShell({plat:'meta',paneT:false,stack:1,crumb:sd.crumb,side:sd.side,go:sd.go,
    tip:'El mismo texto se corta distinto en cada ubicación: Meta recomienda hasta 125 caracteres en el texto principal y lo importante en la primera línea.'});
  function ms(title,sub,right,ok,inf){var f=sh.sec(title,false,right||'');var se=f.parentNode;if(ok)$('h4',se).insertAdjacentHTML('afterbegin','<span class="pf-okc">'+IC.ok+'</span>');if(inf)$('h4',se).insertAdjacentHTML('beforeend',' <i class="pf-ib">i</i>');if(sub)se.insertBefore(h('p',{'class':'pf-sub2'},sub),f);return f;}
  function sw(on){return '<span class="pf-tgl">'+(on?'Activado':'Desactivado')+'<button type="button" class="pf-tog'+(on?' on':'')+'" aria-pressed="'+on+'"><i></i></button></span>';}
  var av='<span class="pf-pav">'+esc((m.pagina||'T').charAt(0).toUpperCase())+'</span>';
  var handle=(m.pagina||'tupagina').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'');
  /* 1 nombre */
  var s1=ms('Nombre del anuncio','',0,1);s1.appendChild(field('',m.nombreAd||'video_precio_9x16_v1',0,function(v){m.nombreAd=v;},{full:true,help:'Usa tu nomenclatura: formato, ángulo, proporción y versión.'}));s1.appendChild(h('div',{'class':'gx-f full'},'<span class="pf-lnk">Mostrar más opciones ▾</span>'));
  /* 2 colaboración */
  var s2=ms('Anuncio de colaboración','Publica anuncios con creadores, marcas y otros negocios. Estos anuncios aprovechan las señales de ambos perfiles para conectarte con las personas que confían en tus socios.<br><span class="pf-lnk">Información sobre los anuncios de colaboración</span>',sw(!!m.colab));s2.parentNode.classList.add('pf-swsec');$('.pf-tog',s2.parentNode).addEventListener('click',function(){m.colab=!m.colab;render();});s2.remove();
  /* 3 identidad */
  var s3=ms('Identidad','Los perfiles que se usarán en tu anuncio.',0,1);
  var pf=h('div',{'class':'gx-f full'});pf.innerHTML='<label>* Página de Facebook <i class="pf-ib">i</i></label><div class="pf-psel">'+av+'<input class="gx-in" value="'+esc(m.pagina)+'" aria-label="Página de Facebook"><span aria-hidden="true">▾</span></div>';$('input',pf).addEventListener('input',function(){m.pagina=this.value;pv();});s3.appendChild(pf);
  s3.appendChild(h('div',{'class':'gx-f full'},'<label>Perfil de Instagram <i class="pf-ib">i</i></label><div class="pf-psel ro">'+av+'<span>'+esc(handle)+'</span><span aria-hidden="true">▾</span></div>'));
  s3.appendChild(h('div',{'class':'gx-f full'},'<label>Perfil de Threads <i class="pf-ib">i</i></label><div class="pf-psel ro">'+av+'<span>'+esc(handle)+'</span><span aria-hidden="true">▾</span></div>'));
  /* 4 configuración */
  var s4=ms('Configuración del anuncio','',0,1);s4.appendChild(selF('',[['crear','Crear anuncio'],['exist','Usar publicación existente'],['hub','Usar modelo de anuncio de Creative Hub']],m.conf,function(v){m.conf=v;render();},true));
  if(m.conf==='crear'){var s4b=h('div',{'class':'gx-f full'});s4b.innerHTML='<label>Formato</label>';s4b.appendChild(radios([['single','Una sola imagen o video','Una imagen o un video, o una presentación con varias imágenes'],['car','Secuencia','Dos o más imágenes o videos desplazables']],m.fmt,function(v){m.fmt=v;render();},true));s4.appendChild(s4b);}
  var mu=h('div',{'class':'gx-f full pf-mult'},'<hr><label class="pf-chk2"><input type="checkbox"'+(m.multi?' checked':'')+'><span><b>Anuncios multianunciante</b><small>Tu anuncio puede aparecer con otros en el mismo bloque de anuncios para promover su descubrimiento. El contenido del anuncio puede cambiar de tamaño o recortarse. <span class="pf-lnk">Información sobre los anuncios multianunciante</span></small></span></label>');$('input',mu).addEventListener('change',function(){m.multi=this.checked;});s4.appendChild(mu);
  /* 5 contenido */
  var F=ms('Contenido del anuncio','Selecciona y optimiza el texto, el contenido multimedia y las mejoras del anuncio.',0,1);
  if(m.conf==='exist'){F.appendChild(h('div',{'class':'gx-f full pf-post'},'<div class="pf-pth">'+demo(true,false)+'</div><div><span class="pf-pkind">'+IC.ig+' Publicación de Instagram</span><b>Habla inglés desde la primera clase…</b><small>17984512330456120 - 28 nov 2026</small></div>'));
    F.appendChild(h('div',{'class':'gx-f full pf-pbtns'},'<span class="pf-obtn">'+IC.post+' Cambiar publicación</span><span class="pf-obtn">+ Crear publicación</span>'));F.appendChild(h('div',{'class':'gx-f full'},'<span class="pf-lnk">Ingresar identificador de la publicación</span>'));}
  else{var up=h('div',{'class':'gx-f full'});up.innerHTML='<label>Contenido multimedia</label>';uploader(up,{compact:1,label:'Agregar imagen o video',hint:'Arrastra o elige · JPG, PNG, MP4 o MOV · solo en esta sesión'});F.appendChild(up);
    F.appendChild(mediaSelect('feed','Cuadrado o 4:5 (Feeds)'));F.appendChild(mediaSelect('story','Vertical 9:16 (Stories y Reels)'));}
  var pg=h('div',{'class':'pf-var full'},'<span class="pf-lab">Texto principal</span>'+(m.conf==='crear'?'<span class="pf-pg"><b>1</b> de '+m.vtx+'</span>':''));F.appendChild(pg);
  F.appendChild(field('',m.texto,125,function(v){m.texto=v;pv();},{area:true,full:true,soft:true,help:'Te recomendamos usar un máximo de 125 caracteres.'}));
  if(m.conf==='crear'){var ad=h('button',{type:'button','class':'pf-add full'},'+ Agregar opción de texto');ad.addEventListener('click',function(){if(m.vtx<5){m.vtx++;render();}});F.appendChild(ad);
    F.appendChild(field('Título',m.titulo,40,function(v){m.titulo=v;pv();},{soft:true,help:'Hasta 5 títulos breves de 255 caracteres; en el Feed de Facebook se ven unos 27.'}));
    F.appendChild(field('Descripción',m.descr,30,function(v){m.descr=v;pv();},{soft:true,help:'Solo aparece en algunas ubicaciones.'}));}
  var uf=field('URL del sitio web (obligatorio)',m.url,0,function(v){m.url=v;pv();},{full:true});$('input',uf).setAttribute('placeholder','Ingresa la URL que quieres promocionar');F.appendChild(uf);
  var ctaF=h('div',{'class':'gx-f full'});ctaF.innerHTML='<label>Llamada a la acción</label><select class="gx-in">'+META_CTA.map(function(x){return '<option'+(x===m.cta?' selected':'')+'>'+x+'</option>';}).join('')+'</select>';$('select',ctaF).addEventListener('change',function(){m.cta=this.value;pv();});F.appendChild(ctaF);
  var warn=h('div',{'class':'gx-f full'});F.appendChild(warn);
  /* 6 mejoras */
  var E=m.enh;var chip=function(k,t){return '<button type="button" class="pf-ech'+(E[k]?' on':'')+'" data-e="'+k+'" aria-pressed="'+!!E[k]+'"><i></i>'+esc(t)+'</button>';};
  var EN=[['fmt','Adaptar formato de varias imágenes'],['com','Comentarios relevantes'],['cta','Mejorar llamada a la acción'],['txt','Mejoras en el texto'],['dest','Mostrar lo más destacado']];var on=EN.filter(function(z){return E[z[0]];}).length;
  var s6=ms('Mejoras','',0,1);s6.appendChild(h('div',{'class':'gx-f full pf-enh'},'<b class="pf-eh">Orígenes de anuncios ('+(E.orig?1:0)+'/1) <i class="pf-ib">i</i></b><div class="pf-erow"><div class="pf-echs">'+chip('orig','Enlaces al sitio')+'</div><span class="pf-obtn">Editar</span></div><hr><b class="pf-eh">Mejoras de contenido Advantage+ ('+on+'/5) <i class="pf-ib">i</i></b><div class="pf-erow"><div class="pf-echs col">'+EN.map(function(z){return chip(z[0],z[1]);}).join('')+'</div><span class="pf-obtn">Revisar</span></div><small class="pf-eh2">Toca cada mejora para activarla o desactivarla.</small>'));
  $$('.pf-ech',s6).forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-e');E[k]=!E[k];render();});});
  /* 7 prueba de contenido */
  var s7=ms('Prueba de contenido','Compara hasta 7 versiones diferentes de tu contenido en una prueba que te permite garantizar la entrega de nuevos anuncios para conocer su rendimiento. <span class="pf-lnk">Información sobre las pruebas de contenido</span>',0,0,1);s7.appendChild(h('div',{'class':'gx-f full'},'<span class="pf-obtn">Configurar prueba</span>'));
  /* 8 seguimiento */
  var s8=ms('Seguimiento','Elige eventos de conversión para hacer un seguimiento. De forma predeterminada, se hará un seguimiento del conjunto de datos de conversión seleccionado de esta cuenta publicitaria.',0,1);
  var we=h('div',{'class':'gx-f full'},'<label class="pf-chk2"><input type="checkbox"'+(m.web?' checked':'')+'><span><b>Eventos del sitio web</b>'+(m.web?'<small>Píxel · Idiomas Austral · evento Lead</small>':'')+'</span></label>');$('input',we).addEventListener('change',function(){m.web=this.checked;render();});s8.appendChild(we);
  s8.appendChild(h('div',{'class':'gx-f full pf-erow'},'<b class="pf-eh">Eventos de la app <i class="pf-ib">i</i></b><span class="pf-obtn">Configurar</span>'));
  s8.appendChild(h('div',{'class':'gx-f full'},'<b class="pf-eh">Eventos offline <i class="pf-ib">i</i></b>'));
  var up2=h('div',{'class':'gx-f full pf-urlp'},'<label>Parámetros de URL <i class="pf-ib">i</i></label><input class="gx-in" placeholder="key1=value1&amp;key2=value2" value="'+esc(UTMX.meta.str)+'" aria-label="Parámetros de URL"><span class="pf-lnk">Crear un parámetro de URL</span>');s8.appendChild(up2);s8.appendChild(utmBox('meta',m.url));
  s8.appendChild(h('div',{'class':'gx-f full'},'<b class="pf-eh">Informes de terceros</b><p class="pf-pp" style="margin:4px 0 10px">Es posible que las compras de Meta no se incluyan en tus informes de Google. Conecta tu cuenta para medir las acciones de los anuncios que dirigen a las personas a tu sitio web o tienda. <span class="pf-lnk">Más información</span></p><span class="pf-obtn">Conectar</span>'));
  var R=sh.R;var plp=plState(S.ms);var TABS=[['fbfeed','Feed de Facebook'],['igfeed','Feed de Instagram'],['igst','Instagram Stories'],['fbst','Facebook Stories'],['igreels','Instagram Reels']].filter(function(t){return plp[PVMAP[t[0]]];});
  R.appendChild(h('div',{'class':'pf-rec'},'<span class="pf-reci">'+IC.net+'</span><span><b>Recomendaciones para campañas</b><small>Se aplicaron todas las opciones de configuración recomendadas.</small></span>'));
  var pvc=h('div',{'class':'pf-pvc'});R.appendChild(pvc);var FM=[['all','Todas las ubicaciones',IC.fall],['sq','Cuadrado',IC.fsq],['v','Vertical',IC.fv],['h','Horizontal',IC.fh]];
  pvc.innerHTML='<div class="pf-pvt"><span class="pf-pvtg"><button type="button" class="pf-tog2'+(S.pvOn!==false?' on':'')+'" aria-pressed="'+(S.pvOn!==false)+'" aria-label="Vista previa"><i></i></button><span>Vista previa</span></span><span class="pf-obtn sm">Revisar opciones predeterminadas <em>3</em></span><span class="pf-ibtn" aria-hidden="true">'+IC.exp+'</span><span class="pf-ibtn" aria-hidden="true">'+IC.shr+'<small>▾</small></span></div>'+
   '<div class="pf-pvf"><div class="pf-fmts" role="tablist" aria-label="Formato">'+FM.map(function(f){return '<button type="button" role="tab" data-f="'+f[0]+'" aria-selected="'+((S.pvFmt||'all')===f[0])+'" title="'+f[1]+'" aria-label="'+f[1]+'">'+f[2]+'</button>';}).join('')+'</div><span class="pf-wc" hidden><span class="pf-wi">!</span><em></em></span></div><div class="pf-pvb"></div>';
  $('.pf-tog2',pvc).addEventListener('click',function(){S.pvOn=S.pvOn===false;render();});
  $$('.pf-fmts button',pvc).forEach(function(bt){bt.addEventListener('click',function(){S.pvFmt=bt.getAttribute('data-f');render();});});
  R.appendChild(h('p',{'class':'pf-plnote'},'Ubicaciones elegidas en el conjunto: '+esc(plPlat(plp))+'. <a href="'+(window.cdSimMetaSet||'/simulador-meta-ads?nivel=conjunto')+'" class="pf-lnk" data-go-set>Cambiar</a>'));$('[data-go-set]',R).addEventListener('click',function(e){e.preventDefault();S.lv.meta='set';S.ms.acc_ubic=true;render();});
  var tg=h('label',{style:'display:flex;gap:8px;align-items:center;font-size:14px;margin:0 0 12px'},'<input type="checkbox"'+(S.safe?' checked':'')+' style="accent-color:#1E6B47"> Mostrar zona segura (Stories y Reels)');$('input',tg).addEventListener('change',function(){S.safe=this.checked;pv();});R.appendChild(tg);
  var lastW=[];
  function build(k){var feed=(S.sel.feed?pick('feed'):null)||pick('feed',function(z){return z.ratio==='4:5'||z.ratio==='1:1';})||pick('feed'),st=pick('story',function(z){return z.ratio==='9:16';})||pick('story');var name=m.pagina||'Tu página';var cta=m.cta==='Sin botón'?'':m.cta;
    var w=[];if(feed&&['4:5','1:1'].indexOf(feed.ratio)<0)w.push('El contenido del Feed es '+feed.ratio+': en Feed rinde mejor 4:5 o 1:1; Meta lo recortará o dejará bordes.');
    if(st&&st.ratio!=='9:16')w.push('El contenido de Stories y Reels es '+st.ratio+': sin una versión 9:16, «este anuncio no aparecerá en algunas ubicaciones» o se verá con bordes.');
    if(st&&st.type==='vid'&&st.dur>60)w.push('Ese video dura más de 60 s; en Stories se recomienda entre 1 s y 60 s.');
    if([...m.texto].length>125)w.push('Tu texto principal tiene '+[...m.texto].length+' caracteres: mira dónde se corta en cada ubicación.');
    warn.innerHTML=w.length?'<div class="gx-note warn">'+w.map(esc).join('<br>')+'</div>':'';lastW=w;
    DEMO.b=name;DEMO.t=m.titulo||'Tu título';DEMO.s=cta||'Más información';
    var av='<span class="sx-av"></span>',html='',dark=false;
    var stories='<div class="sx-strow">'+['Tu historia','Camila','Diego','Fran','Sofi'].map(function(n,i){return '<span><i'+(i?'':' class="me"')+'></i><small>'+n+'</small></span>';}).join('')+'</div>';
    var nav='<div class="sx-nav"><i></i><i></i><i></i><i></i><i></i></div>';
    var nextp='<div class="sx-next"><div class="hd"><span class="sx-av" style="background:#E4E0D5"></span><span><i class="gb" style="width:110px"></i><i class="gb" style="width:60px"></i></span></div><div class="im"></div></div>';
    if(k==='fbfeed'){html='<div class="sx-apptop"><b>Inicio</b><span><i></i><i></i></span></div>'+stories+'<div class="sx-feed"><div class="hd">'+av+'<div class="who"><b>'+esc(name)+'</b><span>Publicidad · 🌐</span></div></div><div class="tx">'+cut(m.texto,'fbfeed')+'</div><div class="sx-media" style="aspect-ratio:'+(feed&&feed.ratio==='1:1'?'1/1':'4/5')+'">'+mediaEl(feed)+'</div><div class="sx-bar"><div class="l"><small>'+esc(domain(m.url))+'</small><b>'+esc(m.titulo)+'</b>'+(m.descr?'<small style="text-transform:none">'+esc(m.descr)+'</small>':'')+'</div>'+(cta?'<span class="sx-cta">'+esc(cta)+'</span>':'')+'</div><div class="sx-react"><span>👍❤️ 128</span><span>14 comentarios · 6 veces compartido</span></div><div class="sx-acts2"><span>Me gusta</span><span>Comentar</span><span>Compartir</span></div></div>'+nextp+nav;}
    else if(k==='igfeed'){html='<div class="sx-apptop"><b>Inicio</b><span><i></i><i></i></span></div>'+stories+'<div class="sx-feed sx-ig"><div class="hd">'+av+'<div class="who"><b>'+esc(name.toLowerCase().replace(/\s+/g,''))+'</b><span>Publicidad</span></div></div><div class="sx-media" style="aspect-ratio:'+(feed&&feed.ratio==='1:1'?'1/1':'4/5')+'">'+mediaEl(feed)+'</div>'+(cta?'<div class="bar2"><span>'+esc(cta)+'</span><span>›</span></div>':'')+'<div class="sx-acts"><i></i><i></i><i></i></div><div class="tx" style="padding-bottom:4px"><b>342 Me gusta</b></div><div class="tx"><b>'+esc(name.toLowerCase().replace(/\s+/g,''))+'</b> '+cut(m.texto,'igfeed')+'</div></div>'+nextp+nav;}
    else{dark=true;var ov=k==='igreels';html='<div class="sx-full"><div class="sx-media">'+mediaEl(st,ov?'video vertical 9:16':'vertical 9:16')+'</div>'+(ov?'<div class="sx-ttop"><b>Reels</b></div>':'<div class="sx-prgs"><i class="d"></i><i class="a"></i><i></i></div>')+'<div class="top'+(ov?' rl':'')+'">'+av+'<div><b style="font-size:14px">'+esc(name)+'</b><br><span style="font-size:12px;opacity:.85">Publicidad</span></div></div>'+(ov?'<div class="rail"><i></i><i></i><i></i></div>':'')+'<div class="bot"><p>'+cut(m.texto,k)+'</p>'+(cta?'<span class="ctab">'+esc(cta)+'</span>':'')+'</div>'+safe()+'</div>';}
    return phone(html,dark,dark);}
  function pv(){var body=$('.pf-pvb',pvc);var f=S.pvFmt||'all';var MAP={sq:['fbfeed','igfeed'],v:['igst','fbst','igreels'],h:[]};
    var list=TABS.filter(function(t){return f==='all'||MAP[f].indexOf(t[0])>=0;});var cards=list.map(function(t){return '<div class="pf-pvcard"><span>'+esc(t[1])+'</span>'+build(t[0])+'</div>';}).join('');if(!list.length)build('fbfeed');
    body.innerHTML=S.pvOn===false?'<p class="pf-pvoff">Vista previa desactivada.</p>':(list.length?'<div class="pf-pvg">'+cards+'</div>':'<p class="pf-pvoff">'+(f==='h'?'Ninguna de las ubicaciones elegidas usa formato horizontal.':TABS.length?'No hay ubicaciones de este formato en el conjunto.':'No elegiste ubicaciones con vista previa en el conjunto.')+'</p>')+caption('Corte medido en la vista previa de Meta; varía según el ancho de la pantalla. '+DISC);
    var wc=$('.pf-wc',pvc);wc.hidden=!lastW.length;$('em',wc).textContent=lastW.length;wc.title=lastW.join(' ');}
  function safe(){if(!S.safe)return '';return '<div class="sx-safe-l" style="left:0;right:0;top:0;height:14%"></div><div class="sx-safe-l" style="left:0;right:0;bottom:0;height:35%"></div><div class="sx-safe-l" style="left:0;top:14%;bottom:35%;width:6%"></div><div class="sx-safe-l" style="right:0;top:14%;bottom:35%;width:6%"></div><div class="sx-safe" style="left:6%;right:6%;top:14%;bottom:35%"></div><span class="sx-tag" style="top:auto;bottom:36%;right:7%;background:#0B1512">Zona segura</span>';}
  pv();
  sh.L.appendChild(h('p',{'class':'gx-learn'},'Profundiza: <a href="https://www.condadodigital.cl/advantage-plus-meta">Advantage+ en Meta</a> · <a href="https://www.condadodigital.cl/biblioteca-de-anuncios">biblioteca de anuncios</a>.'));}

/* ======================= TIKTOK ======================= */
var TT_CTA=['Más información','Registrarse','Solicitar','Obtener presupuesto','Ponte en contacto con nosotros','Reservar','Descargar','Suscribirse','Me interesa','Comprar ahora','Hacer pedido','Ver ahora'];
/* ---------- piezas de interfaz estilo administrador de anuncios de TikTok ---------- */
var TKI={chev:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',
 dn:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
 up:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 15 6-6 6 6"/></svg>',
 q:'<i class="tk-q" aria-hidden="true">?</i>',
 clk:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 bulb:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/></svg>',
 ed:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 20h16M6 16l10-10 2 2-10 10H6z"/></svg>',
 rep:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
 img:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 16 5-5 4 4 3-3 6 6"/></svg>',
 fs:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
 var:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 6h10M4 12h8M4 18h12M18 4v6M15 7h6"/></svg>',
 ext:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/></svg>',
 ok:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>',
 ph:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 18.5h3"/></svg>',
 net:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 11 7.6-4M8.2 13l7.6 4"/></svg>',
 grid:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>',
 obj:'<svg width="40" height="40" viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="6" width="40" height="34" rx="6" fill="#12897F"/><circle cx="12" cy="12" r="1.8" fill="#fff"/><circle cx="17" cy="12" r="1.8" fill="#fff"/><circle cx="22" cy="12" r="1.8" fill="#fff"/><path d="m10 33 9-9 6 5 12-12" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
function tkF(label,inner,o){o=o||{};var f=h('div',{'class':'gx-f full tk-f'+(o.cls?' '+o.cls:'')});f.innerHTML=(label?'<p class="tk-l">'+label+'</p>':'')+(o.desc?'<p class="tk-d">'+o.desc+'</p>':'');if(typeof inner==='string')f.insertAdjacentHTML('beforeend',inner);else if(inner)f.appendChild(inner);return f;}
function tkSel(opts,cur,on,ph,dis){var w=h('div',{'class':'tk-selw'+(dis?' dis':'')});w.innerHTML='<select class="tk-sel"'+(dis?' disabled':'')+'>'+(ph!=null?'<option value="">'+esc(ph)+'</option>':'')+opts.map(function(o){var v=o.push?o[0]:o,t=o.push?o[1]:o;return '<option value="'+esc(v)+'"'+(v===cur?' selected':'')+'>'+esc(t)+'</option>';}).join('')+'</select>'+TKI.dn;$('select',w).addEventListener('change',function(){on(this.value);});return w;}
function tkSeg(opts,cur,on,multi){var d=h('div',{'class':'tk-seg'});opts.forEach(function(o){var sel=multi?cur.indexOf(o[0])>=0:o[0]===cur;var b=h('button',{type:'button','class':(sel?'on':'')+(o[2]?' dis':''),'aria-pressed':sel?'true':'false'},esc(o[1])+(sel&&multi?' '+TKI.ok:''));if(o[2])b.setAttribute('title',o[2]);else b.addEventListener('click',function(){on(o[0]);});d.appendChild(b);});return d;}
function tkRad(opts,cur,on){var d=h('div',{'class':'tk-rads'});opts.forEach(function(o){var sel=o[0]===cur;var b=h('button',{type:'button','class':'tk-rad'+(sel?' on':'')+(o[3]?' dis':''),'aria-pressed':sel?'true':'false'},'<i></i><span><b>'+esc(o[1])+'</b>'+(o[2]?'<small>'+o[2]+'</small>':'')+'</span>');if(!o[3])b.addEventListener('click',function(){on(o[0]);});d.appendChild(b);if(sel&&o[4]){var x=h('div',{'class':'tk-box'});o[4](x);d.appendChild(x);}});return d;}
function tkTog(label,on,set,desc,right){var f=h('div',{'class':'gx-f full tk-togr'});f.innerHTML='<div class="tk-togh"><button type="button" class="pf-tog'+(on?' on':'')+'" aria-pressed="'+on+'" aria-label="'+esc(label)+'"><i></i></button><b>'+esc(label)+'</b>'+(right||'')+'</div>'+(desc?'<p class="tk-d">'+desc+'</p>':'');$('.pf-tog',f).addEventListener('click',function(){set(!on);});return f;}
function tkChk(label,on,set,desc){var f=h('label',{'class':'gx-f full tk-chk'});f.innerHTML='<input type="checkbox"'+(on?' checked':'')+'><span><b>'+label+'</b>'+(desc?'<small>'+desc+'</small>':'')+'</span>';$('input',f).addEventListener('change',function(){set(this.checked);});return f;}
function tkInfo(txt,cls){return h('div',{'class':'gx-f full tk-info'+(cls?' '+cls:'')},'<span class="tk-ii">'+(cls==='tip'?TKI.bulb:'i')+'</span><div>'+txt+'</div>');}
function tkCard(sh,title,desc,right){var f=sh.sec(title,false,right||'');var s=f.parentNode;s.classList.add('tk-card');if(desc)s.insertBefore(h('p',{'class':'tk-cd'},desc),f);return f;}
function tkAcc(x,key,title,host,body){if(!x.acc)x.acc={};var open=x.acc[key]!==false;var d=h('div',{'class':'gx-f full tk-acc'+(open?' open':'')});d.innerHTML='<button type="button" class="tk-acch">'+(open?TKI.dn:TKI.chev)+'<span>'+esc(title)+'</span></button>';$('.tk-acch',d).addEventListener('click',function(){x.acc[key]=!open;render();});host.appendChild(d);if(open){var b=h('div',{'class':'gx-fields tk-accb'});d.appendChild(b);body(b);}}
function tkPhone(t,md){var txt=[...t.texto];var shown=txt.length>100?esc(txt.slice(0,100).join(''))+'<span style="opacity:.8"> … Ver más</span>':esc(t.texto);var nm=t.spark?'Idiomas Austral':t.nombre;var cta=(t.ctas&&t.ctas[0])||'Más información';
  DEMO.b=nm;DEMO.t=t.texto.replace(/[\u{1F300}-\u{1FAFF}]/gu,'').slice(0,60);DEMO.s=cta;
  return '<div class="sx-full sx-tt"><div class="sx-media">'+mediaEl(md,'video vertical 9:16')+'</div><div class="sx-ttabs"><span>Siguiendo</span><b>Para ti</b></div><div class="rail tt2"><span class="avr"></span><span><i></i><small>12,4 mil</small></span><span><i></i><small>318</small></span><span><i></i><small>810</small></span><span><i></i><small>Compartir</small></span></div><div class="bot"><span class="nm">'+esc([...nm].slice(0,20).join(''))+'</span><p>'+shown+'</p><span class="spon tk-adb">Anuncio</span><span class="ctab">'+esc(cta)+'</span></div><div class="sx-nav dk"><i></i><i></i><i class="plus"></i><i></i><i></i></div>'+(S.safe?'<div class="sx-safe-l" style="right:0;top:30%;bottom:22%;width:16%"></div><div class="sx-safe-l" style="left:0;right:0;bottom:0;height:22%"></div><div class="sx-safe-l" style="left:0;right:0;top:0;height:8%"></div><span class="sx-tag" style="top:auto;bottom:24%;right:18%">Zona aproximada · usa las plantillas oficiales</span>':'')+'</div>';}
function tiktokAd(){var t=S.t;if(t.ctas==null){t.ctas=['Más información'];t.spark=true;t.onlyAd=true;t.dest='web';t.music=true;t.auth=true;t.sp=[];t.prod='';}
  var sd=ttSide('ad');var sh=pfShell({plat:'tiktok',crumb:sd.crumb,side:sd.side,go:sd.go,
    tip:'Usa video vertical 9:16 desde 540 × 960 y deja el texto bajo 100 caracteres para que no lo tape el «Ver más».'});
  var c0=tkCard(sh,'',null);c0.parentNode.classList.add('tk-flat');c0.appendChild(tkTog('Usar Smart Creative para crear anuncios',!!t.smart,function(v){t.smart=v;render();},'Smart Creative genera variaciones de video combinando tus creatividades y recursos para optimizar tus grupos de anuncios de forma continua. <span class="pf-lnk">Más información</span>'));
  var c1=tkCard(sh,'Nombre del anuncio');c1.appendChild(field('',t.nombreAd||'ugc_testimonio_9x16_v1',512,function(v){t.nombreAd=v;},{full:true,help:'Solo para uso interno. Usa tu <a href="/armador-de-nomenclaturas">nomenclatura</a>.'}));c1.appendChild(h('div',{'class':'gx-f full'},'<span class="tk-plus">+ Añadir nombre del creativo</span>'));
  var F=tkCard(sh,'Detalles del anuncio');
  var md=pick('tt');var dur=md&&md.dur?'00:'+('0'+Math.round(md.dur)).slice(-2):'00:22';var dim=md&&md.w?md.w+'x'+md.h:'1080x1920';
  var lib=h('div',{'class':'gx-f full tk-f'});lib.innerHTML='<p class="tk-l">Desde tu biblioteca</p><div class="tk-lib"><div class="tk-th">'+(md?(md.type==='img'?'<img alt="" src="'+md.url+'">':'<video src="'+md.url+'" muted playsinline></video>'):mediaEl(null,'video vertical 9:16'))+'</div><div class="tk-lm"><p><b>'+esc(md?md.name:'clase_prueba_testimonio_9x16.mp4')+'</b><span>'+dur+' | '+dim+'</span></p><p class="tk-la"><span>'+TKI.ed+' Editar</span><button type="button" class="tk-rep">'+TKI.rep+' Reemplazar</button><span>'+TKI.img+' Miniatura</span></p></div></div>';
  F.appendChild(lib);
  var up=h('div',{'class':'gx-f full tk-up'});uploader(up,{compact:1,label:'+ Añadir video o imagen',hint:'Video 9:16 · MP4, MOV o WebM hasta 5 MB · solo en esta sesión'});F.appendChild(up);$('.tk-rep',lib).addEventListener('click',function(){$('input[type=file]',up).click();});if(S.media.length>1)F.appendChild(mediaSelect('tt','Video del anuncio'));
  F.appendChild(tkF('Identidad '+TKI.q,tkSel([['acc','Idiomas Austral · cuenta de TikTok'],['cus','Identidad personalizada']],t.spark?'acc':'cus',function(v){t.spark=v==='acc';render();})));
  if(t.spark)F.appendChild(tkChk('Mostrar solo como anuncio',t.onlyAd,function(v){t.onlyAd=v;},'Publica tus videos solo como anuncios y no en tu perfil de TikTok. Si lo desmarcas, también aparecen en tu perfil para que cualquiera los vea e interactúe.'));
  else{F.appendChild(field('Nombre visible',t.nombre,20,function(v){t.nombre=v;pv();},{full:true,help:'Debe coincidir con la marca o empresa del sitio.'}));F.appendChild(ro('Imagen de perfil','98 × 98 px · JPG o PNG · menos de 50 KB'));}
  F.appendChild(tkTog('Automatizar creatividad',!!t.autoCr,function(v){t.autoCr=v;render();},'','<span class="tk-btn2 dis">Personalizar</span>'));
  var tx=h('div',{'class':'gx-f full tk-f'});tx.innerHTML='<p class="tk-l">Texto '+TKI.q+'</p>';if(t.spark)tx.appendChild(tkInfo('Si editas el texto, se actualiza en TikTok. Los datos de interacción del video original (comentarios, me gusta, compartidos) se mantienen.'));
  tx.appendChild(field('',t.texto,100,function(v){t.texto=v;pv();},{area:true,full:true}));F.appendChild(tx);
  F.appendChild(h('div',{'class':'gx-f full tk-hr'}));
  var ct=tkF('Llamada a la acción '+TKI.q,null,{desc:'Es el texto del botón principal de tu anuncio: al tocarlo, lleva a las personas a tu destino. Conviene tener varias para que TikTok muestre la que mejor funcione con cada persona.'});
  var tg=h('div',{'class':'tk-tags'});t.ctas.forEach(function(x){var b=h('span',{'class':'tk-tag'},esc(x)+' <button type="button" aria-label="Quitar '+esc(x)+'">×</button>');$('button',b).addEventListener('click',function(){if(t.ctas.length>1){t.ctas=t.ctas.filter(function(z){return z!==x;});render();}});tg.appendChild(b);});
  var rest=TT_CTA.filter(function(x){return t.ctas.indexOf(x)<0;});var add=h('select',{'class':'tk-tadd','aria-label':'Agregar llamada a la acción'},'<option value=""></option>'+rest.map(function(x){return '<option>'+esc(x)+'</option>';}).join(''));add.addEventListener('change',function(){if(this.value){t.ctas.push(this.value);render();}});tg.appendChild(add);tg.insertAdjacentHTML('beforeend',TKI.dn);ct.appendChild(tg);F.appendChild(ct);
  var pr=tkF('Añadir información del producto <span class="tk-opt">· Opcional</span>',null,{desc:'Se usa en distintas variaciones del anuncio para personalizar la entrega y mejorar el rendimiento. <span class="pf-lnk">Ver ejemplo</span>'});
  var pb=h('div',{'class':'tk-gbox'});pb.innerHTML='<div class="tk-row"><p class="tk-l">Nombre del producto o la marca '+TKI.q+'</p><span class="pf-lnk">Ver variaciones del anuncio</span></div><input class="gx-in tk-in" placeholder="Escribe un título" value="'+esc(t.prod)+'"><p class="tk-l">Imagen del producto '+TKI.q+'</p><span class="tk-addimg">+</span><p class="tk-l">Puntos de venta</p><div class="tk-spin"><input class="gx-in tk-in" maxlength="25" placeholder="Presiona Enter para agregar cada uno"><span class="tk-cnt">0/25</span><button type="button">Confirmar</button></div><div class="tk-tags">'+t.sp.map(function(x){return '<span class="tk-tag">'+esc(x)+'</span>';}).join('')+'</div><p class="tk-sug">Sugerencias: <span>+ Primera clase gratis</span>, <span>+ Grupos de 6 personas</span>, <span>+ Profesores nativos</span></p>';
  var pIn=$$('input',pb);pIn[0].addEventListener('change',function(){t.prod=this.value;});var spI=pIn[1],spC=$('.tk-cnt',pb);spI.addEventListener('input',function(){spC.textContent=[...spI.value].length+'/25';});
  function addSp(v){v=(v||'').trim();if(v&&t.sp.length<5&&t.sp.indexOf(v)<0){t.sp.push(v);render();}}
  spI.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();addSp(spI.value);}});$('.tk-spin button',pb).addEventListener('click',function(){addSp(spI.value);});$$('.tk-sug span',pb).forEach(function(s){s.addEventListener('click',function(){addSp(s.textContent.replace('+','').trim());});});
  pr.appendChild(pb);F.appendChild(pr);F.appendChild(h('div',{'class':'gx-f full'},'<span class="pf-lnk tk-adv">Configuración avanzada '+TKI.dn+'</span>'));F.appendChild(h('div',{'class':'gx-f full tk-hr'}));
  var de=h('div',{'class':'gx-f full tk-f'});de.innerHTML='<p class="tk-h">Destino</p><div class="tk-dest"><button type="button" data-d="web" class="'+(t.dest==='web'?'on':'')+'"><small>Sitio web</small><b>URL</b></button><button type="button" data-d="ip" class="'+(t.dest==='ip'?'on':'')+'"><small>Página instantánea de TikTok '+TKI.q+'</small><span>Lleva a las personas a una página personalizada e interactiva dentro de TikTok.</span></button></div>';
  $$('.tk-dest button',de).forEach(function(b){b.addEventListener('click',function(){t.dest=b.getAttribute('data-d');render();});});F.appendChild(de);
  if(t.dest==='web'){var ps=UTMX.tiktok.str.split('&');var du=h('div',{'class':'gx-f full tk-f'});
    du.innerHTML='<p class="tk-l">URL de destino '+TKI.q+'</p><p class="tk-d">Al usar esta URL aceptas que TikTok pueda revisar el contenido de la página para ayudarte a crear y mejorar tus anuncios y darte recomendaciones, según sus condiciones comerciales.</p><div class="tk-url"><input class="tk-urlin" value="'+esc(t.url.split('?')[0])+'" aria-label="URL de destino"><span class="tk-q2">?</span>'+ps.map(function(p){return '<span class="tk-par">&amp;'+esc(p)+'</span>';}).join('')+'</div><p class="tk-okp">'+TKI.ok+' Parámetros sugeridos añadidos</p><div class="tk-btns"><span class="tk-btn2">'+TKI.ed+' Crear parámetros de URL</span><span class="tk-btn2">'+TKI.ext+' Vista previa</span></div><p class="tk-l" style="margin-top:18px">Parámetros de URL añadidos</p><p class="tk-v">'+ps.length+' parámetros UTM</p>';
    $('.tk-urlin',du).addEventListener('change',function(){t.url=this.value;render();});F.appendChild(du);F.appendChild(utmBox('tiktok',t.url));}
  else F.appendChild(tkInfo('Crea la página en el editor de páginas instantáneas: se abre dentro de TikTok y carga más rápido que un sitio. Para medir, revisa los eventos de la página en el administrador.'));
  F.appendChild(tkTog('Aviso legal',!!t.disc,function(v){t.disc=v;render();},''));F.appendChild(h('div',{'class':'gx-f full tk-hr'}));
  F.appendChild(tkChk('Este anuncio contiene contenido generado por IA',!!t.ai,function(v){t.ai=v;},'Las políticas de publicidad exigen etiquetar el contenido generado con IA. Al marcar esta casilla confirmas que cumple sus pautas. No se puede cambiar después de enviar el anuncio. <span class="pf-lnk">Más información</span>'));
  F.appendChild(tkChk('',t.music,function(v){t.music=v;},'Al marcar esta casilla confirmas que tienes derecho a usar con fines comerciales la música de este anuncio.'));
  F.appendChild(tkChk('',t.auth,function(v){t.auth=v;},'Al marcar esta casilla autorizas que el anuncio y las métricas de la campaña se muestren en plataformas de TikTok o afiliadas. <span class="pf-lnk">Retirar autorización</span>'));
  var warn=h('div',{'class':'gx-f full'});F.insertBefore(warn,F.firstChild);
  var tr=tkCard(sh,'Seguimiento <span class="tk-opt">(opcional)</span>');tr.parentNode.classList.add('tk-wide');var th=tr.parentNode.querySelector('h4');th.innerHTML='Seguimiento <span class="tk-opt">(opcional)</span>';
  tr.appendChild(tkF('Seguimiento de eventos de TikTok','<p class="tk-v2">Eventos de la app: -</p><p class="tk-v2">Eventos offline: -</p>'));
  tr.appendChild(tkF('Configuración de seguimiento de terceros','<div class="tk-gbox"><p class="tk-l">URL de seguimiento de impresiones</p><input class="gx-in tk-in" placeholder="https://"><p class="tk-l">URL de seguimiento de clics</p><input class="gx-in tk-in" placeholder="https://"></div>'));
  var R=sh.R;R.classList.add('tk-pv');R.appendChild(h('div',{'class':'tk-pvh'},'<span class="tk-app">'+TKI.ph+'</span><span class="tk-fs">'+TKI.fs+'</span>'));
  var bar=h('div',{'class':'tk-pvb'});bar.appendChild(tkSel([['feed','En el feed'],['search','Resultados de búsqueda']],t.pvPl||'feed',function(v){t.pvPl=v;pv();}));bar.insertAdjacentHTML('beforeend','<span class="tk-btn2">'+TKI.var+' Variaciones</span>');R.appendChild(bar);
  var tg2=h('label',{'class':'tk-safe'},'<input type="checkbox"'+(S.safe?' checked':'')+'> Mostrar zona de interfaz aproximada');$('input',tg2).addEventListener('change',function(){S.safe=this.checked;pv();});R.appendChild(tg2);
  var box=h('div',{});R.appendChild(box);
  function pv(){var md=pick('tt');var w=[];
    if(md&&md.ratio!=='9:16')w.push('Tu contenido es '+md.ratio+'. TikTok admite 16:9 y 1:1, pero el 9:16 ocupa toda la pantalla y es lo recomendado.');
    if(md&&md.w&&md.ratio==='9:16'&&(md.w<540||md.h<960))w.push('La resolución es '+md.w+' × '+md.h+': el mínimo para 9:16 es 540 × 960.');
    if(!t.spark&&/(#|@|https?:\/\/|www\.)/i.test(t.texto))w.push('Tu texto tiene #, @ o un enlace: con identidad personalizada no se admiten.');
    if([...t.texto].length>100)w.push('El texto pasa de 100 caracteres: el «Ver más» puede tapar el final.');
    if(!t.spark&&[...t.nombre].length>20)w.push('El nombre visible pasa de 20 caracteres.');
    warn.innerHTML=w.length?'<div class="gx-note warn">'+w.map(esc).join('<br>')+'</div>':'';
    box.innerHTML=phone(tkPhone(t,md),true,true)+caption((t.pvPl==='search'?'Vista aproximada: en resultados de búsqueda el anuncio aparece entre los videos que coinciden con la búsqueda. ':'')+'La vista previa de TikTok tampoco es específica de cada dispositivo. '+DISC);}
  pv();sh.L.appendChild(h('p',{'class':'gx-learn'},'Profundiza: <a href="https://www.condadodigital.cl/tiktok-ads-para-pymes">TikTok Ads para pymes</a>.'));}

/* ---------- niveles: campaña y conjunto ---------- */
var LVO=['camp','set','ad'];
function lvSt(k,cur){return k===cur?'on':LVO.indexOf(k)<LVO.indexOf(cur)?'done':'';}
var META_OBJ=[['awareness','Reconocimiento','Mostrar tus anuncios a la mayor cantidad de personas'],['traffic','Tráfico','Enviar personas a tu sitio o app'],['engage','Interacción','Más mensajes, reproducciones o interacciones'],['leads','Clientes potenciales','Conseguir datos de personas interesadas'],['app','Promoción de la app','Que instalen o usen tu app'],['sales','Ventas','Encontrar personas con probabilidad de comprar']];
var META_OBJN={};META_OBJ.forEach(function(o){META_OBJN[o[0]]=o[1];});
var SEG=[['general','General: sin segmentar (general)'],['intereses','Intereses (intereses)'],['remarketing','Remarketing (remarketing)'],['lookalike','Similares (lookalike)'],['clientes','Lista de clientes (clientes)']];
var SEGD={general:['abierto',85,'amplio','9.800.000 – 11.500.000'],intereses:['idiomas',48,'definido','1.300.000 – 1.500.000'],remarketing:['web-30d',14,'muy específico','12.000 – 14.100'],lookalike:['compradores-1pct',58,'definido','140.000 – 165.000'],clientes:['base-clientes',20,'muy específico','3.500 – 4.100']};
function segBox(sx,host){var d={general:null,intereses:['Segmentación detallada',['Aprendizaje de idiomas','Inglés como segundo idioma']],remarketing:['Públicos personalizados',['Visitantes del sitio · últimos 30 días']],lookalike:['Públicos similares',['Similar a compradores · 1 % · Chile']],clientes:['Públicos personalizados',['Lista de clientes · correos']]}[sx.seg];
  if(d)host.appendChild(chips(d[0],d[1],true));else host.appendChild(h('div',{'class':'gx-f full'},'<div class="pf-ro"><span>Sin segmentar: la plataforma busca a las personas con más probabilidad de convertir.</span></div>'));
  if(sx.seg!=='remarketing'&&sx.seg!=='clientes')host.appendChild(chips('Excluir',['Personas que ya enviaron el formulario'],true));}
function segName(sx){var g={todos:'hm',h:'h',m:'m'}[sx.gen]||'hm';return [sx.seg,SEGD[sx.seg][0],g,sx.emin+'-'+sx.emax,sx.ubic==='auto'?'auto':'manual'].join('_');}
function nameHint(host,sugg,cur,apply){if(sugg===cur)return;var d=h('div',{'class':'gx-f full pf-nh'},'<span>Según tu nomenclatura: <code>'+esc(sugg)+'</code></span>');var b=h('button',{type:'button','class':'pf-add'},'Usar este nombre');b.addEventListener('click',apply);d.appendChild(b);host.appendChild(d);}
function estBox(budget,cpl,on,unit){var n=cpl>0?budget/cpl:0;var b=h('div',{'class':'pf-est'});b.innerHTML='<p class="pf-et">Resultados diarios estimados</p><div class="gx-f"><label>Costo por lead que esperas (tu dato)</label><input class="gx-in" inputmode="decimal" value="'+esc(cpl.toLocaleString('es-CL'))+'"></div><div class="pf-en"><b>≈ '+(n>=10?Math.round(n):n.toLocaleString('es-CL',{maximumFractionDigits:1}))+'</b><span>'+unit+' al día con '+clpS(budget)+' diarios</span></div><p class="pf-ex">Cuenta propia: presupuesto ÷ costo por lead. No es una estimación de la plataforma.</p>';$('input',b).addEventListener('change',function(){on(numS(this.value));});return b;}

/* ---------- ubicaciones de Meta ---------- */
var PLG=[
 ['feeds','Feeds',[['fbf','Feed de Facebook',1],['fbpf','Feed del perfil de Facebook',1],['igf','Feed de Instagram',1],['igpf','Feed del perfil de Instagram',1],['mkt','Facebook Marketplace',1],['rc','Columna derecha de Facebook',1],['igx','Inicio de la sección «Explorar» de Instagram',1],['fbx','Sección «Explorar negocios» de Facebook',0],['thf','Feed de Threads',1],['fbn','Notificaciones de Facebook',1]],'Recomendamos usar imágenes con formato <b>cuadrado (1:1)</b> y videos con formato <b>vertical (4:5)</b>.'],
 ['stories','Stories, estados, Reels',[['igs','Instagram Stories',1],['fbs','Facebook Stories',1],['igr','Instagram Reels',1],['fbr','Facebook Reels',1],['was','Estados de WhatsApp',0]],'Recomendamos usar imágenes o videos con formato <b>vertical en pantalla completa (9:16)</b>.'],
 ['instream','Anuncios instream para reels',[['fbri','Reels instream de Facebook',1],['fbra','Anuncios en Facebook Reels',1]],'Recomendamos usar videos con formato <b>vertical (9:16)</b>.'],
 ['search','Resultados de búsqueda',[['fbsr','Resultados de búsqueda de Facebook',1],['igsr','Resultados de búsqueda de Instagram',1]],'Tu anuncio aparece junto a los resultados cuando las personas buscan en Facebook o Instagram.'],
 ['msg','Mensajes de marketing',[['wam','Mensajes de marketing en WhatsApp',0]],'Mensajes que llegan por WhatsApp a personas que aceptaron recibir mensajes de tu empresa.'],
 ['apps','Apps y sitios web',[['ann','Nativo, banner e intersticial de Audience Network',1],['anv','Videos con premio de Audience Network',1]],'Para las ubicaciones nativas, de banner, intersticiales y videos con premio: recomendamos usar imágenes o videos con formato <b>vertical en pantalla completa (9:16)</b>.<br><br>Para los videos instream: recomendamos usar imágenes o videos con formato <b>horizontal en pantalla completa (16:9)</b>.']];
var PLDEF={};PLG.forEach(function(g){g[2].forEach(function(s){PLDEF[s[0]]=!!s[2];});});
function plState(x){if(!x.pl)x.pl=JSON.parse(JSON.stringify(PLDEF));return x.pl;}
function plAuto(x){var p=plState(x);return Object.keys(PLDEF).every(function(k){return p[k]===PLDEF[k];});}
function plPlat(p){var o=[];if(['fbf','fbpf','mkt','rc','fbx','fbn','fbs','fbr','fbri','fbra','fbsr'].some(function(k){return p[k];}))o.push('Facebook');if(['igf','igpf','igx','igs','igr','igsr'].some(function(k){return p[k];}))o.push('Instagram');if(p.ann||p.anv)o.push('Audience Network');if(p.thf)o.push('Threads');if(p.was||p.wam)o.push('WhatsApp');return o.length?(o.length>1?o.slice(0,-1).join(', ')+' y '+o[o.length-1]:o[0]):'Ninguna';}
function plMini(k){var cr=demo(['stories','instream','apps'].indexOf(k)>=0,false);var top='<div class="pm-top"><span class="pm-av"></span><span><b>'+esc(S.m.pagina||'Tu página')+'</b><small>Publicidad</small></span></div>';
  if(k==='feeds')return '<div class="pm pm-feed"><div class="pm-bar"><i></i><span>Buscar</span><i></i></div>'+top+'<div class="pm-cr sq">'+cr+'</div><div class="pm-lk"><small>'+esc(domain(S.m.url))+'</small><b>'+esc(S.m.titulo)+'</b></div><div class="pm-acts"><span>Me gusta</span><span>Comentar</span><span>Compartir</span></div></div>';
  if(k==='stories')return '<div class="pm pm-full"><div class="pm-cr">'+cr+'</div><div class="pm-prg"><i></i><i></i></div>'+top+'<span class="pm-cta">'+esc(S.m.cta||'Más información')+'</span></div>';
  if(k==='instream')return '<div class="pm pm-full"><div class="pm-cr">'+cr+'</div><span class="pm-tag">Anuncio · 0:05</span>'+top+'<span class="pm-cta">'+esc(S.m.cta||'Más información')+'</span></div>';
  if(k==='search')return '<div class="pm pm-srch"><div class="pm-bar"><span>clases de inglés</span></div><div class="pm-res"><i></i><span><b></b><small></small></span></div><div class="pm-ad">'+top+'<div class="pm-cr sq">'+cr+'</div></div><div class="pm-res"><i></i><span><b></b><small></small></span></div></div>';
  if(k==='msg')return '<div class="pm pm-wa"><div class="pm-wah"><span class="pm-av"></span><b>'+esc(S.m.pagina||'Tu empresa')+'</b></div><div class="pm-bub"><div class="pm-cr sq">'+cr+'</div><p>'+esc(S.m.titulo)+'</p><span>'+esc(S.m.cta||'Más información')+'</span></div></div>';
  return '<div class="pm pm-app">'+top+'<div class="pm-cr">'+cr+'</div><span class="pm-btn">'+esc(S.m.cta||'Más información')+'</span></div>';}
function metaPlacements(sh,x){var p=plState(x);var auto=plAuto(x);if(!x.plOpen)x.plOpen='feeds';
  var f=sh.sec('Ubicaciones',false,'<span class="pf-advb'+(auto?'':' off')+'">'+IC.spk+' Advantage+ '+(auto?'activado':'desactivado')+'</span>');var se=f.parentNode;se.classList.add('pf-plsec');$('h4',se).insertAdjacentHTML('afterbegin','<span class="pf-okc">'+IC.ok+'</span>');
  se.insertBefore(h('p',{'class':'pf-sub2'},(auto?'Mostraremos los anuncios automáticamente en los lugares donde es probable que generen una respuesta de las personas.':'Elegiste manualmente dónde se muestran tus anuncios. Mientras más ubicaciones dejes, más oportunidades tiene Meta de encontrar resultados baratos.')+' <span class="pf-lnk">Información sobre las ubicaciones</span>'),f);
  var acc=function(key,title,inf,body){var open=x['acc_'+key]!==false;var d=h('div',{'class':'gx-f full pf-acc'+(open?' open':'')});d.innerHTML='<button type="button" class="pf-acch"><span><b>'+esc(title)+(inf?' <i class="pf-ib">i</i>':'')+'</b></span><i aria-hidden="true">'+(open?'⌃':'⌄')+'</i></button>'+(open?'<div class="pf-accb"></div>':'');$('.pf-acch',d).addEventListener('click',function(){x['acc_'+key]=!open;render();});if(open)body($('.pf-accb',d));return d;};
  f.appendChild(acc('reglas','Reglas de valor de ubicación',1,function(b){b.innerHTML='<p class="pf-pp">Ajusta las pujas para priorizar las ubicaciones más importantes para tu negocio. <span class="pf-lnk">Información sobre las reglas de valor</span></p><span class="pf-obtn">⊕ Crear un conjunto de reglas</span>';}));
  f.appendChild(h('div',{'class':'gx-f full pf-arows'},'<div class="pf-arow"><b>Controles de la cuenta <i class="pf-ib">i</i></b><span>Ubicaciones excluidas: Ninguna</span></div>'));
  var more=x.plMore!==false;var mo=h('div',{'class':'gx-f full pf-more'},'<hr><button type="button" class="pf-lnkb">'+(more?'Ocultar opciones de configuración ▲':'Mostrar más opciones ▼')+'</button>');$('button',mo).addEventListener('click',function(){x.plMore=!more;render();});f.appendChild(mo);
  if(!more)return;
  f.appendChild(h('div',{'class':'gx-f full pf-arows'},'<div class="pf-arow"><b>Dispositivos y sistemas operativos</b><span>Todo</span></div><div class="pf-arow"><b>Plataformas</b><span>'+esc(plPlat(p))+'</span></div>'));
  f.appendChild(acc('ubic','Ubicaciones',0,function(b){var g=PLG.filter(function(z){return z[0]===x.plOpen;})[0]||PLG[0];
    var L=h('div',{'class':'pf-pll'});PLG.forEach(function(gr){var n=gr[2].filter(function(s){return p[s[0]];}).length,all=n===gr[2].length,some=n>0&&!all,open=gr[0]===x.plOpen;
      var row=h('div',{'class':'pf-plg'+(open?' open':'')});row.innerHTML='<div class="pf-plh"><button type="button" class="pf-cb'+(n>0?' on':'')+'" aria-label="'+esc(gr[1])+'" aria-pressed="'+(n>0)+'"></button><button type="button" class="pf-plt">'+esc(gr[1])+' <i class="pf-ib">i</i><span aria-hidden="true">'+(open?'⌃':'⌄')+'</span></button></div>'+(open?'<div class="pf-pls">'+gr[2].map(function(s){return '<label class="pf-sub"><button type="button" class="pf-cb'+(p[s[0]]?' on':'')+'" data-k="'+s[0]+'" aria-pressed="'+!!p[s[0]]+'" aria-label="'+esc(s[1])+'"></button><span>'+esc(s[1])+'</span></label>';}).join('')+'</div>':'');
      $('.pf-plh .pf-cb',row).addEventListener('click',function(){var to=n===0;gr[2].forEach(function(s){p[s[0]]=to;});x.plOpen=gr[0];x.ubic=plAuto(x)?'auto':'man';render();});
      $('.pf-plt',row).addEventListener('click',function(){x.plOpen=open?'':gr[0];render();});
      $$('.pf-pls .pf-cb',row).forEach(function(cb){cb.addEventListener('click',function(){var k=cb.getAttribute('data-k');p[k]=!p[k];x.ubic=plAuto(x)?'auto':'man';render();});});
      L.appendChild(row);});
    var Rr=h('div',{'class':'pf-plr'},'<div class="pf-plph">'+plMini(g[0])+'</div><hr><b>'+esc(g[1])+'</b><p>'+g[3]+'</p>');
    var w=h('div',{'class':'pf-plw'});w.appendChild(L);w.appendChild(Rr);b.appendChild(w);}));
  f.appendChild(h('div',{'class':'gx-f full pf-arows'},'<div class="pf-arow"><b>Anuncios omisibles</b><span>Incluidos</span></div>'));}
var PVMAP={fbfeed:'fbf',igfeed:'igf',igst:'igs',fbst:'fbs',igreels:'igr'};
function metaEd(){var L=S.lv.meta;if(L==='camp')return metaCamp();if(L==='set')return metaSet();return metaAd();}
function metaSide(cur){var on=META_OBJN[S.mc.obj];return {crumb:['Nueva campaña de '+on,'Nuevo conjunto de anuncios de '+on,'Nuevo anuncio de '+on],
  side:[['Nueva campaña de '+on,lvSt('camp',cur),0,1,'camp','Campaña'],['Nuevo conjunto de anuncios…',lvSt('set',cur),1,1,'set','Conjunto de anuncios'],['Nuevo anuncio de '+on,lvSt('ad',cur),2,1,'ad','Anuncio']],
  go:function(k){S.lv.meta=k;render();},next:cur==='ad'?null:function(){S.lv.meta=LVO[LVO.indexOf(cur)+1];render();window.scrollTo({top:$('#sx-app').getBoundingClientRect().top+window.scrollY-90});}};}
function metaCamp(){var c=S.mc,m=S.m;var sd=metaSide('camp');
  var sh=pfShell({plat:'meta',crumbOn:0,paneT:'Vista general',stack:1,crumb:sd.crumb,side:sd.side,go:sd.go,next:sd.next,tip:'El objetivo le dice a Meta qué buscar. Si quieres formularios o cotizaciones, elige Clientes potenciales: con Tráfico te trae clics, no contactos.'});
  var s1=sh.sec('Nombre de la campaña',false);s1.appendChild(field('',c.nombre,0,function(v){c.nombre=v;},{full:true,help:'Usa tu nomenclatura. Ármala en el <a href="/armador-de-nomenclaturas">Armador de nomenclaturas</a>.'}));
  var s2=sh.sec('Categorías especiales de anuncios','Declara si tus anuncios tratan de crédito, empleo, vivienda o temas sociales, elecciones o política.');s2.appendChild(selF('Categorías',['Ninguna','Crédito','Empleo','Vivienda','Temas sociales, elecciones o política'],c.cat,function(v){c.cat=v;render();},true,c.cat!=='Ninguna'?'Con una categoría especial se limitan algunas opciones de segmentación del conjunto.':''));
  var s3=sh.sec('Detalles de la campaña');s3.appendChild(ro('Tipo de compra','Subasta'));
  var ob=h('div',{'class':'gx-f full'});ob.innerHTML='<label>Elige un objetivo de la campaña</label>';ob.appendChild(radios(META_OBJ,c.obj,function(v){c.obj=v;render();},true));s3.appendChild(ob);
  var s4=sh.sec('Prueba A/B');s4.appendChild(tog('Crear prueba A/B',c.ab,function(v){c.ab=v;render();},'Compara dos versiones de la campaña con el mismo presupuesto para saber cuál rinde más.'));
  var s5=sh.sec('Presupuesto');s5.appendChild(tog('Presupuesto de la campaña Advantage+',c.cbo,function(v){c.cbo=v;render();},'Meta reparte el presupuesto entre tus conjuntos según dónde rinde más.'));
  if(c.cbo){s5.appendChild(selF('Presupuesto',['Presupuesto diario','Presupuesto total'],c.ptipo,function(v){c.ptipo=v;}));s5.appendChild(field('Monto (CLP)',c.pres,0,function(v){c.pres=v;},{}));s5.appendChild(selF('Estrategia de puja',['Volumen más alto','Costo por resultado objetivo','Límite de puja'],c.puja,function(v){c.puja=v;},true,'Volumen más alto: Meta busca el máximo de resultados con tu presupuesto.'));}
  else s5.appendChild(h('div',{'class':'gx-f full'},'<div class="pf-ro"><span>El presupuesto se define en cada conjunto de anuncios.</span></div>'));
  var R=sh.R;R.appendChild(h('div',{'class':'pf-pt'},'<b>Resumen de la campaña</b><small>Así queda la estructura con tus nombres</small>'));
  R.appendChild(h('div',{},treeCard([['camp','Campaña',c.nombre],['set','Conjunto de anuncios',S.ms.nombre],['ad','Anuncio',m.nombreAd||'video_precio_9x16_v1']],'camp')));
  R.appendChild(h('div',{'class':'pf-card'},'<b>'+(c.cbo?'Presupuesto en la campaña':'Presupuesto en cada conjunto')+'</b><p>'+(c.cbo?'Pones '+clpS(numS(c.pres))+' '+(c.ptipo==='Presupuesto total'?'en total':'al día')+' y Meta los mueve entre conjuntos. Ideal cuando tus conjuntos tienen públicos de tamaño parecido.':'Controlas cuánto va a cada público. Útil para pruebas, cuando quieres que cada conjunto gaste lo mismo.')+'</p></div>'));
  R.appendChild(h('div',{'class':'pf-card'},'<b>Objetivo: '+esc(META_OBJN[c.obj])+'</b><p>'+esc(META_OBJ.filter(function(o){return o[0]===c.obj;})[0][2])+'.</p></div>'));
  R.appendChild(h('p',{'class':'sx-caption'},DISC));}
function metaSet(){var x=S.ms,c=S.mc;var sd=metaSide('set');
  var sh=pfShell({plat:'meta',crumbOn:1,paneT:'Vista general',stack:1,crumb:sd.crumb,side:sd.side,go:sd.go,next:sd.next,tip:'Aquí defines a quién le muestras el anuncio y dónde. Un público muy chico se agota rápido; uno muy amplio necesita buenos anuncios para encontrar a los correctos.'});
  var s1=sh.sec('Nombre del conjunto de anuncios',false);s1.appendChild(field('',x.nombre,0,function(v){x.nombre=v;},{full:true}));nameHint(s1,segName(x),x.nombre,function(){x.nombre=segName(x);render();});
  var s2=sh.sec('Conversión');var cv=h('div',{'class':'gx-f full'});cv.innerHTML='<label>Ubicación de la conversión</label>';cv.appendChild(radios([['web','Sitio web','Envía a tu página con formulario'],['form','Formularios instantáneos','El formulario se abre dentro de Facebook o Instagram'],['msg','Messenger'],['wa','WhatsApp'],['call','Llamadas']],x.conv,function(v){x.conv=v;render();},true));s2.appendChild(cv);
  s2.appendChild(ro('Meta de rendimiento',x.conv==='form'?'Maximizar el número de clientes potenciales':'Maximizar el número de conversiones'));
  if(x.conv==='web'){s2.appendChild(ro('Conjunto de datos','Píxel · Idiomas Austral'));s2.appendChild(ro('Evento de conversión','Lead'));}
  function swSec(title,txt,link,key){var on=!!x[key];var f=sh.sec(title,false,'<span class="pf-tgl">'+(on?'Activado':'Desactivado')+'<button type="button" class="pf-tog'+(on?' on':'')+'" aria-pressed="'+on+'" aria-label="'+esc(title)+'"><i></i></button></span>');var sec=f.parentNode;sec.classList.add('pf-swsec');$('.pf-tog',sec).addEventListener('click',function(){x[key]=!x[key];render();});sec.insertBefore(h('p',{'class':'pf-sub2'},esc(txt)+(link?'<br><span class="pf-lnk">'+esc(link)+'</span>':'')),f);f.remove();}
  swSec('Contenido dinámico','Crearemos automáticamente combinaciones de tu contenido multimedia y textos a las que creemos que es más probable que responda tu público.','Información sobre el contenido dinámico','dyn');
  swSec('Anuncio con video en vivo','Usa la configuración sugerida para los anuncios con video en vivo. Se ajustarán el presupuesto y el calendario para mejorar la entrega de tus anuncios y aumentar la interacción.','','live');
  var s3=sh.sec('Presupuesto y calendario',false);var sp=s3.parentNode;sp.classList.add('pf-budget');$('h4',sp).insertAdjacentHTML('afterbegin','<span class="pf-okc">'+IC.ok+'</span>');
  if(c.cbo){s3.appendChild(h('div',{'class':'gx-f full'},'<div class="pf-ro"><span>Usando el presupuesto Advantage+ de la campaña: '+clpS(numS(c.pres))+' diarios.</span></div>'));}
  else{var bud=numS(x.pres),tot=x.ptipo==='Presupuesto total';var bf=h('div',{'class':'gx-f full'});
    bf.innerHTML='<label>Estrategia de presupuesto '+IC.i+'</label><div class="pf-money"><select class="gx-in"><option'+(tot?'':' selected')+'>Presupuesto diario</option><option'+(tot?' selected':'')+'>Presupuesto total</option></select><span class="pf-cur"><span>$</span><input class="gx-in" inputmode="decimal" value="'+esc(x.pres)+'"><em>CLP</em></span></div>'+
      '<p class="pf-bh">'+(tot?'Gastaremos hasta '+clpS(bud)+' en total entre la fecha de inicio y la de finalización. <span class="pf-lnk">Información sobre el presupuesto total</span>':'Gastaremos aproximadamente '+clpS(bud)+' por día. El gasto diario máximo es de <b>'+clpS(bud*1.75)+'</b> y el gasto semanal máximo es de <b>'+clpS(bud*7)+'</b>. <span class="pf-lnk">Información sobre el presupuesto diario</span>')+'</p><p class="pf-bh">El gasto puede ser mayor algunos días y menor otros.</p>';
    $('select',bf).addEventListener('change',function(){x.ptipo=this.value;if(this.value==='Presupuesto total')x.fin=true;render();});$('.pf-cur input',bf).addEventListener('change',function(){x.pres=this.value;render();});s3.appendChild(bf);}
  var cal=h('div',{'class':'gx-f full pf-cal'});cal.innerHTML='<p class="pf-calh">Calendario</p><label>Fecha de inicio</label><div class="pf-dt"><span>'+IC.cal+' 1 de diciembre de 2026</span><span>'+IC.clk+' 10:30 <em>GMT-3</em></span></div>'+
    '<label>Fecha de finalización</label><label class="pf-chk"><input type="checkbox"'+(x.fin?' checked':'')+'> Definir una fecha de finalización</label>'+(x.fin?'<div class="pf-dt"><span>'+IC.cal+' 31 de diciembre de 2026</span><span>'+IC.clk+' 23:59 <em>GMT-3</em></span></div>':'')+'<hr><span class="pf-lnk">Ocultar opciones de configuración ▲</span>';
  $('.pf-chk input',cal).addEventListener('change',function(){x.fin=this.checked;render();});s3.appendChild(cal);
  var s4=sh.sec('Público',false,'<span class="pf-advb">'+IC.spk+' Advantage+ activado</span>');var ps=s4.parentNode;ps.classList.add('pf-aud2');$('h4',ps).insertAdjacentHTML('afterbegin','<span class="pf-okc">'+IC.ok+'</span>');
  ps.insertBefore(h('p',{'class':'pf-sub2'},'Configura tu público usando controles y sugerencias. <span class="pf-lnk">Información sobre los públicos</span>'),s4);
  var SAV={general:'Público amplio · Chile',intereses:'Intereses · aprendizaje de idiomas',remarketing:'Remarketing · visitantes del sitio 30 días',lookalike:'Similar a compradores · 1 %',clientes:'Lista de clientes · correos'};
  var sv=h('div',{'class':'gx-f full pf-saved'});sv.innerHTML='<label class="pf-svl"><select>'+'<option value="">Usar un público guardado</option>'+SEG.map(function(o){return '<option value="'+o[0]+'"'+(x.saved&&x.seg===o[0]?' selected':'')+'>'+esc(SAV[o[0]])+'</option>';}).join('')+'</select><span aria-hidden="true">▾</span></label>';
  $('select',sv).addEventListener('change',function(){if(this.value){x.seg=this.value;x.saved=true;}else x.saved=false;render();});s4.appendChild(sv);
  var PP={remarketing:'Visitantes del sitio · últimos 30 días',lookalike:'Similar a compradores · 1 % · Chile',clientes:'Lista de clientes · correos'};
  var row=function(t,v,inf){return '<div class="pf-arow"><b>'+esc(t)+(inf?' <i class="pf-ib">i</i>':'')+'</b><span>'+v+'</span></div>';};
  s4.appendChild(h('div',{'class':'gx-f full pf-arows'},row('Lugares','<b>Inclusión:</b> Chile',1)+row('Públicos personalizados',esc(PP[x.seg]||'Ninguno'),1)+row('Segmentación detallada',x.seg==='intereses'?'Aprendizaje de idiomas, Inglés como segundo idioma':'Todos los datos demográficos, intereses y comportamientos',0)+row('Idiomas','Todos los idiomas',1)));
  var pc=h('div',{'class':'gx-f full pf-pcont'});var pon=!!x.pcont;pc.innerHTML='<div class="pf-pch"><div><b>Elegir el público de cada contenido del anuncio <i class="pf-ib">i</i></b><p>Cuando subas tu contenido multimedia, configura las opciones de edad y sexo para indicar a quién se dirige.</p></div><span class="pf-tgl">'+(pon?'Activado':'Desactivado')+'<button type="button" class="pf-tog'+(pon?' on':'')+'" aria-pressed="'+pon+'" aria-label="Elegir el público de cada contenido"><i></i></button></span></div>';$('.pf-tog',pc).addEventListener('click',function(){x.pcont=!x.pcont;render();});s4.appendChild(pc);
  var ages=[];for(var a=18;a<=65;a++)ages.push(a);
  var acc=function(key,title,val,body){var open=x.open===key;var d=h('div',{'class':'gx-f full pf-acc'+(open?' open':'')});d.innerHTML='<button type="button" class="pf-acch"><span><b>'+esc(title)+'</b>'+(open?'':'<small>'+val+'</small>')+'</span><i aria-hidden="true">'+(open?'⌃':'⌄')+'</i></button>'+(open?'<div class="pf-accb"></div>':'');$('.pf-acch',d).addEventListener('click',function(){x.open=open?'':key;render();});if(open)body($('.pf-accb',d));return d;};
  s4.appendChild(acc('edad','Edad',x.emin+' - '+(x.emax==='65'?'65+':x.emax),function(b){b.innerHTML='<div class="pf-agej"><select data-a="emin">'+ages.map(function(n){return '<option'+(String(n)===x.emin?' selected':'')+'>'+n+'</option>';}).join('')+'</select><select data-a="emax">'+ages.map(function(n){return '<option value="'+n+'"'+(String(n)===x.emax?' selected':'')+'>'+(n===65?'65+':n)+'</option>';}).join('')+'</select></div><label class="pf-chk2"><input type="checkbox"'+(x.ageSug?' checked':'')+'><span><b>Usar como sugerencia</b><small>También mostraremos anuncios a personas fuera de la configuración de edad que estableciste si es probable que ayude a mejorar el rendimiento.</small></span></label>';
    $$('select',b).forEach(function(se){se.addEventListener('change',function(){x[se.getAttribute('data-a')]=se.value;render();});});$('input',b).addEventListener('change',function(){x.ageSug=this.checked;render();});}));
  s4.appendChild(acc('sexo','Sexo',{todos:'Todos los sexos',h:'Hombres',m:'Mujeres'}[x.gen],function(b){b.appendChild(radios([['todos','Todos los sexos'],['h','Hombres'],['m','Mujeres']],x.gen,function(v){x.gen=v;render();}));}));
  metaPlacements(sh,x);
  var R=sh.R;var sg=SEGD[x.seg];var pos=sg[1];var span=(+x.emax)-(+x.emin);if(span<25)pos=Math.max(6,pos-12);if(x.gen!=='todos')pos=Math.max(6,pos-8);
  R.appendChild(h('div',{'class':'pf-pt'},'<b>Definición del público</b><small>Estimación de ejemplo para Chile; no es un dato de Meta.</small>'));
  R.appendChild(h('div',{},audGauge(pos,sg[2],sg[3])));
  R.appendChild(estBox(numS(c.cbo?c.pres:x.pres),numS(x.cpl),function(v){x.cpl=String(v);render();},'clientes potenciales'));
  R.appendChild(h('p',{'class':'sx-caption'},DISC));}

function tiktokEd(){var L=S.lv.tiktok;if(L==='camp')return ttCamp();if(L==='set')return ttSet();return tiktokAd();}
var TK_OBJ=[['Reconocimiento',[['reach','Alcance',1]]],['Consideración',[['traffic','Tráfico',0,'Más ubicaciones'],['views','Reproducciones de video'],['comm','Interacción con la comunidad'],['mission','Misión de marca',1]]],['Conversión',[['native','Crecimiento nativo en TikTok'],['app','Promoción de aplicaciones',1],['leads','Generación de clientes potenciales',1],['web','Conversiones en el sitio web',1],['shop','Ventas de productos',1]]]];
var TK_OBJD={reach:['Muestra tu anuncio a la mayor cantidad de personas.','Alcance'],traffic:['Lleva a las personas a tu sitio web o app.','Clic'],views:['Consigue más reproducciones e interacción con tus videos.','Reproducción de video de 6 segundos'],comm:['Consigue más seguidores o visitas a tu perfil.','Seguidores'],mission:['Invita a creadores a hacer contenido para tu marca.','Reproducción de video'],native:['Consigue interacciones y seguidores dentro de TikTok.','Seguidores'],app:['Consigue más instalaciones o acciones dentro de tu app.','Instalación'],leads:['Consigue los datos de personas interesadas en tu negocio.','Cliente potencial'],web:['Impulsa acciones valiosas en tu sitio web.','Conversión'],shop:['Vende los productos de tu catálogo o tienda.','Compra']};
var TK_OBJN={};TK_OBJ.forEach(function(g){g[1].forEach(function(o){TK_OBJN[o[0]]=[o[1],g[0]];});});
function ttSide(cur){return {crumb:[S.tc.nombre,S.ts.nombre,S.t.nombreAd||'ugc_testimonio_9x16_v1'],side:[['Campaña',lvSt('camp',cur),0,1,'camp','Campaña'],['Grupo de anuncios 1',lvSt('set',cur),1,1,'set','Grupo de anuncios'],['Anuncio 1',lvSt('ad',cur),2,1,'ad','Anuncio']],
  go:function(k){S.lv.tiktok=k;render();},next:cur==='ad'?null:function(){S.lv.tiktok=LVO[LVO.indexOf(cur)+1];render();window.scrollTo({top:$('#sx-app').getBoundingClientRect().top+window.scrollY-90});}};}
function ttCamp(){var c=S.tc;var sd=ttSide('camp');
  var sh=pfShell({plat:'tiktok',crumbOn:0,paneT:'Vista general',stack:1,crumb:sd.crumb,side:sd.side,go:sd.go,next:sd.next,tip:'Si quieres que se inscriban en tu sitio, elige Conversiones en el sitio web o Generación de clientes potenciales. Tráfico te trae visitas, no inscripciones.'});
  var s1=tkCard(sh,'Objetivo publicitario');var wrap=h('div',{'class':'gx-f full tk-objw'});var L=h('div',{'class':'tk-objl'});
  TK_OBJ.forEach(function(g){L.insertAdjacentHTML('beforeend','<p class="tk-og">'+esc(g[0])+' '+TKI.q+'</p>');g[1].forEach(function(o){var on=o[0]===c.obj;var b=h('button',{type:'button','class':'tk-ob'+(on?' on':''),'aria-pressed':on?'true':'false'},'<i></i><span>'+esc(o[1])+'</span>'+(o[3]?'<em>'+esc(o[3])+'</em>':'')+(o[2]?TKI.chev:''));b.addEventListener('click',function(){c.obj=o[0];render();});L.appendChild(b);});});
  var od=TK_OBJD[c.obj];var Rr=h('div',{'class':'tk-objr'});Rr.innerHTML='<div class="tk-objh">'+TKI.obj+'<div><b>'+esc(TK_OBJN[c.obj][0])+'</b><p>'+esc(od[0])+'</p></div><span class="tk-tips">'+TKI.bulb+' Consejos</span></div><hr><p class="tk-h">Tipo de campaña</p>';
  Rr.appendChild(tkTog('Campaña Smart+',!!c.smart,function(v){c.smart=v;render();},'Mejora el rendimiento con gestión automatizada de la campaña y optimización inteligente: ubicaciones, creatividades con IA, segmentación y más. <span class="pf-lnk">Más funciones y beneficios</span>'));
  Rr.appendChild(tkTog('Campaña de búsqueda',!!c.search,function(v){c.search=v;render();},'Las campañas de búsqueda te dejan elegir palabras clave y mostrar anuncios en la página de resultados de búsqueda de TikTok.'));
  wrap.appendChild(L);wrap.appendChild(Rr);s1.appendChild(wrap);
  var s2=tkCard(sh,'Detalles de la campaña','Nota: en la siguiente sección, el grupo de anuncios, defines el presupuesto, las ubicaciones y la segmentación.');
  var nm=tkF('Nombre de la campaña',null,{desc:'Verás este nombre en tu lista de campañas y en los informes. Usa tu nomenclatura: ármala en el <a href="/armador-de-nomenclaturas">Armador de nomenclaturas</a>.'});nm.appendChild(field('',c.nombre,512,function(v){c.nombre=v;},{full:true}));s2.appendChild(nm);
  s2.appendChild(tkTog('Crear prueba A/B',!!c.ab,function(v){c.ab=v;render();},'Compara dos versiones con el mismo presupuesto para saber cuál rinde más.'));
  s2.appendChild(tkTog('Optimización del presupuesto de la campaña',!!c.cbo,function(v){c.cbo=v;render();},'Reparte automáticamente tu presupuesto entre los grupos de anuncios. Tendrás algunas <span class="tk-dot">limitaciones</span> en la estrategia de puja y el objetivo de optimización. <span class="pf-lnk">Más información</span>'));
  if(c.cbo){s2.appendChild(tkInfo('Para optimizar el rendimiento, añade al menos dos grupos de anuncios a cada campaña.'));
    var bw=h('div',{'class':'tk-money'});bw.appendChild(tkSel([['Diario','Diario'],['Total','Total']],c.ptipo,function(v){c.ptipo=v;render();}));bw.insertAdjacentHTML('beforeend','<span class="tk-amt"><input class="gx-in" inputmode="decimal" value="'+esc(c.pres)+'" aria-label="Monto"><em>CLP</em></span>');$('.tk-amt input',bw).addEventListener('change',function(){c.pres=this.value;render();});s2.appendChild(tkF('Presupuesto',bw));}
  else s2.appendChild(tkF('Presupuesto','<p class="tk-v">Sin presupuesto de campaña: lo defines en cada grupo de anuncios.</p>'));
  sh.R.remove();$('.pf-body',sh.W).classList.add('tk-np');var s3=tkCard(sh,'Resumen de la campaña','Así queda la estructura con tus nombres.');var R=h('div',{'class':'gx-f full tk-sum'});s3.appendChild(R);
  R.appendChild(h('div',{},treeCard([['camp','Campaña',c.nombre],['set','Grupo de anuncios',S.ts.nombre],['ad','Anuncio',S.t.nombreAd||'ugc_testimonio_9x16_v1']],'camp')));
  var tip={web:'Optimiza por un evento de tu sitio, como el registro a la clase de prueba. Necesitas el píxel o la API de eventos instalados.',leads:'Puedes llevar a tu sitio o usar un formulario instantáneo dentro de TikTok.',traffic:'Optimiza por clics: trae visitas, no necesariamente inscripciones.'}[c.obj]||'Revisa que el objetivo calce con lo que vas a medir.';
  R.appendChild(h('div',{'class':'pf-card'},'<b>Objetivo: '+esc(TK_OBJN[c.obj][0])+'</b><p>Etapa de '+esc(TK_OBJN[c.obj][1].toLowerCase())+'. '+esc(tip)+'</p></div>'));
  if(c.cbo)R.appendChild(h('div',{'class':'pf-card'},'<b>Presupuesto en la campaña</b><p>Pones '+clpS(numS(c.pres))+' '+(c.ptipo==='Total'?'en total':'al día')+' y TikTok los reparte entre tus grupos de anuncios.</p></div>'));
  R.appendChild(h('p',{'class':'sx-caption'},DISC));}
var TK_AGE={'13-17':0,'18-24':.27,'25-34':.31,'35-44':.21,'45-54':.12,'55+':.09};
var TK_INC=[['remarketing','Visitantes del sitio · últimos 30 días'],['lookalike','Similar a clientes · 1 %'],['clientes','Lista de clientes · correos']];
var TK_INT=['Educación','Idiomas','Cursos en línea','Viajes','Desarrollo profesional'];
function ttSeg(x){return x.inc?x.inc:(x.ints.length?'intereses':'general');}
function ttAud(x){var a=x.ages.reduce(function(s,k){return s+(TK_AGE[k]||0);},0);var n=15200000*a*(x.gen==='todos'?1:.5)*({todos:1,android:.62,ios:.38}[x.os]);var seg=ttSeg(x);n*={general:1,intereses:.22,remarketing:.0018,lookalike:.03,clientes:.0006}[seg];if(x.pow==='alto')n*=.35;if(x.con.indexOf('todos')<0)n*=Math.min(1,x.con.length*.3);
  var r=function(v){var p=Math.pow(10,Math.max(0,String(Math.round(v)).length-3));return Math.round(v/p)*p;};var lo=r(n*.9),hi=r(n*1.1);var tag=n<400000?['Específica','sp']:n<12000000?['Equilibrada','ok']:['Amplia','br'];var pos=Math.max(6,Math.min(94,Math.log10(Math.max(n,1000))/Math.log10(20000000)*100));
  return {lo:lo,hi:hi,tag:tag,pos:pos};}
function ttSet(){var x=S.ts,c=S.tc;if(x.plc==null){x.plc={tt:true,gab:false,tan:false};}x.seg=ttSeg(x);var sd=ttSide('set');
  var sh=pfShell({plat:'tiktok',crumbOn:1,paneT:'Vista general',stack:1,crumb:sd.crumb,side:sd.side,go:sd.go,next:sd.next,tip:'En TikTok suelen funcionar mejor los públicos amplios: el contenido hace el trabajo de encontrar a las personas. Segmenta más solo si tienes un motivo claro.'});
  var s1=tkCard(sh,'Nombre del grupo de anuncios');var nw=h('div',{'class':'gx-f full tk-namer'});nw.appendChild(field('',x.nombre,512,function(v){x.nombre=v;},{full:true}));nw.insertAdjacentHTML('beforeend','<span class="tk-btn2">'+TKI.var+' Plantilla</span>');s1.appendChild(nw);nameHint(s1,segName(x),x.nombre,function(){x.nombre=segName(x);render();});
  var s2=tkCard(sh,'Ubicación de optimización','Elige dónde quieres conseguir más '+(c.obj==='web'?'conversiones en tu sitio web':'resultados')+'. <span class="pf-lnk">Más información</span>');
  s2.appendChild(h('div',{'class':'gx-f full'})).appendChild(tkRad([['web','Sitio web','Lleva a las personas a tu sitio web. Se necesita una conexión de datos.',0,function(b){b.appendChild(tkF('Conexión de datos',tkSel(['Idiomas Austral · píxel'],'Idiomas Austral · píxel',function(){})));b.appendChild(tkF('Evento de optimización',tkSel(['Enviar formulario','Completar registro','Contactar','Realizar pedido'],x.ev,function(v){x.ev=v;})));}],['ip','Página instantánea de TikTok','Lleva a las personas a una página personalizada e interactiva dentro de TikTok.']],x.opt==='form'?'ip':x.opt,function(v){x.opt=v;render();}));
  var s3=tkCard(sh,'Ubicaciones');var pl=h('div',{'class':'gx-f full'});s3.appendChild(pl);
  pl.appendChild(tkRad([['auto','Ubicación automática','Muestra tus anuncios automáticamente en las ubicaciones disponibles. <span class="pf-lnk">Más información</span>'],['man','Seleccionar ubicación','Elige tú dónde se muestran tus anuncios. <span class="pf-lnk">Más información</span>',0,function(b){
    [['tt','TikTok','Muestra tus anuncios en TikTok.',TKI.ph],['gab','Paquete global de apps','CapCut y otras apps del grupo '+TKI.q,TKI.grid,'Con tecnología de TikTok Ad Network'],['tan','TikTok Ad Network','Amplía tu alcance con ubicaciones en una red de cerca de 400.000 apps. <span class="pf-lnk">Más información</span>',TKI.net]].forEach(function(p){var on=!!x.plc[p[0]];var r=h('label',{'class':'tk-plc'},'<input type="checkbox"'+(on?' checked':'')+'><span class="tk-pi">'+p[3]+'</span><span><b>'+esc(p[1])+(p[4]?' <em>'+esc(p[4])+'</em>':'')+'</b><small>'+p[2]+'</small></span>');$('input',r).addEventListener('change',function(){x.plc[p[0]]=this.checked;if(!x.plc.tt&&!x.plc.gab&&!x.plc.tan)x.plc.tt=true;render();});b.appendChild(r);});}]],x.ubic,function(v){x.ubic=v;render();}));
  s3.appendChild(h('div',{'class':'gx-f full'},'<span class="pf-lnk tk-adv">Configuración avanzada '+TKI.dn+'</span>'));
  var s4=tkCard(sh,'Segmentación','La segmentación a nivel de cuenta se aplica automáticamente a este grupo de anuncios. Para cambiarla, ve a <span class="pf-lnk">Controles de audiencia</span>.');
  if(!x.hideTip)s4.appendChild(tkInfo('<b>La segmentación amplia es la mejor opción para la mayoría de los anunciantes</b><br><span class="tk-vm">Ver más '+TKI.dn+'</span>','tip'));
  s4.appendChild(tkInfo('TikTok está cambiando las opciones de segmentación de las campañas que incluyen a menores de 18 años en algunos lugares. <br><span class="pf-lnk">Más información</span>'));
  tkAcc(x,'demo','Datos demográficos',s4,function(b){
    b.appendChild(tkF('Ubicaciones '+TKI.q,'<div class="tk-multi"><small>Chile</small><span class="tk-tag">Chile <button type="button" aria-label="Quitar Chile">×</button></span>'+TKI.dn+'</div><span class="tk-bulk">Carga masiva</span>'));
    var ag=tkSeg(Object.keys(TK_AGE).map(function(k){return [k,k,k==='13-17'?'Tu anuncio es para adultos: no incluyas menores de edad.':''];}),x.ages,function(a){var i=x.ages.indexOf(a);if(i>=0){if(x.ages.length>1)x.ages.splice(i,1);}else x.ages.push(a);x.ages.sort();var lo=x.ages[0].split('-')[0],hi=x.ages[x.ages.length-1];x.emin=lo.replace('+','');x.emax=hi==='55+'?'65':hi.split('-')[1];render();},true);b.appendChild(tkF('Edades',ag));
    b.appendChild(tkF('Géneros',tkSeg([['todos','Todos'],['h','Hombre'],['m','Mujer']],x.gen,function(v){x.gen=v;render();})));
    b.appendChild(tkF('Idiomas '+TKI.q,tkSel(['Todos','Español','Inglés'],x.lang||'Todos',function(v){x.lang=v;})));
    b.appendChild(tkF('Poder adquisitivo '+TKI.q,tkSeg([['todos','Todos'],['alto','Alto poder adquisitivo']],x.pow,function(v){x.pow=v;render();})));});
  tkAcc(x,'aud','Audiencia '+'',s4,function(b){b.appendChild(tkF('Incluir audiencias',tkSel(TK_INC,x.inc,function(v){x.inc=v;render();},'Busca o selecciona audiencias')));b.appendChild(tkF('Excluir audiencias',tkSel([['clientes','Lista de clientes · correos'],['conv','Personas que ya se registraron · 180 días']],x.exc,function(v){x.exc=v;render();},'Busca o selecciona audiencias')));});
  tkAcc(x,'int','Intereses y comportamientos',s4,function(b){var f=tkF('Intereses y comportamientos',null,{desc:'Llega a las personas según sus intereses de largo plazo y sus interacciones en TikTok. <span class="pf-lnk">Más información</span>'});
    var ms=h('div',{'class':'tk-multi'});ms.innerHTML=(x.ints.length?x.ints.map(function(i){return '<span class="tk-tag">'+esc(i)+' <button type="button" data-i="'+esc(i)+'" aria-label="Quitar '+esc(i)+'">×</button></span>';}).join(''):'<span class="tk-ph">Busca o selecciona intereses y comportamientos</span>')+TKI.dn;$$('button',ms).forEach(function(bt){bt.addEventListener('click',function(){x.ints=x.ints.filter(function(z){return z!==bt.getAttribute('data-i');});render();});});f.appendChild(ms);
    var rc=h('div',{'class':'tk-rec'});rc.innerHTML='<p>'+TKI.bulb+' <b>Categorías recomendadas:</b> <span>Según tu industria</span></p><div class="tk-recb"></div><span class="tk-sa">Mostrar todo</span>';TK_INT.filter(function(i){return x.ints.indexOf(i)<0;}).slice(0,3).forEach(function(i){var bt=h('button',{type:'button'},'+ '+esc(i));bt.addEventListener('click',function(){x.ints.push(i);render();});$('.tk-recb',rc).appendChild(bt);});f.appendChild(rc);b.appendChild(f);});
  tkAcc(x,'dev','Dispositivo',s4,function(b){
    b.appendChild(tkF('Sistemas operativos',tkSeg([['todos','Todos'],['android','Android'],['ios','iOS']],x.os,function(v){x.os=v;render();})));
    var vers=x.os==='ios'?['iOS 18.0 y superior','iOS 17.0 y superior','iOS 16.0 y superior','iOS 15.0 y superior']:['Android 16.0 y superior','Android 15.0 y superior','Android 14.0 y superior','Android 13.0 y superior','Android 12.0 y superior','Android 11.0 y superior'];
    b.appendChild(tkF('Versiones del sistema operativo',tkSel(vers,'',function(){},'Todos',x.os==='todos')));
    b.appendChild(tkF('Modelos de dispositivo',tkSel(['Apple','Google','Honor','Huawei','Motorola','Samsung','Xiaomi'],'',function(){},'Todos')));
    b.appendChild(tkF('Tipos de conexión',tkSeg([['todos','Todos'],['wifi','WIFI'],['2g','2G'],['3g','3G'],['4g','4G'],['5g','5G']],x.con,function(v){if(v==='todos')x.con=['todos'];else{x.con=x.con.filter(function(z){return z!=='todos';});var i=x.con.indexOf(v);if(i>=0)x.con.splice(i,1);else x.con.push(v);if(!x.con.length)x.con=['todos'];}render();},true)));
    b.appendChild(tkF('Operadores móviles',tkSel(['CL: Entel','CL: WOM','CL: Movistar','CL: Claro'],'',function(){},'Todos')));
    b.appendChild(tkF('Proveedores de internet '+TKI.q,tkSel(['CL: Claro Chile','CL: Movistar Chile','CL: Movistar Fibra','CL: Mundo','CL: VTR Banda Ancha','CL: otros'],'',function(){},'Todos')));
    b.appendChild(tkF('Rango de precio del dispositivo',tkSel(['Menos de USD 150','USD 150 – 300','USD 300 – 500','Más de USD 500'],'',function(){},'Todos')));});
  var s5=tkCard(sh,'Presupuesto y calendario');var tot;
  if(c.cbo){tot=c.ptipo==='Total';s5.appendChild(tkF('Presupuesto','<p class="tk-v">Desde la configuración de la campaña · '+(tot?'Total':'Diario')+': CLP '+esc(c.pres)+'</p>'));}
  else{tot=x.ptipo==='Total';var bw=h('div',{'class':'tk-money'});bw.appendChild(tkSel([['Diario','Diario'],['Total','Total']],x.ptipo||'Diario',function(v){x.ptipo=v;if(v==='Total')x.cal='range';render();}));bw.insertAdjacentHTML('beforeend','<span class="tk-amt"><input class="gx-in" inputmode="decimal" value="'+esc(x.pres)+'" aria-label="Monto"><em>CLP</em></span>');$('.tk-amt input',bw).addEventListener('change',function(){x.pres=this.value;render();});s5.appendChild(tkF('Presupuesto',bw));}
  if(tot)x.cal='range';var cal=h('div',{'class':'gx-f full tk-f'});cal.innerHTML='<p class="tk-l">Calendario</p>';s5.appendChild(cal);
  cal.appendChild(tkRad([['cont','Ejecutar el grupo de anuncios de forma continua','',tot?1:0],['range','Definir hora de inicio y finalización']],x.cal,function(v){x.cal=v;render();}));
  s5.appendChild(tkF(x.cal==='range'?'Hora de inicio y fin prevista':'Hora de inicio prevista','<div class="tk-dts"><span class="tk-dt">2026-12-01 10:30'+TKI.clk+'</span>'+(x.cal==='range'?'<span class="tk-dash">-</span><span class="tk-dt">2026-12-31 23:59'+TKI.clk+'</span>':'')+'</div>'));
  s5.appendChild(tkF('Zona horaria '+TKI.q,tkSel(['(UTC-03:00) Hora de verano de Chile (Chile)'],'(UTC-03:00) Hora de verano de Chile (Chile)',function(){},null,true)));
  s5.appendChild(tkF('Franja horaria',tkSeg([['all','Todo el día'],['esp','Horas específicas']],x.day||'all',function(v){x.day=v;render();})));
  if(x.day==='esp')s5.appendChild(tkInfo('Eliges en una grilla semanal los días y las horas en que se muestran tus anuncios, según la zona horaria de la cuenta. Úsalo solo si tus ventas o tu atención dependen del horario.'));
  var s6=tkCard(sh,'Puja y optimización');var og=TK_OBJD[c.obj][1];
  s6.appendChild(tkF('Objetivo de optimización','<p class="tk-v">'+esc(og)+'</p><p class="tk-d">La facturación se basa en impresiones (oCPM).</p>'));
  s6.appendChild(tkF('Estrategia de puja',tkRad([['max','Resultados máximos','Maximiza el número de resultados con tu presupuesto. <span class="pf-lnk">Ver detalles</span>'],['cap','Límite de costo','Intenta mantener el costo promedio por resultado cerca del valor que defines.',0,function(b){b.appendChild(tkF('Costo por resultado (CLP)','<span class="tk-amt"><input class="gx-in" inputmode="decimal" value="'+esc(x.cpl)+'" aria-label="Costo por resultado"><em>CLP</em></span>'));}]],x.puja==='Límite de coste'||x.puja==='cap'?'cap':'max',function(v){x.puja=v;render();})));
  s6.appendChild(tkF('Configuración de atribución '+TKI.q,'<p class="tk-v2">Ventanas de atribución: <b>7 días después del clic o 1 día después de la visualización</b></p><p class="tk-v2">Tipo de recuento de eventos: <b>Todos</b></p>'));
  var R=sh.R;R.classList.add('tk-pane');var au=ttAud(x);
  R.appendChild(h('div',{'class':'tk-pc'},'<p class="tk-pch">Audiencia disponible '+TKI.q+'</p><div class="tk-bar"><i style="width:'+au.pos+'%"></i></div><p class="tk-aud"><span class="tk-bal '+au.tag[1]+'">'+au.tag[0]+'</span><b>'+au.lo.toLocaleString('es-CL')+' – '+au.hi.toLocaleString('es-CL')+'</b></p><small>Estimación de ejemplo para Chile; no es un dato de TikTok.</small>'));
  var row=function(t,v){return '<div class="tk-sr"><b>'+esc(t)+'</b><span>'+v+'</span></div>';};
  var incN=TK_INC.filter(function(o){return o[0]===x.inc;})[0];
  R.appendChild(h('div',{'class':'tk-pc'},'<p class="tk-pch tk-row">Resumen de segmentación '+TKI.up+'</p>'+row('Ubicaciones','Chile')+row('Ventana de exclusión',x.exc?'Excluye: '+esc(x.exc==='clientes'?'lista de clientes':'ya registrados'):'')+row('Edades',esc(x.ages.join(', ')))+(x.gen!=='todos'?row('Género',x.gen==='h'?'Hombre':'Mujer'):'')+(incN?row('Audiencias',esc(incN[1])):'')+(x.ints.length?row('Intereses',esc(x.ints.join(', '))):'')+(x.os!=='todos'?row('Sistema operativo',x.os==='ios'?'iOS':'Android'):'')+(x.ubic==='man'?row('Ubicaciones de anuncios',esc([x.plc.tt?'TikTok':'',x.plc.gab?'Paquete global de apps':'',x.plc.tan?'TikTok Ad Network':''].filter(Boolean).join(', '))):'')));
  R.appendChild(estBox(numS(c.cbo?c.pres:x.pres),numS(x.cpl),function(v){x.cpl=String(v);render();},'registros'));
  R.appendChild(h('p',{'class':'sx-caption'},DISC));}

/* ======================= PRÁCTICA ======================= */
var BRIEF='<small>Tu cliente</small><p><b>Idiomas Austral</b> (marca ficticia) es una escuela de inglés online en Santiago. Quiere <b>inscripciones a una clase de prueba gratis</b> en su sitio, desde Chile. Tiene el píxel y la etiqueta instalados con el evento de lead, sin historial de campañas, y un presupuesto de <b>$20.000 diarios</b> por plataforma.</p>';
function O(t,p,f,sub){return {t:t,p:p,f:f,s:sub};}
var PR={
google:{name:'Google Ads · Búsqueda',link:['como-crear-campana-google-ads','Cómo crear una campaña en Google Ads'],steps:[
 {l:'Objetivo',q:'¿Qué objetivo eliges?',h:'Pantalla «¿Cuál es el objetivo de tu campaña?». Ninguna tarjeta viene marcada.',o:[
  O('Clientes potenciales',10,'Correcto: la meta es que dejen sus datos para la clase de prueba. Google te pedirá el objetivo de conversión de lead.'),
  O('Ventas',4,'La venta ocurre después, fuera del sitio. Optimizar a ventas sin ese dato dejaría a Google sin señales.'),
  O('Tráfico del sitio web',2,'Te traería visitas baratas, pero no necesariamente gente que se inscriba.'),
  O('Crear una campaña sin orientación',0,'Pierdes las recomendaciones según objetivo; no es lo que necesitas para aprender.')]},
 {l:'Tipo',q:'¿Qué tipo de campaña?',h:'Con «Clientes potenciales» aparecen seis tipos.',o:[
  O('Búsqueda',10,'Correcto: capturas a quien ya está buscando clases de inglés. Es la intención más alta para partir.'),
  O('Máximo rendimiento',5,'Sirve, pero sin historial de conversiones le cuesta aprender y controlas poco dónde aparece. Mejor después.'),
  O('Display',2,'Es para alcance visual; la intención es baja y además Google está migrando Display a Demand Gen.'),
  O('Video',2,'Útil para darte a conocer, no para captar inscripciones desde el primer día.')]},
 {l:'Ofertas',q:'«¿En qué deseas enfocarte?»',h:'Por defecto viene «Maximiza las conversiones».',o:[
  O('Maximiza las conversiones, sin CPA objetivo al inicio',10,'Correcto: sin historial, deja que el sistema aprenda. Pon un CPA objetivo cuando tengas unas 30 conversiones.'),
  O('CPA objetivo muy bajo desde el día 1',4,'Un CPA objetivo sin datos suele frenar la entrega: la campaña casi no gasta.'),
  O('Clics',5,'Trae tráfico, pero optimiza al clic, no a la inscripción.'),
  O('Porcentaje de impresiones',0,'Sirve para marca o visibilidad, no para generar leads.')]},
 {l:'Redes',q:'¿Qué haces con las redes?',h:'Vienen marcadas la Red de socios de búsqueda y la Red de Display, como «opción recomendada».',o:[
  O('Desmarcar la Red de Display y dejar socios de búsqueda',10,'Correcto: Display dentro de una campaña de Búsqueda se lleva presupuesto con tráfico de menor intención y ensucia los datos.'),
  O('Desmarcar ambas',9,'También es válido: tendrás datos más limpios. Puedes probar socios de búsqueda más adelante.'),
  O('Dejar ambas marcadas, como viene',3,'La opción por defecto mezcla Display en tu campaña de Búsqueda. Es una de las fugas de presupuesto más comunes.')]},
 {l:'Ubicación',q:'¿A quién le muestras el anuncio?',h:'Por defecto: «Todos los países» y «Presencia o interés».',o:[
  O('Chile, con la opción «Presencia»',10,'Correcto: solo personas que están o suelen estar en Chile. Evitas clics de otros países.'),
  O('Chile, con «Presencia o interés» (la recomendada)',5,'Incluye gente fuera de Chile que muestra interés en Chile: para una escuela local suele traer clics que no sirven.'),
  O('Todos los países',0,'Gastarías en personas que no pueden tomar tus clases.')]},
 {l:'IA Max',q:'IA Max viene con todo activado. ¿Qué haces?',h:'Incluye personalización de texto, expansión de la URL final y búsquedas de marca.',o:[
  O('Partir con palabras clave controladas y probar IA Max después como experimento',10,'Buena decisión para aprender: primero ves qué búsquedas convierten; luego mides si IA Max suma.'),
  O('Dejarlo todo activado como viene',6,'Puede funcionar, pero sin historial cuesta saber qué trajo cada resultado. Revisa los términos de búsqueda cada semana.'),
  O('Activarlo y desactivar las palabras negativas',0,'Sin negativas, IA Max puede llevarte a búsquedas irrelevantes.')]},
 {l:'Negativas',q:'¿Qué palabras clave negativas agregas?',h:'Tus palabras clave: «clases de inglés online», «curso de inglés para adultos».',o:[
  O('gratis pdf, trabajo profesor de inglés, traductor',10,'Correcto: filtras a quien busca material gratis, empleo o traducir, que no va a inscribirse.'),
  O('Ninguna por ahora',3,'Vas a pagar por búsquedas como «trabajo de profesor de inglés». Revisa los términos desde el día 2.'),
  O('inglés',0,'¡Bloquearías todas tus búsquedas! Una negativa nunca debe contener tu palabra principal.')]},
 {l:'Anuncio',q:'Escribe tu anuncio de búsqueda',h:'Mínimo 3 títulos de hasta 30 caracteres y 2 descripciones de hasta 90.',write:'rsa'},
 {l:'Presupuesto',q:'Con $20.000 diarios, ¿cuánto puede gastar como máximo en un mes?',h:'Google puede gastar hasta el doble del diario en un día, sin pasarse del promedio mensual.',o:[
  O('$608.000 (diario × 30,4)',10,'Correcto: el tope mensual es el diario por 30,4 días promedio. Un día puede gastar $40.000, pero se compensa.'),
  O('$600.000',6,'Cerca, pero Google usa 30,4 días promedio, no 30.'),
  O('$1.216.000, porque puede gastar el doble cada día',0,'No: el doble es solo en algunos días; el total del mes no pasa de diario × 30,4.')]}]},
meta:{name:'Meta Ads · Clientes potenciales',link:['advantage-plus-meta','Advantage+ en Meta'],steps:[
 {l:'Compra',q:'Tipo de compra',h:'Diálogo «Crear nueva campaña».',o:[
  O('Subasta',10,'Correcto: es la compra en tiempo real que usan casi todas las cuentas.'),
  O('Reserva',2,'La reserva es para alcance y frecuencia predecibles en campañas grandes, no para leads.')]},
 {l:'Objetivo',q:'Objetivo de la campaña',h:'Seis objetivos; el botón Continuar queda deshabilitado hasta elegir uno.',o:[
  O('Clientes potenciales',10,'Correcto: optimiza para que dejen sus datos.'),
  O('Tráfico',3,'Optimiza a clics o visitas, no a inscripciones.'),
  O('Interacción',2,'Busca comentarios, mensajes o reproducciones.'),
  O('Reconocimiento',0,'Busca recordación, no acción.')]},
 {l:'Categorías',q:'Categorías de anuncios especiales',h:'Productos y servicios financieros; Empleo; Vivienda; Temas sociales, elecciones o política.',o:[
  O('Ninguna: una escuela de idiomas no entra en esas categorías',10,'Correcto. Declarar una categoría que no corresponde limita tu segmentación sin necesidad.'),
  O('Empleo',0,'Empleo es para ofertas de trabajo, no para cursos.'),
  O('Productos y servicios financieros',0,'No aplica a un curso de inglés.')]},
 {l:'Presupuesto',q:'Estrategia de presupuesto',h:'Viene «Presupuesto de la campaña» con el sello Advantage+ activado.',o:[
  O('Presupuesto de la campaña (Advantage+), diario de $20.000',10,'Correcto para partir: Meta mueve el dinero al conjunto que mejor rinde.'),
  O('Presupuesto del conjunto de anuncios',7,'Útil si necesitas asegurar gasto por público, pero con un solo conjunto no hay diferencia y pierdes flexibilidad.'),
  O('Presupuesto total sin fecha de término',2,'El presupuesto total necesita una fecha de fin para repartirse bien.')]},
 {l:'Conversión',q:'Ubicación de la conversión',h:'Opciones únicas y combinadas: sitio web, formularios instantáneos, WhatsApp, Messenger, llamadas…',o:[
  O('Sitio web',10,'Correcto: tienes landing y píxel con el evento de lead, y el lead llega con más intención.'),
  O('Formularios instantáneos',7,'Traen más volumen y más barato, pero de menor calidad. Si lo usas, agrega preguntas de filtro.'),
  O('Messenger',3,'Requiere alguien respondiendo rápido; no es lo que pidió el cliente.')]},
 {l:'Evento',q:'Evento de conversión del píxel',h:'Campo obligatorio dentro de «Conjunto de datos».',o:[
  O('Lead',10,'Correcto: es el evento que se dispara al inscribirse.'),
  O('ViewContent',2,'Optimizarías a que vean la página, no a que se inscriban.'),
  O('PageView',0,'Es el evento más amplio: el algoritmo buscaría a cualquiera que entre.'),
  O('Purchase',3,'No ocurre en el sitio: el conjunto no tendría señales.')]},
 {l:'Público',q:'¿Cómo armas el público?',h:'Público Advantage+ con controles: Lugares, Edad mínima, Excluir, Idiomas.',o:[
  O('Advantage+ con controles: Chile y edad mínima 18',10,'Correcto: defines lo que no se negocia y dejas que el algoritmo encuentre a quien convierte. Tu anuncio hace la segmentación.'),
  O('Varios intereses apilados hasta tener un público pequeño',4,'Con públicos chicos el costo sube y las sugerencias de interés hoy son eso, sugerencias: Meta igual puede salir de ellas.'),
  O('Todo el mundo, sin controles',0,'Gastarías fuera de Chile.')]},
 {l:'Ubicaciones',q:'Ubicaciones',h:'Ubicaciones Advantage+: 20 incluidas por defecto.',o:[
  O('Ubicaciones Advantage+, con versiones del anuncio para 4:5 y 9:16',10,'Correcto: más inventario y costo más bajo, siempre que tu creativo calce en cada formato.'),
  O('Solo Feed de Instagram',4,'Limitas el inventario y sube el costo. Solo tiene sentido con una razón clara.'),
  O('Advantage+ con una sola imagen horizontal 1,91:1',3,'Se recortará o no aparecerá en Stories y Reels.')]},
 {l:'Texto',q:'Escribe el texto principal y el título',h:'Meta recomienda hasta 125 caracteres en el texto principal. En el Feed de Facebook se ven unos 127 antes del «Ver más».',write:'meta'},
 {l:'Botón',q:'Llamada a la acción',h:'Por defecto «Ver detalles».',o:[
  O('Registrarte',10,'Correcto: dice exactamente qué pasa al tocar.'),
  O('Más información',6,'Funciona, pero es menos específica que «Registrarte».'),
  O('Comprar',1,'La clase es gratis: el botón promete otra cosa y baja la conversión.')]}]},
tiktok:{name:'TikTok Ads · Generación de leads',link:['tiktok-ads-para-pymes','TikTok Ads para pymes'],steps:[
 {l:'Objetivo',q:'¿Qué objetivo eliges?',h:'Notoriedad, Consideración o Conversiones.',o:[
  O('Generación de iniciativa de ventas (leads)',10,'Correcto: está pensado para recopilar datos de clientes potenciales.'),
  O('Tráfico',4,'Trae visitas, no inscripciones.'),
  O('Visualizaciones de vídeo',2,'Busca reproducciones.'),
  O('Alcance',0,'Busca llegar a la mayor cantidad de personas.')]},
 {l:'Tipo',q:'¿Campaña manual, de búsqueda o Smart+?',h:'Smart+ automatiza casi todo con IA.',o:[
  O('Manual',10,'Para aprender y controlar cada nivel, la manual es la mejor primera campaña.'),
  O('Smart+',7,'Puede rendir bien, pero ves menos qué decide el sistema. Pruébala después contra la manual.'),
  O('De búsqueda',3,'Es para aparecer en resultados de búsqueda de TikTok, no tu caso al partir.')]},
 {l:'Presupuesto',q:'Presupuesto',h:'Diario, total o sin límite.',o:[
  O('Diario de $20.000',10,'Correcto: además, la estrategia «Entrega máxima» solo funciona con presupuesto diario.'),
  O('Total, sin fecha de término',3,'Un total sin fin no reparte bien el gasto.'),
  O('Sin límite',0,'Nunca dejes una campaña nueva sin tope.')]},
 {l:'Emplazamientos',q:'Emplazamientos',h:'Automático o manual: TikTok, Pangle y paquete de aplicaciones.',o:[
  O('Solo TikTok (manual)',10,'Buena decisión para partir: el inventario de mejor calidad para leads. Pangle puede traer formularios de baja calidad.'),
  O('Automático',7,'Más volumen, pero revisa la calidad de los leads que llegan de Pangle.'),
  O('Solo Pangle',1,'Es la red de apps externas: más barata y de menor intención.')]},
 {l:'Segmentación',q:'Segmentación',h:'Personalizada o automática.',o:[
  O('Automática con Chile, 18+ y español',10,'Correcto: en TikTok el creativo segmenta mucho más que los intereses.'),
  O('Muchos intereses y comportamientos combinados',5,'Achicas el público y encareces el costo sin una razón clara.')]},
 {l:'Puja',q:'Estrategia de puja',h:'Entrega máxima es la opción por defecto en rendimiento.',o:[
  O('Entrega máxima',10,'Correcto para partir: deja que el sistema encuentre el costo. Ajusta con límite de coste cuando tengas datos.'),
  O('Límite de coste muy bajo',3,'Con un límite muy bajo la campaña casi no entrega.')]},
 {l:'Identidad',q:'Identidad del anuncio',h:'Cuenta de TikTok (Spark Ads) o identidad personalizada.',o:[
  O('Cuenta de TikTok con Spark Ads',10,'Correcto: el anuncio vive en un perfil real, suma seguidores y se ve más nativo.'),
  O('Identidad personalizada',7,'Funciona, pero se ve más a «anuncio» y no suma al perfil.')]},
 {l:'Creativo',q:'¿Qué video subes?',h:'Recomendado: 9:16, mínimo 540 × 960.',o:[
  O('Video vertical 9:16 grabado para TikTok, con una persona hablando y gancho en los primeros 3 s',10,'Correcto: lo nativo y con una persona real es lo que mejor rinde en TikTok.'),
  O('El mismo video horizontal de YouTube',2,'Se verá con bordes y pierdes la pantalla completa.'),
  O('Una imagen fija con texto',3,'Se puede, pero compite contra videos y suele rendir menos.')]},
 {l:'Texto',q:'Escribe el texto y el nombre visible',h:'Nombre visible: 1 línea de hasta 20 caracteres. Texto: mejor hasta 100 caracteres, sin enlaces, @ ni hashtags si no es Spark Ads.',write:'tt'},
 {l:'URL',q:'¿Qué URL usas?',h:'TikTok permite crear parámetros de URL en el anuncio.',o:[
  O('…/clase-de-prueba?utm_source=tiktok&utm_medium=paid-social&utm_campaign=cl_tiktok_leads_clase-prueba_bofu_2026-12',10,'Correcto: minúsculas, sin espacios y con la misma nomenclatura que tus campañas.'),
  O('…/clase-de-prueba, sin parámetros',3,'En Analytics no sabrás qué trajo TikTok.'),
  O('…/clase-de-prueba?utm_source=TikTok Ads&utm_campaign=Campaña Diciembre',2,'Mayúsculas, espacios y tildes rompen tus informes.')]}]}};

var P={i:0,ans:[],wr:{}};
function practice(){var D=PR[S.plat];var st=D.steps;
  var wrap=h('div',{'class':'gx-tool'});APP.appendChild(wrap);
  var top=h('div',{'class':'sx-brief'},BRIEF);wrap.appendChild(top);
  if(P.plat!==S.plat){P={plat:S.plat,i:0,ans:[],wr:{}};}
  if(P.i>=st.length){final(wrap,D);return;}
  var steps=h('div',{'class':'sx-steps'});st.forEach(function(s,i){steps.appendChild(h('span',{'class':i===P.i?'on':i<P.i?'done':''},(i+1)+'. '+s.l));});wrap.appendChild(steps);
  var s=st[P.i];var q=h('div',{'class':'sx-q'});q.innerHTML='<span class="lvl">'+D.name+' · paso '+(P.i+1)+' de '+st.length+'</span><h4>'+esc(s.q)+'</h4><p class="h">'+esc(s.h)+'</p>';wrap.appendChild(q);
  var fb=h('div',{'class':'sx-fb'});var next=h('button',{type:'button','class':'gx-btn',disabled:'disabled',style:'margin-top:16px'},P.i===st.length-1?'Ver mi puntaje':'Siguiente paso →');
  next.addEventListener('click',function(){P.i++;render();APP.scrollIntoView({behavior:'smooth',block:'start'});});
  if(s.write){writeStep(q,s.write,function(score,notes){P.ans[P.i]={p:score,t:'Texto escrito',f:notes};fb.innerHTML='<div class="gx-note '+(score>=8?'':score>=5?'warn':'err')+'"><b>'+score+' de 10.</b> '+notes+'</div>';next.disabled=false;});}
  else{var ops=h('div',{'class':'sx-opts'});var order=s.o.map(function(o,i){return i;});
    var sd=0;for(var ci=0;ci<s.q.length;ci++)sd=(sd*31+s.q.charCodeAt(ci))%9973;order.sort(function(a,b){return ((a*13+sd)%7)-((b*13+sd)%7);});
    order.forEach(function(i){var o=s.o[i];var b=h('button',{type:'button','class':'gx-opt'},esc(o.t));b.addEventListener('click',function(){if(P.ans[P.i]&&!b._re)return;P.ans[P.i]={p:o.p,t:o.t,f:o.f};
      $$('.gx-opt',ops).forEach(function(x){x.disabled=true;});var best=Math.max.apply(null,s.o.map(function(z){return z.p;}));b.classList.add(o.p===best?'good':o.p>=5?'mid':'bad');
      if(o.p!==best){var bi=s.o.filter(function(z){return z.p===best;})[0];$$('.gx-opt',ops).forEach(function(x){if(x.textContent===bi.t)x.classList.add('good');});}
      fb.innerHTML='<div class="gx-note '+(o.p===best?'':o.p>=5?'warn':'err')+'"><b>'+o.p+' de 10.</b> '+esc(o.f)+'</div>';next.disabled=false;});ops.appendChild(b);});q.appendChild(ops);if(P.ans[P.i]){var prev=P.ans[P.i];$$('.gx-opt',ops).forEach(function(x){if(x.textContent===prev.t){x._re=true;x.click();}});}}
  q.appendChild(fb);q.appendChild(next);}
function writeStep(host,kind,done){var f=h('div',{'class':'gx-fields'});host.appendChild(f);var W=P.wr;
  if(kind==='rsa'){W.t=W.t||['','',''];W.d=W.d||['',''];f.appendChild(list('Títulos',W.t,30,3,15,function(full){if(full)render();}));f.appendChild(list('Descripciones',W.d,90,2,4,function(full){if(full)render();}));}
  if(kind==='meta'){W.m=W.m||'';W.mt=W.mt||'';f.appendChild(field('Texto principal',W.m,125,function(v){W.m=v;},{area:true,full:true,soft:true}));f.appendChild(field('Título',W.mt,40,function(v){W.mt=v;},{soft:true}));}
  if(kind==='tt'){W.n=W.n||'';W.x=W.x||'';f.appendChild(field('Nombre visible',W.n,20,function(v){W.n=v;}));f.appendChild(field('Texto del anuncio',W.x,100,function(v){W.x=v;},{area:true,full:true}));}
  var b=h('button',{type:'button','class':'gx-btn dark',style:'margin-top:14px'},'Revisar mi texto');host.appendChild(b);
  b.addEventListener('click',function(){var sc=10,n=[];
    if(kind==='rsa'){var T=filled(W.t,30),D=filled(W.d,90);
      if(T.length<3){sc-=5;n.push('Necesitas al menos 3 títulos válidos de hasta 30 caracteres (tienes '+T.length+').');}else if(T.length<5){sc-=1;n.push('Google sugiere al menos 5 títulos.');}
      if(D.length<2){sc-=3;n.push('Faltan descripciones (mínimo 2 de hasta 90).');}
      if(W.t.concat(W.d).some(function(v){return v.trim()&&v.length>90;})||W.t.some(function(v){return [...v].length>30;})){sc-=2;n.push('Hay textos sobre el límite.');}
      if(!T.some(function(t){return /ingl[eé]s/i.test(t);})){sc-=2;n.push('Ningún título menciona «inglés»: incluye la palabra clave.');}
      if(!W.t.concat(W.d).some(function(t){return /(gratis|prueba|agenda|inscr|reserva)/i.test(t);})){sc-=1;n.push('Falta una invitación clara: «clase de prueba gratis», «agenda hoy».');}
      if(new Set(T.map(function(t){return t.toLowerCase();})).size<T.length){sc-=1;n.push('Hay títulos repetidos.');}}
    if(kind==='meta'){var a=[...W.m];if(a.length<20){sc-=6;n.push('El texto principal está casi vacío.');}
      var first=W.m.split(/\n/)[0];if(first.length>127){sc-=1;n.push('Tu primera línea pasa de 127 caracteres: el gancho queda escondido en el Feed.');}
      if(a.length>400){sc-=2;n.push('Es muy largo: casi nadie toca «Ver más».');}
      if(!/(prueba|gratis|agenda|inscr|regist)/i.test(W.m+' '+W.mt)){sc-=2;n.push('No queda claro qué tiene que hacer la persona: menciona la clase de prueba gratis.');}
      if(!W.mt.trim()){sc-=1;n.push('Agrega un título corto.');}else if([...W.mt].length>40){sc-=1;n.push('El título pasa de 40 caracteres: en el Feed de Facebook se corta cerca de los 27 a 46.');}}
    if(kind==='tt'){var x=[...W.x];if(!W.n.trim()){sc-=2;n.push('Falta el nombre visible.');}else if([...W.n].length>20){sc-=2;n.push('El nombre visible pasa de 20 caracteres.');}
      if(x.length<10){sc-=5;n.push('El texto está casi vacío.');}if(x.length>100){sc-=2;n.push('Pasa de 100 caracteres: el «Ver más» tapa el final.');}
      if(/(#|@|https?:\/\/|www\.)/i.test(W.x)){sc-=3;n.push('Tiene #, @ o un enlace: no se admiten en anuncios que no son Spark Ads.');}}
    sc=Math.max(0,sc);done(sc,n.length?n.join(' '):'Muy bien: cumple los límites y deja clara la acción.');});}
function practiceRe(){render();}
function final(wrap,D){var st=D.steps;var tot=P.ans.reduce(function(a,b){return a+(b?b.p:0);},0);var pc=Math.round(tot/(st.length*10)*100);
  var o=h('div',{'class':'gx-out'});o.innerHTML='<small>'+D.name+'</small><div class="sx-score"><b>'+pc+'</b><span style="color:#D3DCD5">de 100</span></div><p>'+(pc>=85?'Excelente: armaste una campaña que un especialista aprobaría.':pc>=65?'Bien encaminado. Revisa los pasos marcados en naranjo y rojo.':'Hay decisiones que te costarían plata. Repasa la explicación de cada paso y vuelve a intentarlo.')+'</p><div class="sx-rev">'+st.map(function(s,i){var a=P.ans[i]||{p:0,t:'—'};return '<div><span>'+(i+1)+'. '+esc(s.l)+': '+esc(a.t)+'</span><b>'+a.p+'/10</b></div>';}).join('')+'</div>';
  wrap.appendChild(o);var r=h('div',{'class':'gx-row',style:'margin-top:16px'});var b=h('button',{type:'button','class':'gx-btn'},'Repetir la práctica');b.addEventListener('click',function(){P={plat:S.plat,i:0,ans:[],wr:{}};render();});r.appendChild(b);
  var nx=h('button',{type:'button','class':'gx-btn ghost'},S.plat==='google'?'Practicar en Meta Ads →':S.plat==='meta'?'Practicar en TikTok Ads →':'Practicar en Google Ads →');nx.addEventListener('click',function(){var np=S.plat==='google'?'meta':S.plat==='meta'?'tiktok':'google';if(document.body.getAttribute('data-sx-plat')){location.href='/simulador-'+np+'-ads#practica';return;}S.plat=np;render();});r.appendChild(nx);wrap.appendChild(r);
  wrap.appendChild(h('p',{'class':'gx-learn'},'Profundiza: <a href="https://www.condadodigital.cl/'+D.link[0]+'">'+D.link[1]+'</a>.'));}

/* ---------- init ---------- */
document.addEventListener('DOMContentLoaded',init);if(document.readyState!=='loading')init();
var inited=false;function init(){if(inited)return;inited=true;APP=$('#sx-app');if(!APP)return;
  $$('[data-plat]').forEach(function(b){b.addEventListener('click',function(){S.plat=b.getAttribute('data-plat');render();});});
  $$('[data-mode]').forEach(function(b){b.addEventListener('click',function(){S.mode=b.getAttribute('data-mode');render();});});
  var bp=document.body.getAttribute('data-sx-plat');if(bp)S.plat=bp;var hs=location.hash.replace('#','');if(['google','meta','tiktok'].indexOf(hs)>=0)S.plat=hs;if(hs==='practica')S.mode='prac';var lp=lvParam();if(lp){S.lv.meta=lp;S.lv.tiktok=lp;}
  render();}
})();
