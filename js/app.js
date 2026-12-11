/* 玄机阁 · 断语层 v3（大白话版） */
const PGOD={正官:'命里带「正官」：说白了就是责任心和规矩心比别人重，答应的事扛到底，别人也敢把事交给你。适合走有平台、有体系的路——公务员、国企、大公司管理、法务财务这类「先有名分再有钱」的地方。提醒一句：你容易把担子全揽自己身上，学会说「这事不归我」，是你半生的功课。',七杀:'命里带「七杀」：你是压力下反而清醒的人，越难越敢上，骨子里有股狠劲。适合竞争强、节奏快的行当——工程、军警、销售冠军型岗位、创业打硬仗。要提醒的是：七杀之人易急易硬，成也魄力败也魄力，身边留一个敢劝你的人，能保你少栽大跟头。',正财:'命里带「正财」：钱在你这儿是一分一分攒出来的，你不信横财，信「落袋为安」。适合薪资清晰、现金流稳的路——实业、财务、运营、手艺变现。提醒：你有时太省太稳，机会来了会犹豫半拍，该出手时别跟自己磨。',偏财:'命里带「偏财」：你对机会的嗅觉灵，钱从「交换和流通」里来——商贸、投资、渠道、资源整合都吃得开，人缘就是你的财缘。提醒：偏财之人手面松、来去快，务必留一个「只进不出」的池子（定期、房产、保险皆可），否则赚得多留得少。',食神:'命里带「食神」：你是靠手艺和作品吃饭的命，嘴巧、心细、有审美，慢工出细活。适合创作、设计、餐饮、教育、技术输出这类「把本事变成东西」的路。提醒：食神之人怕懒怕闲，一闲福气就漏，保持一个小习惯天天做，运就不断。',伤官:'命里带「伤官」：聪明外露，学什么都快，还总想改规则。适合艺术、研发、自媒体、自由职业这类容得下脾气的地方。提醒：伤官之人口快，一句实话能得罪一个贵人，话出口前留三秒，你的路会宽一倍。',正印:'命里带「正印」：你是能沉下去学习的人，证书、学历、师门、口碑都养你。适合学术、教育、医药、文职、公职这类「越老越值钱」的路。提醒：印重之人想得多做得慢，别让「再准备准备」拖成「错过」。',偏印:'命里带「偏印」：思路清奇，爱钻研别人不碰的冷门领域，玄学、设计、研究、小众技术都容易出成绩。提醒：偏印之人易多思少行、半途换赛道，选一门深挖十年，就是你的金山银山。',比肩:'命里带「比肩」：凡事喜欢自己来，不爱欠人情，朋友多但真靠自己的时候多。适合合伙做事（先明账后交情）或独立执业。提醒：比肩之人财宜分不宜独，独吞必散。',劫财:'命里带「劫财」：仗义疏财，为朋友两肋插刀，人缘旺但钱缘薄。适合靠团队、靠渠道吃饭的行当。提醒：一生防三件事——担保、借贷、熟人合伙不明账，守住这三条，你的财就守住了。'};
const SPOUSE={比肩:'跟你旗鼓相当、有事商量的伙伴型',劫财:'性急仗义、花钱大方的豪爽型',食神:'温和会照顾人、把日子过出滋味的型',伤官:'才高气傲、嘴上不饶人但心热的型',正财:'务实顾家、把钱和你都放在心上的型',偏财:'活络善交际、带你见世面的型',正官:'端正有原则、在外给你撑面子的型',七杀:'强势有魄力、说了算但扛事的型',正印:'包容耐心、像长辈一样疼你的型',偏印:'清冷有专长、精神世界丰富的型'};
const ORGPLAIN={木:'肝胆、筋骨、眼睛',火:'心脏、血压、睡眠',土:'脾胃、消化、皮肤',金:'肺、呼吸道、大肠',水:'肾、膀胱、耳朵、腰'};
const WXCAREER={木:'教育、文化、出版、木艺、园艺、中医',火:'能源、互联网、传媒、餐饮、演艺',土:'地产、农业、仓储、建材、行政',金:'金融、机械、法务、精密制造、珠宝',水:'物流、贸易、饮品、旅游、数据、航运'};
const WXDIR={木:'东',火:'南',土:'本地/中部',金:'西',水:'北'};
const WXCOLOR={木:'青、绿',火:'红、紫',土:'黄、棕',金:'白、银',水:'黑、蓝'};
const WXSEASON={木:'春',火:'夏',土:'四季末月',金:'秋',水:'冬'};
function duanyu(b,gender){ const g=gods(b); const xy=xiyong(b); const wc=wuxingCount(b); const dm=b.dGZ[0]; const dmWX=WX[GAN.indexOf(dm)];
  const stems=g.slice(0,3); const main=stems.find(x=>x&&x!=='比肩'&&x!=='劫财')||g.find(x=>x!=='比肩'&&x!=='劫财')||'比肩';
  const career=[PGOD[main]||''];
  career.push('从喜忌看，你这几步运宜往「'+xy.xi.join('、')+'」上靠：行业选'+xy.xi.map(w=>WXCAREER[w]).join('／')+'这一挂的，方位利'+xy.xi.map(w=>WXDIR[w]).join('、')+'，穿衣用车带点'+xy.xi.map(w=>WXCOLOR[w]).join('、')+'色，都是给自己加分的小风水。');
  career.push(xy.strong? '你身强，是「能挑担子」的命：事越多你越精神，适合带团队、扛指标；最怕闲，一闲就生事。' : '你身弱，是「借势成事」的命：别硬扛，抱平台、抱证书、抱贵人，把力气花在刀刃上，反而走得远。');
  const caiN=g.filter(x=>x==='正财'||x==='偏财').length; const guanN=g.filter(x=>x==='正官'||x==='七杀').length;
  const love=[];
  if(gender==='男'){ love.push(caiN? '男命以财星为妻。你命中财星见 '+caiN+' 处，说明姻缘有根、身边不缺合适的人，难在「定」：选定之后把心思收一收，日子就稳了。' : '男命以财星为妻。你命中财星藏而不露，姻缘来得慢且多由人介绍、或在工作场合日久生情；急不来，越急越错，把自己过扎实了人自然来。'); }
  else { love.push(guanN? '女命以官星为夫。你命中官杀见 '+guanN+' 处，异性缘不弱，也容易遇到「有本事但脾气大」的人；择偶先看担当再看光芒，能少哭很多。' : '女命以官星为夫。你命中官星不显，感情上不爱将就、也不爱主动，缘分多在自己擅长的圈子里慢慢长出来；晚一点，但稳。'); }
  const spGod=tenGod(dm,CANG[b.dGZ[1]][0]);
  love.push('夫妻宫坐「'+b.dGZ[1]+'」，里头藏的是'+spGod+'：你另一半大体是'+(SPOUSE[spGod]||'与你互补')+'。相处之道一句话：'+(xy.strong? '你说了算惯了，回家把「听你的」挂嘴边，家就顺。':'你习惯忍着不说，情绪要讲出来，憋久了是两个人的债。'));
  const th=taohua(b); love.push('桃花星在「'+th.zhi+'」'+(th.inChart? '，且入你命局：人缘桃花都旺，已婚者记得把桃花用在人际上，别用在感情上。':'，未入命局：你的桃花是慢热型，多由熟人、同事、同学而来，社交别太宅。'));
  const health=[];
  for(const w of ['木','火','土','金','水']){ if(wc[w]===0) health.push('五行缺'+w+'：对应'+ORGPLAIN[w]+'是你的薄弱环节，平时留意'+({木:'少熬夜少郁怒，多伸展',火:'规律作息护心脑',土:'饮食定时护脾胃',金:'护肺防呼吸道',水:'保暖护腰肾'})[w]+'。'); else if(wc[w]>=4) health.push(w+'气过旺：'+ORGPLAIN[w]+'易「上火/过劳」，宜泄不宜补，'+({木:'多运动疏泄',火:'静心少激动',土:'清淡少甜',金:'润燥多饮水',水:'少咸少熬夜'})[w]+'。'); }
  if(!health.length) health.push('五行俱见、无大偏枯：底子不差，你的健康债多半是「熬」出来的——作息就是你最好的补药。');
  health.push('日主属'+dmWX+'：'+({木:'木性人筋紧易怒，养生在「舒」',火:'火性人心快易耗，养生在「静」',土:'土性人思多易滞，养生在「动」',金:'金性人悲易伤肺，养生在「暖」',水:'水性人惧易伤肾，养生在「藏」'})[dmWX]+'。'+(xy.strong? '身强之人最怕「补」，清淡+运动即是养。':'身弱之人最怕「耗」，睡够+吃暖即是养。'));
  const wealth=[];
  wealth.push(xy.strong? '你身强能担财：钱来了接得住，宜「以财养财」——置业、定投这类把活钱变死钱的动作，最护你的财。':'你身弱财多反累：先把自己养强（学习、证书、靠山），财再大也接得住；现阶段忌加杠杆、忌担保。');
  wealth.push('你的财在「'+KE[dmWX]+'」这一行：'+WXCAREER[KE[dmWX]]+'里求财，比在别处省力；求财方位'+WXDIR[KE[dmWX]]+'、色'+WXCOLOR[KE[dmWX]]+'。');
  wealth.push(caiN>=2? '命中财星多现：进财的门路不止一条，但也要防「东投西投」，主线只留一条。':'命中财星专一：你的财是「深耕型」，一个行业吃透，比追风口赚得多。');
  const summary='日主'+dm+'（'+dmWX+'），生在'+b.mGZ[1]+'月，'+(xy.strong?'身强':'身弱')+'，'+geju(b)+'。喜'+xy.xi.join('、')+'，忌'+xy.ji.join('、')+'。';
  return {main, career, love, health, wealth, xy, wc, personality: RIZHU[dm]+' '+(xy.strong?'身强之人外放，先学收。':'身弱之人内收，先学借。'), summary}; }
function relations(b){ const zs=[['年',b.yGZ[1]],['月',b.mGZ[1]],['日',b.dGZ[1]],['时',b.hGZ[1]]]; const out=[];
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){ const a=zs[i],c=zs[j];
    if(CHONGP.some(p=>(p[0]===a[1]&&p[1]===c[1])||(p[1]===a[1]&&p[0]===c[1]))) out.push(a[1]+c[1]+' 相冲（'+a[0]+c[0]+'两柱）：这两处人事易变动、奔波，逢冲之年月更明显');
    else if(LIUHE[a[1]]===c[1]) out.push(a[1]+c[1]+' 六合（'+a[0]+c[0]+'两柱）：这两处人事有牵绊有情分，合作婚姻皆宜');
    else if(LIUHAI[a[1]]===c[1]) out.push(a[1]+c[1]+' 相害（'+a[0]+c[0]+'两柱）：暗耗之象，防亲近之人无心相损'); }
  const set=[...new Set(zs.map(z=>z[1]))];
  SANHE.concat(SANHUI).forEach(gp=>{ const hit=set.filter(z=>gp.slice(0,3).includes(z));
    if(hit.length===3) out.push(hit.join('')+' 会合'+gp[3]+'局全：'+gp[3]+'气成党，该五行之事在你命里分量极重');
    else if(hit.length===2) out.push(hit.join('')+' 半合'+gp[3]+'局：待大运流年补上第三字，'+gp[3]+'事发力'); });
  [['寅','巳','申','无恩之刑'],['丑','戌','未','恃势之刑']].forEach(gp=>{ const hit=set.filter(z=>gp.slice(0,3).includes(z)); if(hit.length>=2) out.push(hit.join('')+' 相刑（'+gp[3]+'）：主磨折、官司、恩中生怨，处事留余地'); });
  if(set.includes('子')&&set.includes('卯')) out.push('子卯相刑：无礼之刑，防情礼失和');
  ['辰','午','酉','亥'].forEach(z=>{ if(zs.filter(x=>x[1]===z).length>=2) out.push(z+z+' 自刑：自我纠结、反复内耗之象'); });
  return out; }
function liunian(b,n){ const cur=new Date().getFullYear(); const out=[];
  for(let k=0;k<n;k++){ const y=cur+k; const g=yearGZ(y); const rel=[];
    if(CHONGP.some(p=>(p[0]===g[1]&&p[1]===b.dGZ[1])||(p[1]===g[1]&&p[0]===b.dGZ[1]))) rel.push('冲你日支·岁破：变动之年，宜动中求进，忌固守');
    if(LIUHE[g[1]]===b.dGZ[1]) rel.push('合你日支：牵联之年，合作婚姻签约皆顺');
    out.push({y, gz:g, god:tenGod(b.dGZ[0],g[0]), rel:rel.join('；')}); } 
  return out; }

const RIZHU={甲:'甲木参天，性直而仁，向上不服输。',乙:'乙木花草，柔韧善弯，随和里有主意。',丙:'丙火太阳，热情外露，喜照人不喜被遮。',丁:'丁火灯烛，细腻敏感，暗处也能发光。',戊:'戊土城墙，厚重守信，不动如山。',己:'己土田园，包容能藏，慢热而务实。',庚:'庚金刀斧，果决讲义，宁折不弯。',辛:'辛金珠玉，爱面子重质感，挑剔里有审美。',壬:'壬水江河，智多善变，喜流动不喜被困。',癸:'癸水雨露，心思细密，善察言观色。'};
function gods(b){ const dm=b.dGZ[0]; const out=[];
  for(const g of [b.yGZ[0],b.mGZ[0],b.hGZ[0]]) out.push(tenGod(dm,g));
  for(const z of [b.yGZ[1],b.mGZ[1],b.hGZ[1]]) out.push(tenGod(dm,CANG[z][0]));
  return out; }
function wuxingCount(b){ const c={木:0,火:0,土:0,金:0,水:0};
  for(const g of [b.yGZ[0],b.mGZ[0],b.dGZ[0],b.hGZ[0]]) c[WX[GAN.indexOf(g)]]++;
  for(const z of [b.yGZ[1],b.mGZ[1],b.dGZ[1],b.hGZ[1]]) c[ZX[ZHI.indexOf(z)]]++;
  return c; }
function taohua(b){ const map={申:1,子:0,辰:10,寅:4,午:7,戌:10,巳:7,酉:1,丑:4,亥:1,卯:4,未:7};
  const t=map[b.yGZ[1]]; return {zhi:ZHI[t], inChart:[b.yGZ[1],b.mGZ[1],b.dGZ[1],b.hGZ[1]].includes(ZHI[t])}; }
function dayun(b,gender,birth){ const yang=GAN.indexOf(b.yGZ[0])%2===0; const male=gender==='男';
  const fwd=(yang&&male)||(!yang&&!male);
  const jies=jqList(birth.y-1).concat(jqList(birth.y),jqList(birth.y+1)).filter(j=>JIE_MONTH[j.name]!==undefined).sort((a,c)=>a.jd-c.jd);
  const bJD=jdFromDate(birth.y,birth.m,birth.d,birth.h,birth.mi);
  let target=null;
  if(fwd){ target=jies.find(j=>j.jd+8/24>bJD); } else { target=[...jies].reverse().find(j=>j.jd+8/24<=bJD); }
  const days=Math.abs(target.jd+8/24-bJD);
  const years=Math.floor(days/3); const months=Math.round((days%3)*4);
  const mi=sexagenaryIndex(b.mGZ);
  const list=[]; for(let k=1;k<=8;k++){ const idx=((mi+(fwd?k:-k))%60+60)%60; list.push({gz:gz(idx), age:years+(k-1)*10+1, start: birth.y+years+(k-1)*10}); }
  return {fwd, startAge:years, startMonths:months, list}; }

const CHONGP=[['子','午'],['丑','未'],['寅','申'],['卯','酉'],['辰','戌'],['巳','亥']];
const LIUHE={子:'丑',丑:'子',寅:'亥',亥:'寅',卯:'戌',戌:'卯',辰:'酉',酉:'辰',巳:'申',申:'巳',午:'未',未:'午'};
const SANHE=[['申','子','辰','水'],['亥','卯','未','木'],['寅','午','戌','火'],['巳','酉','丑','金']];
const SANHUI=[['寅','卯','辰','木'],['巳','午','未','火'],['申','酉','戌','金'],['亥','子','丑','水']];
const LIUHAI={子:'未',未:'子',丑:'午',午:'丑',寅:'巳',巳:'寅',卯:'辰',辰:'卯',申:'亥',亥:'申',酉:'戌',戌:'酉'};
