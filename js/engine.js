
/* 玄机阁 · 命理引擎 v1 */
const GAN=['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
const ZHI=['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
const WX=['木','木','火','火','土','土','金','金','水','水']; // 天干五行
const ZX=['水','土','木','木','土','火','火','土','金','金','土','水']; // 地支五行
const NAYIN=['海中金','炉中火','大林木','路旁土','剑锋金','山头火','涧下水','城头土','白蜡金','杨柳木','泉中水','屋上土','霹雳火','松柏木','长流水','砂石金','山下火','平地木','壁上土','金箔金','覆灯火','天河水','大驿土','钗钏金','桑柘木','大溪水','沙中土','天上火','石榴木','大海水'];
const CANG={子:['癸'],丑:['己','癸','辛'],寅:['甲','丙','戊'],卯:['乙'],辰:['戊','乙','癸'],巳:['丙','庚','戊'],午:['丁','己'],未:['己','丁','乙'],申:['庚','壬','戊'],酉:['辛'],戌:['戊','辛','丁'],亥:['壬','甲']};
const SHICHEN=['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
const JIEQI=[['小寒',285],['大寒',300],['立春',315],['雨水',330],['惊蛰',345],['春分',0],['清明',15],['谷雨',30],['立夏',45],['小满',60],['芒种',75],['夏至',90],['小暑',105],['大暑',120],['立秋',135],['处暑',150],['白露',165],['秋分',180],['寒露',195],['霜降',210],['立冬',225],['小雪',240],['大雪',255],['冬至',270]];
const JIE_MONTH={立春:2,惊蛰:3,清明:4,立夏:5,芒种:6,小暑:7,立秋:8,白露:9,寒露:10,立冬:11,大雪:0,小寒:1};
function jdFromDate(y,mo,d,h,mi){ // UTC jd from local-beijing components treated as UTC-8 later; here accept UTC directly
  if(mo<=2){y--;mo+=12;}
  const A=Math.floor(y/100), B=2-A+Math.floor(A/4);
  return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(mo+1))+d+h/24+mi/1440+B-1524.5;
}
function dateFromJD(jd){ jd+=0.5; const Z=Math.floor(jd), F=jd-Z; let A=Z;
  if(Z>=2299161){ const al=Math.floor((Z-1867216.25)/36524.25); A=Z+1+al-Math.floor(al/4); }
  const B=A+1524, C=Math.floor((B-122.1)/365.25), D=Math.floor(365.25*C), E=Math.floor((B-D)/30.6001);
  const d=B-D-Math.floor(30.6001*E)+F, mo=E<14?E-1:E-13, y=mo>2?C-4716:C-4715;
  const day=Math.floor(d), hf=(d-day)*24, h=Math.floor(hf), mi=Math.round((hf-h)*60);
  return {y,m:mo,d:day,h,mi};
}
function sunLon(jd){ const T=(jd-2451545.0)/36525;
  const L0=280.46646+36000.76983*T+0.0003032*T*T;
  const M=357.52911+35999.05029*T-0.0001537*T*T;
  const Mr=M*Math.PI/180;
  const C=(1.914602-0.004817*T-0.000014*T*T)*Math.sin(Mr)+(0.019993-0.000101*T*T)*Math.sin(2*Mr)+0.000289*Math.sin(3*Mr);
  let lon=L0+C;
  const om=125.04-1934.136*T;
  lon=lon-0.00569-0.00478*Math.sin(om*Math.PI/180);
  return ((lon%360)+360)%360;
}
function jqJD(year,idx){ // jd (UTC) of jieqi idx in given year (search window ±20d around approx)
  const target=JIEQI[idx][1];
  const approx=jdFromDate(year, Math.floor(idx/2)+1, 6, 0,0); // rough
  let lo=approx-25, hi=approx+25;
  const f=j=>{ let d=(sunLon(j)-target); d=((d%360)+540)%360-180; return d; };
  for(let i=0;i<60;i++){ const mid=(lo+hi)/2; if(f(mid)<0) lo=mid; else hi=mid; }
  return (lo+hi)/2;
}
function jqList(year){ return JIEQI.map((j,i)=>({name:j[0], jd:jqJD(year,i)})); }
function beijing(jd){ return jd+8/24; } // UTC jd -> beijing jd
function gz(n){ return GAN[n%10]+ZHI[n%12]; }
function yearGZ(y){ return gz((y-4)%60); }
function dayGZFromJD(jdB){ const j=Math.floor(jdB-0.5+0.0000001); return gz(((j+50)%60+60)%60); }
function hourGZ(dayGan,hourZhiIdx){ const start=(dayGanIndex(dayGan)%5)*2; return GAN[(start+hourZhiIdx)%10]+ZHI[hourZhiIdx]; }
function dayGanIndex(g){ return GAN.indexOf(g); }
function monthGZ(yearGan,monthZhiIdx){ const start=([2,4,6,8,0])[dayGanIndex(yearGan)%5]; const order=(monthZhiIdx-2+12)%12; return GAN[(start+order)%10]+ZHI[monthZhiIdx]; }
function shichenIdx(h){ return Math.floor(((h+1)%24)/2); }
function eoT(jd){ const N=jd-2451545+1; const B=2*Math.PI*(N-81)/364; return 9.87*Math.sin(2*B)-7.53*Math.cos(B)-1.5*Math.sin(B); }
function trueSolarHour(h,mi,lon,jd){ const clock=h+mi/60; const lst=clock+(lon-120)*4/60+eoT(jd)/60; return ((lst%24)+24)%24; }
function nayinOf(gzStr){ const i=(GAN.indexOf(gzStr[0])*6 + Math.floor(ZHI.indexOf(gzStr[1])/2))%30; // standard pairing
  const idx=Math.floor(((GAN.indexOf(gzStr[0])%10)*6 + ZHI.indexOf(gzStr[1]))/2)%30;
  return NAYIN[idx]; }
function nayin(g){ const i=Math.floor(sexagenaryIndex(g)/2); return NAYIN[i]; }
function sexagenaryIndex(g){ const a=GAN.indexOf(g[0]), b=ZHI.indexOf(g[1]); for(let k=0;k<60;k++){ if(k%10===a&&k%12===b) return k; } return 0; }
function kongwang(dayGZ){ const i=sexagenaryIndex(dayGZ); const xunStart=i-(i%10); const used=[]; for(let k=0;k<10;k++) used.push(ZHI[(xunStart+k)%12]); return ZHI.filter(z=>!used.includes(z)); }
function bazi(opts){ // {y,m,d,h,mi,lon,gender}
  const jdUTC=jdFromDate(opts.y,opts.m,opts.d,opts.h,opts.mi)-8/24;
  const jdB=jdUTC+8/24;
  const tst=trueSolarHour(opts.h,opts.mi,opts.lon,jdB);
  const tHour=Math.floor(tst), tMin=Math.round((tst-tHour)*60);
  let effJD=jdB; if(tHour<opts.h-1 || (tHour===23&&opts.h===0)) {} // day boundary by true solar
  const dayShift = (tst>=23||tst<1)? (tst>=23? 0 : 0) : 0;
  // recompute day using true solar local date:
  let tDate={...dateFromJD(jdB)}; const tHourFloat=tst;
  let dayJD=Math.floor(jdB-0.5)+0.5; // midnight-based? use floor of (jdB+0.5)=calendar day
  let calDay=Math.floor(jdB+0.5);
  if(tHourFloat>=23) calDay+=1;
  const dGZ=dayGZFromJD(calDay+0.0);
  const yList=jqList(opts.y-1).concat(jqList(opts.y), jqList(opts.y+1));
  // year pillar: by lichun
  const lcs=yList.filter(j=>j.name==='立春').sort((a,b)=>a.jd-b.jd);
  const lcNext=lcs.find(j=>j.jd+8/24>jdB)||lcs[lcs.length-1];
  const yForPillar = dateFromJD(lcNext.jd+8/24).y-1;
  const yGZ=yearGZ(yForPillar);
  // month pillar: last jie before birth
  const jies=yList.filter(j=>JIE_MONTH[j.name]!==undefined).sort((a,b)=>a.jd-b.jd);
  let mj=jies[0];
  for(const j of jies){ if(j.jd+8/24<=jdB) mj=j; }
  const mZhiIdx=JIE_MONTH[mj.name]; // 1=寅? map: 立春->寅(2)
  const mBranch=(mZhiIdx+1)%12; // JIE_MONTH gives month number where 1=寅月? we set 立春:2 meaning 寅=2 index in ZHI
  const mZhi=JIE_MONTH[mj.name]; // directly zhi index: 立春:2(寅) 惊蛰:3(卯)... 小寒:1(丑)
  const mGZ=monthGZ(yGZ[0], mZhi);
  const sIdx=shichenIdx(Math.floor(tHourFloat));
  const hGZ=hourGZ(dGZ[0], sIdx);
  return { yGZ, mGZ, dGZ, hGZ, tst:tHourFloat, trueSolar:{h:tHour,m:tMin}, shichen:ZHI[sIdx],
    jie: mj.name, kong: kongwang(dGZ), nayin:[nayin(yGZ),nayin(mGZ),nayin(dGZ),nayin(hGZ)] };
}
const SHENG={木:'火',火:'土',土:'金',金:'水',水:'木'};
const KE={木:'土',土:'水',水:'火',火:'金',金:'木'};
function tenGod(dayGan, otherGan){ const a=WX[GAN.indexOf(dayGan)], b=WX[GAN.indexOf(otherGan)];
  const sameY=(GAN.indexOf(dayGan)%2)===(GAN.indexOf(otherGan)%2);
  if(a===b) return sameY?'比肩':'劫财';
  if(SHENG[a]===b) return sameY?'食神':'伤官';
  if(SHENG[b]===a) return sameY?'偏印':'正印';
  if(KE[a]===b) return sameY?'偏财':'正财';
  if(KE[b]===a) return sameY?'七杀':'正官';
  return '?'; }
function strength(b){ const dm=WX[GAN.indexOf(b.dGZ[0])];
  let score=0; const mBranchWX=ZX[b.mGZ[1]];
  const rel=w=> w===dm?2 : SHENG[w]===dm?1.5 : 0;
  score+=rel(mBranchWX)*1.6;
  for(const g of [b.yGZ[0],b.mGZ[0],b.hGZ[0]]) score+=rel(WX[GAN.indexOf(g)]);
  for(const z of [b.yGZ[1],b.mGZ[1],b.hGZ[1]]){ const cs=CANG[z]; score+= rel(ZX[cs[0]])*0.9 + (cs[1]?rel(ZX[cs[1]])*0.4:0); }
  return score; }
function geju(b){ const dm=b.dGZ[0]; const cs=CANG[b.mGZ[1]];
  for(const c of cs){ const g=tenGod(dm,c); if(g!=='比肩'&&g!=='劫财'&&GAN.includes(c)&&[b.yGZ[0],b.mGZ[0],b.hGZ[0]].includes(c)) return g+'格'; }
  const g0=tenGod(dm,cs[0]); return (g0==='比肩'||g0==='劫财')? '建禄月刃·取'+tenGod(dm,cs[1]||cs[0])+'为用' : g0+'格'; }
function xiyong(b){ const s=strength(b); const dm=WX[GAN.indexOf(b.dGZ[0])];
  const strong=s>=6.2;
  const xi= strong? [KE[dm], SHENG[dm], KE[SHENG[dm]]? WXOf(KE[dm]) : ''] : [];
  // simpler: strong -> 克泄耗 = 官杀(克我) 食伤(我生) 财(我克)
  const wo=dm; const guan=Object.keys(KE).find(k=>KE[k]===wo); const shi=SHENG[wo]; const cai=KE[wo];
  const yin=Object.keys(SHENG).find(k=>SHENG[k]===wo); const bi=wo;
  return { strong, xi: strong? [guan,shi,cai] : [yin,bi], ji: strong? [yin,bi] : [guan,shi,cai], score:s }; }
function WXOf(x){return x;}
