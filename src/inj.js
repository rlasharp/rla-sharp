/* ---------- Injuries: ESPN NFL injury report (espn.com/nfl/injuries + ESPN team injury pages) ----------
   Every player ESPN lists, incl. injured reserve / PUP / NFI. Regenerate with tools/injgen.py data/espn_inj.txt "<date>". */
const INJ_ASOF="Mon Dec 21";
const INJ={
  ARI:[["Kedon Slovis", "QB", "Questionable", "Abdomen", "Dec 27"], ["Jeremiyah Love", "RB", "IR", "Ankle", "Dec 27"], ["Hjalte Froholdt", "C", "Out", "Knee", "Jan 10"], ["Isaac Seumalo", "G", "Questionable", "Shoulder", "Dec 27"], ["Karson Sharar", "LB", "Questionable", "Concussion", "Dec 27"], ["L.J. Collier", "DE", "Out", "Knee", "Feb 15"], ["Jayden Williams", "OT", "Out", "Knee", "Feb 15"], ["Wydett Williams Jr.", "S", "Out", "Knee", "Dec 27"], ["Teagan Quitoriano", "TE", "Out", "Hamstring", "Dec 27"]],
  ATL:[["Drake London", "WR", "Questionable", "Concussion", "Dec 27"], ["Bijan Robinson", "RB", "Questionable", "Knee", "Dec 27"], ["Billy Bowman Jr.", "CB", "Out", "Hamstring", "Dec 27"]],
  BAL:[["Trey Hendrickson", "LB", "IR", "Elbow", "Feb 15"], ["Devontez Walker", "WR", "IR", "Knee", "Feb 15"], ["Nate Wiggins", "CB", "Out", "Concussion", "Dec 27"], ["Keyon Martin", "CB", "Out", "Concussion", "Dec 27"], ["Roger Rosengarten", "OT", "Questionable", "Concussion", "Dec 27"], ["Bilhal Kone", "CB", "IR", "Quadriceps", "Dec 27"]],
  BUF:[["Greg Rousseau", "LB", "Out", "Knee", "Dec 25"], ["Keleki Latu", "TE", "Out", "Thumb", "Dec 25"], ["Landon Jackson", "DE", "Questionable", "Concussion", "Dec 25"], ["Joshua Palmer", "WR", "IR", "Hamstring", "Dec 25"], ["Dee Alford", "CB", "IR", "Forearm", "Feb 15"]],
  CAR:[["Jaycee Horn", "CB", "IR", "Quadriceps", "Dec 27"], ["Darren Waller", "TE", "Out", "Knee", "Dec 27"], ["Devin Lloyd", "LB", "Out", "Groin", "Dec 27"], ["Patrick Jones II", "LB", "Out", "Ankle", "Dec 27"], ["Ikem Ekwonu", "OT", "Out", "Knee", "Dec 27"], ["Feleipe Franks", "TE", "IR", "Wrist", "Jan 16"], ["Xavier Legette", "WR", "IR", "Knee", "Jan 16"]],
  CHI:[["Kyler Gordon", "CB", "Doubtful", "Hamstring", "Dec 25"], ["Clark Phillips III", "CB", "Out", "Knee", "Dec 25"], ["Cam Lewis", "CB", "Out", "Ankle", "Dec 25"], ["Colston Loveland", "TE", "Out", "Knee - MCL", "Dec 25"], ["Austin Booker", "DE", "Out", "Oblique", "Dec 25"], ["Elijah Hicks", "S", "Doubtful", "Toe", "Dec 25"], ["Dillon Thieneman", "S", "Questionable", "Concussion", "Dec 25"], ["Ozzy Trapilo", "OT", "IR", "Foot", "Feb 15"], ["Coby Bryant", "S", "IR", "Knee", "Dec 25"], ["Cole Kmet", "TE", "IR", "Knee", "Feb 15"], ["Stephen Carlson", "TE", "IR", "Knee - ACL", "Feb 15"]],
  CIN:[["Chase Brown", "RB", "Questionable", "Ankle", "Dec 26"], ["Jordan Battle", "S", "Questionable", "Neck", "Dec 26"], ["Swayze Bozeman", "LB", "Questionable", "Neck", "Dec 26"], ["Oren Burks", "LB", "IR", "Groin", "Dec 26"]],
  CLE:[["Tyson Campbell", "CB", "Questionable", "Knee", "Dec 27"], ["Quincy Williams", "LB", "Questionable", "Concussion", "Dec 27"], ["Quinshon Judkins", "RB", "Out", "Concussion", "Dec 27"], ["Mike Hall Jr.", "DT", "Out", "Concussion", "Dec 27"], ["Tytus Howard", "OT", "Questionable", "Knee", "Dec 27"]],
  DAL:[["Shavon Revel Jr.", "CB", "Questionable", "Finger", "Dec 27"], ["Cobie Durant", "CB", "Questionable", "Concussion", "Dec 27"], ["Jake Ferguson", "TE", "Out", "Knee - MCL", "Dec 27"], ["T.J. Bass", "G", "IR", "Knee", "Jan 16"]],
  DEN:[["Jonathon Cooper", "LB", "Out", "Ankle", "Dec 25"], ["Alex Singleton", "LB", "Questionable", "Ankle", "Dec 25"], ["Mike McGlinchey", "OT", "Questionable", "Ankle", "Dec 25"], ["Caleb Lohner", "TE", "IR", "Foot", "Feb 15"]],
  DET:[["Amon-Ra St. Brown", "WR", "Questionable", "Ribs", "Dec 28"], ["Sione Vaki", "RB", "Out", "Concussion", "Dec 28"], ["Isiah Pacheco", "RB", "Out", "Ankle", "Dec 28"], ["Tyler Lacy", "DT", "Out", "Shoulder", "Dec 28"], ["Blake Miller", "OT", "Out", "Knee", "Jan 16"], ["DeAndre Carter", "WR", "Out", "Abdomen", "Dec 28"], ["Devin Cochran", "OT", "Out", "Knee - Meniscus", "Feb 15"], ["Christian Izien", "S", "Questionable", "Quadriceps", "Dec 28"], ["Ennis Rakestraw Jr.", "CB", "Out", "Shoulder", "Dec 28"], ["Giovanni Manu", "OT", "Out", "Knee", "Dec 28"], ["Thomas Harper", "S", "IR", "Ankle", "Dec 28"], ["Joe Bachie", "LB", "IR", "Knee", "Jan 10"], ["Penei Sewell", "OT", "IR", "Knee - MCL", "Jan 10"]],
  GB:[["Brandon Cisse", "CB", "Out", "Ankle", "Dec 25"], ["Josh Jacobs", "RB", "Questionable", "Illness", "Dec 25"], ["Aaron Banks", "G", "Out", "Elbow", "Dec 25"], ["Karl Brooks", "DT", "IR", "Knee", "Jan 16"], ["Collin Oliver", "DE", "IR", "Calf", "Dec 25"], ["Warren Brinson", "DT", "IR", "Groin", "Dec 25"], ["Tucker Kraft", "TE", "IR", "Knee - MCL", "Feb 15"], ["Josh Whyle", "TE", "IR", "Concussion", "Feb 15"]],
  HOU:[["Dominique Robinson", "DE", "IR", "Knee", "Jan 16"], ["Marlin Klein", "TE", "Out", "Concussion", "Dec 24"], ["Ed Ingram", "G", "Out", "Ankle", "Dec 24"], ["Henry To'oTo'o", "LB", "Questionable", "Shoulder", "Dec 24"], ["Logan Hall", "DE", "Out", "Knee", "Dec 24"], ["Jake Hansen", "LB", "Out", "Back", "Dec 24"], ["Blake Fisher", "OT", "IR", "Hamstring", "Jan 17"]],
  IND:[["Grover Stewart", "DT", "Doubtful", "Calf", "Dec 26"], ["CJ Allen", "LB", "Doubtful", "Hamstring", "Dec 26"], ["Arden Key", "DE", "Out", "Ankle", "Dec 26"], ["Drew Ogletree", "TE", "Out", "Knee", "Dec 26"], ["Justin Walley", "CB", "Questionable", "Concussion", "Dec 26"], ["Will Mallory", "TE", "IR", "Hamstring", "Feb 15"], ["Sauce Gardner", "CB", "IR", "Neck", "Feb 15"], ["Alec Pierce", "WR", "IR", "Heel", "Jan 3"]],
  JAX:[["Trevor Lawrence", "QB", "Out", "Concussion", "Dec 27"], ["Jalen McLeod", "LB", "Out", "Concussion", "Dec 27"], ["Kaevon Merriweather", "S", "Out", "Foot", "Dec 27"], ["Cole Van Lanen", "OT", "Out", "Ankle", "Jan 16"], ["Daniel Faalele", "G", "Questionable", "Ankle", "Dec 27"], ["LeQuint Allen Jr.", "RB", "Questionable", "Shoulder", "Dec 27"]],
  KC:[["Diego Pounds", "OT", "Out", "Coach's Decision", "Dec 27"], ["Jaylon Moore", "OT", "Out", "Ankle", "Dec 27"], ["Omarr Norman-Lott", "DT", "Out", "Knee", "Dec 27"], ["Garrett Nussmeier", "QB", "Out", "Coach's Decision", "Dec 27"], ["Harrison Butker", "PK", "Out", "Coach's Decision", "Dec 27"], ["Bryson Eason", "DT", "Out", "Illness", "Dec 27"], ["Melvin Smith Jr.", "CB", "IR", "Hand", "Jan 16"]],
  LV:[["Maxx Crosby", "DE", "Questionable", "Shoulder", "Dec 27"], ["Darrell Luter Jr.", "CB", "Out", "Hamstring", "Dec 27"], ["JJ Pegues", "DT", "Out", "Elbow", "Dec 27"], ["Jack Bech", "WR", "Out", "Concussion", "Dec 27"], ["Bryce Cabeldue", "G", "Questionable", "Undisclosed", "Dec 27"], ["Trey Zuhn III", "C", "Questionable", "Illness", "Dec 27"]],
  LAC:[["Tre' Harris", "WR", "Out", "Back", "Dec 27"], ["Daiyan Henley", "LB", "Out", "Knee", "Dec 27"], ["Kimani Vidal", "RB", "Out", "Knee - MCL", "Dec 27"], ["Donte Jackson", "CB", "Questionable", "Hamstring", "Dec 27"], ["RJ Mickens", "S", "Questionable", "Lower Leg", "Dec 27"]],
  LAR:[["Omar Speights", "LB", "Out", "Knee - MCL", "Dec 25"], ["Josh Wallace", "CB", "Out", "Hamstring", "Dec 25"], ["Davante Adams", "WR", "IR", "Hamstring", "Dec 25"], ["Warren McClendon Jr.", "OT", "IR", "Triceps", "Feb 15"], ["Puka Nacua", "WR", "IR", "Knee - MCL", "Feb 15"]],
  MIA:[["Jalen Reagor", "WR", "Questionable", "Groin", "Dec 27"], ["Dante Trader Jr.", "S", "Out", "Groin", "Dec 27"], ["Ollie Gordon II", "RB", "Out", "Ankle", "Dec 27"], ["Jaylen Wright", "RB", "Questionable", "Shoulder", "Dec 27"], ["Jonah Savaiinaea", "G", "Questionable", "Ankle", "Dec 27"], ["Trey Moore", "LB", "IR", "Ankle", "Dec 27"]],
  MIN:[["Kyle Van Noy", "LB", "Doubtful", "Hamstring", "Dec 26"], ["James Pierre", "CB", "Questionable", "Concussion", "Dec 26"], ["Carson Wentz", "QB", "Out", "Back", "Dec 26"], ["Gavin Bartholomew", "TE", "IR", "Knee - MCL", "Jan 16"], ["Andrew Van Ginkel", "LB", "IR", "Shoulder", "Feb 15"]],
  NE:[["Karon Prunty", "CB", "Out", "Coach's Decision", "Dec 27"], ["Drake Maye", "QB", "Out", "Lower Leg", "Jan 3"], ["Channing Canada", "CB", "Out", "Coach's Decision", "Dec 27"], ["Dametrious Crownover", "OT", "Out", "Coach's Decision", "Dec 27"], ["Caleb Lomu", "OT", "IR", "Knee", "Jan 16"], ["TreVeyon Henderson", "RB", "IR", "Illness", "Dec 27"], ["A.J. Brown", "WR", "IR", "Hamstring", "Jan 16"], ["Harold Landry III", "LB", "Out", "Knee", "Dec 27"]],
  NO:[["Tyler Shough", "QB", "Out", "Shoulder - AC Joint", "Jan 3"], ["Pete Werner", "LB", "Out", "Hamstring", "Dec 27"], ["Barion Brown", "WR", "Out", "Knee", "Dec 27"], ["Martin Emerson Jr.", "CB", "Out", "Shin", "Dec 27"], ["Kaden Elliss", "LB", "Questionable", "Knee", "Dec 27"]],
  NYG:[["Francis Mauigoa", "OT", "Out", "Shoulder", "Dec 28"], ["Darnell Mooney", "WR", "Out", "Knee", "Dec 28"], ["Jon Runyan", "G", "Questionable", "Ankle", "Dec 28"], ["Deonte Banks", "CB", "Questionable", "Concussion", "Dec 28"], ["Korie Black", "CB", "IR", "Groin", "Dec 28"], ["Bryan Hudson", "C", "IR", "Ankle", "Feb 15"], ["Chauncey Golston", "DE", "IR", "Neck", "Feb 15"]],
  NYJ:[["Dylan Parham", "G", "Questionable", "Knee", "Dec 27"], ["Tyler Baron", "DE", "Out", "Knee", "Dec 27"], ["Blake Freeland", "OT", "IR", "Back", "Jan 17"]],
  PHI:[["Joe Milton III", "QB", "Doubtful", "Ankle", "Dec 24"], ["Riq Woolen", "CB", "Out", "Quadriceps", "Dec 24"], ["Kelee Ringo", "CB", "Out", "Hamstring", "Dec 24"], ["Dallas Goedert", "TE", "Out", "Shoulder", "Dec 24"], ["Darius Cooper", "WR", "Out", "Knee", "Dec 24"], ["Saquon Barkley", "RB", "Questionable", "Shoulder", "Dec 24"], ["Will Shipley", "RB", "Questionable", "Oblique", "Dec 24"], ["Nolan Smith Jr.", "LB", "Questionable", "Elbow", "Dec 24"]],
  PIT:[["Mason Rudolph", "QB", "Out", "Hamstring", "Jan 10"], ["Keeanu Benton", "DT", "Questionable", "Lower Leg", "Dec 27"], ["Jack Sawyer", "LB", "Out", "Knee", "Dec 27"], ["Sean Murphy-Bunting", "CB", "Out", "Quadriceps", "Dec 27"], ["Chris Boswell", "PK", "Out", "Back", "Dec 27"], ["Donte Kent", "CB", "Out", "Knee - ACL", "Dec 27"], ["Mason McCormick", "G", "IR", "Ankle", "Jan 3"], ["Travis Homer", "RB", "IR", "Ankle", "Jan 16"]],
  SF:[["Deommodore Lenoir", "CB", "Out", "Knee - MCL", "Dec 27"], ["Deebo Samuel Sr.", "WR", "Questionable", "Shoulder", "Dec 27"], ["Mike Evans", "WR", "Questionable", "Achilles", "Dec 27"], ["De'Zhaun Stribling", "WR", "IR", "Ankle", "Dec 27"]],
  SEA:[["Ty Okada", "S", "Out", "Knee", "Dec 25"], ["Nehemiah Pritchett", "CB", "Out", "Hamstring", "Dec 25"], ["DeMarcus Lawrence", "LB", "Out", "Shoulder", "Dec 25"], ["Tyrice Knight", "LB", "Questionable", "Ankle", "Dec 25"], ["Josh Jobe", "CB", "Questionable", "Knee - MCL", "Dec 25"], ["Zach Charbonnet", "RB", "Questionable", "Concussion", "Dec 25"]],
  TB:[["Tristan Wirfs", "OT", "Questionable", "Knee", "Dec 27"], ["Kameron Johnson", "WR", "Out", "Ankle", "Feb 15"], ["Bucky Irving", "RB", "Out", "Personal", "Dec 27"], ["Antoine Winfield Jr.", "S", "Out", "Ankle", "Dec 27"], ["Justin Skule", "OT", "Out", "Calf", "Dec 27"]],
  TEN:[["Truman Jones", "DE", "Out", "Hamstring", "Dec 27"], ["Carnell Tate", "WR", "Questionable", "Ankle", "Dec 27"], ["John Franklin-Myers", "DE", "Questionable", "Concussion", "Dec 27"], ["Tommy Townsend", "P", "IR", "Knee", "Dec 27"], ["Jackson Slater", "G", "IR", "Foot", "Dec 27"], ["James Williams Sr.", "LB", "IR", "Groin", "Dec 27"]],
  WAS:[["Drew Stevens", "PK", "IR", "Hamstring", "Feb 15"], ["Treylon Burks", "WR", "Doubtful", "Quadriceps", "Dec 26"], ["Quan Martin", "S", "Doubtful", "Groin", "Dec 26"], ["Charles Omenihu", "DE", "Out", "Calf", "Dec 26"], ["Dyami Brown", "WR", "IR", "Knee", "Jan 16"]],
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
