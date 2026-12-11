
/* 玄机阁 · 神煞与长生 v1 */
const CS=['长生','沐浴','冠带','临官','帝旺','衰','病','死','墓','绝','胎','养'];
const CS_START={甲:11,乙:6,丙:2,丁:9,戊:2,己:9,庚:5,辛:0,壬:8,癸:3};
function changsheng(dayGan,zhi){ const st=CS_START[dayGan]; const b=ZHI.indexOf(zhi);
  const yang=GAN.indexOf(dayGan)%2===0; const idx= yang? ((b-st)%12+12)%12 : ((st-b)%12+12)%12; return CS[idx]; }
const YIMA={申:'寅',子:'寅',辰:'寅',寅:'申',午:'申',戌:'申',巳:'亥',酉:'亥',丑:'亥',亥:'巳',卯:'巳',未:'巳'};
const WENCHANG={甲:'巳',乙:'午',丙:'申',丁:'酉',戊:'申',己:'酉',庚:'亥',辛:'子',壬:'寅',癸:'卯'};
const YANGREN={甲:'卯',乙:'辰',丙:'午',丁:'未',戊:'午',己:'未',庚:'酉',辛:'戌',壬:'子',癸:'丑'};
const GUIREN={甲:['丑','未'],戊:['丑','未'],庚:['丑','未'],乙:['子','申'],己:['子','申'],丙:['亥','酉'],丁:['亥','酉'],壬:['巳','卯'],癸:['巳','卯'],辛:['寅','午']};
const HUAGAI={申:'辰',子:'辰',辰:'辰',寅:'戌',午:'戌',戌:'戌',巳:'丑',酉:'丑',丑:'丑',亥:'未',卯:'未',未:'未'};
function shensha(b){ const zhis=[b.yGZ[1],b.mGZ[1],b.dGZ[1],b.hGZ[1]]; const out=[];
  const has=z=>zhis.includes(z);
  const th={申:'酉',子:'酉',辰:'酉',寅:'卯',午:'卯',戌:'卯',巳:'午',酉:'午',丑:'午',亥:'子',卯:'子',未:'子'}[b.yGZ[1]];
  if(has(th)) out.push('桃花·'+th);
  if(has(YIMA[b.yGZ[1]])) out.push('驿马·'+YIMA[b.yGZ[1]]);
  if(has(WENCHANG[b.dGZ[0]])) out.push('文昌·'+WENCHANG[b.dGZ[0]]);
  if(has(YANGREN[b.dGZ[0]])) out.push('羊刃·'+YANGREN[b.dGZ[0]]);
  if((GUIREN[b.dGZ[0]]||[]).some(has)) out.push('天乙贵人·'+(GUIREN[b.dGZ[0]]||[]).filter(has).join('、'));
  if(has(HUAGAI[b.yGZ[1]])) out.push('华盖·'+HUAGAI[b.yGZ[1]]);
  return out; }
const XLR=['大安','留连','速喜','赤口','小吉','空亡'];
const XLR_DUAN={大安:'大安事事昌：事稳而缓成，求财求名皆宜守正，人未动而事已安。',留连:'留连事难成：拖延反复、文书羁留，宜缓不宜急，等人等消息。',速喜:'速喜喜来临：快事快成，口信将至，利于主动出击与表白。',赤口:'赤口主口舌：争执、官司、误会之象，签约谈判宜让三分、择日再议。',小吉:'小吉最吉昌：小利顺遂、途中有援，宜办日常之事与和解。',空亡:'空亡事不祥：落空、失约、无音信，不宜大举，宜守宜复盘。'};
function xiaoliuren(m,d,h){ let i=0; i=(i+m-1)%6; i=(i+d-1)%6; i=(i+h)%6; return {gong:XLR[i], duan:XLR_DUAN[XLR[i]]}; }
