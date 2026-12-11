
/* 玄机阁 · 梅花易数 v1 */
const GUA=['乾','兑','离','震','巽','坎','艮','坤'];
const GUA_WX=['金','金','火','木','木','水','土','土'];
const GUA_XIANG=['天','泽','火','雷','风','水','山','地'];
const GUA_REN=['父','少女','中女','长男','长女','中男','少男','母'];
const GUA_BODY=['头','口','目','足','股','耳','手','腹'];
const GUA64=[
['乾为天','泽天夬','火天大有','雷天大壮','风天小畜','水天需','山天大畜','地天泰'],
['天泽履','兑为泽','火泽睽','雷泽归妹','风泽中孚','水泽节','山泽损','地泽临'],
['天火同人','泽火革','离为火','雷火丰','风火家人','水火既济','山火贲','地火明夷'],
['天雷无妄','泽雷随','火雷噬嗑','震为雷','风雷益','水雷屯','山雷颐','地雷复'],
['天风姤','泽风大过','火风鼎','雷风恒','巽为风','水风井','山风蛊','地风升'],
['天水讼','泽水困','火水未济','雷水解','风水涣','坎为水','山水蒙','地水师'],
['天山遁','泽山咸','火山旅','雷山小过','风山渐','水山蹇','艮为山','地山谦'],
['天地否','泽地萃','火地晋','雷地豫','风地观','水地比','山地剥','坤为地']];
const LUNAR_INFO=[0x04bd8,0x04ae0,0x0a570,0x054d5,0x0d260,0x0d950,0x16554,0x056a0,0x09ad0,0x055d2,0x04ae0,0x0a5b6,0x0a4d0,0x0d250,0x1d255,0x0b540,0x0d6a0,0x0ada2,0x095b0,0x14977,0x04970,0x0a4b0,0x0b4b5,0x06a50,0x06d40,0x1ab54,0x02b60,0x09570,0x052f2,0x04970,0x06566,0x0d4a0,0x0ea50,0x06e95,0x05ad0,0x02b60,0x186e3,0x092e0,0x1c8d7,0x0c950,0x0d4a0,0x1d8a6,0x0b550,0x056a0,0x1a5b4,0x025d0,0x092d0,0x0d2b2,0x0a950,0x0b557,0x06ca0,0x0b550,0x15355,0x04da0,0x0a5b0,0x14573,0x052b0,0x0a9a8,0x0e950,0x06aa0,0x0aea6,0x0aa50,0x0b290,0x0d2e3,0x0ada0,0x095b0,0x15676,0x04970,0x0a4b0,0x0b4b5,0x06a50,0x06d40,0x1ab54,0x02b60,0x09570,0x052f2,0x04970,0x06566,0x0d4a0,0x0ea50,0x06e95,0x05ad0,0x02b60,0x186e3,0x092e0,0x1c8d7,0x0c950,0x0d4a0,0x1d8a6,0x0b550,0x056a0,0x1a5b4,0x025d0,0x092d0,0x0d2b2,0x0a950,0x0b557,0x06ca0,0x0b550,0x15355,0x04da0,0x0a5b0,0x14573,0x052b0,0x0a9a8,0x0e950,0x06aa0,0x0aea6,0x0aa50,0x0b290,0x0d2e3,0x0ada0,0x095b0,0x15676,0x04970,0x0a4b0,0x0b4b5,0x06a50,0x06d40,0x1ab54,0x02b60,0x09570,0x052f2,0x04970,0x06566,0x0d4a0,0x0ea50,0x16e95,0x05ad0,0x02b60,0x186e3,0x092e0,0x1c8d7,0x0c950,0x0d4a0,0x1d8a6,0x0b550,0x056a0,0x1a5b4,0x025d0,0x092d0,0x0d2b2,0x0a950,0x0b557,0x06ca0,0x0b550,0x15355,0x04da0,0x0a5b0,0x14573,0x052b0,0x0a9a8,0x0e950,0x06aa0,0x0aea6,0x0aa50,0x0b290,0x0d2e3,0x0ada0,0x095b0,0x15676,0x04970,0x0a4b0,0x0b4b5,0x06a50,0x06d40,0x1ab54,0x02b60,0x09570,0x052f2,0x04970,0x06566,0x0d4a0,0x0ea50,0x06e95,0x05ad0,0x02b60,0x186e3,0x092e0,0x1c8d7,0x0c950,0x0d4a0,0x1d8a6,0x0b550,0x056a0,0x1a5b4,0x025d0,0x092d0,0x0d2b2,0x0a950,0x0b557,0x06ca0,0x0b550,0x15355,0x04da0,0x0a5b0,0x14573,0x052b0,0x0a9a8,0x0e950,0x06aa0,0x0aea6,0x0aa50,0x0b290,0x0d2e3,0x0ada0];
function lunarYearDays(y){const i=y-1900;let s=348;for(let b=0x8000;b>0x8;b>>=1)s+=(LUNAR_INFO[i]&b)?1:0;return s+leapDays(y);}
function leapMonth(y){return LUNAR_INFO[y-1900]&0xf;}
function leapDays(y){return leapMonth(y)?((LUNAR_INFO[y-1900]&0x10000)?30:29):0;}
function monthDays(y,m){return (LUNAR_INFO[y-1900]&(0x10000>>m))?30:29;}
function lunarFromSolar(y,m,d){ let off=Math.floor(jdFromDate(y,m,d,12,0)-jdFromDate(1900,1,31,12,0));
  let ly=1900; for(;ly<2101&&off>0;ly++){ const dd=lunarYearDays(ly); if(off<dd) break; off-=dd; }
  if(off<0){ ly--; off+=lunarYearDays(ly); }
  let lm=1, isLeap=false; const lp=leapMonth(ly);
  for(;lm<=12;lm++){ let dd; if(lp>0&&lm===lp+1&&!isLeap){ /*leap month slot handled below*/ }
    dd=monthDays(ly,lm); if(off<dd) break; off-=dd;
    if(lp===lm){ lm++; isLeap=true; dd=leapDays(ly); if(off<dd) break; off-=dd; isLeap=true; }
  }
  return {y:ly,m:lm,d:off+1,leap:isLeap}; }
function meihuaTime(y,m,d,h){ const L=lunarFromSolar(y,m,d);
  const yNum=(ZHI.indexOf(yearGZ(y)[1])+1); const mNum=L.m, dNum=L.d, hNum=shichenIdx(h)+1;
  const up=((yNum+mNum+dNum)%8)||8, lo=((yNum+mNum+dNum+hNum)%8)||8, mv=((yNum+mNum+dNum+hNum)%6)||6;
  return meihuaCore(up,lo,mv,{mode:'时间起卦',detail:'农历 '+L.y+' 年 '+L.m+' 月 '+dNum+' 日 '+ZHI[shichenIdx(h)]+'时'}); }
function meihuaNum(n1,n2){ const up=(n1%8)||8, lo=(n2%8)||8, mv=((n1+n2)%6)||6;
  return meihuaCore(up,lo,mv,{mode:'数字起卦',detail:'上数 '+n1+' · 下数 '+n2}); }
const TRI={1:[1,1,1],2:[1,1,0],3:[1,0,1],4:[1,0,0],5:[0,1,1],6:[0,1,0],7:[0,0,1],8:[0,0,0]}; // bottom-up: 乾全阳; 兑上缺; 离中虚; 震仰盂; 巽下断; 坎中满; 艮覆碗; 坤全阴
function hexLines(up,lo){ return TRI[lo].concat(TRI[up]); }
function triOf(lines){ for(let k=1;k<=8;k++){ if(TRI[k].join('')===lines.join('')) return k; } return 1; }
function meihuaCore(up,lo,mv,meta){
  const L=hexLines(up,lo);
  const bian=L.slice(); bian[mv-1]=bian[mv-1]?0:1;
  const bLo=triOf(bian.slice(0,3)), bUp=triOf(bian.slice(3));
  const huLo=triOf([L[1],L[2],L[3]]), huUp=triOf([L[2],L[3],L[4]]);
  const tiIsUpper = mv>3; const ti= tiIsUpper? lo: up, yong= tiIsUpper? up: lo;
  const rel=rel5(GUA_WX[ti-1],GUA_WX[yong-1]);
  return { up,lo,mv,meta, name:GUA64[up-1][lo-1], bianName:GUA64[bUp-1][bLo-1], huName:GUA64[huUp-1][huLo-1],
    ti,yong, tiWX:GUA_WX[ti-1], yongWX:GUA_WX[yong-1], rel,
    huWX:[GUA_WX[huLo-1],GUA_WX[huUp-1]], bianWX:GUA_WX[tiIsUpper? bUp-1 : bLo-1] }; }
function rel5(ti,yong){ if(ti===yong) return '比和'; if(SHENG[yong]===ti) return '用生体'; if(SHENG[ti]===yong) return '体生用'; if(KE[yong]===ti) return '用克体'; if(KE[ti]===yong) return '体克用'; return '?'; }
