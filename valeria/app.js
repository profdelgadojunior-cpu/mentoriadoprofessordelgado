/* Plano da Valéria — PC-TO · Mentoria Prof. Delgado Junior
   Plano adaptativo: os dias passados ficam guardados; o futuro é refeito a cada abertura,
   levando para frente o conteúdo que ainda não foi estudado. Tudo é salvo no próprio aparelho. */
(function(){
'use strict';

// ---------- edital (Edital nº 1 – PCTO, de 17/12/2026) ----------
// [id, nome, questões, fator de dificuldade, tópicos: [item, conteúdo, peso relativo]]
const D=[
 ['inf','Informática',17,1.0,[['1.1–1.3','Windows 10 e 11: janelas, atalhos, Explorador de Arquivos e configurações',3],['2.1','Word: formatação, listas, tabelas, estilos, cabeçalho, PDF',2],['2.2','Excel: fórmulas, referências, funções, filtros, gráficos e tabela dinâmica',4],['2.3','PowerPoint e integração com Word e Excel',1],['3.1','Internet, intranet, nuvem, navegadores, deep web e dark web',2],['3.2–3.3','Correio eletrônico e sítios de busca',1],['3.4–3.5','Segurança de acessos, backup e nuvem',1],['4.1','IPv4, IPv6, portas lógicas, NAT e CGNAT',2],['4.2','DNS, HTTP, HTTPS, SMTP e IMAP',1],['4.3','VPN, proxy e rede Tor',1],['4.4–4.5','Registros de conexão e de acesso; cabeçalho de e-mail',2],['5.1–5.2','Princípios da segurança, MFA, certificação e assinatura digital',2],['5.3','Criptografia simétrica e assimétrica; hash',1],['5.4','Códigos maliciosos',1],['6.1–6.3','Engenharia social, phishing, SIM swap, fraudes e deepfake',2],['7.1–7.3','Evidências digitais, metadados, preservação e cadeia de custódia',2],['8.1–8.2','IMEI, SIM, eSIM, ERB, geolocalização e backup em nuvem',1],['9.1','OSINT: operadores de busca, redes sociais e preservação',1],['10.1–10.3','Dados, bancos de dados, análise de vínculos e IA generativa',2],['11.1','Criptoativos: blockchain, wallets, chaves e exchanges',1],['12.1','Marco Civil da Internet e Decreto nº 8.771/2016',2],['12.2','LGPD: conceitos e segurança pública',1],['12.3–12.4','Lei nº 12.737/2012 e Convenção de Budapeste',1]]],
 ['por','Língua Portuguesa',10,1.2,[['1–2','Interpretação de textos; tipos e gêneros textuais',3],['3','Ortografia oficial',1],['4.1–4.2','Coesão textual; tempos e modos verbais',2],['5.1','Classes de palavras',2],['5.2–5.3','Coordenação e subordinação',2],['5.4','Pontuação',2],['5.5','Concordância verbal e nominal',2],['5.6','Regência verbal e nominal',1],['5.7','Crase',1],['5.8','Colocação dos pronomes átonos',1],['6.1–6.4','Reescrita de frases e parágrafos',2],['7.1–7.4','Correspondência oficial (Manual de Redação da Presidência)',1]]],
 ['mat','Matemática e Raciocínio Lógico',10,1.3,[['1 e 14','Conjuntos numéricos e operações com conjuntos',2],['2–3.3','Medidas, razões, proporções, regra de três e porcentagem',3],['4–5','Equações, inequações e sistemas lineares',2],['6 e 8','Funções, gráficos, PA e PG',2],['7 e 13','Princípios de contagem e probabilidade',2],['9–10','Estruturas lógicas e lógica de argumentação',2],['11.1–11.2','Proposições e tabelas-verdade',2],['11.3–11.5','Equivalências, De Morgan e diagramas lógicos',2],['12 e 15','Lógica de primeira ordem; problemas aritméticos, geométricos e matriciais',2]]],
 ['con','Direito Constitucional',5,1.0,[['1–2','Princípios fundamentais, poder constituinte e aplicabilidade das normas',2],['3','Direitos e garantias fundamentais',3],['4–4.1','Organização político-administrativa do Estado',1],['5–5.1','Administração pública e servidores',1],['6–8','Poderes Executivo, Legislativo e Judiciário',2],['9–10','Funções essenciais à justiça; defesa do Estado e das instituições',1]]],
 ['adm','Direito Administrativo',5,1.0,[['1–2 e 5','Estado, governo, administração; regime jurídico e princípios',2],['3','Ato administrativo',2],['4–4.2','Poderes da administração; uso e abuso do poder',1],['6–7','Responsabilidade civil do Estado; serviços públicos',1],['8–8.2','Organização administrativa',1],['9–10','Controle, improbidade e processo administrativo',2],['11–13','Licitações e contratos; agente público, cargo, emprego e função',1]]],
 ['pen','Direito Penal',5,1.0,[['1–3.6 e 21','Princípios, crime e contravenção, aplicação da lei penal',2],['4','Crimes contra a pessoa',2],['5','Crimes contra o patrimônio',2],['6–7','Crimes contra a dignidade sexual e contra a administração pública',2],['8–11','Hediondos, racismo, abuso de autoridade e tortura',2],['12–13','ECA e organizações criminosas',1],['14–17','Trânsito, Maria da Penha, drogas e Lei nº 14.344/2022',2],['18–20','Ambientais, Estatuto do Desarmamento e da Juventude',1]]],
 ['ppe','Direito Processual Penal',5,1.0,[['1 e 9','Lei processual no tempo e no espaço; disposições constitucionais',1],['2 e 8','Inquérito policial e Lei nº 12.830/2013',2],['3','Provas: corpo de delito, interrogatório, confissão, ofendido, testemunhas',3],['3','Reconhecimento, acareação, documentos, indícios, busca e apreensão',1],['4–6','Prisão, liberdade provisória, cautelares e prisão temporária',2],['7','Juizados especiais criminais (Lei nº 9.099/1995)',1]]],
 ['dh','Direitos Humanos',5,1.0,[['1–2.3','Teoria geral, sistemas de proteção e tratados',2],['3–4','Democracia, cidadania e grupos vulneráveis',1],['5–5.5','Segurança pública, uso da força, tortura e pessoa presa',2],['6','Política Nacional e educação em direitos humanos',1]]],
 ['est','Estatística',5,1.1,[['1','Estatística descritiva e análise exploratória',3],['2–2.2','Probabilidade, condicional e independência',2],['3–3.2','Técnicas de amostragem e tamanho amostral',1]]],
 ['ctb','Contabilidade Geral',5,1.1,[['1–3','Conceitos, patrimônio, atos e fatos administrativos',2],['4–6','Contas, plano de contas e escrituração',2],['7','Contabilização de operações diversas',2],['8–11','Balancete, balanço patrimonial, DRE e NBC',2]]],
 ['hto','História e Geografia do TO',4,1.0,[['1–2','Movimento separatista e criação do Estado',1],['3–5','Organização territorial, patrimônio e símbolos',1],['6–8','Clima, relevo, hidrografia, população, indígenas e quilombolas',2],['9–12','Matriz produtiva e energética, meio ambiente e UCs',1],['13','Atualidades: economia, política e desenvolvimento',1]]],
 ['leg','Legislação Especial',4,1.0,[['1','Lei nº 3.461/2019 — Estatuto dos Servidores da PC-TO',2],['2','Lei Orgânica Nacional das Polícias Civis (Lei nº 14.735/2023)',2],['3','Lei estadual de adaptação à Lei Orgânica Nacional',1]]]
].map(([id,n,q,f,u])=>({id,n,q,f,u}));
const DM=Object.fromEntries(D.map(d=>[d.id,d]));

// ---------- horários da Valéria (0 = domingo) ----------
const SLOTS={0:[[15,2]],1:[[4,1]],2:[[4,2],[21,1]],3:[[4,1]],4:[[4,2],[21,1]],5:[[4,1]],6:[[4,1],[15,2],[21,1]]};
const DOW=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const EXAMK='2027-04-25',LASTK='2027-04-24';
const EVENTS=[['2027-01-11','Abertura das inscrições e dos pedidos de isenção'],['2027-02-01','Último dia de inscrição (até 18h)'],['2027-02-24','Resultado final dos pedidos de isenção'],['2027-02-26','Prazo final para pagar o boleto'],['2027-04-12','Consulta ao local de prova'],['2027-04-25','Prova objetiva e discursiva (manhã)']];
const TYPES={cont:'Teoria + questões',q24:'Questões + revisão',esp:'Revisão espaçada',sem:'Revisão da semana',bat:'Bateria de questões',cor:'Correção e caderno de erros',red:'Redação',sim1:'Simulado — parte 1',sim2:'Simulado — parte 2',rev:'Revisão final',fim:'Véspera'};
const NT={fiz:'O que fiz',alterar:'Alterar',obs:'Observação',falta:'Faltando',sess:'Sessão'};

// ---------- utilidades ----------
const pad=n=>String(n).padStart(2,'0');
const key=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const pk=k=>{const[a,b,c]=k.split('-').map(Number);return new Date(a,b-1,c)};
const br=d=>pad(d.getDate())+'/'+pad(d.getMonth()+1);
const brk=k=>br(pk(k));
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
const todayK=()=>key(new Date());
const dayDiff=(a,b)=>Math.round((pk(b)-pk(a))/864e5);
const hr=s=>pad(s.h)+'h às '+pad(s.h+s.len)+'h';
const monday=k=>key(addD(pk(k),-((pk(k).getDay()+6)%7)));
function toast(t){const e=$('toast');e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,2600)}

// ---------- armazenamento local (nunca apaga) ----------
const LS='plano_valeria_pcto';
let S=null,storageOK=true;
try{S=JSON.parse(localStorage.getItem(LS)||'null')}catch(e){storageOK=false}
function save(){S.upd=Date.now();try{localStorage.setItem(LS,JSON.stringify(S));try{localStorage.setItem(LS+'_bk',JSON.stringify(S))}catch(e){}}catch(e){storageOK=false;toast('Não foi possível salvar neste aparelho. Baixe uma cópia de segurança.')}}
if(!S){try{const b=JSON.parse(localStorage.getItem(LS+'_bk')||'null');if(b&&b.start)S=b}catch(e){}}
try{navigator.storage?.persist?.()}catch(e){}

// ---------- calendário ----------
function slotType(dk,w,h){
  if(dk===LASTK)return 'fim';
  if(dk>=S.rS)return 'rev';
  if(dk>=S.qS){if(w===0)return 'sim2';if(w===6&&h===15)return 'sim1';if(w===4&&h===21)return 'red';if(h===21)return 'cor';return 'bat'}
  if(w===0)return 'sem';if(h===21)return 'q24';if(w===6&&h===4)return 'esp';return 'cont';
}
function slotsOf(dk){const w=pk(dk).getDay();return (SLOTS[w]||[]).filter(([h,len])=>!(dk===S.startK&&new Date(pk(dk).getFullYear(),pk(dk).getMonth(),pk(dk).getDate(),h+len)<=S.start)).map(([h,len])=>({h,len,t:slotType(dk,w,h)}))}
function eachDay(fromK,toK,fn){for(let d=pk(fromK);key(d)<=toK;d=addD(d,1))fn(key(d))}

// rotação ponderada (para baterias e revisão final), fixa por data
let ROT=null;
function rotation(){if(ROT)return ROT;const seq=[],cur={};D.forEach(d=>cur[d.id]=0);const tot=D.reduce((a,d)=>a+d.q,0);
  for(let i=0;i<80;i++){D.forEach(d=>cur[d.id]+=d.q);let best=D[0].id;D.forEach(d=>{if(cur[d.id]>cur[best])best=d.id});cur[best]-=tot;seq.push(best)}
  const map={};let ib=0,ir=0;eachDay(S.startK,LASTK,dk=>slotsOf(dk).forEach(s=>{if(s.t==='bat')map[dk+'-'+s.h]=seq[ib++%80];if(s.t==='rev')map[dk+'-'+s.h]=seq[(ir++*7+3)%80]}));
  return ROT=map}

// ---------- criação do plano (uma única vez) ----------
function create(){
  const now=new Date(),st=+now,sk=key(now);
  let qS='2027-03-29',rS='2027-04-19';
  const span=dayDiff(sk,EXAMK);
  const qc=key(addD(now,Math.floor(span*0.74))),rc=key(addD(now,Math.floor(span*0.94)));
  if(qc<qS)qS=qc;if(rc<rS)rS=rc;
  S={v:2,start:st,startK:sk,qS,rS,nb:{},done:{},days:{},sim:[],notes:[],todo:[],welcome:true,upd:st};
  let avail=0;eachDay(sk,LASTK,dk=>slotsOf(dk).forEach(s=>{if(s.t==='cont')avail+=s.len}));
  const W=D.reduce((a,d)=>a+d.q*d.f,0);
  D.forEach(d=>{const T=avail*d.q*d.f/W,rel=d.u.reduce((a,u)=>a+u[2],0);d.u.forEach((u,i)=>S.nb[d.id+'.'+i]=Math.max(1,Math.round(u[2]*T/rel)))});
  // ajusta para caber exatamente nas horas de teoria disponíveis
  let sum=Object.values(S.nb).reduce((a,b)=>a+b,0),guard=0;
  while(sum>avail&&guard++<500){let bk=null;for(const k in S.nb)if(S.nb[k]>1&&(!bk||S.nb[k]>S.nb[bk]))bk=k;if(!bk)break;S.nb[bk]--;sum--}
  S.avail=avail;
  // ordem fixa de estudo: disciplinas intercaladas pelo peso
  const Q={},rem0={},given={};D.forEach(d=>{Q[d.id]=blocksOf(d.id);rem0[d.id]=Q[d.id].length;given[d.id]=0});
  let last=null;const order=[];
  const pick=()=>{const c=D.filter(d=>Q[d.id].length);if(!c.length)return null;const c2=c.length>1?c.filter(d=>d.id!==last):c;c2.sort((a,b)=>(given[a.id]+1)/rem0[a.id]-(given[b.id]+1)/rem0[b.id]);return c2[0].id};
  eachDay(sk,LASTK,dk=>slotsOf(dk).forEach(sl=>{if(sl.t!=='cont')return;let r=sl.len;while(r>0){const id=pick();if(!id)break;const take=Q[id].splice(0,r);order.push(...take);given[id]+=take.length;r-=take.length;last=id}}));
  D.forEach(d=>order.push(...Q[d.id]));
  S.order=order;save();
}
const blocksOf=d=>{const o=[];DM[d].u.forEach((u,i)=>{for(let k=0;k<(S.nb[d+'.'+i]||1);k++)o.push(d+'.'+i+'.'+k)});return o};
const ALLB=()=>D.flatMap(d=>blocksOf(d.id));
const bInfo=b=>{const[d,i,k]=b.split('.');return{d,i:+i,k:+k,n:S.nb[d+'.'+i]||1,u:DM[d].u[+i]}};

// ---------- motor de distribuição ----------
function queues(exclude){return S.order.filter(b=>!S.done[b]&&!exclude.has(b))}
function generate(fromK,toK,Q){
  const rot=rotation(),L=Q.slice(),out=[];
  eachDay(fromK,toK,dk=>slotsOf(dk).forEach(sl=>{
    const s={date:dk,h:sl.h,len:sl.len,t:sl.t,b:[],bd:null};
    if(s.t==='bat'&&L.length)s.t='cont';
    if(s.t==='cont'){if(L.length)s.b=[L.shift()];while(s.b.length<s.len&&L.length){const d0=bInfo(s.b[0]).d,j=L.findIndex(x=>bInfo(x).d===d0);s.b.push(j>=0&&j<8?L.splice(j,1)[0]:L.shift())}if(!s.b.length)s.t=dk>=S.qS?'bat':'q24'}
    if(s.t==='bat'||s.t==='rev')s.bd=rot[dk+'-'+s.h]||'inf';
    out.push(s)}));
  return {out,left:L.length,L};
}
// fixa o plano do dia na primeira abertura do dia (fica guardado para sempre)
function ensureToday(){
  const tk0=todayK();if(tk0<S.startK)return;
  const tk=tk0>LASTK?LASTK:tk0;
  // dias em que o aplicativo não foi aberto ficam registrados como não feitos
  const keys=Object.keys(S.days).sort();let from=keys.length?key(addD(pk(keys[keys.length-1]),1)):S.startK;
  const excl=new Set();
  for(let dk=from;dk<tk;dk=key(addD(pk(dk),1))){const g=generate(dk,dk,queues(excl));S.days[dk]=g.out.map(s=>({h:s.h,len:s.len,t:s.t,b:s.b,bd:s.bd,auto:1}));g.out.forEach(s=>s.b.forEach(b=>excl.add(b)))}
  if(S.days[tk]||tk0>LASTK){save();return}
  const g=generate(tk,tk,queues(new Set()));
  const list=g.out.map(s=>({h:s.h,len:s.len,t:s.t,b:s.b,bd:s.bd}));
  const studied=list.filter(s=>s.t==='cont').flatMap(s=>s.b);
  list.forEach(s=>{if(s.t==='q24'||s.t==='cor')s.ref=studied.length?studied.slice():lastStudied(3)});
  S.days[tk]=list;save();
}
function lastStudied(n){return Object.entries(S.done).sort((a,b)=>b[1]-a[1]).slice(0,n).map(x=>x[0])}
let PROJ=null;
function project(){
  const tk=todayK(),reserved=new Set();(S.days[tk]||[]).forEach(s=>{if(!s.d)s.b.forEach(b=>reserved.add(b))});
  const from=key(addD(pk(tk),1));
  PROJ=from<=LASTK?generate(from,LASTK,queues(reserved)):{out:[],left:queues(reserved).length,L:queues(reserved)};
  PROJ.reserved=reserved;return PROJ;
}

// ---------- sessões ----------
const sid=(dk,s)=>dk+'-'+s.h;
const findS=id=>{const[dk,h]=[id.slice(0,10),+id.slice(11)];return (S.days[dk]||[]).find(s=>s.h===h)};
const uniqU=bs=>{const m=[];bs.forEach(b=>{const x=bInfo(b),k=x.d+'.'+x.i;let g=m.find(y=>y.k===k);if(!g){g={k,x,ks:[]};m.push(g)}g.ks.push(x.k+1)});return m};
const unitTxt=g=>DM[g.x.d].n+' — '+g.x.u[0]+' '+g.x.u[1]+(g.x.n>1?(g.ks.length>1?` (partes ${g.ks[0]}–${g.ks[g.ks.length-1]} de ${g.x.n})`:` (parte ${g.ks[0]} de ${g.x.n})`):'');
function recentDone(dk,fromAgo,toAgo){const t=+pk(dk);return Object.entries(S.done).filter(([,ts])=>{const a=(t-ts)/864e5;return a>=fromAgo&&a<=toAgo}).map(x=>x[0])}
function title(s,dk){
  if(s.t==='cont')return uniqU(s.b).map(unitTxt).join(' · ');
  if(s.t==='q24'){const r=uniqU(s.ref||[]);return r.length?'Questões do que estudou e revisão de 24h: '+r.map(g=>DM[g.x.d].n+' '+g.x.u[0]).join(', '):'Questões e revisão do que estudou hoje'}
  if(s.t==='esp'){const r=uniqU([...recentDone(dk,6,8),...recentDone(dk,27,33)]);return 'Revisão de 7 e 30 dias'+(r.length?': '+r.slice(0,4).map(g=>DM[g.x.d].n+' '+g.x.u[0]).join(', '):': resumos e caderno de erros')}
  if(s.t==='sem'){const r=[...new Set(recentDone(dk,0,7).map(b=>DM[bInfo(b).d].n))];const red=dayDiff(S.startK,dk)>=14;return (red?'1h de revisão da semana + 1h de redação (até 15 linhas)':'Revisão da semana e caderno de erros')+(r.length?': '+r.join(', '):'')}
  if(s.t==='bat')return 'Bateria de questões — '+DM[s.bd].n+'. Priorize os tópicos com menos acertos';
  if(s.t==='cor')return 'Correção das questões e caderno de erros';
  if(s.t==='red')return 'Redação: um texto de até 15 linhas sobre tema do cargo e correção pela fórmula do edital';
  if(s.t==='sim1')return 'Simulado completo, parte 1: 40 questões em 1h40 (lance o resultado em Rendimento)';
  if(s.t==='sim2')return 'Simulado completo, parte 2: 40 questões em 1h40 + correção das 80';
  if(s.t==='rev')return 'Revisão leve — '+DM[s.bd].n+': mapas, resumos e caderno de erros';
  if(s.t==='fim')return s.h===4?'Revisão leve de resumos. Nada de conteúdo novo':s.h===15?'Separe documento original com foto, comprovante e caneta preta de material transparente; confira local e trajeto':'Descanso: durma cedo. Amanhã é o seu dia!';
  return '';
}
const primary=s=>s.b?.length?bInfo(s.b[0]).d:s.bd||(s.ref?.length?bInfo(s.ref[0]).d:null);
function setDone(s,v){s.d=v;if(v){s.t2=Date.now();s.b.forEach(b=>S.done[b]=S.done[b]||Date.now())}else{delete s.t2;s.b.forEach(b=>{const other=Object.values(S.days).flat().some(x=>x!==s&&x.d&&x.b.includes(b));if(!other)delete S.done[b]})}}

function sessHTML(dk,s,o={}){
  const id=sid(dk,s),canQ=!['fim','sim1','sim2'].includes(s.t),d=pk(dk);
  const marks=(s.rv?'<span class="mk">Revisar</span>':'')+(s.n?'<span class="mk n">Com anotação</span>':'');
  return `<div class="sess ${s.d?'done':''} ${o.late?'late':''}" data-id="${id}">
  <button class="chk" data-act="tog" aria-label="Concluir sessão" aria-pressed="${!!s.d}">✓</button>
  <div><div class="time">${o.day?DOW[d.getDay()]+', '+br(d)+' · ':''}${hr(s)}</div>
  <div class="ttl"><span class="tag t-${s.t}">${TYPES[s.t]}</span>${esc(title(s,dk))}</div>
  <div class="marks">${marks}</div>
  <div class="qa">${canQ?`<label>Questões <input type="number" min="0" inputmode="numeric" data-f="q" value="${s.q??''}"></label><label>Acertos <input type="number" min="0" inputmode="numeric" data-f="a" value="${s.a??''}"></label>`:''}<button class="btn ghost sm" data-act="note">${s.n?'Ver anotação':'Anotar'}</button></div>
  <div class="notebox" hidden><textarea class="field" rows="3" data-f="n" placeholder="O que fiz, o que faltou, o que mudar…">${esc(s.n||'')}</textarea><label class="cb"><input type="checkbox" data-f="rv" ${s.rv?'checked':''}> Preciso revisar ou refazer esta sessão</label></div>
  </div></div>`;
}
const projHTML=s=>`<div class="sess proj"><div><div class="time">${hr(s)}</div><div class="ttl"><span class="tag t-${s.t}">${TYPES[s.t]}</span>${esc(title(s,s.date))}</div></div></div>`;

// ---------- estatísticas ----------
function stats(){
  const tk=todayK();let hDone=0,sDone=0,sDue=0,tq=0,ta=0;const acc={},uacc={};D.forEach(d=>acc[d.id]={q:0,a:0});
  Object.entries(S.days).forEach(([dk,list])=>list.forEach(s=>{if(dk<tk||(dk===tk&&new Date().getHours()>=s.h+s.len))sDue++;if(s.d){sDone++;hDone+=s.len}
    if(s.q>0){const q=+s.q,a=Math.min(+s.a||0,q);tq+=q;ta+=a;const p=primary(s);if(p&&s.t!=='sem'&&s.t!=='esp'){acc[p].q+=q;acc[p].a+=a}
      const b=(s.b?.length?s.b:s.ref||[])[0];if(b&&(s.t==='cont'||s.t==='q24')){const x=bInfo(b),k=x.d+'.'+x.i;uacc[k]=uacc[k]||{q:0,a:0};uacc[k].q+=q;uacc[k].a+=a}}}));
  const cov={};D.forEach(d=>{const all=blocksOf(d.id);cov[d.id]={t:all.length,ok:all.filter(b=>S.done[b]).length}});
  const tot=ALLB().length,ok=Object.keys(S.done).length;
  let streak=0;for(let d=pk(tk);key(d)>=S.startK;d=addD(d,-1)){const k=key(d),l=S.days[k]||[];if(l.some(s=>s.d))streak++;else if(k!==tk)break}
  return {hDone,sDone,sDue,tq,ta,acc,uacc,cov,tot,ok,streak};
}
function ritmo(){const P=PROJ;const after=P.out.filter(s=>s.t==='cont'&&s.date>=S.qS).reduce((a,s)=>a+s.len,0);
  if(P.left>0)return {c:'bad',t:`Atrasada: ${P.left}h de conteúdo não cabem até a revisão final`};
  if(after>0)return {c:'warn',t:`Atenção: ${after}h de conteúdo passaram para a fase de questões`};
  return {c:'ok',t:'No ritmo do plano'}}
const missed=()=>{const tk=todayK(),o=[];Object.entries(S.days).forEach(([dk,l])=>{if(dk<tk)l.forEach(s=>{if(!s.d)o.push([dk,s])})});return o};
const col=p=>p>=80?'var(--green)':p>=70?'var(--amber)':'var(--red)';

// ---------- telas ----------
function renderHoje(){
  const tk=todayK();$('cdDays').textContent=Math.max(0,dayDiff(tk,EXAMK));
  const st=stats(),r=ritmo(),p=Math.round(st.ok/st.tot*100);
  $('ritmo').className='ritmo '+r.c;$('ritmo').textContent=r.t;
  $('covBar').style.width=p+'%';$('covLbl').textContent=`Edital estudado: ${p}%`;
  $('covSub').textContent=`${st.hDone}h estudadas · ${st.sDone} sessões concluídas`;
  const today=(S.days[tk]||[]).map(s=>({...s,date:tk,ref:s}));
  const nowH=new Date().getHours();
  const nxT=(S.days[tk]||[]).find(s=>!s.d&&s.h+s.len>nowH),nx=nxT?{...nxT,date:tk}:PROJ.out[0];
  $('nextBox').innerHTML=nx?`<div class="when">PRÓXIMA SESSÃO · ${DOW[pk(nx.date).getDay()].toUpperCase()}, ${brk(nx.date)}, ${hr(nx)}</div><div class="what">${esc(title(nx,nx.date))}</div><span class="tag t-${nx.t}">${TYPES[nx.t]}</span>`:'<div class="what">Plano concluído. Boa prova!</div>';
  $('todayTitle').textContent='Hoje · '+DOW[new Date().getDay()]+', '+brk(tk);
  $('todayList').innerHTML=(S.days[tk]||[]).length?S.days[tk].map(s=>sessHTML(tk,s)).join(''):(tk<S.startK?'<p class="empty">Seu plano começa amanhã.</p>':'<p class="empty">Hoje não há sessão no plano. Que tal colocar pendências em dia em “O que falta”?</p>');
  $('prazoList').innerHTML=EVENTS.filter(e=>e[0]>=tk).map(e=>{const dd=dayDiff(tk,e[0]);return `<li class="${dd<=7?'soon':''}"><span><b>${brk(e[0])}</b> · ${e[1]}</span><span class="d">${dd===0?'hoje':dd===1?'amanhã':dd+' dias'}</span></li>`}).join('')||'<li>Sem prazos pendentes.</li>';
}
let pMode='next';
function renderPlano(){
  document.querySelectorAll('#v-plano .seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===pMode));
  $('legend').innerHTML=Object.entries(TYPES).map(([k,v])=>`<span class="tag t-${k}">${v}</span>`).join('');
  const tk=todayK();let html='';
  if(pMode==='next'){
    const byW={};const push=(dk,h)=>{const m=monday(dk);(byW[m]=byW[m]||{});(byW[m][dk]=byW[m][dk]||[]).push(h)};
    (S.days[tk]||[]).forEach(s=>push(tk,sessHTML(tk,s)));
    PROJ.out.forEach(s=>push(s.date,projHTML(s)));
    let first=true;html=Object.entries(byW).map(([m,days])=>{const e=key(addD(pk(m),6)),n=Math.floor(dayDiff(monday(S.startK),m)/7)+1;const o=first;first=false;
      return `<details class="wk" ${o?'open':''}><summary><span>Semana ${n} · ${brk(m)} a ${brk(e)}</span><span class="mut small">${o?'semana atual':'previsão'}</span></summary><div class="body">${Object.entries(days).map(([dk,a])=>`<div class="day"><h4>${dk===tk?'Hoje, ':''}${DOW[pk(dk).getDay()]}, ${brk(dk)}</h4>${a.join('')}</div>`).join('')}</div></details>`}).join('');
    if(!html)html='<p class="empty">Não há mais sessões até a prova.</p>';
  }else{
    const ks=Object.keys(S.days).filter(k=>k<tk).sort().reverse();const byW={};ks.forEach(k=>{const m=monday(k);(byW[m]=byW[m]||[]).push(k)});
    html=Object.entries(byW).map(([m,arr])=>{const l=arr.flatMap(k=>S.days[k]);const dn=l.filter(s=>s.d).length;const n=Math.floor(dayDiff(monday(S.startK),m)/7)+1;
      return `<details class="wk"><summary><span>Semana ${n} · ${brk(m)} a ${brk(key(addD(pk(m),6)))}</span><span class="mut small">${dn}/${l.length} sessões feitas</span></summary><div class="body">${arr.map(k=>`<div class="day"><h4>${DOW[pk(k).getDay()]}, ${brk(k)}</h4>${S.days[k].length?S.days[k].map(s=>sessHTML(k,s)).join(''):'<p class="empty small">Sem sessões.</p>'}</div>`).join('')}</div></details>`}).join('')||'<p class="empty">O histórico aparece aqui a partir de amanhã.</p>';
  }
  $('weeks').innerHTML=html;
}
let fMode='sess';
function unitStatus(d,i){const bs=blocksOf(d).filter(b=>b.startsWith(d+'.'+i+'.'));const dn=bs.filter(b=>S.done[b]).length;if(dn===bs.length)return 'ok';
  const was=missed().some(([,s])=>s.b.some(b=>bs.includes(b)));if(was)return 'late';return dn?'mid':'fut'}
function unitWhen(d,i){const pre=d+'.'+i+'.';const tk=todayK();const ds=[];(S.days[tk]||[]).forEach(s=>{if(!s.d&&s.b.some(b=>b.startsWith(pre)))ds.push(tk)});PROJ.out.forEach(s=>{if(s.b.some(b=>b.startsWith(pre)))ds.push(s.date)});
  const u=[...new Set(ds)];if(u.length)return 'Previsto: '+u.slice(0,3).map(brk).join(', ')+(u.length>3?'…':'');const left=PROJ.L&&PROJ.L.some(b=>b.startsWith(pre));return left?'Não cabe mais no plano: estude nas baterias de questões':''}
function renderFalta(){
  const ms=missed(),rv=Object.entries(S.days).flatMap(([dk,l])=>l.filter(s=>s.rv).map(s=>[dk,s])),st=stats();
  const restH=st.tot-st.ok;const open=S.todo.filter(t=>!t.done).length;
  $('faltaSum').innerHTML=[['Edital estudado',Math.round(st.ok/st.tot*100)+'%'],['Conteúdo que falta',restH+'h'],['Sessões não feitas',ms.length],['Para revisar',rv.length],['Ajustes abertos',open]].map(x=>`<div class="card"><div class="small mut">${x[0]}</div><div class="v">${x[1]}</div></div>`).join('');
  $('faltaBadge').hidden=!ms.length;$('faltaBadge').textContent=ms.length>99?'99+':ms.length;
  $('todoList').innerHTML=S.todo.length?S.todo.map(t=>`<div class="todo ${t.done?'done':''}"><input type="checkbox" data-todo="${esc(t.id)}" ${t.done?'checked':''} aria-label="Concluir ajuste"><span>${esc(t.txt)} <span class="small mut">· ${brk(t.date)}</span></span><button class="btn ghost sm" data-tdel="${esc(t.id)}" aria-label="Excluir ajuste">Excluir</button></div>`).join(''):'<p class="empty">Nenhum ajuste anotado.</p>';
  document.querySelectorAll('#fSeg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===fMode));
  let h='';
  if(fMode==='sess')h=ms.length?'<p class="small mut">Sessões de dias anteriores que não foram concluídas. O conteúdo delas já foi levado para os próximos dias. Se fizer depois, marque aqui.</p>'+ms.slice().reverse().map(([dk,s])=>sessHTML(dk,s,{late:1,day:1})).join(''):'<p class="empty">Nenhuma sessão atrasada. Excelente!</p>';
  if(fMode==='rv')h=rv.length?rv.map(([dk,s])=>sessHTML(dk,s,{day:1})).join(''):'<p class="empty">Nada marcado para revisar. Use “Anotar” em uma sessão para marcar.</p>';
  if(fMode==='top'||fMode==='all'){const L={ok:['ok','Estudado'],late:['late','Reprogramado'],mid:['mid','Em andamento'],fut:['fut','A estudar']};
    h=D.map(d=>{const items=d.u.map((u,i)=>({u,i,x:unitStatus(d.id,i)})).filter(o=>fMode==='all'||o.x!=='ok');if(!items.length)return '';
      return `<h3>${d.n} <span class="small mut">· ${d.q} questões · ${Math.round(st.cov[d.id].ok/st.cov[d.id].t*100)}% estudado</span></h3>`+items.map(o=>`<div class="topic"><div><b>${o.u[0]}</b> ${o.u[1]}<div class="small mut">${o.x==='ok'?'Concluído':esc(unitWhen(d.id,o.i))}</div></div><span class="st ${L[o.x][0]}">${L[o.x][1]}</span></div>`).join('')}).join('')||'<p class="empty">Todo o edital foi estudado!</p>';
    if(fMode==='top')h='<p class="small mut">“Reprogramado”: estava em um dia que passou sem ser feito e já foi remarcado.</p>'+h}
  $('faltaList').innerHTML=h;
}
let nMode='all';
function renderNotas(){
  document.querySelectorAll('#nSeg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===nMode));
  const ss=Object.entries(S.days).flatMap(([dk,l])=>l.filter(s=>s.n).map(s=>({id:sid(dk,s),date:dk,type:'sess',txt:s.n,ses:s})));
  let all=[...S.notes,...ss].sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:(b.ts||0)-(a.ts||0));if(nMode!=='all')all=all.filter(x=>x.type===nMode);
  $('noteList').innerHTML=all.length?all.map(x=>`<div class="note"><div class="h"><span><span class="nt nt-${x.type}">${NT[x.type]}</span> ${DOW[pk(x.date).getDay()]}, ${brk(x.date)}</span>${x.type==='sess'?'':`<button class="btn ghost sm" data-ndel="${esc(x.id)}" aria-label="Excluir anotação">Excluir</button>`}</div>${x.ses?`<div class="small mut">${esc(title(x.ses,x.date))}</div>`:''}<p>${esc(x.txt)}</p></div>`).join(''):'<p class="empty">Nenhuma anotação ainda.</p>';
}
function renderRend(){
  const st=stats(),pct=st.tq?Math.round(st.ta/st.tq*100):0;
  $('kpis').innerHTML=[['Horas estudadas',st.hDone+'h',`${st.sDone} sessões concluídas`],['Edital estudado',Math.round(st.ok/st.tot*100)+'%',`${st.ok} de ${st.tot} horas de conteúdo`],['Questões',st.tq,`${st.ta} acertos`],['Acertos',st.tq?pct+'%':'–','meta: 80%'],['Sequência',st.streak,'dias seguidos estudando']].map(k=>`<div class="card kpi"><div class="k">${k[0]}</div><div class="v">${k[1]}</div><div class="s">${k[2]}</div></div>`).join('');
  $('accRows').innerHTML=D.map(d=>{const a=st.acc[d.id],p=a.q?Math.round(a.a/a.q*100):null;return `<div class="r"><span>${d.n}</span><span class="b"><i style="width:${p??0}%;background:${p==null?'transparent':col(p)}"></i></span><span class="n">${p==null?'–':p+'%'}</span></div>`}).join('');
  $('covRows').innerHTML=D.map(d=>{const c=st.cov[d.id],p=Math.round(c.ok/c.t*100);return `<div class="r"><span>${d.n}</span><span class="b"><i style="width:${p}%;background:#1B3A63"></i></span><span class="n">${p}%</span></div>`}).join('');
  const weeks=[];for(let m=monday(S.startK);m<=EXAMK;m=key(addD(pk(m),7)))weeks.push(m);
  const data=weeks.map(m=>{let pl=0,dn=0;for(let i=0;i<7;i++){const dk=key(addD(pk(m),i));if(dk<S.startK||dk>LASTK)continue;slotsOf(dk).forEach(s=>pl+=s.len);(S.days[dk]||[]).forEach(s=>{if(s.d)dn+=s.len})}return{m,pl,dn}});
  const mx=Math.max(1,...data.map(x=>x.pl)),cur=monday(todayK());
  $('wkBars').innerHTML=data.map(x=>`<div class="c ${x.m===cur?'now':''}" title="Semana de ${brk(x.m)}: ${x.dn}h de ${x.pl}h"><div class="p" style="height:${x.pl/mx*100}%"><div class="d" style="height:${x.pl?Math.min(100,x.dn/x.pl*100):0}%"></div></div></div>`).join('');
  $('wkX').innerHTML=data.map((_,i)=>`<span>${i+1}</span>`).join('');
  const wk=[...D.filter(d=>st.acc[d.id].q>5).map(d=>({l:d.n,s:'Disciplina',p:Math.round(st.acc[d.id].a/st.acc[d.id].q*100),q:st.acc[d.id].q})),...Object.entries(st.uacc).filter(([,v])=>v.q>5).map(([k,v])=>{const[d,i]=k.split('.');return{l:DM[d].n+' '+DM[d].u[+i][0],s:DM[d].u[+i][1],p:Math.round(v.a/v.q*100),q:v.q}})].sort((a,b)=>a.p-b.p).slice(0,6);
  $('weak').innerHTML=wk.length?'<div class="rows">'+wk.map(w=>`<div class="r"><span>${esc(w.l)}</span><span class="b"><i style="width:${w.p}%;background:${col(w.p)}"></i></span><span class="n">${w.p}%</span></div><div class="small mut" style="margin:-4px 0 6px">${esc(w.s)} · ${w.q} questões</div>`).join('')+'</div>':'<p class="empty">Lance questões e acertos nas sessões para ver seus pontos fracos.</p>';
  const L=[...S.sim].sort((a,b)=>a.date<b.date?-1:1);
  $('simRows').innerHTML=L.slice().reverse().map(x=>`<div class="simr"><div><b>${brk(x.date)}</b> · ${x.ac}/${x.tot} (${Math.round(x.ac/x.tot*100)}%)${x.red!=null?' · redação '+esc(x.red):''}${x.obs?`<div class="small mut">${esc(x.obs)}</div>`:''}</div><button class="btn ghost sm" data-sdel="${esc(x.id)}" aria-label="Excluir simulado">Excluir</button></div>`).join('');
  drawSim(L);
}
function drawSim(L){const svg=$('simChart'),w=svg.clientWidth||600,h=190,pl=36,pr=14,pt=12,pb=24;
  const x=i=>L.length<2?pl+(w-pl-pr)/2:pl+i*(w-pl-pr)/(L.length-1),y=p=>pt+(100-p)*(h-pt-pb)/100;
  let g=`<line x1="${pl}" x2="${w-pr}" y1="${y(50)}" y2="${y(50)}" stroke="#C0392B" stroke-dasharray="5 4"/>`;[0,50,100].forEach(p=>g+=`<text x="${pl-6}" y="${y(p)+4}" text-anchor="end" font-size="11" fill="currentColor" opacity=".6">${p}%</text>`);
  if(L.length){const pts=L.map((s,i)=>[x(i),y(s.ac/s.tot*100)]);g+=`<polyline fill="none" stroke="#C9A227" stroke-width="3" points="${pts.map(p=>p.join(',')).join(' ')}"/>`;pts.forEach((p,i)=>{g+=`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#C9A227"/><text x="${p[0]}" y="${h-6}" text-anchor="middle" font-size="11" fill="currentColor" opacity=".6">${brk(L[i].date)}</text>`})}
  else g+=`<text x="${w/2}" y="${h/2}" text-anchor="middle" font-size="13" fill="currentColor" opacity=".6">Lance seu primeiro simulado</text>`;
  svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.innerHTML=g}
function summaryText(){const st=stats(),tk=todayK(),r=ritmo();const last=[...S.sim].sort((a,b)=>a.date<b.date?1:-1)[0];
  const disc=D.filter(d=>st.acc[d.id].q).map(d=>`• ${d.n}: ${Math.round(st.acc[d.id].a/st.acc[d.id].q*100)}% (${st.acc[d.id].q} questões)`).join('\n');
  const notes=[...S.notes].sort((a,b)=>a.date<b.date?1:-1).slice(0,3).map(n=>`• ${brk(n.date)} (${NT[n.type]}): ${n.txt}`).join('\n');
  return `Plano da Valéria — PC-TO · resumo de ${brk(tk)}\nFaltam ${dayDiff(tk,EXAMK)} dias para a prova.\nSituação: ${r.t}.\nEdital estudado: ${Math.round(st.ok/st.tot*100)}% · ${st.hDone}h estudadas · ${st.sDone} sessões concluídas · ${missed().length} sessões não feitas.\nQuestões: ${st.tq} (${st.tq?Math.round(st.ta/st.tq*100):0}% de acertos).${disc?'\n'+disc:''}${last?`\nÚltimo simulado (${brk(last.date)}): ${last.ac}/${last.tot}${last.red!=null?', redação '+last.red:''}.`:''}${S.todo.filter(t=>!t.done).length?'\nAjustes abertos: '+S.todo.filter(t=>!t.done).map(t=>t.txt).join('; ')+'.':''}${notes?'\nÚltimas anotações:\n'+notes:''}`}
function renderAjustes(){
  $('slotList').innerHTML=[0,1,2,3,4,5,6].map(w=>`<li><b>${DOW[w]}:</b> ${SLOTS[w].map(([h,l])=>pad(h)+'h às '+pad(h+l)+'h').join(' e ')}</li>`).join('');
  $('startInfo').textContent='Plano iniciado em '+brk(S.startK)+'. Fase de questões a partir de '+brk(S.qS)+'; revisão final a partir de '+brk(S.rS)+'.';
  $('waLink').href='https://wa.me/?text='+encodeURIComponent(summaryText());
  const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;$('installedMsg').hidden=!standalone;$('installBtn').hidden=standalone||!deferred;
}
const R={hoje:renderHoje,plano:renderPlano,falta:renderFalta,notas:renderNotas,rend:renderRend,ajustes:renderAjustes};
let tab='hoje';
function show(t){tab=t;document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===t));Object.keys(R).forEach(v=>$('v-'+v).hidden=v!==t);R[t]();scrollTo(0,0)}
function refresh(){ensureToday();project();R[tab]();if(tab!=='falta')renderFalta()}

// ---------- eventos ----------
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button[data-t]');if(b)show(b.dataset.t)});
$('gearBtn').addEventListener('click',()=>show('ajustes'));
const sync=(id,s)=>document.querySelectorAll(`.sess[data-id="${id}"]`).forEach(el=>{el.classList.toggle('done',!!s.d);el.querySelector('.chk')?.setAttribute('aria-pressed',!!s.d);const m=el.querySelector('.marks');if(m)m.innerHTML=(s.rv?'<span class="mk">Revisar</span>':'')+(s.n?'<span class="mk n">Com anotação</span>':'')});
let rT=null;const later=()=>{clearTimeout(rT);rT=setTimeout(()=>{project();if(tab==='hoje')renderHoje();if(tab==='rend')renderRend();renderFalta();if(tab==='falta')renderFalta()},500)};
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-act]');
  if(a){const el=a.closest('.sess'),id=el.dataset.id,s=findS(id);if(!s)return;
    if(a.dataset.act==='tog'){setDone(s,!s.d);save();sync(id,s);if(s.d)toast('Sessão concluída. Muito bem!');later()}
    if(a.dataset.act==='note'){const nb=el.querySelector('.notebox');nb.hidden=!nb.hidden;if(!nb.hidden)nb.querySelector('textarea').focus()}
    return}
  const sb=e.target.closest('#fSeg button');if(sb){fMode=sb.dataset.f;renderFalta();return}
  const nb=e.target.closest('#nSeg button');if(nb){nMode=nb.dataset.n;renderNotas();return}
  const pb=e.target.closest('#v-plano .seg button');if(pb){pMode=pb.dataset.p;renderPlano();return}
  const d1=e.target.closest('[data-sdel]');if(d1){S.sim=S.sim.filter(x=>x.id!==d1.dataset.sdel);save();renderRend();return}
  const d2=e.target.closest('[data-ndel]');if(d2){S.notes=S.notes.filter(x=>x.id!==d2.dataset.ndel);save();renderNotas();return}
  const d3=e.target.closest('[data-tdel]');if(d3){S.todo=S.todo.filter(x=>x.id!==d3.dataset.tdel);save();renderFalta();return}
  const wn=e.target.closest('[data-wclose]');if(wn){S.welcome=false;save();$('welcomeNote').hidden=true}
});
let nT=null;
document.addEventListener('input',e=>{if(e.target.dataset?.f!=='n')return;const id=e.target.closest('.sess').dataset.id,v=e.target.value;clearTimeout(nT);nT=setTimeout(()=>{const s=findS(id);if(!s)return;s.n=v.trim()?v:undefined;save();sync(id,s)},500)});
document.addEventListener('change',e=>{
  const td=e.target.dataset?.todo;if(td){const t=S.todo.find(x=>x.id===td);if(t){t.done=e.target.checked;save();renderFalta()}return}
  const f=e.target.dataset?.f;if(!f||f==='n')return;const id=e.target.closest('.sess').dataset.id,s=findS(id);if(!s)return;
  if(f==='rv')s.rv=e.target.checked||undefined;
  else{const v=e.target.value===''?undefined:Math.max(0,parseInt(e.target.value,10)||0);s[f]=v;if(f==='a'&&s.q!=null&&v>s.q){s.a=s.q;e.target.value=s.q}if(s.q>0&&!s.d)setDone(s,true)}
  save();sync(id,s);document.querySelectorAll(`.sess[data-id="${id}"] [data-f="${f}"]`).forEach(i=>{if(i!==e.target){if(i.type==='checkbox')i.checked=!!s[f];else i.value=s[f]??''}});later()});
const addNote=(type,txt,date)=>{S.notes.push({id:'n'+Date.now(),ts:Date.now(),date,type,txt});save()};
$('qSave').addEventListener('click',()=>{const t=$('qTxt').value.trim();if(!t){toast('Escreva algo antes de salvar.');return}addNote($('qType').value,t,todayK());$('qTxt').value='';toast('Anotação salva.')});
$('noteForm').addEventListener('submit',e=>{e.preventDefault();const t=$('nTxt').value.trim();if(!t)return;addNote($('nType').value,t,$('nDate').value);$('nTxt').value='';renderNotas();toast('Anotação salva.')});
$('todoForm').addEventListener('submit',e=>{e.preventDefault();const t=$('todoIn').value.trim();if(!t)return;S.todo.unshift({id:'t'+Date.now(),txt:t,done:false,date:todayK()});save();$('todoIn').value='';renderFalta()});
$('simForm').addEventListener('submit',e=>{e.preventDefault();const tot=+$('sTot').value,ac=Math.min(+$('sAc').value,tot),red=$('sRed').value;S.sim.push({id:'s'+Date.now(),date:$('sDate').value,tot,ac,red:red===''?null:Math.min(20,+red),obs:$('sObs').value.trim()});save();e.target.reset();$('sDate').value=todayK();$('sTot').value=80;renderRend();toast('Simulado salvo.')});
$('dlBk').addEventListener('click',()=>{const b=new Blob([JSON.stringify(S)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='plano-valeria-'+todayK()+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);$('bkMsg').textContent='Cópia baixada. Guarde o arquivo em local seguro.'});
let pendingRestore=null;
$('upBk').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{const o=JSON.parse(await f.text());if(!o.start||!o.nb||!o.days)throw 0;pendingRestore=o;$('restConfirm').hidden=false;$('bkMsg').textContent=''}catch(_){$('bkMsg').textContent='Arquivo inválido.'}e.target.value=''});
$('restYes').addEventListener('click',()=>{if(!pendingRestore)return;S=pendingRestore;pendingRestore=null;ROT=null;save();$('restConfirm').hidden=true;$('bkMsg').textContent='Cópia restaurada.';refresh()});
$('restNo').addEventListener('click',()=>{pendingRestore=null;$('restConfirm').hidden=true});
$('shareBtn').addEventListener('click',async()=>{const t=summaryText();try{if(navigator.share){await navigator.share({title:'Meu rendimento — PC-TO',text:t});return}}catch(_){return}try{await navigator.clipboard.writeText(t);toast('Resumo copiado. Cole no WhatsApp do professor.')}catch(_){toast('Use o botão “Abrir no WhatsApp”.')}});
let deferred=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;if(tab==='ajustes')renderAjustes()});
$('installBtn').addEventListener('click',async()=>{if(!deferred)return;deferred.prompt();await deferred.userChoice.catch(()=>{});deferred=null;renderAjustes()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
let lastDay=todayK();setInterval(()=>{if(todayK()!==lastDay){lastDay=todayK();refresh()}else if(tab==='hoje'&&!document.activeElement?.closest('.sess,textarea,input'))renderHoje()},60000);
new ResizeObserver(()=>{if(tab==='rend')drawSim([...S.sim].sort((a,b)=>a.date<b.date?-1:1))}).observe($('simChart'));

// ---------- início ----------
if(!S)create();
if(!S.order){S.order=ALLB();save()}
S.sim=S.sim||[];S.notes=S.notes||[];S.todo=S.todo||[];S.done=S.done||{};S.days=S.days||{};
$('weekPreview')&&0;
$('sDate').value=todayK();$('nDate').value=todayK();
if(S.welcome){const w=$('welcomeNote');w.hidden=false;w.innerHTML=`<b>Bem-vinda, Valéria!</b> Seu plano começou em ${brk(S.startK)}. Tudo o que você marcar e anotar fica salvo neste aparelho e nunca é apagado. Se perder um dia, o aplicativo leva o conteúdo para os próximos dias automaticamente. <button class="btn ghost sm" data-wclose style="margin-top:8px">Entendi</button>`}
if(!storageOK){const w=$('welcomeNote');w.hidden=false;w.innerHTML='<b>Atenção:</b> este navegador não permite salvar dados (talvez esteja em modo anônimo). Abra pelo navegador normal ou instale o aplicativo.'}
refresh();show('hoje');
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
