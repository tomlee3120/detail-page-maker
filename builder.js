/* 상세페이지 빌더: 고정 디자인 시스템 + 레이아웃 라이브러리 + 주사위
   전역 의존: A(상태), F/byId(공식), SLOT, PH(사진), esc, toast, $, save, exT */
(function(){
// ---------- 1. 디자인 시스템 (고정) ----------
const DS=`
.dp{--dk:#0F1115;--dk2:#1A1D24;--dk3:#262A33;--lt:#F2F4F7;--ink:#16181D;--g1:#6B7280;--g2:#9AA1AC;--blue:#4C82F1;--bl2:#6E9BFF;--bsoft:#E7EFFE;--hl:#FFE95C;
 width:860px;font-family:"SUIT Variable",SUIT,"Pretendard Variable",Pretendard,-apple-system,sans-serif;color:var(--ink);letter-spacing:-.02em;word-break:keep-all;overflow-wrap:anywhere;-webkit-font-smoothing:antialiased;line-height:1.45}
.dp *{box-sizing:border-box;margin:0;padding:0}
.dp-s{position:relative;overflow:hidden;padding:110px 48px;text-align:center}
.dp-s.dk{background:var(--dk);color:#fff}.dp-s.lt{background:var(--lt)}.dp-s.wh{background:#fff}.dp-s.bl{background:var(--blue);color:#fff}
.dp-s.al{text-align:left}
/* 머리글 */
.dp-chip{display:inline-block;font-size:24px;font-weight:700;padding:12px 22px;border-radius:14px;background:var(--ink);color:#fff;letter-spacing:-.01em}
.dk .dp-chip{background:#fff;color:var(--ink)}.bl .dp-chip{background:var(--ink);color:#fff}
.dp-eye{font-size:26px;font-weight:800;color:var(--blue)}.dk .dp-eye{color:var(--bl2)}.bl .dp-eye{color:#fff;opacity:.85}
.dp-h{font-size:60px;line-height:1.28;font-weight:800;letter-spacing:-.045em;margin-top:28px}
.dp-h.l{font-size:52px}.dp-h.xl{font-size:68px}
.dp-h .b{color:var(--blue)}.dk .dp-h .b{color:var(--bl2)}.bl .dp-h .b{color:#fff;opacity:.72}
.dp-sub{font-size:27px;line-height:1.6;color:var(--g1);margin-top:22px;font-weight:500}.dk .dp-sub{color:var(--g2)}.bl .dp-sub{color:rgba(255,255,255,.82)}
.dp-ph{color:#B3BAC4!important}.dk .dp-ph{color:#4A505C!important}
.dp-body{margin-top:60px}
/* 공통 부품 */
.dp-card{background:#fff;color:var(--ink);border-radius:28px;padding:34px 32px;text-align:left}
.dk .dp-card{background:var(--dk2);color:#fff}.wh .dp-card{background:var(--lt)}
.dp-card.blue{background:linear-gradient(160deg,#5B8EF5,#3A6BE0);color:#fff;box-shadow:0 24px 50px -20px rgba(76,130,241,.7)}
.bl .dp-card.blue{background:var(--ink)}
.dp-pill{display:inline-block;font-size:20px;font-weight:700;color:#fff;background:var(--blue);padding:7px 14px;border-radius:10px;line-height:1.3}
.dp-pill.g{background:#E4E8EE;color:var(--g1)}.dk .dp-pill.g{background:var(--dk3);color:var(--g2)}.blue .dp-pill{background:rgba(255,255,255,.22)}
.dp-grad{background:linear-gradient(180deg,#86ADFF 0%,#4C82F1 55%,#3A6BE0 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.bl .dp-grad{background:none;color:#fff;-webkit-text-fill-color:#fff}
.dp-big{font-size:170px;font-weight:900;letter-spacing:-.06em;line-height:1.02}
.dp-lab{font-size:28px;color:var(--g1);font-weight:600;margin-top:14px;line-height:1.5}.dk .dp-lab{color:var(--g2)}.bl .dp-lab{color:rgba(255,255,255,.85)}
.dp-v{font-size:34px;font-weight:800;line-height:1.4;letter-spacing:-.03em}
.dp-t{font-size:24px;line-height:1.55;color:var(--g1);font-weight:500}.dk .dp-t{color:var(--g2)}
.dp-chips{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:36px}
.dp-chips span{font-size:22px;font-weight:700;padding:12px 18px;border-radius:14px;background:var(--bsoft);color:var(--blue)}
.dk .dp-chips span{background:var(--dk2);color:#C9D3E3}.bl .dp-chips span{background:rgba(255,255,255,.18);color:#fff}
.dp-grid2{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.dp-grid3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px}
.dp-stack{display:flex;flex-direction:column;gap:14px}
.dp-num{flex:0 0 64px;height:64px;border-radius:20px;background:var(--bsoft);color:var(--blue);font-size:28px;font-weight:900;display:flex;align-items:center;justify-content:center}
.dk .dp-num{background:var(--dk3);color:var(--bl2)}
.dp-row{display:flex;align-items:center;gap:22px}
.dp-row b{font-size:30px;line-height:1.4;font-weight:700}
.dp-photo{border-radius:32px;overflow:hidden;height:600px;background:#E4E8EE;display:flex;align-items:center;justify-content:center;position:relative}
.dk .dp-photo{background:var(--dk2)}.wh .dp-photo{background:var(--lt)}
.dp-photo img{width:100%;height:100%;object-fit:cover;display:block}
.dp-need{font-size:23px;line-height:1.5;color:#8A92A0;padding:34px;border:3px dashed #B9C0CA;border-radius:24px;margin:28px;max-width:560px;cursor:pointer}
.dk .dp-need{border-color:#3A3F4A;color:#6B7280}
.dp-stars{color:#FFC21A;font-size:24px;letter-spacing:3px}
.dp mark{background:linear-gradient(transparent 52%,var(--hl) 52%);color:inherit;font-weight:800;padding:0 2px}
.dk .dp mark,.dk mark{background:linear-gradient(transparent 55%,rgba(76,130,241,.55) 55%)}
.dp-strike{text-decoration:line-through;text-decoration-thickness:3px;opacity:.55}
/* 비교 */
.dp-tbl{width:100%;border-collapse:separate;border-spacing:0;border-radius:28px;overflow:hidden;font-size:24px;text-align:center}
.dp-tbl th,.dp-tbl td{padding:24px 14px;border-bottom:1px solid rgba(127,127,127,.15)}
.dp-tbl th{font-size:22px;color:var(--g1);font-weight:700}.dp-tbl td:first-child{color:var(--g1);font-weight:600;text-align:left;padding-left:28px}
.dp-tbl .me{background:var(--bsoft);color:var(--blue);font-weight:800}.dk .dp-tbl .me{background:rgba(76,130,241,.18);color:#fff}
.dp-tbl{background:#fff}.dk .dp-tbl{background:var(--dk2)}.wh .dp-tbl{background:var(--lt)}
.dp-arrow{width:72px;height:72px;margin:-10px auto;border-radius:50%;background:var(--blue);color:#fff;font-size:34px;font-weight:900;display:flex;align-items:center;justify-content:center;position:relative;z-index:2;border:8px solid var(--lt)}
.dk .dp-arrow{border-color:var(--dk)}.wh .dp-arrow{border-color:#fff}
.dp-bar{display:grid;grid-template-columns:170px 1fr;align-items:center;gap:18px;text-align:left;margin-top:20px}
.dp-bar span{font-size:24px;font-weight:700}
.dp-bar i{display:block;height:58px;border-radius:16px;background:#D9DEE6;position:relative;font-style:normal}
.dk .dp-bar i{background:var(--dk3)}
.dp-bar i em{position:absolute;inset:0 auto 0 0;border-radius:16px;font-style:normal;display:flex;align-items:center;justify-content:flex-end;padding-right:18px;font-size:24px;font-weight:800;color:#fff;background:#9AA1AC;min-width:120px}
.dp-bar i em.me{background:var(--blue)}
/* 링 */
.dp-ring{width:380px;height:380px;margin:0 auto;position:relative}
.dp-ring svg{width:100%;height:100%;transform:rotate(-90deg)}
.dp-ring b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:96px;font-weight:900;letter-spacing:-.05em}
/* 영수증 */
.dp-rc{max-width:620px;margin:0 auto;padding:40px 40px 34px}
.dp-rc li{list-style:none;display:flex;justify-content:space-between;gap:20px;font-size:26px;padding:16px 0;border-bottom:2px dashed rgba(127,127,127,.25)}
.dp-rc li span{color:var(--g1)}.dk .dp-rc li span{color:var(--g2)}
.dp-rc .tot{display:flex;justify-content:space-between;align-items:baseline;margin-top:24px}
.dp-rc .tot b{font-size:64px;font-weight:900;color:var(--blue);letter-spacing:-.04em}
/* 후기 */
.dp-rv p{font-size:26px;line-height:1.65;margin-top:14px}
.dp-rv small{display:block;font-size:20px;color:var(--g2);margin-top:14px}
.dp-quote{font-size:40px;font-weight:800;line-height:1.5;letter-spacing:-.035em}
.dp-qm{font-size:140px;line-height:.6;font-weight:900;color:var(--blue);display:block;height:70px}
.dp-mail{border-radius:28px;overflow:hidden;text-align:left;background:#fff;color:var(--ink)}
.dk .dp-mail{background:var(--dk2);color:#fff}
.dp-mail .bar{display:flex;gap:10px;padding:18px 22px;background:rgba(127,127,127,.12)}
.dp-mail .bar i{width:14px;height:14px;border-radius:50%;background:#C5CBD3}
.dp-mail .hd{display:flex;align-items:center;gap:16px;padding:26px 32px 0}
.dp-mail .av{width:64px;height:64px;border-radius:50%;background:var(--bsoft);display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:900;color:var(--blue)}
.dp-mail .bd{padding:20px 32px 36px;font-size:26px;line-height:1.7}
.dp-chat{display:flex;flex-direction:column;gap:18px}
.dp-chat div{max-width:78%;font-size:27px;line-height:1.55;font-weight:600;padding:24px 30px;border-radius:30px;text-align:left}
.dp-chat .l{align-self:flex-start;background:#fff;color:var(--ink);border-bottom-left-radius:8px}
.dk .dp-chat .l{background:var(--dk2);color:#fff}.wh .dp-chat .l{background:var(--lt)}
.dp-chat .r{align-self:flex-end;background:var(--blue);color:#fff;border-bottom-right-radius:8px}
/* 단계 */
.dp-stepper{display:flex;position:relative}
.dp-stepper:before{content:"";position:absolute;left:12%;right:12%;top:36px;height:4px;background:rgba(127,127,127,.25)}
.dp-stepper div{flex:1;position:relative;padding:0 6px}
.dp-stepper i{width:76px;height:76px;margin:0 auto;border-radius:50%;background:#fff;color:var(--ink);font-style:normal;font-size:30px;font-weight:900;display:flex;align-items:center;justify-content:center;position:relative;box-shadow:0 0 0 8px var(--lt)}
.dk .dp-stepper i{background:var(--dk3);color:#fff;box-shadow:0 0 0 8px var(--dk)}.wh .dp-stepper i{background:var(--lt);box-shadow:0 0 0 8px #fff}
.dp-stepper div:last-child i{background:var(--blue);color:#fff}
.dp-stepper b{display:block;font-size:25px;margin-top:22px;line-height:1.4}
.dp-tl{position:relative;text-align:left;padding-left:56px}
.dp-tl:before{content:"";position:absolute;left:21px;top:10px;bottom:10px;width:4px;background:rgba(127,127,127,.25);border-radius:2px}
.dp-tl div{position:relative;padding:0 0 44px}
.dp-tl div:last-child{padding-bottom:0}
.dp-tl i{position:absolute;left:-56px;top:2px;width:46px;height:46px;border-radius:50%;background:var(--blue);color:#fff;font-style:normal;font-weight:900;font-size:22px;display:flex;align-items:center;justify-content:center}
.dp-tl small{display:block;font-size:21px;font-weight:800;color:var(--blue)}.dk .dp-tl small{color:var(--bl2)}
.dp-tl b{display:block;font-size:31px;line-height:1.4;margin-top:4px}
/* 목록 */
.dp-pills{display:flex;flex-direction:column;gap:16px;align-items:center}
.dp-pills span{display:block;width:88%;font-size:28px;font-weight:700;padding:28px 24px;border-radius:999px;background:#fff;color:var(--ink);box-shadow:0 10px 24px -16px rgba(0,0,0,.4)}
.dk .dp-pills span{background:var(--dk2);color:#fff}
.dp-ico{width:72px;height:72px;border-radius:20px;background:#fff;display:flex;align-items:center;justify-content:center;flex:0 0 72px}
.dp-ico svg{width:36px;height:36px}
.dk .dp-ico{background:#fff}
.dp-tile{padding:34px 28px;text-align:left}
.dp-tile .dp-num{margin-bottom:22px}
.dp-tile b{font-size:28px;line-height:1.42;display:block}
/* 선택 */
.dp-pick{display:grid;grid-template-columns:1fr 1.3fr 1fr;gap:14px;align-items:center}
.dp-pick .dp-card{text-align:center;font-size:28px;font-weight:800;padding:40px 16px}
.dp-pick .blue{padding:64px 18px}
/* 사진 */
.dp-over{position:absolute;right:26px;bottom:26px;width:270px;padding:22px 24px;text-align:left;border-radius:24px;background:#fff;color:var(--ink);box-shadow:0 20px 40px rgba(0,0,0,.3);font-size:23px;font-weight:700;line-height:1.45}
.dp-bleed{padding:0!important;height:1180px;color:#fff;background:#000}
.dp-bleed .dp-photo{position:absolute;inset:0;height:auto;border-radius:0}
.dp-bleed .dp-photo:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.66),rgba(0,0,0,0) 48%)}
.dp-bleed .dp-in{position:relative;z-index:2;padding:96px 48px 0}
.dp-bleed .dp-h .b{color:var(--bl2)}
.dp-bleed .dp-chips{position:absolute;z-index:2;left:48px;right:48px;bottom:48px}
.dp-bleed .dp-chips span{background:rgba(255,255,255,.92);color:var(--ink)}
.dp-ruler{margin:34px auto 0;width:80%;height:34px;border-left:4px solid currentColor;border-right:4px solid currentColor;position:relative}
.dp-ruler:before{content:"";position:absolute;left:0;right:0;top:15px;height:4px;background:currentColor}
.dp-say{font-size:46px;font-weight:800;line-height:1.55;letter-spacing:-.04em}
.dp-say span{display:block;margin-top:26px}
.dp-say span:nth-child(odd){color:var(--g2)}.dp-say span:last-child{color:var(--blue)}.dk .dp-say span:last-child{color:var(--bl2)}
.dp-foot{background:#000;color:#6B7280;font-size:16px;padding:24px 48px;text-align:left}
`;
// ---------- 도우미 ----------
function rng(s){ s=s>>>0; return ()=>{ s=s+0x6D2B79F5|0; let t=Math.imul(s^s>>>15,1|s); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const E=s=>esc(String(s==null?'':s));
const splitI=v=>String(v||'').split(/\s*(?:,\s+|·|\s\/\s|\n|\s-\s)\s*/).map(x=>x.trim()).filter(Boolean);
const NUMRE=/[-+]?(?:약\s*)?\d[\d,.]*\s*(?:%|퍼센트|만\s*원|원|개월|개|번|회|초|분|시간|일|년|배|cm|mm|kg|g|ml|L|dB|m|명|위|점|장|쪽|살|단계)?/;
const NUMG=new RegExp(NUMRE.source,'g');
function numOf(s){ const all=[...String(s||'').matchAll(NUMG)].filter(x=>/\d/.test(x[0])); if(!all.length) return null; const m=all.find(x=>/[^\d,.\s약+-]/.test(x[0].replace(/^약/,'')))||all.find(x=>!/^\d+\s*$/.test(x[0]))||all[0]; if(/^\d\s*$/.test(m[0])&&all.length===1&&/\d\s*(호선|층|번\s*출구)/.test(s)) return null; const n=m[0].trim(); const lab=String(s).replace(m[0],' ').replace(/\s+/g,' ').replace(/^[\s,·:\-()]+|[\s,·:\-()]+$/g,''); return {n,lab,val:parseFloat(n.replace(/[^\d.]/g,''))||0}; }
function pairOf(s){ const m=String(s).match(/^([^:：]{1,24})[:：]\s*(.+)$/); return m? {k:m[1].trim(),v:m[2].trim()} : {k:'',v:String(s).trim()}; }
const ICONS=['<svg viewBox="0 0 24 24" fill="none" stroke="#4C82F1" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>','<svg viewBox="0 0 24 24" fill="none" stroke="#4C82F1" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>','<svg viewBox="0 0 24 24" fill="none" stroke="#4C82F1" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg>','<svg viewBox="0 0 24 24" fill="none" stroke="#4C82F1" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z"/></svg>','<svg viewBox="0 0 24 24" fill="none" stroke="#4C82F1" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>','<svg viewBox="0 0 24 24" fill="none" stroke="#4C82F1" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M9 12l2 2 4-4"/></svg>'];

// ---------- 2. 내용 모델 (입력값 → 레이아웃이 쓸 재료) ----------
function model(p){
  const f=byId(p.id), d=(A.fill[p.id]||{}), vals=f.inputs.map((_,j)=>String(d[j]||'').trim()), has=vals.filter(Boolean);
  const items= has.length>1? has.flatMap(h=>splitI(h).length>2? splitI(h):[h]) : splitI(has[0]);
  const nums=[]; has.forEach(h=>splitI(h).forEach(x=>{ const n=numOf(x); if(n) nums.push(n); }));
  let L='',R='';
  if(has.length>1){ L=has[0]; R=has.slice(1).join(', '); }
  else if(has[0]){ const pr=has[0].split(/\s*,\s*(?=[^,:：]{1,24}[:：])/); if(pr.length>1){ L=pr[0]; R=pr.slice(1).join(', '); } }
  const lp=pairOf(L), rp=pairOf(R);
  const quote=(has.slice().sort((a,b)=>b.length-a.length)[0]||'').replace(/["“”]/g,'');
  const qm=quote.match(/^(.*?)(?:\s+-\s+|\s—\s)(.+)$/);
  return {f,d,p,has,items,nums,photo:PH[p.id]||null,name:A.pname||'',
    cmp: L&&R? {lk:lp.k||'기존',lv:splitI(lp.v.replace(/,\s+/g,'\n')),rk:rp.k||(A.pname?'이 제품':'이 제품'),rv:splitI(rp.v.replace(/,\s+/g,'\n'))} : null,
    quote: qm? qm[1] : quote, author: qm? qm[2] : ''};
}
// ---------- 3. 제목 문장틀 (주사위) ----------
const TPL={
  compare:[['{lk}와 비교하면,','{rv0}'],['같은 값이면','{rv0}'],['{lk}는 {lv0},','이건 {rv0}'],['{lk}와는','처음부터 달라요']],
  number:[['{lab}','{n}'],['숫자로 보면','{n}'],['{lab},','딱 {n}'],['말보다 숫자,','{n}'],['{name}','{n}로 증명해요']],
  steps:[['처음이어도','{cnt}단계면 끝나요'],['{i0}부터','{iL}까지 한 번에'],['어렵지 않아요,','{cnt}단계만 따라오세요'],['순서대로 하면','누구나 쉬워요']],
  list:[['이 중 하나라도 해당되면,','{name} 필요해요'],['이런 분께','먼저 추천해요'],['{i0},','혹시 나도?'],['{cnt}가지만','확인해 보세요']],
  bubble:[['먼저 써 본 분들이','직접 남겨 주셨어요'],['이런 말,','자주 들어요'],['고민을 듣고','이렇게 만들었어요']],
  pick:[['고민되면','{i1}부터 시작하세요'],['가장 많이 고른 건','{i1}'],['처음이라면','{i1}을 추천해요']],
  full:[['{i0}','{name}로 바로'],['{name},','{i0}'],['보는 순간','{i0}']],
  _:[['다른 제품은 못 해요,','{name}만 돼요'],['이것 하나만','기억해 주세요'],['{name},','이게 달라요'],['고민 끝,','{name}']],
  measure:[['{n},','생각보다 작아요'],['실제 크기는','{n}'],['{lab}','{n}']]
};
function josa(v,j){ const c=v.charCodeAt(v.length-1); let bat=null; if(c>=0xAC00&&c<=0xD7A3){ bat=(c-0xAC00)%28; } else if(/[0-9]$/.test(v)){ bat='013678'.includes(v.slice(-1))?1:0; } else if(/[a-zA-Z]$/.test(v)){ bat=/[lmnr]$/i.test(v)?1:0; } if(bat==null) return j; const has=bat>0, rieul=bat===8; const P={와:['과','와'],과:['과','와'],은:['은','는'],는:['은','는'],이:['이','가'],가:['이','가'],을:['을','를'],를:['을','를'],로:[rieul?'로':'으로','로'],으로:[rieul?'로':'으로','로']}; return has?P[j][0]:P[j][1]; }
function fillT(t,m){ const it=m.items, n0=m.nums[0]||{}; const map={name:m.name,n:n0.n,lab:n0.lab,i0:it[0],i1:it[1],iL:it[it.length-1],cnt:it.length>1?it.length:'',q:(m.quote||'').slice(0,16),lk:m.cmp?.lk,rk:m.cmp?.rk,lv0:m.cmp?.lv[0],rv0:m.cmp?.rv[0]};
  let ok=true; const out=t.replace(/\{(\w+)\}(와|과|은|는|이|가|을|를|로|으로)?/g,(_,k,j)=>{ const v=map[k]; if(v==null||v===''){ ok=false; return ''; } return v+(j?josa(String(v),j):''); }); return ok&&out.length<=20? out : null; }
function titleOf(m,seed){
  const d=m.d; if(d.t1||d.t2) return [d.t1||'',d.t2||'',false];
  const r=rng(seed), cands=[]; (TPL[m.f.layout]||[]).forEach(t=>{ const a=fillT(t[0],m), b=fillT(t[1],m); if(a&&b) cands.push([a,b]); });
  const ex=exT(m.f); if(!cands.length) (TPL._).forEach(t=>{ const a=fillT(t[0],m), b=fillT(t[1],m); if(a&&b) cands.push([a,b]); }); if(!cands.length) return [ex[0],ex[1],true];
  return [...cands[Math.floor(r()*cands.length)],false];
}
// ---------- 4. 레이아웃 라이브러리 ----------
const ph=(m,h=600,cls='')=> m.photo? `<div class="dp-photo ${cls}" style="height:${h}px"><img src="${m.photo}" alt=""></div>` : `<div class="dp-photo ${cls}" style="height:${h}px"><div class="dp-need" data-ph="${m.p.id}">+ 사진 넣기<br><small style="font-size:19px">${E(m.f.screen)}</small></div></div>`;
const chips=a=> a.length? `<div class="dp-chips">${a.map(x=>`<span>${E(x)}</span>`).join('')}</div>`:'';
const L=[
 // 비교
 {k:'cmp-cards',t:['compare'],need:m=>m.cmp,h:m=>`<div class="dp-grid2"><div class="dp-card"><span class="dp-pill g">${E(m.cmp.lk)}</span><div class="dp-v" style="margin-top:22px;opacity:.55">${m.cmp.lv.map(E).join('<br>')}</div></div><div class="dp-card blue"><span class="dp-pill">${E(m.cmp.rk)}</span><div class="dp-v" style="margin-top:22px">${m.cmp.rv.map(E).join('<br>')}</div></div></div>`},
 {k:'cmp-table',t:['compare'],need:m=>m.cmp&&m.cmp.lv.length>=2&&m.cmp.rv.length>=2,h:m=>{ const rows=Math.max(m.cmp.lv.length,m.cmp.rv.length); let tr=''; for(let i=0;i<rows;i++){ const a=numOf(m.cmp.lv[i]||''), b=numOf(m.cmp.rv[i]||''); let lab=(a&&b&&a.lab===b.lab)? a.lab : ''; if(a&&b&&!lab&&/원/.test(a.n+b.n)) lab='가격'; if(a&&b&&!lab) lab=a.lab||b.lab; tr+=`<tr><td>${E(lab||('항목 '+(i+1)))}</td><td>${E(lab?a.n:(m.cmp.lv[i]||'-'))}</td><td class="me">${E(lab?b.n:(m.cmp.rv[i]||'-'))}</td></tr>`; } return `<table class="dp-tbl"><tr><th></th><th>${E(m.cmp.lk)}</th><th class="me">${E(m.cmp.rk)}</th></tr>${tr}</table>`; }},
 {k:'cmp-vs',t:['compare'],need:m=>m.cmp,h:m=>`<div class="dp-card" style="text-align:center"><span class="dp-pill g">${E(m.cmp.lk)}</span><div class="dp-v dp-strike" style="margin-top:18px">${m.cmp.lv.map(E).join('<br>')}</div></div><div class="dp-arrow">↓</div><div class="dp-card blue" style="text-align:center"><span class="dp-pill">${E(m.cmp.rk)}</span><div class="dp-v" style="margin-top:18px;font-size:40px">${m.cmp.rv.map(E).join('<br>')}</div></div>`},
 {k:'cmp-bars',t:['compare','number'],need:m=>m.cmp&&numOf(m.cmp.lv[0])&&numOf(m.cmp.rv[0])&&numOf(m.cmp.lv[0]).val>0&&numOf(m.cmp.rv[0]).val>0,h:m=>{ const a=numOf(m.cmp.lv[0]), b=numOf(m.cmp.rv[0]), mx=Math.max(a.val,b.val); return `<div class="dp-card" style="padding:44px 36px">${[[m.cmp.lk,a,''],[m.cmp.rk,b,'me']].map(([k,n,c])=>`<div class="dp-bar"><span>${E(k)}</span><i><em class="${c}" style="width:${Math.max(22,Math.round(n.val/mx*100))}%">${E(n.n)}</em></i></div>`).join('')}<div class="dp-t" style="margin-top:26px">${E(a.lab||b.lab)}</div></div>`; }},
 {k:'cmp-photo',t:['compare'],need:m=>m.cmp&&m.photo,h:m=>`<div class="dp-grid2"><div><div class="dp-photo" style="height:440px;filter:grayscale(1);opacity:.75"><img src="${m.photo}" alt=""></div><div class="dp-v" style="margin-top:20px;opacity:.55">${E(m.cmp.lk)}</div><div class="dp-t">${m.cmp.lv.map(E).join('<br>')}</div></div><div><div class="dp-photo" style="height:440px;box-shadow:0 0 0 6px var(--blue)"><img src="${m.photo}" alt=""></div><div class="dp-v" style="margin-top:20px;color:var(--blue)">${E(m.cmp.rk)}</div><div class="dp-t">${m.cmp.rv.map(E).join('<br>')}</div></div></div>`},
 {k:'cmp-instead',t:['compare'],need:m=>m.cmp&&!numOf(m.cmp.lv.join(' ')),h:m=>`<div class="dp-stack">${m.cmp.lv.map(x=>`<div class="dp-card dp-row" style="padding:26px 30px"><span class="dp-num" style="background:#E4E8EE;color:#9AA1AC">✕</span><b class="dp-strike">${E(x)}</b></div>`).join('')}</div><div class="dp-arrow" style="margin:18px auto">↓</div><div class="dp-card blue" style="text-align:center;padding:44px"><div class="dp-v" style="font-size:42px">${m.cmp.rv.map(E).join('<br>')}</div></div>`},
 // 숫자
 {k:'num-hero',t:['number','measure','compare'],need:m=>m.nums.length,h:m=>{ const n=m.nums[0]; return `<div class="dp-big dp-grad">${E(n.n)}</div><div class="dp-lab">${E(n.lab)}</div>${chips(m.items.filter(x=>!x.includes(n.n)).slice(0,4))}`; }},
 {k:'num-tiles',t:['number','compare'],need:m=>m.nums.length>=2,h:m=>{ const [a,...rest]=m.nums; return `<div class="dp-big dp-grad" style="font-size:150px">${E(a.n)}</div><div class="dp-lab">${E(a.lab)}</div><div class="dp-grid${rest.length>=3?3:2}" style="margin-top:48px">${rest.slice(0,3).map(n=>`<div class="dp-card" style="text-align:center"><div class="dp-v" style="font-size:44px">${E(n.n)}</div><div class="dp-t" style="margin-top:6px">${E(n.lab)}</div></div>`).join('')}</div>`; }},
 {k:'num-photo',t:['number','measure','full'],need:m=>m.nums.length&&m.photo,h:m=>{ const n=m.nums[0]; return `<div style="position:relative">${ph(m,680)}<div class="dp-over" style="width:auto;left:26px;right:auto;text-align:left"><div class="dp-big dp-grad" style="font-size:110px">${E(n.n)}</div><div class="dp-t" style="color:#6B7280">${E(n.lab)}</div></div></div>`; }},
 {k:'num-ring',t:['number'],need:m=>m.nums.some(n=>/%/.test(n.n)&&n.val<=100),h:m=>{ const n=m.nums.find(n=>/%/.test(n.n)); const c=2*Math.PI*160; return `<div class="dp-ring"><svg viewBox="0 0 380 380"><circle cx="190" cy="190" r="160" fill="none" stroke="rgba(127,127,127,.2)" stroke-width="34"/><circle cx="190" cy="190" r="160" fill="none" stroke="#4C82F1" stroke-width="34" stroke-linecap="round" stroke-dasharray="${c*n.val/100} ${c}"/></svg><b class="dp-grad">${E(n.n)}</b></div><div class="dp-lab">${E(n.lab)}</div>`; }},
 {k:'num-receipt',t:['number','compare'],need:m=>m.nums.length>=2&&!m.cmp,h:m=>{ const ns=m.nums, last=ns[ns.length-1]; return `<div class="dp-card dp-rc"><ul>${ns.slice(0,-1).map(n=>`<li><span>${E(n.lab||'항목')}</span><b>${E(n.n)}</b></li>`).join('')}</ul><div class="tot"><span class="dp-t">${E(last.lab||'결과')}</span><b>${E(last.n)}</b></div></div>`; }},
 {k:'num-check',t:['number','list'],need:m=>m.nums.length&&m.items.length>=2,h:m=>{ const n=m.nums[0]; return `<div class="dp-card" style="background:var(--ink);color:#fff;text-align:center;padding:56px 30px"><div class="dp-big dp-grad" style="font-size:140px">${E(n.n)}</div><div class="dp-lab" style="color:#9AA1AC">${E(n.lab)}</div></div><div class="dp-stack" style="margin-top:16px">${m.items.filter(x=>!x.includes(n.n)).slice(0,3).map((x,i)=>`<div class="dp-card dp-row" style="padding:24px 28px"><span class="dp-ico">${ICONS[0]}</span><b>${E(x)}</b></div>`).join('')}</div>`; }},
 // 후기, 말풍선
 {k:'rv-cards',t:['bubble'],need:m=>m.quote,h:m=>{ const qs=m.items.length>1&&m.f.layout!=='bubble'? m.items:[m.quote]; return `<div class="dp-stack">${qs.slice(0,4).map(q=>{ const s=q.split(/(?<=[.!?요])\s+/); const hi=s.length>1? s.map((x,i)=>i===0?`<mark>${E(x)}</mark>`:E(x)).join(' ') : `<mark>${E(q)}</mark>`; return `<div class="dp-card dp-rv"><span class="dp-stars">★★★★★</span><p>${hi}</p>${m.author?`<small>${E(m.author)}</small>`:''}</div>`; }).join('')}</div>`; }},
 {k:'rv-quote',t:['bubble','full'],need:m=>m.quote,h:m=>`<div class="dp-card" style="padding:60px 48px;text-align:center"><span class="dp-qm">“</span><div class="dp-quote">${E(m.quote)}</div>${m.author?`<div class="dp-t" style="margin-top:26px">${E(m.author)}</div>`:''}</div>`},
 {k:'rv-mail',t:['bubble'],need:m=>m.quote,h:m=>`<div class="dp-mail"><div class="bar"><i></i><i></i><i></i></div><div class="hd"><div class="av">${E((m.author||'고객').slice(0,1))}</div><div><b style="font-size:26px">${E(m.author||'구매 고객님')}</b><div class="dp-t" style="font-size:20px">보낸 메시지</div></div></div><div class="bd">${E(m.quote)}</div></div>`},
 {k:'rv-chat',t:['bubble'],need:m=>m.quote,h:m=>{ const s=m.quote.split(/(?<=[.!?요])\s+/).filter(Boolean); const a=s.length>1? s : [m.quote]; return `<div class="dp-chat">${a.slice(0,3).map(x=>`<div class="l">${E(x)}</div>`).join('')}<div class="r">${E(m.name?m.name+'로 해결했어요':'이렇게 해결했어요')}</div></div>${m.photo?`<div style="margin-top:40px">${ph(m,460)}</div>`:''}`; }},
 {k:'bubble-photo',t:['bubble'],need:m=>m.quote,h:m=>`<div class="dp-card" style="font-size:36px;font-weight:800;line-height:1.5;padding:44px 40px;position:relative">“${E(m.quote)}”</div><div style="margin-top:44px">${ph(m,520)}</div>`},
 // 단계
 {k:'st-cards',t:['steps','list'],need:m=>m.items.length>=2,h:m=>`<div class="dp-stack">${m.items.slice(0,5).map((x,i)=>`<div class="dp-card dp-row"><span class="dp-num">${i+1}</span><b>${E(x)}</b></div>`).join('')}</div>`},
 {k:'st-stepper',t:['steps'],need:m=>m.items.length>=2&&m.items.length<=4&&m.items.every(x=>x.length<=14),h:m=>`<div class="dp-stepper">${m.items.map((x,i)=>`<div><i>${i+1}</i><b>${E(x)}</b></div>`).join('')}</div>${m.photo?`<div style="margin-top:56px">${ph(m,480)}</div>`:''}`},
 {k:'st-timeline',t:['steps'],need:m=>m.items.length>=2,h:m=>`<div class="dp-card" style="padding:50px 40px"><div class="dp-tl">${m.items.slice(0,5).map((x,i)=>{ const n=numOf(x); return `<div><i>${i+1}</i><small>STEP ${i+1}${n&&/초|분|시간|일/.test(n.n)?' · '+E(n.n):''}</small><b>${E(x)}</b></div>`; }).join('')}</div></div>`},
 {k:'st-grid',t:['steps','list'],need:m=>m.items.length===4||m.items.length===2,h:m=>`<div class="dp-grid2">${m.items.map((x,i)=>`<div class="dp-card dp-tile"><span class="dp-num">${i+1}</span><b>${E(x)}</b></div>`).join('')}</div>`},
 // 목록
 {k:'ls-check',t:['list'],need:m=>m.items.length>=2,h:m=>`<div class="dp-stack">${m.items.slice(0,6).map(x=>`<div class="dp-card dp-row" style="padding:26px 30px"><span class="dp-num">✓</span><b>${E(x)}</b></div>`).join('')}</div>`},
 {k:'ls-pills',t:['list','bubble'],need:m=>m.items.length>=2&&m.items.every(x=>x.length<=26),h:m=>`<div class="dp-pills">${m.items.slice(0,5).map(x=>`<span>${E(x)}</span>`).join('')}</div><div style="font-size:60px;line-height:1;margin-top:26px;letter-spacing:8px;opacity:.5">⋮</div>`},
 {k:'ls-persona',t:['list'],need:m=>m.items.length>=2,h:m=>`<div class="dp-stack">${m.items.slice(0,5).map((x,i)=>`<div class="dp-card dp-row" style="background:var(--ink);color:#fff;padding:26px 28px"><span class="dp-ico">${ICONS[(i+1)%ICONS.length]}</span><b>${E(x)}</b></div>`).join('')}</div>`},
 {k:'ls-tiles',t:['list','full'],need:m=>m.items.length>=3&&m.items.length<=6,h:m=>`<div class="dp-grid${m.items.length%3===0?3:2}">${m.items.map((x,i)=>`<div class="dp-card dp-tile" style="text-align:center"><span class="dp-ico" style="margin:0 auto 20px;background:var(--bsoft)">${ICONS[i%ICONS.length]}</span><b style="font-size:25px">${E(x)}</b></div>`).join('')}</div>`},
 // 선택
 {k:'pk-three',t:['pick'],need:m=>m.items.length>=2,h:m=>{ const o=[m.items[0],m.items[1],m.items[2]||'']; return `<div class="dp-pick"><div class="dp-card" style="opacity:.55">${E(o[0])}</div><div class="dp-card blue">${E(o[1])}<div style="font-size:20px;margin-top:10px;opacity:.85">가장 많이 골라요</div></div>${o[2]?`<div class="dp-card" style="opacity:.55">${E(o[2])}</div>`:'<div></div>'}</div>`; }},
 {k:'pk-list',t:['pick'],need:m=>m.items.length>=2,h:m=>`<div class="dp-stack">${m.items.slice(0,4).map((x,i)=>`<div class="dp-card ${i===1?'blue':''} dp-row" style="justify-content:space-between"><b>${E(x)}</b>${i===1?'<span class="dp-pill">추천</span>':''}</div>`).join('')}</div>`},
 // 사진, 장면
 {k:'fu-card',t:['full','bubble','measure'],need:()=>true,h:m=>`<div style="position:relative">${ph(m,700)}${m.items[0]?`<div class="dp-over">${E(m.items[0])}</div>`:''}</div>${chips(m.items.slice(1,4))}`},
 {k:'fu-chips',t:['full'],need:()=>true,h:m=>`${ph(m,640)}${chips(m.items.slice(0,5))}`},
 {k:'fu-say',t:['full','bubble'],need:m=>m.items.length>=1&&!m.photo,h:m=>`<div class="dp-say">${m.items.slice(0,3).map(x=>`<span>${E(x)}</span>`).join('')}</div>`},
 {k:'g-big',t:['_'],need:m=>m.has.length,h:m=>`<div class="dp-card blue" style="padding:70px 44px;text-align:center"><div class="dp-quote" style="font-size:46px">${E(m.has[0])}</div>${m.has[1]?`<div class="dp-t" style="color:rgba(255,255,255,.8);margin-top:20px">${E(m.has.slice(1).join(' · '))}</div>`:''}</div>${m.photo?`<div style="margin-top:40px">${ph(m,520)}</div>`:''}`},
 {k:'fu-bleed',t:['full'],need:m=>!!m.photo,bleed:true},
 // 측정
 {k:'ms-ruler',t:['measure'],need:()=>true,h:m=>{ const n=m.nums[0]; return `${ph(m,560)}<div class="dp-ruler"></div>${n?`<div class="dp-big dp-grad" style="font-size:100px;margin-top:18px">${E(n.n)}</div><div class="dp-lab">${E(n.lab)}</div>`:''}`; }},
 {k:'ms-box',t:['measure'],need:m=>m.nums.length,h:m=>{ const n=m.nums[0]; return `<div class="dp-card" style="padding:56px;text-align:center"><div style="width:62%;margin:0 auto;aspect-ratio:1.4;border:4px dashed var(--blue);border-radius:24px;display:flex;align-items:center;justify-content:center;position:relative">${m.photo?`<img src="${m.photo}" style="max-width:86%;max-height:86%;border-radius:16px">`:`<span class="dp-t">실물 크기 자리</span>`}</div><div class="dp-big dp-grad" style="font-size:96px;margin-top:30px">${E(n.n)}</div><div class="dp-lab">${E(n.lab)}</div></div>`; }}
];
const TONE_PAT=[['dk','lt'],['lt','dk'],['wh','dk','lt'],['dk','wh'],['lt','wh','dk']];
const GEN=['num-hero','g-big','fu-card','ls-check','st-timeline','fu-say'];
function layoutsFor(m){ const a=L.filter(l=>l.t.includes(m.f.layout)&&l.need(m));
  if(a.length<4) GEN.forEach(k=>{ const l=L.find(x=>x.k===k); if(a.length<5&&!a.includes(l)&&l.need(m)) a.push(l); });
  return a; }
function head(m,seed,tone,vari){
  const [t1,t2,isPh]=titleOf(m,seed), c=isPh?' dp-ph':'';
  const len=Math.max(t1.length,t2.length), hc= len>15?'l':len<9?'xl':'';
  const tag= vari===1? `<div class="dp-eye">${E(SLOT[m.p.k][3])}</div>` : `<span class="dp-chip">${E(SLOT[m.p.k][3])}</span>`;
  return `${tag}<h2 class="dp-h ${hc}"><span class="${c.trim()}">${E(t1)}</span><br><span class="b${c}">${E(t2)}</span></h2>`;
}
function sectionHTML(i){
  const p=A.plan[i]; p.ls=p.ls??(Math.random()*1e9|0); p.ts=p.ts??(Math.random()*1e9|0);
  const m=model(p), cands=layoutsFor(m), lay=cands.length? cands[p.ls%cands.length] : L.find(l=>l.k==='fu-card');
  const pat=TONE_PAT[(A.toneSeed||0)%TONE_PAT.length];
  let tone= i===A.plan.length-1? 'bl' : pat[i%pat.length];
  const r=rng(p.ls+7), vari= r()<.3?1:0, al= vari===1&&r()<.5? ' al':'';
  p._lay=lay.k; p._n=cands.length; p._idx=cands.indexOf(lay)+1;
  if(lay.bleed){ return `<section class="dp-s dp-bleed" data-i="${i}">${ph(m,1180)}<div class="dp-in">${head(m,p.ts,'dk',vari)}</div>${chips(m.items.slice(0,3))}</section>`; }
  return `<section class="dp-s ${tone}${al}" data-i="${i}">${head(m,p.ts,tone,vari)}<div class="dp-body">${lay.h(m)}</div></section>`;
}
window.DPB={DS,sectionHTML,layoutsFor,model,count:()=>L.length};
})();
