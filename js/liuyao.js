
/* 玄机阁 · 六爻纳甲 v2 */
const NAJIA={1:{i:['子','寅','辰'],o:['午','申','戌']},2:{i:['巳','卯','丑'],o:['亥','酉','未']},3:{i:['卯','丑','亥'],o:['酉','未','巳']},4:{i:['子','寅','辰'],o:['午','申','戌']},5:{i:['丑','亥','酉'],o:['未','巳','卯']},6:{i:['寅','辰','午'],o:['申','戌','子']},7:{i:['辰','午','申'],o:['戌','子','寅']},8:{i:['丑','亥','酉'],o:['未','巳','卯']}};
const PALACE=[{g:1,wx:'金'},{g:6,wx:'水'},{g:7,wx:'土'},{g:8,wx:'土'},{g:4,wx:'木'},{g:5,wx:'木'},{g:3,wx:'火'},{g:2,wx:'金'}];
const SHI_POS=[6,1,2,3,4,5,4,3];
const TYPE_NAME=['八纯本卦','一世','二世','三世','四世','五世','游魂','归魂'];
function liuqinOf(palWX, lineWX){ if(palWX===lineWX) return '兄弟'; if(SHENG[palWX]===lineWX) return '子孙'; if(SHENG[lineWX]===palWX) return '父母'; if(KE[palWX]===lineWX) return '妻财'; if(KE[lineWX]===palWX) return '官鬼'; return '?'; }
function flipL(lines,pos){ const a=lines.slice(); a[pos-1]=a[pos-1]?0:1; return a; }
function palaceSeq(p){ const seq=[]; let lines=TRI[p].concat(TRI[p]); seq.push({lines:lines.slice(),type:0});
  for(let k=1;k<=5;k++){ lines=flipL(lines,k); seq.push({lines:lines.slice(),type:k}); }
  lines=flipL(lines,4); seq.push({lines:lines.slice(),type:6});
  for(let k=1;k<=3;k++) lines=flipL(lines,k);
  seq.push({lines:lines.slice(),type:7}); return seq; }
function findPalace(up,lo){ const target=TRI[lo].concat(TRI[up]);
  for(const P of PALACE){ const seq=palaceSeq(P.g);
    for(const s of seq){ if(s.lines.join('')===target.join('')) return {palace:P.g, palWX:P.wx, type:s.type}; } } 
  return {palace:1,palWX:'金',type:0}; }
function liuyaoInstall(yaoArr, dayGZ){
  const lines=yaoArr.map(y=> (y.v===7||y.v===9)?1:0);
  const up=triOf(lines.slice(3)), lo=triOf(lines.slice(0,3));
  const P=findPalace(up,lo);
  const shi=SHI_POS[P.type], ying=((shi-1+3)%6)+1;
  const moving=yaoArr.map((y,i)=>(y.v===6||y.v===9)? i+1:0).filter(Boolean);
  const bianLines=lines.slice(); moving.forEach(m=>bianLines[m-1]=bianLines[m-1]?0:1);
  const bUp=triOf(bianLines.slice(3)), bLo=triOf(bianLines.slice(0,3));
  const start={甲:0,乙:0,丙:1,丁:1,戊:2,己:3,庚:4,辛:4,壬:5,癸:5}[dayGZ[0]];
  const LQ=['青龙','朱雀','勾陈','螣蛇','白虎','玄武'];
  const yao=[];
  for(let i=0;i<6;i++){
    const inner=i<3; const tri=inner? lo: up;
    const br=NAJIA[tri][inner?'i':'o'][i%3];
    const wx=ZX[ZHI.indexOf(br)];
    const isDong=moving.includes(i+1);
    const bianTri= inner? bLo: bUp;
    const bianBr= isDong? NAJIA[bianTri][inner?'i':'o'][i%3] : null;
    yao.push({pos:i+1, br, wx, lq:liuqinOf(P.palWX,wx), spirit:LQ[(start+i)%6], shi:i+1===shi, ying:i+1===ying, dong:isDong, v:yaoArr[i].v, bianBr, bianWX: bianBr? ZX[ZHI.indexOf(bianBr)]:null});
  }
  return {lines, up, lo, name:GUA64[up-1][lo-1], bianName:GUA64[bUp-1][bLo-1], palace:GUA[P.palace-1], palWX:P.palWX, type:TYPE_NAME[P.type], shi, ying, moving, yao};
}
const COIN_FACE={6:'老阴·动',7:'少阳',8:'少阴',9:'老阳·动'};
function tossYao(){ const c=[0,0,0].map(()=>Math.random()<0.5?2:3); return {v:c[0]+c[1]+c[2], coins:c}; }
function liuyaoDuan(inst, dayGZ, monthZhi, category){
  const kw=kongwang(dayGZ); const out=[];
  let yongPos=null;
  if(category==='自身') yongPos=inst.shi; else if(category==='对方') yongPos=inst.ying;
  else { const q={'求财':'妻财','事业':'官鬼','文书':'父母','子女':'子孙'}[category];
    const hit=inst.yao.find(y=>y.lq===q); yongPos= hit? hit.pos : null;
    out.push('用神取'+q+'爻'+(hit? '（第'+hit.pos+'爻）':'：卦中不见'+q+'，事须待时，或借他爻之力。')); }
  const yy= yongPos? inst.yao[yongPos-1]: null;
  const mWX=ZX[monthZhi];
  if(yy){ const st= mWX===yy.wx? '临月建而旺' : SHENG[mWX]===yy.wx? '得月建之生而相' : KE[mWX]===yy.wx? '受月建之克而衰' : '泄气于月建，力平';
    out.push('用神'+yy.lq+'临'+yy.br+'，'+st+(kw.includes(yy.br)? '，又值旬空：事多虚候，出空方应。':'，不空不破：事有根。')+(yy.dong? ' 用神发动：事在变化之中。':' 用神安静：宜守待冲。')); 
    if(yy.dong && yy.bianWX){ const rel= SHENG[yy.bianWX]===yy.wx? '回头生，先难后易' : KE[yy.bianWX]===yy.wx? '回头克，防中途生变' : yy.bianWX===yy.wx? '化比和，事缓而稳' : '化泄，后劲不足';
      out.push('变爻'+yy.bianBr+'（'+yy.bianWX+'）'+rel+'。'); } }
  const sY=inst.yao[inst.shi-1], yY=inst.yao[inst.ying-1];
  const relSY= sY.wx===yY.wx? '比和，彼此同心' : SHENG[sY.wx]===yY.wx? '世生应：利于彼，须我主动' : SHENG[yY.wx]===sY.wx? '应生世：利于我，得人相助' : KE[sY.wx]===yY.wx? '世克应：可图但费力' : '应克世：防受制于人';
  out.push('世爻第'+inst.shi+'（'+sY.br+'·'+sY.lq+'·'+sY.spirit+'），应爻第'+inst.ying+'（'+yY.br+'·'+yY.lq+'）：'+relSY+'。');
  if(inst.moving.length===0) out.push('六爻安静：事缓宜守，冲日之期见分晓。');
  if(inst.moving.length>=3) out.push('多动之卦：事绪纷杂，宜抓主线、舍枝节。');
  out.push('卦属'+inst.palace+'宫（'+inst.palWX+'）·'+inst.type+'；变卦「'+inst.bianName+'」为事之归趋。');
  return out;
}
