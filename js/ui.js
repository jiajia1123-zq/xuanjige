
/* 玄机阁 · 界面 v3 */
function $(s){ return document.querySelector(s); }
function el(t,c,h){ const e=document.createElement(t); if(c)e.className=c; if(h!=null)e.innerHTML=h; return e; }
const REL_DUAN={'用生体':'用生体：外力来助，贵人扶持，事易成，宜进取。','体生用':'体生用：泄气助人，付出多而回收慢，宜布施、投入与培养。','用克体':'用克体：压力阻隔之象，防小人、防耗损，宜守不宜攻。','体克用':'体克用：可得而费力，财与事先难后易，须亲力亲为。','比和':'比和：同心顺遂，宜合作、婚议、合伙谋事。'};
const BR_CHONG={子:'午',午:'子',丑:'未',未:'丑',寅:'申',申:'寅',卯:'酉',酉:'卯',辰:'戌',戌:'辰',巳:'亥',亥:'巳'};
const BR_DAYS={木:'寅、卯',火:'巳、午',金:'申、酉',水:'亥、子',土:'辰、戌、丑、未'};
function pillarCard(label,b,which){
  const dm=b.dGZ[0]; const g=b[which][0], z=b[which][1];
  const god= which==='dGZ'? '日主' : tenGod(dm,g);
  const cg=CANG[z].map(c=>c+'·'+tenGod(dm,c)).join(' ');
  return '<div class="pz"><div class="pz-l">'+label+'</div><div class="pz-g">'+god+'</div><div class="pz-gz">'+g+'<b>'+z+'</b></div><div class="pz-cang">'+cg+'</div><div class="pz-ny">'+nayin(g+z)+'</div><div class="pz-cs">'+changsheng(dm,z)+'</div></div>';
}
function renderBazi(){
  const y=+$('#by').value, m=+$('#bm').value, d=+$('#bd').value;
  const tv=$('#bt').value||'12:00'; const [hh,mm]=tv.split(':').map(Number);
  const gender=$('#bg').value;
  const citySel=$('#bc2'); let lon= citySel.selectedOptions[0]&&citySel.selectedOptions[0].dataset.lon? +citySel.selectedOptions[0].dataset.lon : +$('#blon').value;
  const b=bazi({y,m,d,h:hh,mi:mm,lon,gender});
  const du=duanyu(b,gender); const dy=dayun(b,gender,{y,m,d,h:hh,mi:mm});
  const ss=shensha(b);
  let h='<div class="pillars">';
  h+=pillarCard('年柱',b,'yGZ')+pillarCard('月柱',b,'mGZ')+pillarCard('日柱',b,'dGZ')+pillarCard('时柱',b,'hGZ');
  h+='</div>';
  h+='<div class="duan sum"><h3>一句话总纲</h3><p>'+du.summary+'</p><p>'+du.personality+'</p></div>';
  h+='<div class="meta">真太阳时 '+b.trueSolar.h+' 时 '+b.trueSolar.m+' 分（'+b.shichen+'时） · 月令 '+b.jie+' 后 · 旬空 '+b.kong.join('、')+' · 出生地经度 '+lon+'°</div>';
  h+='<div class="pan"><span>日主 <b>'+b.dGZ[0]+'</b>（'+WX[GAN.indexOf(b.dGZ[0])]+'）</span><span>格局 <b>'+geju(b)+'</b></span><span>'+(du.xy.strong?'身强':'身弱')+'（力 '+du.xy.score.toFixed(1)+'）</span><span>喜用 <b class="xi">'+du.xy.xi.join(' ')+'</b> · 忌 <b class="ji">'+du.xy.ji.join(' ')+'</b></span></div>';
  if(ss.length) h+='<div class="sha">神煞：'+ss.join('　')+'</div>';
  h+='<div class="duan"><h4>事业</h4>'+du.career.map(x=>'<p>'+x+'</p>').join('')+'</div>';
  h+='<div class="duan"><h4>爱情</h4>'+du.love.map(x=>'<p>'+x+'</p>').join('')+'</div>';
  h+='<div class="duan"><h4>健康</h4>'+du.health.map(x=>'<p>'+x+'</p>').join('')+'</div>';
  h+='<div class="duan"><h4>财运</h4>'+du.wealth.map(x=>'<p>'+x+'</p>').join('')+'</div>';
  h+='<div class="duan"><h4>刑冲合害</h4><ul>'+ (relations(b).length? relations(b).map(x=>'<li>'+x+'</li>').join('') : '<li>四支无冲无合：气专而静，人事平稳。</li>') +'</ul>';
  h+='<h4>流年（近十年）</h4><ul>'+liunian(b,10).map(x=>'<li>'+x.y+' '+x.gz+' · '+x.god+(x.rel? ' —— '+x.rel:'')+'</li>').join('')+'</ul></div>';
  h+='<div class="dy"><h4>大运（'+(dy.fwd?'顺行':'逆行')+' · '+dy.startAge+' 岁 '+dy.startMonths+' 个月起运）</h4><div class="dy-row">'+dy.list.map(x=>'<span><b>'+x.gz+'</b><i>'+x.age+'岁·'+x.start+'</i></span>').join('')+'</div></div>';
  h+='<div id="topic-chips" class="chips"></div><div id="topic-slip"></div>';
  $('#bazi-out').innerHTML=h; window.LASTB={b:b,gender:gender,du:du}; renderChips();
}
function mhScore(r){ let s={'用生体':2,'比和':2,'体克用':1,'体生用':-1,'用克体':-2}[r.rel];
  if(SHENG[r.bianWX]===r.tiWX) s+=1; else if(KE[r.bianWX]===r.tiWX) s-=2; else if(r.bianWX===r.tiWX) s+=0;
  return s; }
function mhVerdict(s){ return s>=3? ['吉','可以做，放心去推'] : s>=1? ['小吉','能做，但要比别人多费一分力'] : s===0? ['平','照常进行即可，不必加减'] : s>=-2? ['小凶','阻碍偏多，放慢一步、多核一遍'] : ['凶','暂不宜动，换时机或换法子']; }
function renderMeihua(){
  const mode=$('#mh-mode').value; let r;
  if(mode==='time'){ const y=+$('#my').value,m=+$('#mm').value,d=+$('#md').value; const hv=$('#mht').value||'12:00'; r=meihuaTime(y,m,d,+hv.split(':')[0]); }
  else { r=meihuaNum(+$('#mn1').value,+$('#mn2').value); }
  const q=$('#mq').value.trim();
  const s=mhScore(r); const vd=mhVerdict(s);
  const huWX=r.huWX[0];
  const proc= SHENG[huWX]===r.tiWX? '过程里有人暗中帮你一把': KE[huWX]===r.tiWX? '过程里有一段卡点或小人作梗': huWX===r.tiWX? '过程平稳，无大波澜': '过程需你先投入，后见回报';
  const endg= SHENG[r.bianWX]===r.tiWX? '结局比预期还好，收得干净': KE[r.bianWX]===r.tiWX? '结局有变，防临门一脚失误，收尾时再核一遍': r.bianWX===r.tiWX? '结局与预期一致，平稳落地': '结局需要你继续投入才能保住成果';
  const adv={'用生体':'借势：该求人求人、该借力借力，别硬撑。','比和':'合伙：拉上信得过的人一起，分工分利。','体克用':'亲力亲为：这事没人能替你，下功夫就有。','体生用':'先予后取：前期把预期放低，投入会在后半场回来。','用克体':'缓兵：能推迟就推迟；非做不可就备好退路与兜底人。'}[r.rel];
  let h='<div class="duan verdict"><h3>断：'+vd[0]+' · '+vd[1]+'</h3>';
  if(q) h+='<p class="q">所问：'+q+'</p>';
  h+='<p>【现在】体卦'+GUA[r.ti-1]+'（'+r.tiWX+'·'+GUA_XIANG[r.ti-1]+'）是你，用卦'+GUA[r.yong-1]+'（'+r.yongWX+'·'+GUA_XIANG[r.yong-1]+'）是事。眼下「'+r.rel+'」：'+REL_DUAN[r.rel]+'</p>';
  h+='<p>【过程】互卦「'+r.huName+'」当道：'+proc+'。</p>';
  h+='<p>【结果】变卦「'+r.bianName+'」收局：'+endg+'。</p>';
  h+='<p>【建议】'+adv+'</p>';
  h+='<p>【应期】'+WXSEASON[r.tiWX]+'季、或'+BR_DAYS[r.tiWX]+'日，事易推动；届时再进一步。</p></div>';
  h+='<details class="tech"><summary>看技术细节（本/互/变 · 体用）</summary><div class="mh-gua"><div><i>本卦</i><b>'+r.name+'</b><small>'+GUA[r.up-1]+'上 '+GUA[r.lo-1]+'下 · 动爻 '+r.mv+'</small></div><div><i>互卦</i><b>'+r.huName+'</b><small>过程</small></div><div><i>变卦</i><b>'+r.bianName+'</b><small>结局</small></div></div><div class="pan"><span>体 <b>'+GUA[r.ti-1]+'</b>（'+r.tiWX+'）</span><span>用 <b>'+GUA[r.yong-1]+'</b>（'+r.yongWX+'）</span><span>关系 <b>'+r.rel+'</b></span><span>起卦 '+r.meta.mode+' · '+r.meta.detail+'</span></div></details>';
  $('#mh-out').innerHTML=h;
}
let LY_YAO=[];
function renderLiuyaoToss(){ LY_YAO=[]; let html='';
  for(let i=0;i<6;i++){ const t=tossYao(); LY_YAO.push(t);
    html+='<div class="ly-row"><span>第'+(i+1)+'爻</span><b>'+t.coins.map(c=>c===3?'背':'字').join(' ')+'</b><i>'+COIN_FACE[t.v]+'</i></div>'; }
  $('#ly-toss').innerHTML=html; $('#ly-go').disabled=false; }
function lyScore(inst,yy,mWX){ let s=0; if(!yy) return -1;
  s+= mWX===yy.wx?2 : SHENG[mWX]===yy.wx?1.5 : KE[mWX]===yy.wx?-1 : 0;
  if(inst.moving.includes(yy.pos)){ if(SHENG[yy.bianWX]===yy.wx) s+=1; else if(KE[yy.bianWX]===yy.wx) s-=2; }
  const sY=inst.yao[inst.shi-1], yY=inst.yao[inst.ying-1];
  if(SHENG[yY.wx]===sY.wx) s+=1; else if(KE[yY.wx]===sY.wx) s-=1; else if(KE[sY.wx]===yY.wx) s+=1;
  return s; }
function renderLiuyao(){
  if(LY_YAO.length<6) return;
  const now=new Date(); const dGZ=dayGZFromJD(Math.floor(jdFromDate(now.getFullYear(),now.getMonth()+1,now.getDate(),12,0)+0.5));
  const jies=jqList(now.getFullYear()-1).concat(jqList(now.getFullYear()),jqList(now.getFullYear()+1)).filter(j=>JIE_MONTH[j.name]!==undefined).sort((a,b)=>a.jd-b.jd);
  const jdB=jdFromDate(now.getFullYear(),now.getMonth()+1,now.getDate(),12,0); let mj=jies[0]; for(const j of jies){ if(j.jd+8/24<=jdB) mj=j; }
  const mZhi=ZHI[JIE_MONTH[mj.name]]; const mWX=ZX[JIE_MONTH[mj.name]];
  const inst=liuyaoInstall(LY_YAO, dGZ); const kw=kongwang(dGZ);
  const cat=$('#ly-cat').value;
  const qname={'自身':'你自己','求财':'这笔财','事业':'这件事业','文书':'这份文书/考试','子女':'孩子或晚辈','对方':'对方'}[cat];
  let yongPos= cat==='自身'? inst.shi : cat==='对方'? inst.ying : (inst.yao.find(y=>y.lq==={'求财':'妻财','事业':'官鬼','文书':'父母','子女':'子孙'}[cat])||{}).pos;
  const yy= yongPos? inst.yao[yongPos-1]: null;
  const sc=lyScore(inst,yy,mWX); const vd=mhVerdict(sc);
  const TABOO={青龙:'忌乐极生悲：庆贺适度，合同照签。',朱雀:'忌口舌：凡事落在纸面，勿口头争执。',勾陈:'忌急：事必拖延反复，短期不见果。',螣蛇:'忌多思：怪梦烦忧皆由心造，睡好再决。',白虎:'忌怒与血光：勿冲动行事，行车运动留心。',玄武:'忌欺瞒：耳听为虚，甜言先核三遍。'};
  let h='<div class="duan verdict"><h3>断：'+vd[0]+' · '+vd[1]+'</h3>';
  h+='<p>【用神】你问的「'+qname+'」，卦里由'+(yy? yy.lq+'爻（第'+yy.pos+'爻 '+yy.br+'）':'缺失的用神')+'代表——它就是这件事的「主角」。</p>';
  if(yy){ const st= mWX===yy.wx? '正得月令，气势最旺': SHENG[mWX]===yy.wx? '得月令生扶，有底气': KE[mWX]===yy.wx? '被月令压着，暂时使不出劲': '与月令平平，不好不坏';
    h+='<p>【现状】主角'+yy.br+'（'+yy.wx+'）'+st+(kw.includes(yy.br)? '，又落旬空：眼下「人不在场」，事多虚声，出空（过'+BR_CHONG[yy.br]+'日）才见真章。':'，不落空亡：事有实根。')+(inst.moving.includes(yy.pos)? ' 且自身发动：事已在变中，不由你拖。':' 安静不动：事未启动，待冲日推动。')+'</p>';
    if(inst.moving.includes(yy.pos)&&yy.bianWX){ h+='<p>【变化】主角动而化'+yy.bianBr+'（'+yy.bianWX+'）：'+(SHENG[yy.bianWX]===yy.wx? '回头生，先难后易，越往后越顺。': KE[yy.bianWX]===yy.wx? '回头克，防中途变卦、功亏一篑，关键节点亲自盯。':'化比和，节奏不变，稳推即可。')+'</p>'; } }
  else h+='<p>【现状】卦中不见用神：此事目前「无主」，时机未到，强求无益，待时而动。</p>';
  const sY=inst.yao[inst.shi-1], yY=inst.yao[inst.ying-1];
  const relSY= sY.wx===yY.wx? '双方同心，好商量': SHENG[sY.wx]===yY.wx? '你在付出、对方受益，主动权在你但利在他': SHENG[yY.wx]===sY.wx? '对方愿意助你，这事有人情可借': KE[sY.wx]===yY.wx? '你压得住场面，能成但费力气': '对方压你一头，条件由他开，慎让底线';
  h+='<p>【彼此】世爻（你）'+sY.br+'，应爻（对方/环境）'+yY.br+'：'+relSY+'。</p>';
  if(yy) h+='<p>【应期】快则'+BR_CHONG[yy.br]+'日、慢则'+yy.br+'日见消息；'+WXSEASON[yy.wx]+'季为大成之期。</p>';
  h+='<p>【忌】'+(TABOO[sY.spirit]||'')+'</p></div>';
  h+='<details class="tech"><summary>看装卦细节（纳甲·世应·六神·动变）</summary>';
  h+='<div class="pan"><span>占日 <b>'+dGZ+'</b>（旬空 '+kw.join('、')+'）</span><span>月建 <b>'+mZhi+'</b></span><span>本卦 <b>'+inst.name+'</b></span><span>变卦 <b>'+inst.bianName+'</b></span><span>'+inst.palace+'宫·'+inst.type+'</span></div>';
  h+='<table class="ly-tab"><tr><th>爻</th><th>六神</th><th>六亲</th><th>爻支</th><th>世应</th><th>动变</th></tr>';
  for(let i=5;i>=0;i--){ const y=inst.yao[i];
    h+='<tr'+(y.dong?' class="dong"':'')+'><td>'+(i+1)+'</td><td>'+y.spirit+'</td><td>'+y.lq+'</td><td>'+y.br+'·'+y.wx+'</td><td>'+(y.shi?'世':(y.ying?'应':''))+'</td><td>'+(y.dong? COIN_FACE[y.v]+' → '+y.bianBr:'—')+'</td></tr>'; }
  h+='</table></details>';
  $('#ly-out').innerHTML=h; }
function renderZeji(){
  const v=$('#zj-date').value||'2026-12-11'; const [y,m,d]=v.split('-').map(Number);
  const z=zeji(y,m,d);
  const score=(z.ji?1:0)+(z.jc==='成'||z.jc==='开'||z.jc==='定'?1:0)-(z.jc==='破'?2:0);
  const verdict= score>=2? '吉：可择用' : score===1? '平：择时而行，避其忌项' : '凶：另择他日为宜';
  $('#zj-out').innerHTML='<div class="duan"><h3>'+v+' · '+z.dGZ+'日</h3>'+
   '<p>建除：<b>'+z.jc+'</b>日　值宿：<b>'+z.xiuName+'</b>（'+(z.ji?'吉宿':'凶宿')+'）　月建：'+z.mZhi+'月</p>'+
   '<p>冲煞：冲<b>'+z.chong+'</b>肖者避之　煞在<b>'+z.sha+'</b>方，动土勿向</p>'+
   '<h4>宜</h4><p>'+z.yi.join('　')+'</p><h4>忌</h4><p>'+z.ji2.join('　')+'</p>'+
   '<h4>总评</h4><p>'+verdict+'</p></div>'; }
function renderXLR(){ const now=new Date(); const L=lunarFromSolar(now.getFullYear(),now.getMonth()+1,now.getDate());
  const r=xiaoliuren(L.m,L.d,shichenIdx(now.getHours()));
  $('#xlr-out').innerHTML='<div class="duan"><h3>小六壬 · '+r.gong+'</h3><p>'+r.duan+'</p><p class="q">农历 '+L.m+' 月 '+L.d+' 日 '+ZHI[shichenIdx(now.getHours())]+'时 起课</p></div>'; }
document.addEventListener('DOMContentLoaded',function(){
  const psel=$('#bp'), csel=$('#bc2');
  Object.keys(PROVINCES).forEach(pn=>{ const o=el('option'); o.value=pn; o.textContent=pn; psel.appendChild(o); });
  psel.value='北京市';
  function fillCities(){ const pn=psel.value; csel.innerHTML=''; PROVINCES[pn].forEach(c=>{ const o=el('option'); o.value=c[0]; o.textContent=c[0]; if(c[1]!=null) o.dataset.lon=c[1]; csel.appendChild(o); });
    $('#blon-row').style.display = PROVINCES[pn][0][1]==null? '':'none'; }
  psel.onchange=fillCities; fillCities();
  document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{ if(t.dataset.locked) return; document.querySelectorAll('.tab').forEach(x=>x.classList.remove('on')); document.querySelectorAll('.pane').forEach(x=>x.classList.remove('on')); t.classList.add('on'); $('#pane-'+t.dataset.p).classList.add('on'); });
  $('#bazi-form').onsubmit=e=>{ e.preventDefault(); renderBazi(); };
  $('#mh-form').onsubmit=e=>{ e.preventDefault(); renderMeihua(); };
  $('#mh-mode').onchange=e=>{ $('#mh-nums').style.display = e.target.value==='num'? '':'none'; $('#mh-times').style.display = e.target.value==='time'? '':'none'; };
  $('#xlr-btn').onclick=renderXLR;
  $('#ly-toss-btn').onclick=renderLiuyaoToss;
  $('#ly-go').onclick=renderLiuyao;
  $('#zj-btn').onclick=renderZeji;
  const now=new Date();
  $('#by').value=1995; $('#bm').value=8; $('#bd').value=15;
  $('#my').value=now.getFullYear(); $('#mm').value=now.getMonth()+1; $('#md').value=now.getDate();
});

/* v4 主题签 / 称骨 / 闭馆说明 */
window.LASTB=null;
function renderChips(){ const ts=[['total','总纲'],['career','事业'],['love','婚姻感情'],['wealth','财运'],['health','健康'],['y1','今年'],['y3','近三年'],['y5','近五年'],['y10','近十年']];
  $('#topic-chips').innerHTML=ts.map(t=>'<button data-t="'+t[0]+'">'+t[1]+'</button>').join(''); }
function renderTopic(t){ if(!window.LASTB) return; const {b,gender,du}=window.LASTB; const r=topicReading(b,gender,t,du);
  const seal=b.dGZ[0];
  $('#topic-slip').innerHTML='<div class="slip"><div class="slip-seal">'+seal+'</div><div class="slip-body"><h3>'+r.title+'</h3>'+r.paras.map(p=>'<p>'+p+'</p>').join('')+'</div></div>';
  $('#topic-slip').scrollIntoView({behavior:'smooth',block:'nearest'}); }
function renderChenggu(){ const y=+$('#cgy').value,m=+$('#cgm').value,d=+$('#cgd').value; const tv=$('#cgt').value||'12:00'; const h=+tv.split(':')[0]; const g=$('#cgg').value;
  const r=chenggu(y,m,d,h,g);
  const P=r.parts; const fmt=q=>cgName(q);
  let htm='<div class="duan sum"><h3>骨重 '+r.name+'（'+r.total+' 钱）</h3>';
  htm+='<p class="cg-parts">年 '+r.ygz+' '+fmt(P.y)+'　＋　农历'+r.lunar.m+'月 '+fmt(P.m)+'　＋　'+r.lunar.d+'日 '+fmt(P.d)+'　＋　'+ZHI[shichenIdx(h)]+'时 '+fmt(P.h)+'</p>';
  const po=r.poems? (g==='男'? r.poems.male : r.poems.female) : null;
  if(po&&po.poem&&po.poem.length){ htm+='<div class="poem">'+po.poem.map(l=>'<span>'+l+'</span>').join('')+'</div>'; }
  if(po&&po.plain) htm+='<p class="plain">'+po.plain+'</p>';
  const band= r.total<30? '骨重偏轻：早年剧本偏「hard 模式」，歌诀说话直，但「晚景」「时来」诸句是你的伏笔——这命格靠后半程翻盘。' : r.total<45? '骨重居中：一生起伏有度，成在勤与稳，歌诀里的提醒比祝福更值钱。' : '骨重偏重：先天牌面好，忌骄忌散——好命最怕糟蹋，守得住就是富贵双全。';
  htm+='<p>'+band+'</p></div>';
  $('#cg-out').innerHTML=htm; }
document.addEventListener('click',function(e){
  const c=e.target.closest&&e.target.closest('#topic-chips button'); if(c){ renderTopic(c.dataset.t); return; }
  const lk=e.target.closest&&e.target.closest('[data-locked]'); if(lk){ const name=lk.dataset.locked;
    const info={'紫微斗数':'以出生时刻安十二宫、布十四主星与四化，看一生宫位格局。本阁正在按《紫微斗数全书》口径闭关排盘，下期开放。','奇门遁甲':'时家转盘，九宫八门九星八神，专断方位与时机。典籍口径校勘中，下期开放。'}[name]||'研修中';
    alert('「'+name+'」尚未开馆\n\n'+info+'\n\n当前可玩：八字 / 梅花 / 六爻 / 小六壬 / 择吉 / 称骨。'); } });
document.addEventListener('DOMContentLoaded',function(){ $('#cg-form').onsubmit=e=>{e.preventDefault(); renderChenggu();}; });
