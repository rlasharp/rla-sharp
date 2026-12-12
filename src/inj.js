/* ---------- Injuries: ESPN NFL injury report (espn.com/nfl/injuries + ESPN team injury pages) ----------
   Every player ESPN lists, incl. injured reserve / PUP / NFI. Regenerate with tools/injgen.py data/espn_inj.txt "<date>". */
const INJ_ASOF="Fri Dec 11";
const INJ={
  ARI:[["Eku Leota", "LB", "Out", "Ribs", "Dec 20"], ["Max Melton", "CB", "Out", "Foot", "Dec 20"], ["Cody Simon", "LB", "Out", "Shoulder", "Dec 20"], ["Jon Gaines II", "G", "Out", "Ankle", "Dec 20"], ["Carson Beck", "QB", "Out", "Back", "Dec 20"], ["Jeremiyah Love", "RB", "IR", "Ankle", "Dec 20"], ["Bam Knight", "RB", "Out", "Back", "Dec 20"]],
  ATL:[["Samson Ebukam", "DE", "IR", "Hamstring", "Dec 13"], ["Billy Bowman Jr.", "CB", "Out", "Hamstring", "Dec 20"], ["Gervon Dexter Sr.", "DT", "Questionable", "Knee", "Dec 13"], ["LaCale London", "DE", "Out", "Hip", "Dec 20"], ["Sydney Brown", "S", "Questionable", "Calf", "Dec 13"], ["Beaux Collins", "WR", "Out", "Concussion", "Dec 20"], ["Kyle Pitts Sr.", "TE", "Questionable", "Foot", "Dec 13"], ["Michael Penix Jr.", "QB", "IR", "Shoulder - AC Joint", "Jan 10"], ["Cameron Williams", "OL", "Questionable", "Illness", "Dec 13"], ["Brian Robinson Jr.", "RB", "IR", "Hamstring", "Dec 20"]],
  BAL:[["Tyler Loop", "PK", "IR", "Groin", "Dec 13"], ["Rashod Bateman", "WR", "Doubtful", "Illness", "Dec 13"], ["Trey Hendrickson", "LB", "Out", "Elbow", "Dec 20"], ["Bilhal Kone", "CB", "IR", "Quadriceps", "Dec 13"], ["Lamar Jackson", "QB", "IR", "Thumb", "Dec 27"]],
  BUF:[["Greg Rousseau", "LB", "Out", "Knee", "Dec 19"], ["Joshua Palmer", "WR", "IR", "Hamstring", "Dec 19"]],
  CAR:[["Feleipe Franks", "TE", "Questionable", "Wrist", "Dec 13"], ["Darren Waller", "TE", "Questionable", "Knee", "Dec 13"], ["Patrick Jones II", "LB", "Out", "Ankle", "Dec 20"], ["Ikem Ekwonu", "OT", "Out", "Knee", "Dec 13"], ["Jaycee Horn", "CB", "IR", "Quadriceps", "Dec 20"]],
  CHI:[["Josh Blackwell", "CB", "IR", "Ankle", "Jan 10"], ["Colston Loveland", "TE", "Out", "Knee", "Dec 19"], ["D'Andre Swift", "RB", "Questionable", "Knee", "Dec 13"], ["Hayden Large", "TE", "IR", "Abdomen", "Dec 13"]],
  CIN:[],
  CLE:[["Quinshon Judkins", "RB", "Out", "Concussion", "Dec 20"], ["Mike Hall Jr.", "DT", "Questionable", "Ankle", "Dec 13"], ["Carson Schwesinger", "LB", "IR", "Lower Leg", "Feb 15"]],
  DAL:[["Javonte Williams", "RB", "Questionable", "Ankle", "Dec 20"], ["CeeDee Lamb", "WR", "Questionable", "Ankle", "Dec 20"], ["KaVontae Turpin", "WR", "Out", "Toe", "Dec 20"], ["Jonathan Mingo", "WR", "Out", "Ankle", "Dec 20"], ["Jake Ferguson", "TE", "Out", "Knee", "Dec 20"], ["Otito Ogbonnia", "DT", "Questionable", "Ankle", "Dec 20"], ["T.J. Bass", "G", "IR", "Knee", "Jan 16"], ["LT Overton", "DT", "IR", "Shoulder", "Jan 10"]],
  DEN:[["Eyioma Uwazurike", "DE", "IR", "Shoulder", "Dec 13"], ["Caleb Lohner", "TE", "IR", "Foot", "Feb 15"]],
  DET:[["Derrick Moore", "DE", "Questionable", "Ankle", "Dec 13"], ["Isiah Pacheco", "RB", "IR", "Back", "Dec 13"], ["Tyler Lacy", "DT", "Out", "Shoulder", "Dec 20"], ["Seth McLaughlin", "C", "Questionable", "Back", "Dec 13"], ["Joe Bachie", "LB", "Out", "Knee", "Dec 20"], ["Jahmyr Gibbs", "RB", "Questionable", "Ankle", "Dec 13"], ["Ennis Rakestraw Jr.", "CB", "Questionable", "Shoulder", "Dec 13"], ["Penei Sewell", "OT", "Out", "Knee - MCL", "Jan 10"], ["Malcolm Rodriguez", "LB", "IR", "Ankle", "Jan 3"]],
  GB:[["Skyy Moore", "WR", "Out", "Ribs", "Dec 20"], ["Sean Rhyan", "G", "Questionable", "Ankle", "Dec 13"], ["Josh Jacobs", "RB", "Questionable", "Finger", "Dec 13"], ["Aaron Banks", "G", "Questionable", "Elbow", "Dec 13"], ["Collin Oliver", "DE", "IR", "Achilles", "Dec 20"], ["Jacob Monk", "C", "IR", "Quadriceps", "Dec 13"]],
  HOU:[["Jake Hansen", "LB", "Out", "Back", "Dec 20"], ["Trent Brown", "OT", "Out", "Finger", "Dec 20"], ["Aireontae Ersery", "OT", "Out", "Groin", "Dec 20"], ["Kayshon Boutte", "WR", "Out", "Hip", "Dec 20"], ["Tank Dell", "WR", "Questionable", "Shoulder", "Dec 13"], ["David Montgomery", "RB", "IR", "Foot", "Feb 15"], ["Jake Hummel", "LB", "IR", "Abdomen", "Jan 4"]],
  IND:[["Drew Ogletree", "TE", "Questionable", "Knee", "Dec 13"], ["Seth McGowan", "RB", "Questionable", "Hamstring", "Dec 13"], ["Arden Key", "DE", "Out", "Ankle", "Dec 20"], ["Will Mallory", "TE", "Out", "Hamstring", "Dec 20"], ["Micheal Clemons", "DE", "IR", "Toe", "Dec 13"], ["Alec Pierce", "WR", "IR", "Heel", "Jan 3"], ["Caden Curry", "LB", "IR", "Wrist", "Feb 15"]],
  JAX:[["Jakobi Meyers", "WR", "Questionable", "Ankle", "Dec 14"], ["Parker Washington", "WR", "Questionable", "Shoulder - AC Joint", "Dec 14"], ["Bhayshul Tuten", "RB", "Questionable", "Ankle", "Dec 14"], ["Dennis Gardeck", "LB", "Questionable", "Neck", "Dec 14"], ["Quintin Morris", "TE", "Questionable", "Ankle", "Dec 14"], ["Antonio Johnson", "S", "Questionable", "Shoulder", "Dec 14"], ["Matt Dickerson", "DE", "IR", "Neck", "Jan 11"]],
  KC:[["L'Jarius Sneed", "CB", "IR", "Knee", "Dec 21"], ["Omarr Norman-Lott", "DT", "Out", "Knee", "Dec 21"], ["Tyquan Thornton", "WR", "IR", "Ankle", "Jan 17"]],
  LV:[["Darrell Luter Jr.", "CB", "Out", "Knee", "Dec 20"], ["Brock Bowers", "TE", "Questionable", "Ankle", "Dec 13"], ["JJ Pegues", "DT", "Out", "Elbow", "Dec 20"], ["Jackson Powers-Johnson", "G", "IR", "Achilles", "Feb 15"], ["Tim Keenan III", "DT", "IR", "Knee", "Jan 3"]],
  LAC:[["Daiyan Henley", "LB", "Out", "Knee", "Dec 17"], ["Kimani Vidal", "RB", "Out", "Knee - MCL", "Dec 17"], ["Tre' Harris", "WR", "Questionable", "Back", "Dec 13"], ["Theo Wease Jr.", "WR", "Questionable", "Groin", "Dec 13"], ["Travis Burke", "OT", "Questionable", "Shoulder", "Dec 13"], ["Brenen Thompson", "WR", "IR", "Hamstring", "Jan 3"]],
  LAR:[["Josh Wallace", "CB", "Questionable", "Hamstring", "Dec 13"], ["Omar Speights", "LB", "Out", "Knee - MCL", "Dec 20"], ["Myles Garrett", "DE", "Questionable", "Hamstring", "Dec 13"], ["Ethan Evans", "P", "IR", "Kneecap", "Jan 10"], ["Davante Adams", "WR", "IR", "Hamstring", "Dec 20"]],
  MIA:[["Dante Trader Jr.", "S", "Questionable", "Groin", "Dec 13"], ["Jared Wayne", "WR", "Questionable", "Quadriceps", "Dec 20"], ["Ollie Gordon II", "RB", "Doubtful", "Ankle", "Dec 13"], ["Malik Willis", "QB", "IR", "Groin", "Dec 13"], ["Austin Jackson", "OT", "Doubtful", "Elbow", "Dec 13"], ["Trey Moore", "LB", "IR", "Ankle", "Dec 20"], ["Bradley Pinion", "P", "IR", "Groin", "Jan 10"], ["Rodney McGraw", "DE", "IR", "Ankle", "Jan 10"], ["Seydou Traore", "TE", "IR", "Calf", "Jan 10"], ["Chris Johnson", "CB", "IR", "Shoulder", "Feb 15"], ["Willie Gay Jr.", "LB", "Questionable", "Neck", "Dec 13"]],
  MIN:[["Josh Oliver", "TE", "IR", "Biceps", "Jan 17"], ["Gavin Bartholomew", "TE", "Out", "Knee", "Dec 27"], ["Carson Wentz", "QB", "Out", "Coach's Decision", "Dec 20"], ["Myles Price", "WR", "Out", "Groin", "Dec 20"], ["Isaiah Rodgers", "CB", "Out", "Thigh", "Dec 20"], ["Jakobe Thomas", "S", "Out", "Coach's Decision", "Dec 20"], ["Andrew Van Ginkel", "LB", "Out", "Shoulder", "Feb 15"], ["Max Brosmer", "QB", "Out", "Coach's Decision", "Dec 20"]],
  NE:[["Marcus Jones", "CB", "Questionable", "Chest", "Dec 21"], ["Caleb Lomu", "OT", "Questionable", "Knee", "Dec 21"], ["TreVeyon Henderson", "RB", "IR", "Illness", "Dec 21"], ["Kyle Williams", "WR", "Out", "Coach's Decision", "Dec 21"], ["Drake Maye", "QB", "Out", "Lower Leg", "Jan 3"], ["Marcus Bryant", "OT", "Out", "Coach's Decision", "Dec 21"], ["Channing Canada", "CB", "Out", "Coach's Decision", "Dec 21"], ["Dametrious Crownover", "OT", "Out", "Coach's Decision", "Dec 21"], ["Eric Gregory", "DT", "Out", "Coach's Decision", "Dec 21"]],
  NO:[["Martin Emerson Jr.", "CB", "Out", "Shin", "Dec 20"], ["Carl Granderson", "DE", "Questionable", "Hip", "Dec 13"], ["Charlie Smyth", "PK", "Questionable", "Hip", "Dec 13"], ["CJ Donaldson", "RB", "IR", "Knee", "Jan 10"], ["Barion Brown", "WR", "Out", "Knee", "Dec 20"], ["Tyler Shough", "QB", "Out", "Shoulder - AC Joint", "Dec 27"]],
  NYG:[["Charlie Jones", "WR", "Out", "Undisclosed", "Jan 10"], ["Jaxson Dart", "QB", "IR", "Knee - Meniscus", "Jan 17"], ["Tyrone Tracy Jr.", "RB", "IR", "Hamstring", "Dec 13"], ["Colton Hood", "CB", "Questionable", "Concussion", "Dec 13"]],
  NYJ:[["Malachi Moore", "S", "Questionable", "Knee", "Dec 13"], ["Jamien Sherwood", "LB", "Questionable", "Toe", "Dec 13"], ["Blake Freeland", "OL", "Out", "Back", "Dec 20"], ["Anez Cooper", "G", "IR", "Shoulder", "Dec 13"]],
  PHI:[["Tank Bigsby", "RB", "IR", "Abdomen", "Dec 13"], ["Riq Woolen", "CB", "Out", "Quadriceps", "Dec 19"], ["Jeremiah Trotter Jr.", "LB", "Out", "Concussion", "Dec 19"], ["Kelee Ringo", "CB", "Out", "Hamstring", "Dec 19"], ["Jonathan Jones", "CB", "Out", "Ankle", "Dec 19"], ["Dallas Goedert", "TE", "Out", "Shoulder", "Dec 19"], ["Kenny Moore II", "CB", "Questionable", "Foot", "Dec 13"], ["Jalen Hurts", "QB", "IR", "Calf", "Feb 15"]],
  PIT:[["Robert Tonyan", "TE", "Questionable", "Illness", "Dec 14"], ["Rico Dowdle", "RB", "Questionable", "Concussion", "Dec 14"], ["Donte Kent", "CB", "Out", "Knee - ACL", "Dec 14"], ["Jack Sawyer", "LB", "Questionable", "Knee", "Dec 14"], ["Brandin Echols", "CB", "Questionable", "Quadriceps", "Dec 14"], ["DeShon Elliott", "S", "IR", "Knee", "Feb 15"]],
  SF:[["Deebo Samuel Sr.", "WR", "Questionable", "Shoulder", "Dec 13"], ["Mike Evans", "WR", "Questionable", "Achilles", "Dec 13"], ["De'Zhaun Stribling", "WR", "IR", "Ankle", "Dec 27"], ["Upton Stout", "CB", "Questionable", "Shoulder", "Dec 13"], ["C.J. West", "DT", "IR", "Knee - MCL", "Jan 10"], ["Malik Mustapha", "S", "IR", "Forearm", "Jan 10"], ["Dominick Puni", "G", "Questionable", "Knee", "Dec 13"]],
  SEA:[["Nehemiah Pritchett", "CB", "Out", "Hamstring", "Dec 19"], ["Michael Dickson", "P", "Questionable", "Personal", "Dec 13"], ["Abraham Lucas", "OT", "Out", "Ankle", "Dec 19"], ["Jarran Reed", "DT", "Doubtful", "Toe", "Dec 13"], ["Anthony Bradford", "G", "IR", "Knee", "Feb 15"], ["Quenton Nelson", "G", "Questionable", "Knee", "Dec 13"], ["Jadarian Price", "RB", "IR", "Knee - ACL", "Feb 15"]],
  TB:[["Antoine Winfield Jr.", "S", "Out", "Ankle", "Dec 20"], ["Justin Skule", "OT", "Out", "Calf", "Dec 20"], ["Chris Godwin Jr.", "WR", "Questionable", "Shoulder", "Dec 13"], ["Cody Mauch", "G", "Questionable", "Knee", "Dec 13"], ["Kenny Gainwell", "RB", "IR", "Shoulder", "Jan 3"]],
  TEN:[["John Franklin-Myers", "DE", "Questionable", "Back", "Dec 13"], ["Micah Robinson", "CB", "Questionable", "Illness", "Dec 13"], ["Truman Jones", "DE", "Out", "Hamstring", "Dec 20"], ["Dan Moore Jr.", "OT", "Out", "Biceps", "Dec 20"], ["Chandler Zavala", "G", "Questionable", "Hamstring", "Dec 13"], ["Chimere Dike", "WR", "IR", "Shoulder", "Feb 15"], ["Jackson Slater", "G", "IR", "Foot", "Dec 13"]],
  WAS:[["Charles Omenihu", "DE", "Out", "Calf", "Dec 20"], ["Luke McCaffrey", "WR", "Out", "Neck", "Dec 20"], ["Jordan Magee", "LB", "Questionable", "Ankle", "Dec 13"], ["Laremy Tunsil", "OT", "IR", "Triceps", "Jan 16"], ["Antonio Williams", "WR", "Out", "Knee - Meniscus", "Dec 20"]],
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
