
/* 玄机阁 · 择吉 v2 */
const XIU=['角','亢','氐','房','心','尾','箕','斗','牛','女','虚','危','室','壁','奎','娄','胃','昴','毕','觜','参','井','鬼','柳','星','张','翼','轸'];
const XIU_FULL=['角木蛟','亢金龙','氐土貉','房日兔','心月狐','尾火虎','箕水豹','斗木獬','牛金牛','女土蝠','虚日鼠','危月燕','室火猪','壁水獝','奎木狼','娄金狗','胃土雉','昴日鸡','毕月乌','觜火猴','参水猿','井木犴','鬼金羊','柳土獐','星日马','张月鹿','翼火蛇','轸水蚓'];
const XIU_JI=[1,0,0,1,0,1,1,1,0,0,0,0,1,1,1,1,1,0,1,0,1,1,0,0,0,1,1,1];
const XIU_ANCHOR={y:2026,m:12,d:11,i:1};
const JIANCHU=['建','除','满','平','定','执','破','危','成','收','开','闭'];
const JC_YI={'建':['出行','上任','动土','开市'],'除':['扫舍','求医','解除','签约'],'满':['开市','纳财','宴会','祈福'],'平':['修造','会友','订盟'],'定':['宴客','入宅','定盟','修造'],'执':['捕捉','栽种','立券'],'破':['拆垣','诉讼','疗病'],'危':['祭祀','安床','祈福'],'成':['开市','嫁娶','入宅','立券','出行'],'收':['纳财','收藏','捕获'],'开':['开市','开光','嫁娶','出行'],'闭':['筑堤','收藏','安葬']};
const JC_JI={'建':['动土','开仓'],'除':['求官','上任'],'满':['服药','栽种'],'平':['祈福','求嗣'],'定':['诉讼','出行'],'执':['开市','交易'],'破':['嫁娶','签约','入宅'],'危':['登高','行船'],'成':['诉讼'],'收':['安葬','动土'],'开':['安葬'],'闭':['开市','出行','针灸']};
const SHA={申:'寅',子:'午',辰:'午',寅:'申',午:'子',戌:'子',巳:'亥',酉:'卯',丑:'卯',亥:'巳',卯:'酉',未:'酉'};
function xiuOfDay(y,m,d){ const a=jdFromDate(XIU_ANCHOR.y,XIU_ANCHOR.m,XIU_ANCHOR.d,12,0), b=jdFromDate(y,m,d,12,0);
  const diff=Math.round(b-a); return ((XIU_ANCHOR.i+diff)%28+28)%28; }
function zeji(y,m,d){
  const dGZ=dayGZFromJD(Math.floor(jdFromDate(y,m,d,12,0)+0.5));
  const jies=jqList(y-1).concat(jqList(y),jqList(y+1)).filter(j=>JIE_MONTH[j.name]!==undefined).sort((a,b)=>a.jd-b.jd);
  const jdB=jdFromDate(y,m,d,12,0); let mj=jies[0]; for(const j of jies){ if(j.jd+8/24<=jdB) mj=j; }
  const mZhi=JIE_MONTH[mj.name];
  const jc=JIANCHU[((ZHI.indexOf(dGZ[1])-mZhi)%12+12)%12];
  const xi=xiuOfDay(y,m,d);
  const chong=ZHI[(ZHI.indexOf(dGZ[1])+6)%12];
  return {dGZ, mZhi:ZHI[mZhi], jc, xiu:xi, xiuName:XIU_FULL[xi], ji:!!XIU_JI[xi], chong, sha:SHA[dGZ[1]], yi:JC_YI[jc]||[], ji2:JC_JI[jc]||[]};
}
