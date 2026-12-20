
/* ---------- Icons ---------- */
const I={
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  treino:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 7v10M3 9.5v5M18 7v10M21 9.5v5M6 12h12"/></svg>',
  dieta:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v8a2 2 0 0 0 2 2v8M5 3v6M9 3v6M17 21V3c-2 1-3 4-3 8h3"/></svg>',
  personal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>'
};
I.biblioteca='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>';
const NAV=[["home","Início"],["treino","Treino"],["dieta","Dieta"],["personal","Personal"],["biblioteca","Biblioteca"]];

/* ---------- Exercise library (poses: início → fim) ---------- */
const LIB={
  agachamento:{nome:"Agachamento livre",grupo:"Pernas",eq:"barra",
    a:{h:[60,13],s:[60,23],e:[50,30],m:[57,22],p:[60,50],k:[61,67],f:[60,83],bar:[60,21]},
    b:{h:[66,27],s:[62,36],e:[52,42],m:[58,35],p:[44,58],k:[66,60],f:[60,83],bar:[61,34]},
    dicas:["Pés na largura dos ombros, pontas levemente para fora","Desça levando o quadril para trás, joelhos na direção dos pés","Coluna neutra e peito aberto; suba empurrando o chão"]},
  supino:{nome:"Supino reto",grupo:"Peito",eq:"barra",bench:[18,58,64,6],
    a:{h:[22,52],s:[32,55],e:[33,41],m:[32,27],p:[66,55],k:[80,60],f:[86,83],bar:[32,26]},
    b:{h:[22,52],s:[32,55],e:[44,61],m:[34,46],p:[66,55],k:[80,60],f:[86,83],bar:[34,45]},
    dicas:["Escápulas encaixadas e pés firmes no chão","Desça a barra até a linha do peito, cotovelos a cerca de 45°","Empurre para cima sem tirar o quadril do banco"]},
  remada:{nome:"Remada curvada",grupo:"Costas",eq:"barra",
    a:{h:[34,26],s:[42,33],e:[42,47],m:[43,61],p:[68,46],k:[70,64],f:[66,83],bar:[43,62]},
    b:{h:[34,26],s:[42,33],e:[56,36],m:[48,48],p:[68,46],k:[70,64],f:[66,83],bar:[48,49]},
    dicas:["Tronco inclinado e joelhos levemente flexionados","Puxe a barra em direção ao umbigo","Costas retas durante todo o movimento"]},
  puxada:{nome:"Puxada frontal",grupo:"Costas",eq:"puxador",bench:[48,64,24,5],
    a:{h:[60,27],s:[60,37],e:[62,20],m:[62,7],p:[60,62],k:[78,62],f:[78,83]},
    b:{h:[60,27],s:[60,37],e:[70,50],m:[63,33],p:[60,62],k:[78,62],f:[78,83]},
    dicas:["Pegada um pouco mais aberta que os ombros","Puxe a barra até a altura do queixo, peito aberto","Volte devagar até estender os braços"]},
  desenvolvimento:{nome:"Desenvolvimento com halteres",grupo:"Ombros",eq:"halter",bench:[48,62,24,5],
    a:{h:[60,24],s:[60,34],e:[70,40],m:[66,27],p:[60,60],k:[78,60],f:[78,83]},
    b:{h:[60,24],s:[60,34],e:[66,20],m:[63,7],p:[60,60],k:[78,60],f:[78,83]},
    dicas:["Costas apoiadas no banco","Empurre os halteres acima da cabeça sem travar os cotovelos","Desça até a altura das orelhas"]},
  rosca:{nome:"Rosca direta",grupo:"Bíceps",eq:"halter",
    a:{h:[60,13],s:[60,23],e:[61,38],m:[63,53],p:[60,50],k:[60,67],f:[60,83]},
    b:{h:[60,13],s:[60,23],e:[61,38],m:[55,26],p:[60,50],k:[60,67],f:[60,83]},
    dicas:["Cotovelos colados ao corpo","Suba sem balançar o tronco","Desça devagar, controlando o peso"]},
  afundo:{nome:"Afundo",grupo:"Pernas",eq:null,
    a:{h:[60,12],s:[60,22],e:[61,35],m:[62,47],p:[60,48],k:[67,65],f:[70,83],k2:[53,65],f2:[48,83]},
    b:{h:[60,22],s:[60,32],e:[61,45],m:[62,57],p:[60,58],k:[78,60],f:[78,83],k2:[58,80],f2:[42,83]},
    dicas:["Passo largo à frente, tronco ereto","Desça até o joelho de trás quase tocar o chão","Joelho da frente alinhado com o pé"]},
  elevacao:{nome:"Elevação pélvica",grupo:"Glúteos",eq:null,
    a:{h:[16,76],s:[26,78],e:[38,81],m:[50,81],p:[54,78],k:[68,60],f:[78,82]},
    b:{h:[16,74],s:[26,76],e:[38,81],m:[50,81],p:[56,62],k:[76,60],f:[78,82]},
    dicas:["Pés apoiados perto do quadril","Suba o quadril contraindo os glúteos","Segure 1 segundo no alto e desça controlando"]},
  prancha:{nome:"Prancha",grupo:"Abdômen",eq:null,single:true,
    a:{h:[19,58],s:[28,62],e:[28,82],m:[40,82],p:[60,72],k:[77,77],f:[95,82]},
    dicas:["Antebraços logo abaixo dos ombros","Corpo alinhado da cabeça aos pés","Contraia abdômen e glúteos; não deixe o quadril cair"]}
};
const DARK={fig:"#16212C",fig2:"rgba(22,33,44,.45)",acc:"#16212C",floor:"rgba(255,255,255,.45)",bench:"rgba(22,33,44,.55)",w:1.25};
const HERO={fig:"rgba(12,20,28,.92)",fig2:"rgba(12,20,28,.5)",acc:"rgba(12,20,28,.92)",floor:"rgba(255,255,255,.22)",bench:"rgba(12,20,28,.6)",w:1.45};
const L=(a,b,c,w)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
function frame(ex,P,dx,o){
  const w=o.w; let g=`<g transform="translate(${dx} 0)">`;
  g+=`<line x1="2" y1="85.5" x2="118" y2="85.5" stroke="${o.floor}" stroke-width="1.5"/>`;
  if(ex.bench){const [x,y,bw,bh]=ex.bench;g+=`<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="2" fill="${o.bench}"/><line x1="${x+6}" y1="${y+bh}" x2="${x+6}" y2="85" stroke="${o.bench}" stroke-width="3"/><line x1="${x+bw-6}" y1="${y+bh}" x2="${x+bw-6}" y2="85" stroke="${o.bench}" stroke-width="3"/>`}
  if(ex.eq==="puxador")g+=`<line x1="${P.m[0]}" y1="0" x2="${P.m[0]}" y2="${P.m[1]}" stroke="${o.bench}" stroke-width="1.2"/>`;
  if(P.k2)g+=L(P.p,P.k2,o.fig2,5.5*w)+L(P.k2,P.f2,o.fig2,5*w);
  g+=L(P.s,P.p,o.fig,7*w)+L(P.p,P.k,o.fig,6*w)+L(P.k,P.f,o.fig,5.2*w)+L(P.s,P.e,o.fig,4.6*w)+L(P.e,P.m,o.fig,4.2*w);
  g+=`<circle cx="${P.h[0]}" cy="${P.h[1]}" r="${6*Math.min(w,1.2)}" fill="${o.fig}"/>`;
  if(ex.eq==="barra"&&P.bar)g+=`<circle cx="${P.bar[0]}" cy="${P.bar[1]}" r="8" fill="${o.acc}"/><circle cx="${P.bar[0]}" cy="${P.bar[1]}" r="2.2" fill="#C9D6E2"/>`;
  if(ex.eq==="halter")g+=`<rect x="${P.m[0]-6.5}" y="${P.m[1]-3.5}" width="13" height="7" rx="2.5" fill="${o.acc}"/>`;
  if(ex.eq==="puxador")g+=`<rect x="${P.m[0]-8}" y="${P.m[1]-3}" width="16" height="6" rx="3" fill="${o.acc}"/>`;
  return g+"</g>";
}
function exArt(id,mode){
  const ex=LIB[id]; if(!ex)return "";
  if(mode==="thumb")return `<svg viewBox="0 0 120 90" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${frame(ex,ex.b||ex.a,0,DARK)}</svg>`;
  if(mode==="hero")return `<svg viewBox="0 0 120 90" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">${frame(ex,ex.b||ex.a,0,HERO)}</svg>`;
  if(mode==="card")return `<svg viewBox="-10 -6 140 96" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${frame(ex,ex.b||ex.a,0,DARK)}</svg>`;
  if(ex.single)return `<svg viewBox="0 0 120 90" role="img" aria-label="${ex.nome}: posição correta">${frame(ex,ex.a,0,DARK)}</svg>`;
  return `<svg viewBox="0 0 250 90" role="img" aria-label="${ex.nome}: posição inicial e final">${frame(ex,ex.a,0,DARK)}<path d="M118 44h12m-5-5 5 5-5 5" stroke="#1E2A37" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${frame(ex,ex.b,130,DARK)}</svg>`;
}

/* ---------- Foods ---------- */
const bowl=c=>c+'<path d="M7 26h34a17 14 0 0 1-34 0z" fill="#E6EDEF" stroke="#B5C3C8" stroke-width="1.5"/>';
const mound=(f,d)=>`<path d="M9 27c2-11 28-11 30 0z" fill="${f}"/><circle cx="18" cy="22" r="1.4" fill="${d}"/><circle cx="25" cy="20" r="1.4" fill="${d}"/><circle cx="31" cy="23" r="1.4" fill="${d}"/><circle cx="22" cy="25" r="1.4" fill="${d}"/>`;
const FOODS={
  ovo:{nome:"Ovo",q:"2 unidades",svg:'<ellipse cx="24" cy="25" rx="13" ry="16" fill="#FFF8EC" stroke="#E0D2B8" stroke-width="1.5"/><circle cx="24" cy="28" r="6.5" fill="#F5B524"/>'},
  frango:{nome:"Frango grelhado",q:"120 g",svg:'<path d="M30 9c7 0 11 6 8 13s-9 9-14 7l-8 8a3 3 0 1 1-4-1 3 3 0 1 1-1-4l8-8c-2-5 1-15 11-15z" fill="#C9772F"/><path d="M30 13c4 0 6 3 5 7" stroke="#E7A764" stroke-width="2.5" fill="none" stroke-linecap="round"/>'},
  peixe:{nome:"Peixe",q:"120 g",svg:'<path d="M7 24c6-9 19-10 27 0-8 10-21 9-27 0z" fill="#7FA6B8"/><path d="M33 24l9-7v14z" fill="#5E879A"/><circle cx="13" cy="23" r="1.7" fill="#1D2B33"/>'},
  arroz:{nome:"Arroz",q:"4 colheres",svg:bowl(mound("#FBFAF3","#D8D2C0"))},
  feijao:{nome:"Feijão",q:"1 concha",svg:bowl(mound("#5B2E22","#8A4C38"))},
  aveia:{nome:"Aveia",q:"2 colheres",svg:bowl(mound("#E3C98F","#C49F55"))},
  salada:{nome:"Salada verde",q:"à vontade",svg:bowl('<circle cx="16" cy="23" r="6" fill="#5BAA4A"/><circle cx="25" cy="19" r="7" fill="#7CC36A"/><circle cx="32" cy="23" r="5.5" fill="#3E8C3A"/><circle cx="22" cy="24" r="3" fill="#E2483B"/>')},
  batata:{nome:"Batata-doce",q:"100 g",svg:'<ellipse cx="23" cy="26" rx="17" ry="9" transform="rotate(-25 23 26)" fill="#9C4F38"/><ellipse cx="37" cy="19" rx="4" ry="6.5" transform="rotate(-25 37 19)" fill="#F29A52"/>'},
  pao:{nome:"Pão integral",q:"1 fatia",svg:'<path d="M9 22c0-7 6-10 15-10s15 3 15 10v16H9z" fill="#B9793E"/><path d="M13 23c0-5 4-7 11-7s11 2 11 7v12H13z" fill="#EFD6A8"/>'},
  banana:{nome:"Banana",q:"1 unidade",svg:'<path d="M10 15c2 15 14 23 28 19l2-3c-12 2-22-5-25-17z" fill="#F4C93B" stroke="#C99A1B" stroke-width="1.2"/><path d="M10 15l-1-4" stroke="#6B5320" stroke-width="2.5" stroke-linecap="round"/>'},
  maca:{nome:"Maçã",q:"1 unidade",svg:'<path d="M24 16c-6-4-14 0-14 9 0 8 6 15 10 14 2 0 3-1 4-1s2 1 4 1c4 1 10-6 10-14 0-9-8-13-14-9z" fill="#D9363E"/><path d="M24 16c0-4 2-6 4-7" stroke="#6B4423" stroke-width="2" fill="none"/><path d="M26 12c3-3 7-2 8 0-3 2-6 2-8 0z" fill="#5BAA4A"/>'},
  iogurte:{nome:"Iogurte natural",q:"1 pote",svg:'<path d="M13 16h22l-3 22H16z" fill="#FFFFFF" stroke="#C3CDD2" stroke-width="1.5"/><rect x="11" y="12" width="26" height="5" rx="2" fill="#E9708A"/><path d="M16 24h16" stroke="#E9708A" stroke-width="2"/>'}
};
/* ---------- Library: built-ins + the personal's own items with photos ---------- */
const ICON_EX='<svg viewBox="0 0 120 90" aria-hidden="true"><g stroke="#1E2A37" stroke-width="5" stroke-linecap="round" opacity=".5" fill="none"><path d="M42 33v24M34 38v14M78 33v24M86 38v14M42 45h36"/></g></svg>';
const ICON_FOOD='<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="15" fill="none" stroke="#9DB0C2" stroke-width="3"/><circle cx="24" cy="24" r="8" fill="#C9D6E2"/></svg>';
const srcOf=f=>S.local[f]||SB.storage.from("fotos").getPublicUrl(f).data.publicUrl;
const img=(f,alt)=>`<img class="ph" src="${esc(srcOf(f))}" alt="${esc(alt||"")}" loading="lazy">`;
/* Esconde fotos que não carregam, sem usar atributo inline (compatível com CSP) */
document.addEventListener("error",e=>{const t=e.target;if(t&&t.tagName==="IMG"&&t.classList.contains("ph"))t.style.visibility="hidden"},true);
function exInfo(id){const b=LIB[id],o=S.lib[id];if(!b&&!o)return {nome:"Exercício removido",grupo:"",dicas:[],missing:true};
  const d=o&&Array.isArray(o.dicas)&&o.dicas.filter(Boolean).length?o.dicas.filter(Boolean):(b?b.dicas:[]);
  return {...(b||{}),...(o||{}),nome:(o&&o.nome)||(b&&b.nome)||"",grupo:(o&&o.grupo)||(b&&b.grupo)||"",dicas:d,builtin:!!b,custom:!b}}
function foodInfo(id){const b=FOODS[id],o=S.lib[id];if(!b&&!o)return {nome:"Alimento removido",q:"",missing:true};
  return {...(b||{}),...(o||{}),nome:(o&&o.nome)||(b&&b.nome)||"",q:(o&&o.q)||(b&&b.q)||"",builtin:!!b,custom:!b}}
const byName=(a,b)=>(S.lib[a].nome||"").localeCompare(S.lib[b].nome||"");
const exIds=()=>[...Object.keys(LIB),...Object.keys(S.lib).filter(k=>!LIB[k]&&S.lib[k].tipo==="ex").sort(byName)];
const foodIds=()=>[...Object.keys(FOODS),...Object.keys(S.lib).filter(k=>!FOODS[k]&&S.lib[k].tipo==="food").sort(byName)];
function exSvg(id,mode){
  if(!id)return "";
  const i=exInfo(id);
  if(i.foto){
    if(mode)return img(i.foto,i.nome);
    if(i.fotoFim)return `<div class="photos"><figure>${img(i.foto,i.nome+": início")}<figcaption>Início</figcaption></figure><figure>${img(i.fotoFim,i.nome+": fim")}<figcaption>Fim</figcaption></figure></div>`;
    return `<div class="photos one"><figure>${img(i.foto,i.nome)}<figcaption>Execução</figcaption></figure></div>`;
  }
  if(LIB[id]){const a=exArt(id,mode);return mode?a:a+`<div class="cap">${LIB[id].single?"<span>Posição correta</span>":"<span>Início</span><span>Fim</span>"}</div>`}
  return mode?ICON_EX:`<div class="photos one"><figure>${ICON_EX}<figcaption>Sem foto ainda</figcaption></figure></div>`;
}
function foodSvg(id){const i=foodInfo(id);if(i.foto)return img(i.foto,i.nome);if(FOODS[id])return `<svg viewBox="0 0 48 48" aria-hidden="true">${FOODS[id].svg}</svg>`;return ICON_FOOD}
const fName=id=>foodInfo(id).nome;
/* Período do plano de treino */
const fmtD=s=>{if(!s)return "";const [y,m,d]=s.split("-");return `${d}/${m}/${y}`};
function periodoInfo(a){
  const p=(a&&a.periodo)||{}; if(!p.inicio&&!p.fim)return null;
  const hoje=new Date(); hoje.setHours(0,0,0,0);
  const fim=p.fim?new Date(p.fim+"T00:00:00"):null, ini=p.inicio?new Date(p.inicio+"T00:00:00"):null;
  let status="";
  if(ini&&hoje<ini)status=`começa em ${Math.round((ini-hoje)/864e5)} dia(s)`;
  else if(fim&&hoje>fim)status="plano encerrado";
  else if(fim){const n=Math.round((fim-hoje)/864e5);status=n===0?"termina hoje":`faltam ${n} dia(s)`}
  return {texto:`${p.inicio?"Início "+fmtD(p.inicio):""}${p.inicio&&p.fim?" · ":""}${p.fim?"Término "+fmtD(p.fim):""}`,status,acabou:!!(fim&&hoje>fim)};
}
const periodoHtml=a=>{const p=periodoInfo(a);return p?`<div class="periodo ${p.acabou?"end":""}"><span>${I.clock}${esc(p.texto)}</span>${p.status?`<b>${esc(p.status)}</b>`:""}</div>`:""};
/* Dieta: cada refeição tem opções (foto + título + lista do que comer) */
function normMeal(m){
  if(!Array.isArray(m.opcoes)){
    const old=Array.isArray(m.itens)?m.itens:[];
    m.opcoes=old.length?[{id:uid(),titulo:"",foto:null,texto:old.map(i=>`${i.q} de ${fName(i.f)}`).join("\n")}]:[];
  }
  delete m.itens; return m;
}
const optLines=op=>String(op.texto||"").split("\n").map(s=>s.trim()).filter(Boolean);
const mealPic=m=>{const op=(m.opcoes||[]).find(o=>o.foto);return op?img(op.foto,m.nome):`<span class="fi-ic">${I.dieta}</span>`};
function optsHtml(m){
  const ops=m.opcoes||[];
  if(!ops.length)return `<span style="color:var(--ink-2)">Seu personal ainda não montou esta refeição.</span>`;
  return (ops.length>1?`<span class="lbl">Escolha uma opção</span>`:"")+ops.map(op=>`<div class="opt ${op.foto?"":"nopic"}">${op.foto?`<span class="opt-pic">${img(op.foto,op.titulo||m.nome)}</span>`:""}<div class="opt-b">${op.titulo?`<strong>${esc(op.titulo)}</strong>`:""}<ul>${optLines(op).map(l=>`<li>${esc(l)}</li>`).join("")}</ul></div></div>`).join("");
}

/* ---------- Helpers ---------- */
const $=s=>document.querySelector(s);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const clone=o=>JSON.parse(JSON.stringify(o));
const uid=()=>Math.random().toString(36).slice(2,9);
const first=n=>String(n||"").replace(/\s*\(.*\)/,"").split(" ")[0];
function setPath(o,p,v){const k=p.split(".");let t=o;for(let i=0;i<k.length-1;i++)t=t[k[i]];t[k[k.length-1]]=v}
function when(ts){if(!ts)return "";const d=new Date(ts),n=new Date();const hm=d.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"});return d.toDateString()===n.toDateString()?`hoje às ${hm}`:`em ${d.toLocaleDateString("pt-BR")}`}
function toast(m){const r=$("#toast-root");r.innerHTML=`<div class="toast" role="status">${esc(m)}</div>`;clearTimeout(toast.t);toast.t=setTimeout(()=>r.innerHTML="",2800)}
const mins=t=>Math.max(10,Math.round(t.ex.reduce((s,x)=>s+(parseInt(x.s)||3)*2.5,0)/5)*5);
const groups=t=>[...new Set(t.ex.map(x=>exInfo(x.e).grupo).filter(Boolean))];
const isMobile=()=>matchMedia("(max-width: 980px)").matches;

/* ---------- State ---------- */
const todayIdx=(new Date().getDay()+6)%7; // 0 = segunda
const CFG=window.EVOZEP||{};
const SB=window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY);
const APP_URL=location.origin+location.pathname;
const S={alunos:[],prog:{},route:"home",
  aSel:null,wday:todayIdx,tDay:0,detail:null,detailOpen:false,
  selP:null,draft:null,dirty:false,pTab:"treino",pDay:0,adding:false,sheet:null,
  lib:{},local:{},libTab:"ex",ed:null,
  user:null,role:null,gate:null,sent:null,loginErr:null,pwMode:false,editAl:false,confirmDelAl:false,pwFor:null,lastPw:null};
const byId=id=>S.alunos.find(a=>a.id===id);
const aluna=()=>byId(S.aSel)||S.alunos[0];
const DIAS=["Segunda","Terça","Quarta","Quinta","Sexta","Sábado","Domingo"];
const diaNome=t=>t&&DIAS[t.dia]!=null?DIAS[t.dia]:"Treino";
const treinoDoDia=(a,wd)=>a&&a.treinos?a.treinos.find(t=>t.dia===wd)||null:null;
/* Converte treinos antigos (A, B, C…) em dias da semana */
function normTreinos(list){
  const ts=(list||[]).map(t=>({...t}));
  const used=new Set();
  ts.forEach(t=>{
    if(Number.isInteger(t.dia)&&t.dia>=0&&t.dia<7&&!used.has(t.dia)){used.add(t.dia);return}
    delete t.dia;
    const m=String(t.nome||"").match(/^\s*(segunda|ter[çc]a|quarta|quinta|sexta|s[áa]bado|domingo)(-feira)?\s*[:\-–—·]?\s*/i);
    if(m){const k=["segunda","terca","quarta","quinta","sexta","sabado","domingo"].indexOf(m[1].toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""));
      if(k>=0&&!used.has(k)){t.dia=k;used.add(k);t.nome=t.nome.slice(m[0].length).trim()||t.nome}}
  });
  ts.forEach(t=>{if(t.dia==null){let k=0;while(used.has(k)&&k<7)k++;t.dia=k<7?k:6;used.add(t.dia)}});
  return ts.sort((x,y)=>x.dia-y.dia);
}

/* ---------- Navigation ---------- */
/* ---------- Tema claro / escuro ---------- */
const TI={auto:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor"/></svg>',
  light:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  dark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'};
const TN={auto:"Automático",light:"Claro",dark:"Escuro"};
const temaAtual=()=>(window.EvozepTema?EvozepTema.get():"auto");
function renderTheme(){
  const t=temaAtual(), side=document.getElementById("theme-side"), mob=document.getElementById("theme-m");
  if(side)side.innerHTML=`<div class="theme-sw" role="group" aria-label="Tema">${["auto","light","dark"].map(k=>`<button data-act="tema" data-v="${k}" aria-pressed="${t===k}" title="${TN[k]}">${TI[k]}<span>${k==="auto"?"Auto":TN[k]}</span></button>`).join("")}</div>`;
  const nx={auto:"light",light:"dark",dark:"auto"}[t];
  if(mob)mob.innerHTML=`<button class="theme-btn" data-act="tema" data-v="${nx}" aria-label="Tema: ${TN[t]}. Tocar para ${TN[nx].toLowerCase()}">${TI[t]}</button>`;
}
window.EvozepTemaChanged=renderTheme;
const navItems=()=>S.role==="personal"?NAV:NAV.slice(0,3);
function renderNav(){
  renderTheme();
  $("#side-nav").innerHTML=navItems().map(([k,n],i)=>(i===3?`<div class="side-sep" style="margin-top:14px">Área do personal</div>`:"")+`<button data-act="go" data-r="${k}" ${S.route===k?'aria-current="page"':""}>${I[k]}<span>${n}</span></button>`).join("");
  $("#dock").innerHTML=navItems().map(([k,n])=>`<button data-act="go" data-r="${k}" aria-label="${n}" ${S.route===k?'aria-current="page"':""}>${I[k]}</button>`).join("");
}
function render(){
  document.body.classList.toggle("gated",!!S.gate);
  if(S.gate){$("#main").innerHTML=S.gate();return}
  if(!navItems().some(([k])=>k===S.route))S.route="home";
  renderNav();({home:rHome,treino:rTreino,dieta:rDieta,personal:rPersonal,biblioteca:rLib})[S.route]();}

function whoBox(a){
  if(S.role!=="personal")return `<div class="who glass"><span style="font-weight:700">${esc(first(a.nome))}</span><span class="avatar">${esc(first(a.nome).slice(0,1).toUpperCase())}</span></div>`;
  return `<div class="who glass"><label for="a-sel">Ver como</label><select id="a-sel">${S.alunos.map(x=>`<option value="${esc(x.id)}" ${x.id===a.id?"selected":""}>${esc(x.nome)}</option>`).join("")}</select><span class="avatar">${esc(first(a.nome).slice(0,1).toUpperCase())}</span></div>`;
}
function noAluna(){return `<div class="empty">Assim que o personal cadastrar e salvar um plano, ele aparece aqui.</div>`}

/* ---------- Home ---------- */
function rHome(){
  const a=aluna(), m=$("#main");
  if(!a){m.innerHTML=noAluna();return}
  const h=new Date().getHours(), greet=h<12?"Bom dia":h<18?"Boa tarde":"Boa noite";
  const mon=new Date(); mon.setDate(mon.getDate()-todayIdx);
  const wd=["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"];
  const t=treinoDoDia(a,S.wday), done=S.prog[a.id]||{};
  let out=`<div class="head"><div class="hello"><h1>${greet}, <b>${esc(first(a.nome))}!</b></h1><p>Plano atualizado pelo seu personal ${esc(when(a.atualizadoEm))}</p></div>${whoBox(a)}</div>`;
  out+=periodoHtml(a);
  out+=`<section style="display:flex;flex-direction:column;gap:12px"><div class="sec-h"><h2>Plano da semana</h2><small>${a.objetivo?esc(a.objetivo):""}</small></div><div class="week">`;
  out+=wd.map((d,i)=>{const dt=new Date(mon);dt.setDate(mon.getDate()+i);const tt=treinoDoDia(a,i);return `<button class="day" data-act="wday" data-i="${i}" aria-pressed="${i===S.wday}"><span>${d}</span><b>${dt.getDate()}</b><em>${tt?"●":"—"}</em></button>`}).join("");
  out+=`</div></section>`;
  if(t){
    out+=`<section class="hero"><div class="art">${exSvg((t.ex[0]||{}).e,"hero")}</div><div class="in"><span class="tag">${diaNome(t)}${S.wday===todayIdx?" · hoje":""}</span><h2>${esc(t.nome)}<br><b>${esc(groups(t).slice(0,2).join(" e ")||"Treino")}</b></h2>
      <div class="chips"><span class="hchip">${I.clock}${mins(t)} min</span><span class="hchip">${I.list}${t.ex.length} exercícios</span></div>
      <div class="go"><button class="btn-go" data-act="start" data-i="${a.treinos.indexOf(t)}"><i>→</i>Começar treino</button><button class="btn-ghost" data-act="go" data-r="dieta">Ver dieta</button></div></div></section>`;
  } else {
    out+=`<section class="hero"><div class="in" style="max-width:100%"><span class="tag">${DIAS[S.wday]}${S.wday===todayIdx?" · hoje":""}</span><h2>Dia de <b>descanso</b></h2><p style="margin:0;opacity:.85;max-width:40ch">Recuperação também faz parte do treino. Hidrate-se e siga a dieta.</p><div class="go"><button class="btn-ghost" data-act="go" data-r="dieta">Ver dieta</button></div></div></section>`;
  }
  const tt=t||a.treinos[0]; const n=tt?tt.ex.filter(x=>done[x.id]).length:0, tot=tt?tt.ex.length:0;
  const nowHM=new Date().toTimeString().slice(0,5); const meals=[...a.dieta].sort((x,y)=>(x.hora||"").localeCompare(y.hora||""));
  const nm=meals.find(x=>(x.hora||"")>=nowHM)||meals[0];
  out+=`<div class="grid2"><div class="card glass"><span class="k">${S.wday===todayIdx?"Treino de hoje":"Treino de "+DIAS[S.wday].toLowerCase()}</span>${t?`<div class="big"><b>${t.ex.length}</b> exercícios</div><span style="color:var(--ink-2);font-size:14px">${diaNome(t)} · ${esc(t.nome)} · cerca de ${mins(t)} min</span>`:`<div class="big"><b>Descanso</b></div><span style="color:var(--ink-2);font-size:14px">Recuperação também é treino.</span>`}</div>`;
  out+=`<div class="card glass"><span class="k">Próxima refeição</span>${nm?`<div class="next"><span class="fi">${mealPic(nm)}</span><div><div class="big" style="font-size:26px"><b>${esc(nm.hora)}</b></div><span style="color:var(--ink-2)">${esc(nm.nome)}${nm.opcoes.length>1?` · ${nm.opcoes.length} opções`:""}</span></div></div>`:`<span style="color:var(--ink-2)">Dieta ainda não montada.</span>`}</div></div>`;
  out+=`<section style="display:flex;flex-direction:column;gap:12px"><div class="sec-h"><h2>Seus treinos</h2><small>${a.treinos.length} no plano</small></div><div class="plans">`;
  out+=a.treinos.map((x,i)=>`<button class="plan" data-act="start" data-i="${i}"><div class="art">${exSvg((x.ex[0]||{}).e,"card")}</div><div class="chips"><span>${mins(x)} min</span><span>${x.ex.length} exercícios</span></div><strong>${diaNome(x)} · ${esc(x.nome)}</strong></button>`).join("");
  out+=`</div></section>`;
  m.innerHTML=out;
}

/* ---------- Treino ---------- */
function rTreino(){
  const a=aluna(), m=$("#main");
  if(!a){m.innerHTML=noAluna();return}
  if(S.tDay==null||S.tDay>=a.treinos.length){const hj=a.treinos.findIndex(x=>x.dia===todayIdx);S.tDay=hj>=0?hj:0}
  const t=a.treinos[S.tDay], done=S.prog[a.id]||{};
  let out=`<div class="head"><div class="hello"><h1>Seu <b>treino</b></h1><p>Toque em um exercício para ver como fazer.</p></div>${whoBox(a)}</div>`;
  out+=periodoHtml(a);
  out+=`<div class="dayseg">${a.treinos.map((x,i)=>`<button class="pill" data-act="tDay" data-i="${i}" aria-pressed="${i===S.tDay}">${diaNome(x)}${x.dia===todayIdx?" (hoje)":""} · ${esc(x.nome)}</button>`).join("")}</div>`;
  if(!t||!t.ex.length){m.innerHTML=out+`<div class="empty">Seu personal ainda não adicionou exercícios neste treino.</div>`;return}
  if(!S.detail||!t.ex.some(x=>x.id===S.detail))S.detail=t.ex[0].id;
  const n=t.ex.filter(x=>done[x.id]).length;
  out+=`<div class="split"><div style="display:flex;flex-direction:column;gap:18px;min-width:0">`;
  out+=`<section class="hero" style="min-height:200px"><div class="art">${exSvg(t.ex[0].e,"hero")}</div><div class="in"><span class="tag">${esc(groups(t).join(" · "))}</span><h2>${diaNome(t)}<br><b>${esc(t.nome)}</b></h2><div class="chips"><span class="hchip">${I.clock}${mins(t)} min</span><span class="hchip">${I.list}${t.ex.length} exercícios</span></div></div></section>`;
  out+=`<div class="sec-h"><h2>Plano do treino</h2><small>${t.ex.length} exercícios</small></div><div class="list">`;
  out+=t.ex.map((x,i)=>{const Lb=exInfo(x.e);return `<button class="ex-row" data-act="detail" data-id="${esc(x.id)}" aria-current="${!isMobile()&&x.id===S.detail}"><span class="n">${i+1}</span><span class="thumb">${exSvg(x.e,"thumb")}</span><span><strong>${esc(Lb.nome)}</strong><small>${esc(x.s)} séries · ${esc(x.r)} reps${x.c&&x.c!=="—"?" · "+esc(x.c):""}</small></span><span class="chev" aria-hidden="true">›</span></button>`}).join("");
  out+=`</div></div>`;
  const x=t.ex.find(e=>e.id===S.detail), Lb=exInfo(x.e), ok=!!done[x.id];
  const nm=Lb.nome.split(" "), last=nm.length>1?nm.pop():"";
  out+=`<div class="detail-wrap" data-open="${S.detailOpen}"><button class="back" data-act="closeDetail">← Voltar</button><article class="detail glass">
    <div class="fig">${exSvg(x.e)}</div>
    <div class="body"><span class="lbl">${esc(Lb.grupo)}</span><h3>${last?esc(nm.join(" "))+" <b>"+esc(last)+"</b>":"<b>"+esc(nm[0])+"</b>"}</h3>
    <div class="nums"><div><b>${esc(x.s)}</b><small>Séries</small></div><div><b>${esc(x.r)}</b><small>Repetições</small></div><div><b>${esc(x.c||"—")}</b><small>Carga</small></div></div>
    <span class="lbl">Como fazer</span><ol class="how">${(Lb.dicas||[]).map(d=>`<li>${esc(d)}</li>`).join("")}</ol>
    ${x.o?`<div class="note"><b>Recado do personal</b>${esc(x.o)}</div>`:""}
    ${(()=>{const idx=t.ex.findIndex(e=>e.id===x.id),nx=t.ex[idx+1];return nx?`<button class="btn-main" data-act="nextEx" data-id="${esc(nx.id)}">Próximo exercício →</button><span class="next-hint">A seguir: ${esc(exInfo(nx.e).nome)} · ${idx+2} de ${t.ex.length}</span>`:`<button class="btn-main ok" data-act="finishEx">Finalizar treino ✓</button><span class="next-hint">Último exercício · ${idx+1} de ${t.ex.length}</span>`})()}</div></article></div>`;
  out+=`</div>`;
  m.innerHTML=out;
}

/* ---------- Dieta ---------- */
function rDieta(){
  const a=aluna(), m=$("#main");
  if(!a){m.innerHTML=noAluna();return}
  const meals=[...a.dieta].sort((x,y)=>(x.hora||"").localeCompare(y.hora||""));
  const nowHM=new Date().toTimeString().slice(0,5); const nm=meals.find(x=>(x.hora||"")>=nowHM);
  const tot=meals.reduce((s,x)=>s+x.opcoes.length,0);
  const pics=meals.flatMap(x=>x.opcoes.filter(o=>o.foto).map(o=>o.foto)).slice(0,3);
  let out=`<div class="head"><div class="hello"><h1>Sua <b>dieta</b></h1><p>Montada pelo seu personal para ${esc(a.objetivo?a.objetivo.toLowerCase():"o seu objetivo")}.</p></div>${whoBox(a)}</div>`;
  out+=`<section class="hero diet" style="min-height:210px">${pics.length?`<div class="foodart">${pics.map(f=>`<span>${img(f,"")}</span>`).join("")}</div>`:""}<div class="in"><span class="tag">Plano alimentar</span><h2>Comida de verdade,<br><b>resultado real</b></h2><p style="margin:0;opacity:.85">Siga os horários e as quantidades de cada refeição.</p></div></section>`;
  out+=`<div class="stats glass"><div><b>${meals.length}</b><small>Refeições</small></div><div><b>${tot}</b><small>Opções</small></div><div><b>${nm?esc(nm.hora):"—"}</b><small>Próxima</small></div></div>`;
  out+=`<div class="sec-h"><h2>Refeições do dia</h2></div>`;
  out+=meals.length?`<div class="meals">${meals.map(x=>`<article class="meal glass"><div class="meal-h"><strong>${esc(x.nome)}</strong><span class="time ${nm&&nm.id===x.id?"now":""}">${esc(x.hora)}</span></div>${optsHtml(x)}</article>`).join("")}</div>`:`<div class="empty">Sua dieta ainda não foi montada.</div>`;
  m.innerHTML=out;
}

/* ---------- Personal ---------- */
function rPersonal(){
  const m=$("#main"), d=S.draft;
  let out=`<div class="head"><div class="hello"><h1>Área do <b>personal</b></h1><p>Monte o treino e a dieta. Ao salvar, o plano aparece no app da aluna na hora.</p></div></div>`;
  out+=`<div class="dayseg">${S.alunos.map(a=>`<button class="pill" data-act="selP" data-id="${esc(a.id)}" aria-pressed="${a.id===S.selP}">${esc(a.nome)}</button>`).join("")}<button class="pill add" data-act="addAluna">+ Nova aluna</button></div>`;
  if(S.adding)out+=`<div class="newal" style="flex-wrap:wrap"><input class="in" id="new-name" placeholder="Nome da aluna" aria-label="Nome da nova aluna" style="flex:1 1 180px"><input class="in" id="new-email" type="email" placeholder="E-mail da aluna" aria-label="E-mail da nova aluna" style="flex:1 1 220px"><button class="btn-main" data-act="createAluna" style="padding:10px 20px">Cadastrar</button></div>`;
  const selA=byId(S.selP);
  if(selA&&S.editAl)out+=`<div class="info acc"><span class="lbl">Dados de acesso</span>
    <div class="newal" style="flex-wrap:wrap"><input class="in" id="ed-al-nome" value="${esc(selA.nome)}" placeholder="Nome" aria-label="Nome da aluna" style="flex:1 1 180px"><input class="in" id="ed-al-email" type="email" value="${esc(selA.email||"")}" placeholder="E-mail" aria-label="E-mail da aluna" style="flex:1 1 220px"></div>
    <span style="font-size:13px">Se trocar o e-mail, um novo convite é enviado para o e-mail novo.</span>
    <span class="acc-b"><button class="btn-sm" data-act="editAlCancel">Cancelar</button><button class="btn-main" data-act="editAlSave" style="padding:9px 18px">Salvar dados</button></span></div>`;
  else if(selA)out+=`<div class="info acc"><span><b>Acesso de ${esc(selA.nome)}</b> (${esc(selA.email||"")}): defina uma senha e envie para ela, ou envie o convite por e-mail.</span>
    ${S.pwFor===selA.id?`<div class="newal" style="flex-wrap:wrap"><input class="in" id="al-pw" type="text" autocomplete="off" placeholder="Nova senha (mín. 8 caracteres)" aria-label="Nova senha da aluna" style="flex:1 1 220px"><button class="btn-main" data-act="savePw" style="padding:9px 18px">Salvar senha</button><button class="btn-sm" data-act="pwCancel">Cancelar</button></div>`:""}
    ${S.lastPw&&S.lastPw.id===selA.id?`<div class="pw-ok"><span>Senha definida. Envie para ${esc(first(selA.nome))}: o link do app, o e-mail e a senha.</span><button class="btn-sm" data-act="copyAccess">Copiar mensagem de acesso</button></div>`:""}
    <span class="acc-b"><button class="btn-sm" data-act="setPw">Definir senha</button><button class="btn-sm" data-act="reinvite">Enviar convite por e-mail</button><button class="btn-sm" data-act="copyLink">Copiar link do app</button><button class="btn-sm" data-act="editAl">Editar nome e e-mail</button>${S.confirmDelAl?`<button class="btn-sm" data-act="delAlCancel">Cancelar</button><button class="btn-sm danger-fill" data-act="delAl">Confirmar exclusão</button>`:`<button class="btn-sm danger" data-act="delAl">Excluir aluna</button>`}</span>
    ${S.confirmDelAl?`<span class="del-warn">Isso apaga o plano de treino, a dieta e o progresso de ${esc(selA.nome)}. Não dá para desfazer.</span>`:""}</div>`;
  if(!d){m.innerHTML=out+`<div class="empty">Cadastre sua primeira aluna para montar o plano dela.</div>`;return}
  const done=S.prog[S.selP]||{};
  out+=`<div class="pgrid"><section class="panel glass">`;
  out+=`<label class="field"><span class="lbl">Objetivo</span><input class="in" id="p-obj" data-f="objetivo" value="${esc(d.objetivo)}" placeholder="Ex.: emagrecimento"></label>`;
  out+=`<div class="tabs glass"><button data-act="pTab" data-v="treino" aria-pressed="${S.pTab==="treino"}">Treino</button><button data-act="pTab" data-v="dieta" aria-pressed="${S.pTab==="dieta"}">Dieta</button></div>`;
  if(S.pTab==="treino"){
    if(S.pDay>=d.treinos.length)S.pDay=0;
    d.periodo=d.periodo||{inicio:"",fim:""};
    out+=`<div class="per-ed"><label class="field"><span class="lbl">Início do plano</span><input class="in" type="date" id="per-ini" data-f="periodo.inicio" value="${esc(d.periodo.inicio)}"></label><label class="field"><span class="lbl">Término do plano</span><input class="in" type="date" id="per-fim" data-f="periodo.fim" value="${esc(d.periodo.fim)}"></label></div>`;
    d.treinos=normTreinos(d.treinos); if(S.pDay>=d.treinos.length)S.pDay=0;
    out+=`<div class="dayseg">${d.treinos.map((t,i)=>`<button class="pill" data-act="pDay" data-i="${i}" aria-pressed="${i===S.pDay}">${diaNome(t)}</button>`).join("")}${d.treinos.length<7?`<button class="pill add" data-act="addDay">+ Dia de treino</button>`:""}</div>`;
    const t=d.treinos[S.pDay];
    if(t){
      const livres=DIAS.map((n,k)=>k).filter(k=>k===t.dia||!d.treinos.some(o=>o.dia===k));
      out+=`<div class="day-ed"><label class="field"><span class="lbl">Dia da semana</span><select class="in" id="p-dia" data-act-change="setDia">${livres.map(k=>`<option value="${k}" ${k===t.dia?"selected":""}>${DIAS[k]}</option>`).join("")}</select></label><label class="field" style="flex:1"><span class="lbl">O que treina neste dia</span><input class="in big" id="p-day" data-f="treinos.${S.pDay}.nome" value="${esc(t.nome)}" placeholder="Ex.: Quadríceps + Glúteo" aria-label="O que treina neste dia"></label>${d.treinos.length>1?`<button class="pill" data-act="delDay" style="align-self:flex-end">Remover dia</button>`:""}</div>`;
      out+=t.ex.map((x,i)=>{const Lb=exInfo(x.e);const p=`treinos.${S.pDay}.ex.${i}`;return `<div class="ed"><span class="thumb">${exSvg(x.e,"thumb")}</span><div style="min-width:0"><div class="nm">${esc(Lb.nome)}</div>
        <div class="g3"><label class="field"><span class="lbl">Séries</span><input class="in" id="f-${esc(x.id)}-s" data-f="${p}.s" value="${esc(x.s)}"></label><label class="field"><span class="lbl">Reps</span><input class="in" id="f-${esc(x.id)}-r" data-f="${p}.r" value="${esc(x.r)}"></label><label class="field"><span class="lbl">Carga</span><input class="in" id="f-${esc(x.id)}-c" data-f="${p}.c" value="${esc(x.c)}"></label></div>
        <input class="in obs" id="f-${esc(x.id)}-o" data-f="${p}.o" value="${esc(x.o)}" placeholder="Recado para a aluna (opcional)" aria-label="Recado"></div>
        <button class="x" data-act="delEx" data-i="${i}" aria-label="Remover ${esc(Lb.nome)}">×</button></div>`}).join("");
      out+=`<button class="add" data-act="pickEx">+ Adicionar exercício</button>`;
    }
  } else {
    out+=d.dieta.map((ml,mi)=>`<div class="meal-ed"><div class="mh"><input class="in big" id="m-${esc(ml.id)}-n" data-f="dieta.${mi}.nome" value="${esc(ml.nome)}" aria-label="Nome da refeição"><input class="in" type="time" id="m-${esc(ml.id)}-h" data-f="dieta.${mi}.hora" value="${esc(ml.hora)}" aria-label="Horário"><button class="x" data-act="delMeal" data-i="${mi}" aria-label="Remover refeição">×</button></div>
      ${ml.opcoes.map((op,oi)=>`<div class="opt-ed">
        <div class="opt-pic-ed">${op.foto?img(op.foto,""):`<span>Sem foto</span>`}</div>
        <div class="opt-f">
          <input class="in big" id="op-t-${esc(op.id)}" data-f="dieta.${mi}.opcoes.${oi}.titulo" value="${esc(op.titulo)}" placeholder="Ex.: Opção ${oi+1} — Cuscuz com ovos" aria-label="Título da opção">
          <textarea class="in" id="op-x-${esc(op.id)}" rows="4" data-f="dieta.${mi}.opcoes.${oi}.texto" placeholder="Um item por linha&#10;Ex.: 100–120 g de cuscuz cozido&#10;2 ovos&#10;1 banana ou outra fruta" aria-label="O que comer">${esc(op.texto)}</textarea>
          <div class="btns"><label class="btn-sm">${op.foto?"Trocar foto":"Adicionar foto"}<input type="file" class="vh" id="op-f-${esc(op.id)}" data-m="${mi}" data-o="${oi}" accept="image/jpeg,image/png,image/webp"></label>${op.foto?`<button class="btn-sm danger" data-act="opRmFoto" data-m="${mi}" data-o="${oi}">Tirar foto</button>`:""}</div>
        </div>
        <button class="x" data-act="delOpt" data-m="${mi}" data-o="${oi}" aria-label="Remover opção">×</button></div>`).join("")}
      <button class="add" data-act="addOpt" data-m="${mi}" style="padding:9px">+ Opção</button></div>`).join("");
    out+=`<button class="add" data-act="addMeal">+ Refeição</button>`;
  }
  out+=`</section>`;
  // preview of what the student sees (saved version)
  const sv=byId(S.selP); const curDia=d&&d.treinos[S.pDay]?d.treinos[S.pDay].dia:null; const st=sv&&(sv.treinos.find(x=>x.dia===curDia)||null);
  out+=`<aside class="panel glass"><span class="lbl">Como a aluna vê agora</span>`;
  if(!sv||sv._novo)out+=`<div class="empty">Salve para enviar o primeiro plano.</div>`;
  else if(S.pTab==="treino"&&!st)out+=`<span style="color:var(--ink-2)">Este dia ainda não foi enviado. Toque em Salvar e enviar.</span>`;
  else if(S.pTab==="treino"&&st)out+=`<strong style="font-size:18px">${diaNome(st)} · ${esc(st.nome)}</strong><div class="list">${st.ex.map((x,i)=>`<div class="ex-row" style="grid-template-columns:22px 56px minmax(0,1fr) 28px"><span class="n">${i+1}</span><span class="thumb" style="width:56px;height:44px">${exSvg(x.e,"thumb")}</span><span><strong style="font-size:15px">${esc(exInfo(x.e).nome)}</strong><small>${esc(x.s)}×${esc(x.r)}${x.c&&x.c!=="—"?" · "+esc(x.c):""}</small></span></div>`).join("")||`<span style="color:var(--ink-2)">Sem exercícios.</span>`}</div>`;
  else out+=[...sv.dieta].sort((x,y)=>(x.hora||"").localeCompare(y.hora||"")).map(x=>`<div class="meal-h"><strong style="font-size:15px">${esc(x.nome)}</strong><span class="time">${esc(x.hora)}</span></div><div style="color:var(--ink-2);font-size:14px;margin-top:-8px">${x.opcoes.map(o=>esc(o.titulo||optLines(o)[0]||"Opção")).join(" · ")||"Sem opções"}</div>`).join("");
  out+=`<span style="font-size:13px;color:var(--ink-3)">${sv&&sv.atualizadoEm?"Última atualização "+esc(when(sv.atualizadoEm)):""}</span></aside></div>`;
  out+=`<div class="savebar glass"><span id="save-msg"></span><button class="btn-main" id="save" data-act="save" style="padding:12px 22px">Salvar e enviar</button></div>`;
  m.innerHTML=out; updateSave();
}
function updateSave(){
  const b=$("#save"),s=$("#save-msg"); if(!b)return;
  const sel=byId(S.selP); b.disabled=!S.dirty||!S.draft;
  s.textContent=S.dirty?"Alterações ainda não enviadas":(sel&&sel.atualizadoEm?`Enviado ${when(sel.atualizadoEm)}`:"Nenhuma alteração");
}
function touch(){S.dirty=true;updateSave()}
function resetDraft(){const a=byId(S.selP);S.draft=a?clone(a):null;if(S.draft)delete S.draft._novo;S.dirty=false}

/* ---------- Picker ---------- */
function renderSheet(){
  const r=$("#sheet-root"); if(S.ed){renderEditor();return} if(!S.sheet){r.innerHTML="";return}
  const ex=S.sheet.type==="ex";
  const items=ex?exIds().map(id=>{const i=exInfo(id);return `<button data-act="pick" data-id="${esc(id)}"><span class="thumb">${exSvg(id,"thumb")}</span><b>${esc(i.nome)}</b><small>${esc(i.grupo)}</small></button>`})
    :foodIds().map(id=>{const i=foodInfo(id);return `<button data-act="pick" data-id="${esc(id)}"><span class="fi">${foodSvg(id)}</span><b>${esc(i.nome)}</b><small>${esc(i.q)}</small></button>`});
  items.unshift(`<button data-act="newFromPicker" style="border-style:dashed;justify-content:center;min-height:120px"><b>+ Criar novo</b><small>com a sua foto</small></button>`);
  r.innerHTML=`<div class="sheet-bg" data-act="closeSheet"><div class="sheet" role="dialog" aria-modal="true" aria-label="${ex?"Escolher exercício":"Escolher alimento"}"><div class="sheet-h"><h3>Escolher <b>${ex?"exercício":"alimento"}</b></h3><button class="x" data-act="closeSheet" aria-label="Fechar">×</button></div><div class="pick">${items.join("")}</div></div></div>`;
}

/* ---------- Biblioteca ---------- */
function rLib(){
  S.libTab="ex"; const m=$("#main"), ex=true;
  let out=`<div class="head"><div class="hello"><h1>Sua <b>biblioteca</b></h1><p>Exercícios com as suas fotos. O que você cadastra aqui fica salvo e pronto para usar nos treinos.</p></div></div>`;
  out+=`<div class="libbar"><span class="lbl">${exIds().length} exercícios</span><button class="btn-main" data-act="newItem" style="padding:12px 20px">+ Novo ${ex?"exercício":"alimento"}</button></div>`;
  const ids=ex?exIds():foodIds();
  out+=`<div class="libgrid">${ids.map(id=>{const i=ex?exInfo(id):foodInfo(id);const badge=i.foto?"Sua foto":i.custom?"Sem foto":"";
    return `<button class="libcard" data-act="editItem" data-k="${ex?"ex":"food"}" data-id="${esc(id)}"><span class="pic ${ex?"":"food"}">${ex?exSvg(id,"card"):foodSvg(id)}${badge?`<span class="badge">${badge}</span>`:""}</span><span class="b"><strong>${esc(i.nome)}</strong><small>${esc(ex?(i.grupo||"Sem grupo"):(i.q||""))}${i.custom?" · criado por você":""}</small></span></button>`}).join("")}</div>`;
  m.innerHTML=out;
}
function openEditor(kind,id,addAfter){
  const i=id?(kind==="ex"?exInfo(id):foodInfo(id)):null;
  S.ed={kind,id:id||null,addAfter:addAfter||null,nome:i?i.nome:"",grupo:i?i.grupo||"":"",q:i?i.q||"":"",
    dicas:kind==="ex"?[...((i&&i.dicas)||[]),"","",""].slice(0,3):[],foto:i?i.foto||null:null,fotoFim:i?i.fotoFim||null:null,
    newA:null,newB:null,pA:null,pB:null,rmA:false,rmB:false,confirmDel:false,busy:false};
  renderSheet(); setTimeout(()=>$("#ed-nome")?.focus(),0);
}
function closeEditor(){const e=S.ed;if(e)[e.pA,e.pB].forEach(u=>u&&URL.revokeObjectURL(u));S.ed=null;renderSheet()}
function renderEditor(){
  const e=S.ed, ex=e.kind==="ex", canUp=S.role==="personal";
  const slot=(k,label)=>{const K=k.toUpperCase(),p=e["p"+K],cur=k==="a"?(e.rmA?null:e.foto):(e.rmB?null:e.fotoFim);
    let view;
    if(p)view=`<img class="ph" src="${p}" alt="Prévia da foto">`;
    else if(cur)view=img(cur,"Foto atual");
    else if(k==="a"&&ex&&LIB[e.id])view=exArt(e.id,"thumb");
    else if(k==="a"&&!ex&&FOODS[e.id])view=`<svg viewBox="0 0 48 48" style="width:50%;height:50%" aria-hidden="true">${FOODS[e.id].svg}</svg>`;
    else view=`<span>Nenhuma foto ainda</span>`;
    const has=!!(p||cur);
    return `<div class="slot"><span class="lbl">${label}</span><div class="pv">${view}</div><div class="btns">${canUp?`<label class="btn-sm">${has?"Trocar foto":"Escolher foto"}<input type="file" class="vh" id="ed-f${k}" accept="image/jpeg,image/png,image/webp"></label>`:""}${has?`<button class="btn-sm danger" data-act="edRm" data-s="${k}">Remover</button>`:""}</div></div>`};
  const grupos=[...new Set(exIds().map(x=>exInfo(x).grupo).filter(Boolean))];
  const built=e.id&&(ex?LIB[e.id]:FOODS[e.id]);
  let f=`<label class="field"><span class="lbl">Nome</span><input class="in big" id="ed-nome" data-e="nome" value="${esc(e.nome)}" placeholder="${ex?"Ex.: Cadeira extensora":"Ex.: Tapioca"}"></label>`;
  f+=ex?`<label class="field"><span class="lbl">Grupo muscular</span><input class="in" id="ed-grupo" data-e="grupo" list="ed-grupos" value="${esc(e.grupo)}" placeholder="Ex.: Pernas"><datalist id="ed-grupos">${grupos.map(g=>`<option value="${esc(g)}">`).join("")}</datalist></label>`
       :`<label class="field"><span class="lbl">Quantidade padrão</span><input class="in" id="ed-q" data-e="q" value="${esc(e.q)}" placeholder="Ex.: 100 g"></label>`;
  f+=`<div class="slots">${ex?slot("a","Foto da posição inicial")+slot("b","Foto da posição final (opcional)"):slot("a","Foto do alimento")}</div>`;
  if(!canUp)f+=`<div class="info">Enviar fotos é só para quem edita o app.</div>`;
  if(ex)f+=`<div class="field"><span class="lbl">Como fazer (aparece para a aluna)</span>${e.dicas.map((d,i)=>`<input class="in" id="ed-d${i}" data-e="dicas.${i}" value="${esc(d)}" placeholder="Passo ${i+1}">`).join("")}</div>`;
  const del=e.id&&!built?`<button class="btn-sm danger" data-act="edDel">${e.confirmDel?"Confirmar exclusão":"Excluir"}</button>`:"";
  f+=`<div class="foot">${del}<div class="r"><button class="btn-sm" data-act="closeSheet">Cancelar</button><button class="btn-main" data-act="edSave" style="padding:11px 22px" ${e.busy?"disabled":""}>${e.busy?"Salvando…":"Salvar"}</button></div></div>`;
  $("#sheet-root").innerHTML=`<div class="sheet-bg" data-act="closeSheet"><div class="sheet" role="dialog" aria-modal="true" aria-label="${e.id?"Editar":"Novo"} ${ex?"exercício":"alimento"}"><div class="sheet-h"><h3>${e.id?"Editar":"Novo"} <b>${ex?"exercício":"alimento"}</b></h3><button class="x" data-act="closeSheet" aria-label="Fechar">×</button></div>${f}</div></div>`;
}
async function prep(file){
  if(!file)return null;
  if(!/^image\/(jpeg|png|webp)$/.test(file.type)){toast("Use uma foto JPG, PNG ou WebP.");return null}
  try{
    const bmp=await createImageBitmap(file), max=1600, sc=Math.min(1,max/Math.max(bmp.width,bmp.height));
    if(sc===1&&file.size<3e6)return file;
    const c=document.createElement("canvas");c.width=Math.round(bmp.width*sc);c.height=Math.round(bmp.height*sc);
    c.getContext("2d").drawImage(bmp,0,0,c.width,c.height);
    const type=file.type==="image/png"?"image/png":"image/jpeg";
    return await new Promise(r=>c.toBlob(b=>r(b||file),type,.86));
  }catch(err){return file}
}
const msgUp=err=>(err&&/payload too large|exceeded/i.test(err.message||"")?"A foto é grande demais. Use uma imagem menor.":null)||({too_large:"A foto é grande demais. Use uma imagem de até 20 MB.",unsupported_type:"Formato não aceito. Use JPG, PNG ou WebP.",quota_or_state:"O espaço para fotos acabou. Remova fotos que não usa mais.",rate_limited:"Muitos envios seguidos. Espere um pouco e tente de novo.",invalid_argument:"Você não tem permissão para salvar na biblioteca.",not_granted:"Enviar fotos é só para quem edita o app."}[err&&err.code]||"Não foi possível salvar. Tente de novo em instantes.");
async function saveItem(){
  const e=S.ed; if(!e||e.busy)return;
  const nome=e.nome.trim(); if(!nome){toast("Dê um nome para o item.");return}
  e.busy=true; renderSheet();
  const ex=e.kind==="ex", id=e.id||("c-"+uid()), prev=S.lib[id]||{};
  try{
    const up=async b=>{const type=b.type||"image/jpeg",ext=type==="image/png"?"png":type==="image/webp"?"webp":"jpg";
      const path=`${id}/${Date.now()}-${uid()}.${ext}`;
      const {error}=await SB.storage.from("fotos").upload(path,b,{contentType:type,upsert:false});
      if(error)throw error; return path};
    let foto=e.rmA?null:e.foto, fotoFim=e.rmB?null:e.fotoFim;
    if(e.newA)foto=await up(e.newA);
    if(e.newB)fotoFim=await up(e.newB);
    const data={tipo:e.kind,nome,foto:foto||null,atualizadoEm:Date.now()};
    if(ex){data.grupo=e.grupo.trim();data.dicas=e.dicas.map(s=>s.trim()).filter(Boolean);data.fotoFim=fotoFim||null}
    else data.q=e.q.trim();
    {const {error}=await SB.from("biblioteca").upsert({id,tipo:data.tipo,nome:data.nome,grupo:data.grupo||"",q:data.q||"",dicas:data.dicas||[],foto:data.foto,foto_fim:data.fotoFim||null,atualizado_em:new Date().toISOString()});if(error)throw error}
    S.lib[id]=data;
    {const olds=[prev.foto,prev.fotoFim].filter(o=>o&&o!==data.foto&&o!==data.fotoFim);if(olds.length)SB.storage.from("fotos").remove(olds).catch(()=>{})}
    const after=e.addAfter; closeEditor();
    if(after&&S.draft){
      if(after.type==="ex")S.draft.treinos[S.pDay].ex.push({id:uid(),e:id,s:"3",r:"12",c:"",o:""});
      else S.draft.dieta[after.m].itens.push({f:id,q:data.q||"1 porção"});
      touch();
    }
    render(); toast(after?"Salvo na biblioteca e adicionado ao plano.":"Salvo na biblioteca.");
  }catch(err){e.busy=false;renderSheet();toast(msgUp(err))}
}
async function delItem(){
  const e=S.ed, id=e.id;
  const inPlan=a=>a&&(a.treinos.some(t=>t.ex.some(x=>x.e===id))||a.dieta.some(m=>(m.itens||[]).some(i=>i.f===id)));
  if(S.alunos.some(inPlan)||inPlan(S.draft)){toast("Este item está em um plano. Tire dos planos antes de excluir.");return}
  if(!e.confirmDel){e.confirmDel=true;renderSheet();return}
  const prev=S.lib[id]||{};
  try{
    {const {error}=await SB.from("biblioteca").delete().eq("id",id);if(error)throw error}
    delete S.lib[id];
    {const olds=[prev.foto,prev.fotoFim].filter(Boolean);if(olds.length)SB.storage.from("fotos").remove(olds).catch(()=>{})}
    closeEditor(); render(); toast("Item excluído da biblioteca.");
  }catch(err){toast("Não foi possível excluir. Tente de novo.")}
}

/* ---------- Actions ---------- */
async function save(){
  if(!S.draft)return;
  const body=clone(S.draft); body.atualizadoEm=Date.now(); const id=body.id; delete body.id; delete body._novo;
  const nome=first(body.nome); $("#save").disabled=true;
  try{
    const {error}=await SB.from("alunas").update({nome:body.nome,objetivo:body.objetivo||"",plano:{treinos:body.treinos,dieta:body.dieta,periodo:body.periodo||{inicio:"",fim:""}},atualizado_em:new Date(body.atualizadoEm).toISOString()}).eq("id",id);
    if(error)throw error;
    const i=S.alunos.findIndex(a=>a.id===id); if(i>=0)S.alunos[i]={id,...body};
    S.dirty=false; S.aSel=id; resetDraft(); render(); toast(`Enviado. Já aparece no app de ${nome}.`);
  }catch(e){updateSave();toast("Não foi possível salvar. Confira a internet e tente de novo.")}
}
async function toggleDone(xid){
  const id=aluna().id, f={...(S.prog[id]||{})};
  if(f[xid])delete f[xid]; else f[xid]=true;
  S.prog[id]=f; render();
  const {error}=await SB.from("progresso").upsert({aluna_id:id,feitos:f,atualizado_em:new Date().toISOString()});
  if(error)toast("Não foi possível registrar. Confira a internet e tente de novo.");
}
async function createAluna(){
  const nome=(($("#new-name")||{}).value||"").trim(), email=(($("#new-email")||{}).value||"").trim().toLowerCase();
  if(!nome){toast("Digite o nome da aluna.");return}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){toast("Digite um e-mail válido. É com ele que a aluna vai entrar.");return}
  const plano={periodo:{inicio:"",fim:""},treinos:[{id:uid(),dia:0,nome:"",ex:[]}],dieta:[{id:uid(),nome:"Café da manhã",hora:"07:00",opcoes:[]}]};
  const {data,error}=await SB.from("alunas").insert({nome,email,objetivo:"",plano}).select().single();
  if(error){toast(/duplicate|unique/i.test(error.message||"")?"Esse e-mail já está cadastrado.":"Não foi possível cadastrar. Tente de novo.");return}
  S.alunos.push(rowToAluna(data)); S.alunos.sort((a,b)=>a.nome.localeCompare(b.nome));
  S.adding=false; S.selP=data.id; resetDraft(); S.pTab="treino"; S.pDay=0;
  render(); invite(email,true);
}
async function invite(email,isNew){
  toast(`Enviando convite para ${email}…`);
  try{
    const {data,error}=await SB.functions.invoke(CFG.FUNCAO||"convidar-aluna",{body:{email,redirectTo:APP_URL}});
    if(error){let msg="";try{msg=(await error.context.json()).error||""}catch(e){} throw new Error(msg||error.message)}
    if(data&&data.jaTemAcesso)toast("Ela já tem acesso. É só entrar pelo link do app com esse e-mail.");
    else toast(isNew?`Convite enviado para ${email}. Agora monte o plano e salve.`:`Convite reenviado para ${email}.`);
  }catch(e){toast((isNew?"Aluna cadastrada, mas o convite não foi enviado. ":"O convite não foi enviado. ")+(e.message||"Use o botão Reenviar convite."))}
}
async function saveAlData(){
  const a=byId(S.selP); if(!a)return;
  const nome=(($("#ed-al-nome")||{}).value||"").trim(), email=(($("#ed-al-email")||{}).value||"").trim().toLowerCase();
  if(!nome){toast("Digite o nome da aluna.");return}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){toast("Digite um e-mail válido.");return}
  const mudouEmail=email!==(a.email||"").toLowerCase();
  const {error}=await SB.from("alunas").update({nome,email}).eq("id",a.id);
  if(error){toast(/duplicate|unique/i.test(error.message||"")?"Esse e-mail já é de outra aluna.":"Não foi possível salvar. Tente de novo.");return}
  a.nome=nome; a.email=email; if(S.draft){S.draft.nome=nome;S.draft.email=email}
  S.alunos.sort((x,y)=>x.nome.localeCompare(y.nome));
  S.editAl=false; render();
  if(mudouEmail)invite(email,false); else toast("Dados atualizados.");
}
async function delAluna(){
  const a=byId(S.selP); if(!a)return;
  const {error}=await SB.from("alunas").delete().eq("id",a.id);
  if(error){toast("Não foi possível excluir. Tente de novo.");return}
  S.alunos=S.alunos.filter(x=>x.id!==a.id); delete S.prog[a.id];
  S.confirmDelAl=false; S.selP=S.alunos[0]?.id||null; if(S.aSel===a.id)S.aSel=S.selP;
  resetDraft(); render(); toast(`${a.nome} foi excluída.`);
}
async function saveAlunaPw(){
  const a=byId(S.selP); if(!a)return;
  const senha=(($("#al-pw")||{}).value||"").trim();
  if(senha.length<8){toast("A senha precisa ter pelo menos 8 caracteres.");return}
  const btn=document.querySelector('[data-act="savePw"]'); if(btn){btn.disabled=true;btn.textContent="Salvando…"}
  try{
    const {data,error}=await SB.functions.invoke(CFG.FUNCAO||"convidar-aluna",{body:{acao:"senha",email:a.email,senha}});
    if(error){let msg="";try{msg=(await error.context.json()).error||""}catch(e){} throw new Error(msg||error.message)}
    S.pwFor=null; S.lastPw={id:a.id,email:a.email,senha}; render(); toast("Senha definida.");
  }catch(e){if(btn){btn.disabled=false;btn.textContent="Salvar senha"} toast("Não foi possível definir a senha. "+(e.message||""))}
}
async function copyAccess(){
  const a=byId(S.selP); if(!a||!S.lastPw)return;
  const msg=`Oi, ${first(a.nome)}! Seu treino está no Evozep.\nAcesse: ${APP_URL}\nToque em "Entrar com e-mail e senha".\nE-mail: ${S.lastPw.email}\nSenha: ${S.lastPw.senha}`;
  try{await navigator.clipboard.writeText(msg);toast("Mensagem copiada. Cole no WhatsApp dela.")}
  catch(e){toast("Não deu para copiar. Envie: "+APP_URL+" · "+S.lastPw.email+" · "+S.lastPw.senha)}
}
async function copyLink(){
  try{await navigator.clipboard.writeText(APP_URL);toast("Link copiado. Envie para a aluna pelo WhatsApp.")}
  catch(e){toast("Link do app: "+APP_URL)}
}
function pick(id){
  const d=S.draft;
  if(S.sheet.type==="ex")d.treinos[S.pDay].ex.push({id:uid(),e:id,s:"3",r:"12",c:"",o:""});
  else d.dieta[S.sheet.m].itens.push({f:id,q:foodInfo(id).q||"1 porção"});
  S.sheet=null; renderSheet(); touch(); render();
}
function go(r){S.route=r;S.detailOpen=false;render();window.scrollTo({top:0})}

document.addEventListener("click",e=>{
  const t=e.target.closest("[data-act]"); if(!t)return;
  const act=t.dataset.act, d=S.draft;
  if(act==="closeSheet"){if(e.target!==t&&!t.classList.contains("x"))return;if(S.ed){closeEditor();return}S.sheet=null;renderSheet();return}
  switch(act){
    case "go": go(t.dataset.r); break;
    case "tema": if(window.EvozepTema){EvozepTema.set(t.dataset.v); renderTheme(); toast("Tema: "+TN[t.dataset.v])} break;
    case "wday": S.wday=+t.dataset.i; render(); break;
    case "start": S.tDay=+t.dataset.i; S.detail=null; go("treino"); break;
    case "tDay": S.tDay=+t.dataset.i; S.detail=null; render(); break;
    case "detail": S.detail=t.dataset.id; S.detailOpen=true; render(); if(!isMobile())document.querySelector(".detail")?.scrollIntoView({block:"nearest"}); break;
    case "closeDetail": S.detailOpen=false; render(); break;
    case "nextEx": S.detail=t.dataset.id; S.detailOpen=true; render(); if(isMobile()){const w=document.querySelector(".detail-wrap");if(w)w.scrollTop=0}else document.querySelector(".detail")?.scrollIntoView({block:"start",behavior:"smooth"}); break;
    case "finishEx": S.detailOpen=false; S.detail=null; render(); window.scrollTo({top:0}); toast("Treino finalizado. Mandou bem! 💪"); break;
    case "selP": if(S.dirty&&t.dataset.id!==S.selP){toast("Salve as alterações antes de trocar de aluna.");return} S.editAl=false; S.confirmDelAl=false; S.pwFor=null; S.lastPw=null; S.selP=t.dataset.id; S.pDay=0; resetDraft(); render(); break;
    case "addAluna": if(S.dirty){toast("Salve as alterações antes de criar outra aluna.");return} S.adding=!S.adding; render(); if(S.adding)$("#new-name")?.focus(); break;
    case "createAluna": createAluna(); break;
    case "copyLink": copyLink(); break;
    case "editAl": S.editAl=true; S.confirmDelAl=false; render(); $("#ed-al-nome")?.focus(); break;
    case "editAlCancel": S.editAl=false; render(); break;
    case "editAlSave": saveAlData(); break;
    case "delAl": if(!S.confirmDelAl){if(S.dirty){toast("Salve ou descarte as alterações antes de excluir.");return} S.confirmDelAl=true; render()} else delAluna(); break;
    case "delAlCancel": S.confirmDelAl=false; render(); break;
    case "setPw": S.pwFor=S.selP; S.lastPw=null; render(); $("#al-pw")?.focus(); break;
    case "pwCancel": S.pwFor=null; render(); break;
    case "savePw": saveAlunaPw(); break;
    case "copyAccess": copyAccess(); break;
    case "reinvite": {const a=byId(S.selP); if(a)invite(a.email,false); break}
    case "sendLink": sendLink(); break;
    case "verifyCode": verifyCode(); break;
    case "pwToggle": S.pwMode=!S.pwMode; S.loginErr=null; render(); setTimeout(()=>$(S.pwMode?"#pw-email":"#login-email")?.focus(),0); break;
    case "pwLogin": pwLogin(); break;
    case "logout": SB.auth.signOut(); break;
    case "again": S.sent=null; render(); break;
    case "pTab": S.pTab=t.dataset.v; render(); break;
    case "pDay": S.pDay=+t.dataset.i; render(); break;
    case "addDay": {let k=0;while(k<7&&d.treinos.some(o=>o.dia===k))k++; if(k>=7){toast("Todos os dias da semana já têm treino.");break}
      const nt={id:uid(),dia:k,nome:"",ex:[]}; d.treinos.push(nt); d.treinos=normTreinos(d.treinos); S.pDay=d.treinos.findIndex(o=>o.id===nt.id); touch(); render(); setTimeout(()=>$("#p-day")?.focus(),0); break}
    case "delDay": d.treinos.splice(S.pDay,1); S.pDay=0; touch(); render(); break;
    case "delEx": d.treinos[S.pDay].ex.splice(+t.dataset.i,1); touch(); render(); break;
    case "pickEx": S.sheet={type:"ex"}; renderSheet(); break;
    case "pickFood": S.sheet={type:"food",m:+t.dataset.m}; renderSheet(); break;
    case "pick": pick(t.dataset.id); break;
    case "delFood": d.dieta[+t.dataset.m].itens.splice(+t.dataset.i,1); touch(); render(); break;
    case "delMeal": d.dieta.splice(+t.dataset.i,1); touch(); render(); break;
    case "addOpt": {const ml=d.dieta[+t.dataset.m]; ml.opcoes.push({id:uid(),titulo:`Opção ${ml.opcoes.length+1}`,foto:null,texto:""}); touch(); render(); break}
    case "delOpt": d.dieta[+t.dataset.m].opcoes.splice(+t.dataset.o,1); touch(); render(); break;
    case "opRmFoto": d.dieta[+t.dataset.m].opcoes[+t.dataset.o].foto=null; touch(); render(); break;
    case "addMeal": d.dieta.push({id:uid(),nome:"Nova refeição",hora:"10:00",opcoes:[]}); touch(); render(); break;
    case "save": save(); break;
    case "libTab": S.libTab=t.dataset.v; render(); break;
    case "newItem": openEditor(S.libTab,null); break;
    case "editItem": openEditor(t.dataset.k,t.dataset.id); break;
    case "newFromPicker": {const after={...S.sheet}; S.sheet=null; openEditor(after.type,null,after); break}
    case "edRm": {const K=t.dataset.s.toUpperCase(); if(S.ed["p"+K])URL.revokeObjectURL(S.ed["p"+K]); S.ed["p"+K]=null; S.ed["new"+K]=null; S.ed["rm"+K]=true; renderSheet(); break}
    case "edSave": saveItem(); break;
    case "edDel": delItem(); break;
  }
});
document.addEventListener("input",e=>{const ds=e.target.dataset||{}; if(ds.f&&S.draft){setPath(S.draft,ds.f,e.target.value);touch()} if(ds.e&&S.ed)setPath(S.ed,ds.e,e.target.value)});
document.addEventListener("change",async e=>{
  if(e.target.id==="p-dia"&&S.draft){const cur=S.draft.treinos[S.pDay]; if(cur){cur.dia=+e.target.value; S.draft.treinos=normTreinos(S.draft.treinos); S.pDay=S.draft.treinos.findIndex(o=>o.id===cur.id); touch(); render()} return}
  if(e.target.id==="a-sel"){S.aSel=e.target.value;S.tDay=0;S.detail=null;render()}
  if(/^op-f-/.test(e.target.id)&&S.draft){
    const mi=+e.target.dataset.m, oi=+e.target.dataset.o, b=await prep(e.target.files[0]); if(!b)return;
    toast("Enviando foto…");
    const type=b.type||"image/jpeg", ext=type==="image/png"?"png":type==="image/webp"?"webp":"jpg";
    const path=`dieta/${Date.now()}-${uid()}.${ext}`;
    const {error}=await SB.storage.from("fotos").upload(path,b,{contentType:type,upsert:false});
    if(error){toast(msgUp(error));return}
    const op=S.draft.dieta[mi]&&S.draft.dieta[mi].opcoes[oi]; if(!op)return;
    op.foto=path; touch(); render(); toast("Foto adicionada. Toque em Salvar e enviar.");
  }
  if(/^ed-f[ab]$/.test(e.target.id)&&S.ed){const K=e.target.id.slice(-1).toUpperCase();const b=await prep(e.target.files[0]);if(!b||!S.ed)return;
    if(S.ed["p"+K])URL.revokeObjectURL(S.ed["p"+K]); S.ed["new"+K]=b; S.ed["p"+K]=URL.createObjectURL(b); S.ed["rm"+K]=false; renderSheet()}
});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&(e.target.id==="new-name"||e.target.id==="new-email"))createAluna(); if(e.key==="Enter"&&e.target.id==="login-email")sendLink(); if(e.key==="Enter"&&e.target.id==="login-code")verifyCode(); if(e.key==="Enter"&&(e.target.id==="pw-pass"||e.target.id==="pw-email"))pwLogin(); if(e.key==="Escape"){if(S.ed){closeEditor()}else if(S.sheet){S.sheet=null;renderSheet()}else if(S.detailOpen){S.detailOpen=false;render()}}});

document.getElementById("mlogo").innerHTML=document.getElementById("logo").innerHTML;

/* ---------- Supabase: data ---------- */
function rowToAluna(r){return {id:r.id,nome:r.nome,email:r.email,objetivo:r.objetivo||"",
  treinos:normTreinos(r.plano&&r.plano.treinos),dieta:((r.plano&&r.plano.dieta)||[]).map(normMeal),
  periodo:Object.assign({inicio:"",fim:""},(r.plano&&r.plano.periodo)||{}),
  atualizadoEm:r.atualizado_em?Date.parse(r.atualizado_em):0}}
async function loadAll(){
  const [al,pr,bi]=await Promise.all([
    SB.from("alunas").select("*").order("nome"),
    SB.from("progresso").select("*"),
    SB.from("biblioteca").select("*")]);
  if(al.error)throw al.error;
  S.alunos=(al.data||[]).map(rowToAluna);
  S.prog={}; (pr.data||[]).forEach(r=>S.prog[r.aluna_id]=r.feitos||{});
  S.lib={}; (bi.data||[]).forEach(r=>S.lib[r.id]={tipo:r.tipo,nome:r.nome,grupo:r.grupo||"",q:r.q||"",dicas:r.dicas||[],foto:r.foto||null,fotoFim:r.foto_fim||null});
  if(!byId(S.selP))S.selP=S.alunos[0]?.id||null;
  if(!byId(S.aSel))S.aSel=S.alunos[0]?.id||null;
  if(!S.dirty)resetDraft();
}
let refreshTimer=null, channel=null;
function scheduleRefresh(){
  clearTimeout(refreshTimer);
  refreshTimer=setTimeout(async()=>{
    try{await loadAll()}catch(e){return}
    if(S.gate)return;
    if(S.route!=="personal"||!S.dirty)render(); else updateSave();
    if(S.sheet&&!S.ed)renderSheet();
  },250);
}
function subscribe(){
  if(channel)return;
  channel=SB.channel("evozep-sync");
  ["alunas","progresso","biblioteca"].forEach(t=>channel.on("postgres_changes",{event:"*",schema:"public",table:t},scheduleRefresh));
  channel.subscribe();
}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&S.user&&!S.gate)scheduleRefresh()});

/* ---------- Entrada (login por link ou código no e-mail) ---------- */
(function readLinkError(){
  const p=new URLSearchParams(location.hash.slice(1)), q=new URLSearchParams(location.search);
  const code=p.get("error_code")||q.get("error_code"), desc=p.get("error_description")||q.get("error_description");
  if(!code&&!desc)return;
  S.loginErr=/expired|invalid|used/i.test((code||"")+" "+(desc||""))
    ?"Esse link expirou ou já foi usado. Peça um novo e use só o e-mail mais recente, ou entre com o código de 6 dígitos."
    :"Não foi possível entrar com esse link. Peça um novo ou use o código do e-mail.";
  history.replaceState(null,"",location.pathname);
})();
const LOGO=()=>`<div style="width:150px">${document.getElementById("logo").innerHTML}</div>`;
const card=inner=>`<div class="gate"><section class="gate-card glass">${LOGO()}${inner}</section></div>`;
function gLoading(){return card(`<p class="gate-p">Carregando seu plano…</p>`)}
function gLogin(){
  const err=S.loginErr?`<div class="info" style="border-color:rgba(179,80,44,.35);color:var(--alert)">${esc(S.loginErr)}</div>`:"";
  if(S.pwMode)return card(`<h1>Entrar com <b>senha</b></h1><p class="gate-p">Use o seu e-mail e a senha que o seu personal te passou.</p>
    <label class="field"><span class="lbl">E-mail</span><input class="in" id="pw-email" type="email" autocomplete="username" placeholder="voce@email.com"></label>
    <label class="field"><span class="lbl">Senha</span><input class="in" id="pw-pass" type="password" autocomplete="current-password" placeholder="Sua senha"></label>
    <button class="btn-main" data-act="pwLogin">Entrar</button>
    <button class="btn-sm" data-act="pwToggle">Voltar para o acesso por e-mail</button>`);
  if(S.sent)return card(`<h1>Confira seu <b>e-mail</b></h1><p class="gate-p">Se <b>${esc(S.sent)}</b> estiver cadastrado, você vai receber um e-mail de acesso. Toque no link do e-mail ou digite aqui o código que vem nele.</p>${err}
    <label class="field"><span class="lbl">Código do e-mail</span><input class="in" id="login-code" inputmode="numeric" autocomplete="one-time-code" maxlength="10" placeholder="123456"></label>
    <button class="btn-main" data-act="verifyCode">Entrar com o código</button>
    <p class="gate-p" style="font-size:13px">Não chegou em alguns minutos? Veja o spam e confirme com seu personal se o e-mail cadastrado é este.</p><button class="btn-sm" data-act="again">Usar outro e-mail</button>`);
  return card(`<h1>Entre no <b>Evozep</b></h1><p class="gate-p">Digite o e-mail que o seu personal cadastrou para receber um código de acesso, ou entre com a senha que ele te passou.</p>${err}
    <label class="field"><span class="lbl">Seu e-mail</span><input class="in" id="login-email" type="email" autocomplete="email" placeholder="voce@email.com"></label>
    <button class="btn-main" data-act="sendLink">Enviar link de acesso</button>
    <button class="btn-sm" data-act="pwToggle" style="align-self:center">Entrar com e-mail e senha</button>`);
}
function gNotRegistered(){return card(`<h1>Quase <b>lá</b></h1><p class="gate-p">O e-mail <b>${esc(S.user&&S.user.email)}</b> ainda não foi cadastrado. Peça para o seu personal cadastrar você com esse e-mail e depois entre de novo.</p><button class="btn-sm" data-act="logout">Sair e usar outro e-mail</button>`)}
function gError(){return card(`<h1>Algo deu <b>errado</b></h1><p class="gate-p">Não conseguimos carregar seus dados. Confira a internet e recarregue a página.</p><button class="btn-sm" data-act="logout">Sair</button>`)}
async function sendLink(){
  const email=(($("#login-email")||{}).value||"").trim().toLowerCase();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){toast("Digite um e-mail válido.");return}
  const btn=document.querySelector('[data-act="sendLink"]'); if(btn){btn.disabled=true;btn.textContent="Enviando…"}
  const {error}=await SB.auth.signInWithOtp({email,options:{emailRedirectTo:APP_URL,shouldCreateUser:false}});
  const notAllowed=error&&/signup|not allowed|not found|user/i.test(error.message||"")&&!/rate|seconds/i.test(error.message||"");
  if(error&&!notAllowed){if(btn){btn.disabled=false;btn.textContent="Enviar link de acesso"} toast(/rate|seconds/i.test(error.message||"")?"Muitos pedidos seguidos. Espere alguns minutos e tente de novo.":"Não foi possível enviar o link. Tente de novo.");return}
  S.sent=email; S.loginErr=null; render(); setTimeout(()=>$("#login-code")?.focus(),0);
}
async function pwLogin(){
  const email=(($("#pw-email")||{}).value||"").trim().toLowerCase(), password=($("#pw-pass")||{}).value||"";
  if(!email||!password){toast("Preencha e-mail e senha.");return}
  const btn=document.querySelector('[data-act="pwLogin"]'); if(btn){btn.disabled=true;btn.textContent="Entrando…"}
  const {error}=await SB.auth.signInWithPassword({email,password});
  if(error){if(btn){btn.disabled=false;btn.textContent="Entrar"} toast(/rate|many/i.test(error.message||"")?"Muitas tentativas. Espere alguns minutos.":"E-mail ou senha incorretos.");}
}
async function verifyCode(){
  const token=(($("#login-code")||{}).value||"").replace(/\D/g,"");
  if(token.length<6){toast("Digite o código que veio no e-mail.");return}
  const btn=document.querySelector('[data-act="verifyCode"]'); if(btn){btn.disabled=true;btn.textContent="Entrando…"}
  const {error}=await SB.auth.verifyOtp({email:S.sent,token,type:"email"});
  if(error){if(btn){btn.disabled=false;btn.textContent="Entrar com o código"} toast("Código inválido ou vencido. Use o do e-mail mais recente.");}
}

async function boot(sess){
  if(!sess){S.pwMode=false;S.lastPw=null;S.user=null;S.role=null;S.alunos=[];S.lib={};S.prog={};S.draft=null;S.gate=gLogin;render();return}
  if(S.user&&S.user.id===sess.user.id&&!S.gate)return;
  S.user=sess.user; S.sent=null;
  S.gate=gLoading; render();
  try{
    const r=await SB.rpc("is_personal"); if(r.error)throw r.error;
    S.role=r.data===true?"personal":"aluna";
    await loadAll();
  }catch(e){S.gate=gError;render();return}
  if(S.role==="aluna"&&!S.alunos.length){S.gate=gNotRegistered;render();return}
  if(S.role==="aluna")S.aSel=S.alunos[0].id;
  const st=$("#status"); st.classList.add("live"); st.querySelector("span").textContent=S.role==="personal"?"Personal conectado":"Conectada";
  S.gate=null; S.route=S.role==="personal"?"personal":"home"; render(); subscribe();
}
SB.auth.onAuthStateChange((ev,sess)=>{
  if(ev==="SIGNED_OUT"){if(channel){SB.removeChannel(channel);channel=null} boot(null);return}
  if(ev==="INITIAL_SESSION"||ev==="SIGNED_IN")setTimeout(()=>boot(sess),0);
});
