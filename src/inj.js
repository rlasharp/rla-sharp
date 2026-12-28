/* ---------- Injuries: ESPN NFL injury report (espn.com/nfl/injuries + ESPN team injury pages) ----------
   Every player ESPN lists, incl. injured reserve / PUP / NFI. Regenerate with tools/injgen.py data/espn_inj.txt "<date>". */
const INJ_ASOF="Mon Dec 28";
const INJ={
  ARI:[["Wydett Williams Jr.", "S", "Out", "Knee", "Jan 3"], ["Karson Sharar", "LB", "Out", "Concussion", "Jan 3"], ["Kedon Slovis", "QB", "Out", "Abdomen", "Jan 3"], ["Josh Sweat", "LB", "Questionable", "Foot", "Jan 3"], ["Jared Harrison-Hunte", "DE", "Questionable", "Hamstring", "Jan 3"], ["Jon Gaines II", "G", "Questionable", "Ankle", "Jan 3"], ["Jayden Williams", "OT", "IR", "Knee", "Feb 15"], ["L.J. Collier", "DE", "IR", "Knee", "Feb 15"], ["Hjalte Froholdt", "C", "IR", "Knee", "Feb 15"]],
  ATL:[["Drake London", "WR", "Out", "Concussion", "Jan 3"], ["Bijan Robinson", "RB", "Out", "Knee", "Jan 3"], ["C.J. Henderson", "CB", "Out", "Ankle", "Jan 3"], ["Billy Bowman Jr.", "CB", "Out", "Hamstring", "Jan 3"], ["Michael Penix Jr.", "QB", "IR", "Shoulder - AC Joint", "Jan 10"], ["Jammie Robinson", "S", "Questionable", "Wrist", "Jan 3"]],
  BAL:[["Nate Wiggins", "CB", "Out", "Concussion", "Dec 31"], ["Keyon Martin", "CB", "Out", "Concussion", "Dec 31"], ["Jaylinn Hawkins", "S", "Out", "Back", "Dec 31"], ["Kaimon Rucker", "LB", "Questionable", "Concussion", "Dec 31"], ["Kyle Hamilton", "S", "Questionable", "Groin", "Dec 31"], ["Ronnie Stanley", "OT", "Questionable", "Ankle", "Jan 3"], ["Lamar Jackson", "QB", "IR", "Thumb", "Feb 15"], ["Mike Green", "LB", "IR", "Foot", "Feb 15"]],
  BUF:[["Dalton Kincaid", "TE", "Questionable", "Leg", "Jan 3"], ["DJ Moore", "WR", "Questionable", "Knee", "Jan 3"], ["Keleki Latu", "TE", "Out", "Thumb", "Jan 3"], ["Landon Jackson", "DE", "Out", "Concussion", "Jan 3"], ["Zane Durant", "DT", "IR", "Neck", "Jan 3"], ["Greg Gaines", "DT", "IR", "Ankle", "Jan 23"], ["Joshua Palmer", "WR", "IR", "Hamstring", "Jan 3"], ["Dee Alford", "CB", "IR", "Forearm", "Feb 15"]],
  CAR:[["Darren Waller", "TE", "Out", "Knee", "Jan 3"], ["Patrick Jones II", "LB", "Out", "Ankle", "Jan 3"], ["Ikem Ekwonu", "OT", "Out", "Knee", "Jan 3"], ["Damien Lewis", "G", "Doubtful", "Knee - MCL", "Jan 3"], ["Jaycee Horn", "CB", "IR", "Quadriceps", "Jan 3"], ["Feleipe Franks", "TE", "IR", "Wrist", "Jan 16"], ["Xavier Legette", "WR", "IR", "Knee", "Jan 16"]],
  CHI:[["Clark Phillips III", "CB", "Out", "Knee", "Jan 3"], ["Buddy Johnson", "LB", "Out", "Hamstring", "Jan 3"], ["Kyler Gordon", "CB", "Out", "Hamstring", "Jan 3"], ["Kyle Monangai", "RB", "Doubtful", "Knee - MCL", "Jan 3"], ["Jonah Jackson", "G", "Questionable", "Back", "Jan 3"], ["Zavier Scott", "RB", "IR", "Thumb", "Jan 3"], ["Elijah Hicks", "S", "IR", "Toe", "Jan 23"], ["Coby Bryant", "S", "IR", "Knee", "Jan 3"]],
  CIN:[["Colbie Young", "WR", "Out", "Ribs", "Dec 31"], ["Swayze Bozeman", "LB", "Out", "Neck", "Dec 31"], ["Cedric Johnson", "DE", "Out", "Shoulder", "Dec 31"], ["Chase Brown", "RB", "Out", "Ankle", "Dec 31"], ["Cashius Howell", "DE", "IR", "Wrist", "Jan 16"], ["Shemar Stewart", "DE", "Doubtful", "Knee", "Dec 31"], ["Dax Hill", "CB", "Questionable", "Concussion", "Dec 31"], ["Kyle Dugger", "S", "IR", "Ankle", "Jan 23"]],
  CLE:[["Mike Hall Jr.", "DT", "Out", "Concussion", "Jan 3"], ["Tyson Campbell", "CB", "Out", "Knee", "Jan 3"], ["Maliek Collins", "DT", "Out", "Achilles", "Feb 15"]],
  DAL:[["Shavon Revel Jr.", "CB", "Out", "Ankle", "Feb 15"], ["CeeDee Lamb", "WR", "Questionable", "Concussion", "Jan 3"], ["Luke Schoonmaker", "TE", "Questionable", "Ankle", "Jan 3"], ["Malik Hooker", "S", "Questionable", "Back", "Jan 3"], ["Otito Ogbonnia", "DT", "Out", "Ankle", "Jan 3"], ["Camden Brown", "WR", "IR", "Collarbone", "Feb 15"], ["DaRon Bland", "CB", "IR", "Ankle", "Feb 15"], ["Jake Ferguson", "TE", "IR", "Knee - MCL", "Feb 15"]],
  DEN:[["Alex Singleton", "LB", "Out", "Ankle", "Jan 10"], ["Jonathon Cooper", "LB", "Out", "Ankle", "Jan 3"], ["Riley Moss", "CB", "Questionable", "Migraine", "Jan 3"]],
  DET:[["Amon-Ra St. Brown", "WR", "Questionable", "Ribs", "Dec 28"], ["Penei Sewell", "OT", "IR", "Knee - MCL", "Jan 16"], ["Giovanni Manu", "OT", "Out", "Knee", "Jan 3"], ["Thomas Harper", "S", "IR", "Ankle", "Jan 3"], ["Trevor Nowaske", "LB", "Questionable", "Illness", "Dec 28"], ["Isiah Pacheco", "RB", "Questionable", "Ankle", "Dec 28"], ["Devin Cochran", "OT", "Questionable", "Knee - Meniscus", "Dec 28"], ["Cade Mays", "C", "IR", "Ankle", "Jan 16"], ["Tyler Lacy", "DT", "Questionable", "Shoulder", "Dec 28"], ["Blake Miller", "OT", "Out", "Knee", "Jan 16"], ["Christian Izien", "S", "Questionable", "Quadriceps", "Dec 28"], ["Joe Bachie", "LB", "IR", "Knee", "Jan 10"]],
  GB:[["Kamal Hadden", "CB", "Out", "Hamstring", "Jan 4"], ["Brandon Cisse", "CB", "Out", "Ankle", "Jan 4"], ["Kevin Zeitler", "G", "Questionable", "Quadriceps", "Jan 4"], ["Collin Oliver", "DE", "IR", "Calf", "Jan 4"], ["Karl Brooks", "DT", "IR", "Knee", "Jan 16"], ["Tucker Kraft", "TE", "IR", "Knee - MCL", "Feb 15"]],
  HOU:[["Henry To'oTo'o", "LB", "Out", "Hand", "Jan 4"], ["Tommy Togiai", "DT", "Out", "Hip", "Jan 4"], ["Marlin Klein", "TE", "Out", "Concussion", "Jan 4"], ["Tank Dell", "WR", "Out", "Abdomen", "Jan 4"], ["Ed Ingram", "G", "Out", "Ankle", "Jan 4"], ["Dylan Horton", "DE", "IR", "Achilles", "Feb 15"], ["Dominique Robinson", "DE", "IR", "Knee", "Feb 15"]],
  IND:[["Justin Walley", "CB", "Out", "Concussion", "Jan 3"], ["Bernhard Raimann", "OT", "Questionable", "Hip", "Jan 3"], ["CJ Allen", "LB", "IR", "Hamstring", "Feb 15"], ["Grover Stewart", "DT", "IR", "Calf", "Feb 15"], ["Alec Pierce", "WR", "IR", "Heel", "Jan 3"]],
  JAX:[["LeQuint Allen Jr.", "RB", "Out", "Shoulder", "Jan 2"], ["Travis Hunter", "WR", "Out", "Thumb", "Jan 2"], ["Brian Thomas Jr.", "WR", "Questionable", "Hamstring", "Jan 2"], ["Jessie Bates III", "S", "Questionable", "Concussion", "Jan 2"], ["Josh Cameron", "WR", "Questionable", "Neck", "Jan 2"], ["Dennis Gardeck", "LB", "Questionable", "Biceps", "Jan 2"], ["Daniel Faalele", "G", "Out", "Ankle", "Jan 2"], ["Zach Durfee", "DE", "IR", "Oblique", "Jan 2"], ["Cole Van Lanen", "OT", "IR", "Ankle", "Jan 23"]],
  KC:[["Omarr Norman-Lott", "DT", "Out", "Knee", "Jan 2"], ["Felix Anudike-Uzomah", "DE", "Out", "Elbow", "Jan 2"], ["Jadon Canady", "CB", "Questionable", "Shoulder", "Jan 2"], ["Melvin Smith Jr.", "CB", "IR", "Hand", "Jan 16"]],
  LV:[["Michael Mayer", "TE", "Out", "Knee", "Jan 3"], ["Jeremy Chinn", "S", "Out", "Back", "Jan 3"], ["Maxx Crosby", "DE", "Out", "Shoulder", "Jan 3"], ["Tyler Linderbaum", "C", "Questionable", "Elbow", "Jan 3"], ["Ian Thomas", "TE", "Questionable", "Concussion", "Jan 3"], ["Mike Washington Jr.", "RB", "Questionable", "Concussion", "Jan 3"], ["Taron Johnson", "CB", "Questionable", "Concussion", "Jan 3"]],
  LAC:[["RJ Mickens", "S", "Out", "Shin", "Jan 2"], ["Tre' Harris", "WR", "Out", "Back", "Jan 2"], ["Daiyan Henley", "LB", "Out", "Knee", "Jan 2"], ["Teair Tart", "DT", "Questionable", "Hamstring", "Jan 2"], ["Isaiah World", "OT", "Out", "Knee - ACL", "Jan 2"]],
  LAR:[["Omar Speights", "LB", "Out", "Knee - MCL", "Jan 3"], ["Davante Adams", "WR", "IR", "Hamstring", "Jan 3"], ["Emmanuel Forbes Jr.", "CB", "Questionable", "Elbow", "Jan 3"], ["Warren McClendon Jr.", "OT", "IR", "Triceps", "Feb 15"], ["Puka Nacua", "WR", "IR", "Knee - MCL", "Feb 15"]],
  MIA:[["Jonah Savaiinaea", "G", "Out", "Ankle", "Jan 3"], ["Jalen Reagor", "WR", "Out", "Groin", "Jan 3"], ["Zayne Anderson", "S", "Out", "Neck", "Jan 3"], ["JuJu Brents", "CB", "Out", "Knee", "Jan 3"], ["Malik Willis", "QB", "Questionable", "Groin", "Jan 3"], ["Jarrett Kingston", "OT", "Questionable", "Knee", "Jan 3"], ["Jaylin Simpson", "S", "Questionable", "Knee", "Jan 3"], ["Major Burns", "S", "Questionable", "Concussion", "Jan 3"], ["Jacob Rodriguez", "LB", "Questionable", "Quadriceps", "Jan 3"]],
  MIN:[["Kyle Van Noy", "LB", "Out", "Hamstring", "Jan 3"], ["James Pierre", "CB", "Out", "Concussion", "Jan 3"], ["Josh Oliver", "TE", "IR", "Biceps", "Jan 3"]],
  NE:[["TreVeyon Henderson", "RB", "IR", "Illness", "Jan 3"], ["Drake Maye", "QB", "Out", "Lower Leg", "Jan 10"], ["Cory Durden", "DT", "Questionable", "Chest", "Jan 3"], ["Darius Muasau", "LB", "Questionable", "Shoulder", "Jan 3"], ["Christian Elliss", "LB", "Questionable", "Head", "Jan 3"], ["Reggie Gilliam", "FB", "IR", "Wrist", "Jan 23"]],
  NO:[["Tyler Shough", "QB", "Out", "Shoulder - AC Joint", "Jan 3"], ["Anfernee Jennings", "LB", "Out", "Hamstring", "Jan 3"], ["Barion Brown", "WR", "Out", "Knee", "Jan 3"], ["Martin Emerson Jr.", "CB", "IR", "Shin", "Feb 15"]],
  NYG:[["Jon Runyan", "G", "Out", "Knee", "Jan 3"], ["Deonte Banks", "CB", "Out", "Concussion", "Jan 3"], ["Paulson Adebo", "CB", "Out", "Shoulder", "Jan 3"], ["Darnell Mooney", "WR", "Out", "Knee", "Jan 3"], ["Jaxson Dart", "QB", "IR", "Knee - Meniscus", "Feb 15"]],
  NYJ:[["Dylan Parham", "G", "Out", "Knee", "Jan 3"], ["Geno Smith", "QB", "Questionable", "Knee - MCL", "Jan 3"], ["Anez Cooper", "G", "IR", "Shoulder", "Jan 3"], ["Tyler Baron", "DE", "Out", "Knee", "Jan 3"]],
  PHI:[["Jeremiah Trotter Jr.", "LB", "Doubtful", "Knee", "Jan 3"], ["Riq Woolen", "CB", "Out", "Quadriceps", "Jan 3"], ["Will Shipley", "RB", "Out", "Oblique", "Jan 3"], ["Jonathan Jones", "CB", "Out", "Ankle", "Jan 3"], ["Darius Cooper", "WR", "Out", "Knee", "Jan 3"]],
  PIT:[["Mason Rudolph", "QB", "Out", "Hamstring", "Jan 16"], ["Pat Freiermuth", "TE", "Out", "Knee", "Jan 3"], ["Jamel Dean", "CB", "Questionable", "Quadriceps", "Jan 3"], ["Sean Murphy-Bunting", "CB", "IR", "Quadriceps", "Jan 23"], ["Donte Kent", "CB", "Out", "Knee - ACL", "Jan 3"], ["Mason McCormick", "G", "IR", "Ankle", "Jan 3"], ["Keeanu Benton", "DT", "IR", "Lower Leg", "Jan 23"]],
  SF:[["Dominick Puni", "G", "Out", "Knee", "Jan 3"], ["Deebo Samuel Sr.", "WR", "Out", "Shoulder", "Jan 3"], ["Deommodore Lenoir", "CB", "Out", "Knee - MCL", "Jan 3"], ["Mike Evans", "WR", "Out", "Achilles", "Jan 3"], ["Isaac Guerendo", "RB", "Out", "Pectoral", "Jan 3"], ["De'Zhaun Stribling", "WR", "IR", "Ankle", "Jan 3"]],
  SEA:[["Josh Jobe", "CB", "Out", "Knee - MCL", "Jan 3"], ["Irv Charles", "WR", "Out", "Ribs", "Jan 3"], ["Zach Charbonnet", "RB", "Out", "Concussion", "Jan 3"], ["Julian Neal", "CB", "IR", "Hamstring", "Jan 3"], ["George Holani", "RB", "IR", "Knee - MCL", "Jan 3"]],
  TB:[["Antoine Winfield Jr.", "S", "Out", "Ankle", "Jan 3"], ["Bucky Irving", "RB", "Out", "Personal", "Feb 15"], ["Kenny Gainwell", "RB", "IR", "Shoulder", "Feb 15"], ["Josiah Trotter", "LB", "Questionable", "Knee", "Jan 3"], ["Jacob Parrish", "CB", "Questionable", "Concussion", "Jan 3"], ["David Walker", "LB", "Questionable", "Neck", "Jan 3"], ["Tristan Wirfs", "OT", "IR", "Knee", "Feb 15"], ["Kameron Johnson", "WR", "IR", "Ankle", "Feb 15"], ["Vita Vea", "DT", "IR", "Knee", "Feb 15"]],
  TEN:[["Carnell Tate", "WR", "Out", "Ankle", "Jan 3"], ["John Franklin-Myers", "DE", "Out", "Concussion", "Jan 3"], ["Truman Jones", "DE", "Out", "Hamstring", "Jan 3"], ["Cor'Dale Flott", "CB", "Questionable", "Concussion", "Jan 3"], ["Alontae Taylor", "CB", "Questionable", "Concussion", "Jan 3"], ["James Williams Sr.", "LB", "IR", "Hamstring", "Jan 3"], ["Tommy Townsend", "P", "IR", "Achilles", "Jan 3"], ["Jackson Slater", "G", "IR", "Foot", "Feb 15"], ["Wan'Dale Robinson", "WR", "IR", "Ankle", "Feb 15"]],
  WAS:[["Quan Martin", "S", "Out", "Groin", "Jan 2"], ["Charles Omenihu", "DE", "Out", "Calf", "Jan 2"], ["Treylon Burks", "WR", "Out", "Quadriceps", "Jan 2"], ["Percy Butler", "S", "Questionable", "Hamstring", "Jan 2"], ["Deatrich Wise Jr.", "DE", "Questionable", "Shoulder", "Jan 2"]],
};
const INJ_P={};Object.entries(INJ).forEach(([t,a])=>a.forEach(([n,p,s,i,r])=>INJ_P[n]={team:t,pos:p,s,i,r}));
const INJ_LBL={IR:"Injured reserve","IR-R":"IR · designated to return","PUP-R":"PUP list","NFI-R":"Non-football injury list","Reserve-DNR":"Reserve · did not report","Reserve-CEL":"Reserve list"};
const INJ_ORD={Out:0,Doubtful:1,Questionable:2,"IR-R":3,IR:4,"PUP-R":5,"NFI-R":6,"Reserve-DNR":7,"Reserve-CEL":8};
const injGroup=s=>s==="Out"||s==="Doubtful"||s==="Questionable"?s:"Reserve";
const INJ_COL={Out:"#f05252",Doubtful:"#f97316",Questionable:"#fab219",Reserve:"#a78bfa"};
const injColor=s=>INJ_COL[injGroup(s)]||"#9aa";
const injLabel=s=>INJ_LBL[s]||s;
/* true when the player will not play this week (Out or any reserve list) */
const injSidelined=n=>{const x=INJ_P[n];return !!x&&x.s!=="Questionable"&&x.s!=="Doubtful"};
function injChip(s){const c=injColor(s);return `<span class="tag" style="background:${c}22;color:${c};white-space:nowrap">${esc(injGroup(s)==="Reserve"?s.replace("-R","").replace("Reserve-","Res-"):s)}</span>`}
function injTag(name){const x=INJ_P[name];if(!x)return "";const c=injColor(x.s);return `<span class="tag" style="background:${c}22;color:${c}">⚠ ${esc(injLabel(x.s))}${x.i?" · "+esc(x.i):""}${x.r?" · est. return "+esc(x.r):""}</span>`}
function injRows(a){return [...a].sort((x,y)=>(INJ_ORD[x[2]]??9)-(INJ_ORD[y[2]]??9)).map(([n,p,s,i,r])=>`<tr><td><b>${esc(n)}</b> <span class="small">${p}</span></td><td class="small">${esc(i).replace(/\//g,"/<wbr>")}${r?`<br><span style="opacity:.7;white-space:nowrap">ret. ${esc(r)}</span>`:""}</td><td class="r">${injChip(s)}</td></tr>`).join("")}
function injList(team){const a=INJ[team]||[];if(!a.length)return '<p class="small" style="margin:6px 0 0">ESPN lists no injured players.</p>';
  const act=a.filter(x=>injGroup(x[2])!=="Reserve"),res=a.filter(x=>injGroup(x[2])==="Reserve");
  return `${act.length?`<table style="margin-top:6px"><tbody>${injRows(act)}</tbody></table>`:'<p class="small" style="margin:6px 0 0">No game-status designations.</p>'}
   ${res.length?`<details style="margin-top:8px"><summary class="small" style="cursor:pointer">Injured reserve & other lists (${res.length})</summary><table style="margin-top:6px"><tbody>${injRows(res)}</tbody></table></details>`:""}`}
/* full ESPN report page */
window.INJV=window.INJV||{team:"ALL",f:"all",q:""};
function viewInjuries(){const V=window.INJV,el=document.getElementById("v-injuries");
  const teams=Object.keys(INJ).sort((a,b)=>TEAMS[a][0].localeCompare(TEAMS[b][0]));
  const wk=new Set(SLATE.filter(g=>!g.final).flatMap(g=>[g.away,g.home]));
  const all=Object.values(INJ).flat(),cnt=g=>all.filter(x=>injGroup(x[2])===g).length;
  const fil=x=>(V.f==="all"||V.f==="skill"||injGroup(x[2])===V.f)&&(!V.q||x[0].toLowerCase().includes(V.q.toLowerCase()))&&(V.f!=="skill"||["QB","RB","WR","TE"].includes(x[1]));
  const sel=V.team==="ALL"?teams:[V.team];
  const cards=sel.map(t=>{const a=INJ[t].filter(fil);if(!a.length)return "";
    return `<div class="card"><h2>${badge(t)} ${TEAMS[t][0]} <span class="small" style="font-weight:400">· ${a.length}${wk.has(t)?"":" · no game left this week"}</span></h2><table><tbody>${injRows(a)}</tbody></table></div>`}).join("");
  el.innerHTML=`<h1>NFL Injury Report</h1>
   <p class="small" style="margin-top:-4px">Every player on ESPN's NFL injury report — game statuses plus injured reserve, PUP and other lists. As of ${INJ_ASOF}. Source: ESPN.com/nfl/injuries.</p>
   <div class="grid g4" style="margin:10px 0">${["Out","Doubtful","Questionable","Reserve"].map(g=>`<div class="card" style="padding:10px"><small>${g==="Reserve"?"IR / PUP / NFI":g}</small><b style="font-size:22px;color:${INJ_COL[g]};display:block">${cnt(g)}</b></div>`).join("")}</div>
   <div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:12px">
    <select id="injTeam" style="max-width:100%"><option value="ALL">All 32 teams</option>${teams.map(t=>`<option value="${t}"${V.team===t?" selected":""}>${TEAMS[t][0]}</option>`).join("")}</select>
    <select id="injF"><option value="all">All statuses</option><option value="Out">Out</option><option value="Doubtful">Doubtful</option><option value="Questionable">Questionable</option><option value="Reserve">IR / PUP / NFI</option><option value="skill">QB/RB/WR/TE only</option></select>
    <input id="injQ" placeholder="Search player" value="${esc(V.q)}" style="flex:1;min-width:140px">
   </div>
   <div class="grid g2">${cards||'<p class="small">No players match.</p>'}</div>`;
  el.querySelector("#injF").value=V.f;
  el.querySelector("#injTeam").onchange=e=>{V.team=e.target.value;viewInjuries()};
  el.querySelector("#injF").onchange=e=>{V.f=e.target.value;viewInjuries()};
  const q=el.querySelector("#injQ");q.oninput=e=>{V.q=e.target.value;clearTimeout(q._t);q._t=setTimeout(()=>{viewInjuries();const n=document.getElementById("injQ");n.focus();n.setSelectionRange(n.value.length,n.value.length)},250)};
}

/* ---------- kickoff weather (nfl_wx.js: ESPN venue + Open-Meteo forecast for the kickoff hour; refreshed every NFL update) ---------- */
/* read at render time (PLAYS_WEEK is defined later in the page); only this week's forecasts count */
const WX=new Proxy({},{get:(t,k)=>{const W=typeof NFL_WX!=="undefined"&&NFL_WX;let wk=null;try{wk=PLAYS_WEEK}catch(e){}return W&&W.g&&(wk==null||W.wk===wk)?W.g[k]:undefined}});
function wxNight(g){const m=String(g&&g.when||"").match(/(\d+):\d+\s*(AM|PM)/i);return m?(m[2].toUpperCase()==="PM"&&+m[1]%12>=6):false}
function wxIcon(x,g){const c=x.wc,n=wxNight(g);
  return c==null?"🌡️":c===0?(n?"🌙":"☀️"):c===1?(n?"🌙":"🌤️"):c===2?"⛅":c===3?"☁️":c<=48?"🌫️":c<=57?"🌦️":c<=67?"🌧️":c<=77?"❄️":c<=82?"🌧️":c<=86?"🌨️":"⛈️"}
function wxWord(x){const c=x.wc;return c==null?"":c<=1?"Clear":c===2?"Partly cloudy":c===3?"Cloudy":c<=48?"Fog":c<=57?"Drizzle":c<=67?"Rain":c<=77?"Snow":c<=82?"Showers":c<=86?"Snow showers":"Thunderstorms"}
/* how much the weather matters for passing/kicking: wind is the big one, then snow / heavy rain, then cold */
function wxLvl(x){if(x.dome)return 0;let l=0;if(x.ws>=20||x.wg>=30)l=3;else if(x.ws>=15||x.wg>=25)l=2;else if(x.ws>=10)l=1;
  if(x.sn>=1||(x.wc>=63&&x.wc<=67)||x.wc>=95)l=Math.max(l,2);else if(x.pp>=50)l=Math.max(l,1);if(x.t<=20)l=Math.max(l,1);return l}
const WX_LVL=["Low impact","Minor impact","Moderate impact","High impact"],WX_COL=["#22c55e","#a3e635","#fab219","#f05252"];
function wxLine(x,g){if(x.dome)return `🏟️ Indoors`;const sn=x.sn>0?` · snow ${(x.sn/2.54).toFixed(1)}"`:"";
  return `${wxIcon(x,g)} ${x.t}°F · 💨 ${x.ws} mph${x.wg>=x.ws+8?` (gusts ${x.wg})`:""}${x.pp>=20?` · ${x.wc>=71&&x.wc<=86?"snow":"rain"} ${x.pp}%`:""}${sn}`}
function wxMini(g){const x=WX[g.id];if(!x)return "";const l=wxLvl(x);
  return `<div class="pubmini">${wxLine(x,g)}${x.dome?" — weather not a factor":` · ${wxWord(x)}`}${l>=2?` · <b style="color:${WX_COL[l]}">${WX_LVL[l]}</b>`:""}</div>`}
/* the chip next to the kickoff time at the top of the game page */
function wxHead(g){const x=WX[g.id];if(!x)return "";const l=wxLvl(x);
  return `<div class="wxhead${l>=2?" hi":""}" title="${x.dome?esc(x.dome):`Forecast for kickoff at ${esc(x.stad||"")}${x.city?", "+esc(x.city):""} (Open-Meteo)`}">${x.dome?`🏟️ Indoors · ${esc(x.dome)}`:`${wxLine(x,g)} · ${wxWord(x)}${l>=2?` · <b>${WX_LVL[l]}</b>`:""}`}</div>`}
function injWxSection(g){return `<div class="section"><h2>Injuries</h2><p class="small" style="margin-top:-6px">ESPN injury report as of ${INJ_ASOF} — every listed player; reserve lists are folded. <a href="#injuries">Full league report →</a></p>
  <div class="grid g2"><div class="card"><h2>${badge(g.away)} ${short(g.away)}</h2>${injList(g.away)}</div><div class="card"><h2>${badge(g.home)} ${short(g.home)}</h2>${injList(g.home)}</div></div></div>`}
