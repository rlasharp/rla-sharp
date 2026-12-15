/* ---------- Injuries: ESPN NFL injury report (espn.com/nfl/injuries + ESPN team injury pages) ----------
   Every player ESPN lists, incl. injured reserve / PUP / NFI. Regenerate with tools/injgen.py data/espn_inj.txt "<date>". */
const INJ_ASOF="Tue Dec 15";
const INJ={
  ARI:[["Cody Simon", "LB", "Questionable", "Shoulder", "Dec 20"], ["Bam Knight", "RB", "Questionable", "Back", "Dec 20"], ["Eku Leota", "LB", "Questionable", "Ribs", "Dec 20"], ["Max Melton", "CB", "Questionable", "Foot", "Dec 20"], ["Jon Gaines II", "G", "Questionable", "Ankle", "Dec 20"], ["Carson Beck", "QB", "Questionable", "Back", "Dec 20"], ["Jeremiyah Love", "RB", "IR", "Ankle", "Dec 20"]],
  ATL:[["Cameron Williams", "OL", "Questionable", "Illness", "Dec 20"], ["LaCale London", "DE", "Questionable", "Hip", "Dec 20"], ["Beaux Collins", "WR", "Questionable", "Concussion", "Dec 20"], ["Billy Bowman Jr.", "CB", "Questionable", "Hamstring", "Dec 20"], ["Michael Penix Jr.", "QB", "IR", "Shoulder - AC Joint", "Jan 10"], ["Brian Robinson Jr.", "RB", "IR", "Hamstring", "Dec 20"]],
  BAL:[["Olaivavega Ioane", "G", "Questionable", "Hand", "Dec 20"], ["Trey Hendrickson", "LB", "Questionable", "Elbow", "Dec 20"], ["Rashod Bateman", "WR", "Questionable", "Illness", "Dec 20"], ["Nate Wiggins", "CB", "Questionable", "Concussion", "Dec 20"], ["Keyon Martin", "CB", "Questionable", "Concussion", "Dec 20"], ["Chuma Edoga", "OT", "Questionable", "Knee", "Dec 20"], ["Devontez Walker", "WR", "Questionable", "Knee", "Dec 20"], ["Tyler Loop", "PK", "IR", "Groin", "Dec 20"], ["Lamar Jackson", "QB", "IR", "Thumb", "Dec 27"], ["Bilhal Kone", "CB", "IR", "Quadriceps", "Dec 20"]],
  BUF:[["Greg Rousseau", "LB", "Questionable", "Knee", "Dec 19"], ["Dee Alford", "CB", "Out", "Forearm", "Feb 15"], ["Joshua Palmer", "WR", "IR", "Hamstring", "Dec 19"]],
  CAR:[["Darren Waller", "TE", "Questionable", "Knee", "Dec 20"], ["Patrick Jones II", "LB", "Questionable", "Ankle", "Dec 20"], ["Devin Lloyd", "LB", "Out", "Groin", "Dec 27"], ["Jaycee Horn", "CB", "IR", "Quadriceps", "Dec 20"], ["Ikem Ekwonu", "OT", "Out", "Knee", "Dec 20"]],
  CHI:[["D'Andre Swift", "RB", "Questionable", "Knee", "Dec 19"], ["Cam Lewis", "CB", "Doubtful", "Ankle", "Dec 19"], ["Stephen Carlson", "TE", "Out", "Knee - ACL", "Feb 15"], ["Colston Loveland", "TE", "Out", "Knee - MCL", "Dec 25"], ["Devin Bush", "LB", "Out", "Knee - ACL", "Feb 15"], ["Austin Booker", "DE", "Questionable", "Oblique", "Dec 19"], ["Hayden Large", "TE", "IR", "Abdomen", "Dec 19"], ["Josh Blackwell", "CB", "IR", "Ankle", "Jan 10"]],
  CIN:[],
  CLE:[["Quinshon Judkins", "RB", "Questionable", "Concussion", "Dec 20"], ["Denzel Boston", "WR", "Questionable", "Concussion", "Dec 20"]],
  DAL:[["KaVontae Turpin", "WR", "Questionable", "Toe", "Dec 20"], ["Jonathan Mingo", "WR", "Questionable", "Ankle", "Dec 20"], ["Jake Ferguson", "TE", "Questionable", "Knee - MCL", "Dec 20"], ["Otito Ogbonnia", "DT", "Questionable", "Ankle", "Dec 20"], ["Javonte Williams", "RB", "Questionable", "Ankle", "Dec 20"], ["CeeDee Lamb", "WR", "Questionable", "Ankle", "Dec 20"], ["T.J. Bass", "G", "IR", "Knee", "Jan 16"], ["LT Overton", "DT", "IR", "Shoulder", "Jan 10"]],
  DEN:[["Taylor Rapp", "S", "Questionable", "Personal", "Dec 20"], ["Jonathon Cooper", "LB", "Questionable", "Ankle", "Dec 20"], ["Caleb Lohner", "TE", "IR", "Foot", "Feb 15"]],
  DET:[["Ennis Rakestraw Jr.", "CB", "Questionable", "Shoulder", "Dec 20"], ["Tyler Lacy", "DT", "Questionable", "Shoulder", "Dec 20"], ["Seth McLaughlin", "C", "Questionable", "Back", "Dec 20"], ["DeAndre Carter", "WR", "Questionable", "Abdomen", "Dec 20"], ["Jahmyr Gibbs", "RB", "Questionable", "Ankle", "Dec 20"], ["Devin Cochran", "OT", "Questionable", "Undisclosed", "Dec 28"], ["Blake Miller", "OT", "Out", "Knee", "Jan 23"], ["Sione Vaki", "RB", "Questionable", "Concussion", "Dec 20"], ["Joe Bachie", "LB", "IR", "Knee", "Jan 10"], ["Penei Sewell", "OT", "IR", "Knee - MCL", "Jan 10"]],
  GB:[["Skyy Moore", "WR", "Questionable", "Ribs", "Dec 20"], ["Aaron Banks", "G", "Questionable", "Elbow", "Dec 20"], ["Karl Brooks", "DT", "Doubtful", "Knee", "Dec 20"], ["Josh Whyle", "TE", "IR", "Concussion", "Feb 15"], ["Tucker Kraft", "TE", "Out", "Knee - MCL", "Feb 15"], ["Brandon Cisse", "CB", "Doubtful", "Ankle", "Dec 20"], ["Collin Oliver", "DE", "IR", "Calf", "Dec 20"]],
  HOU:[["Trent Brown", "OT", "Questionable", "Finger", "Dec 20"], ["Aireontae Ersery", "OT", "Questionable", "Groin", "Dec 20"], ["Jake Hansen", "LB", "Questionable", "Back", "Dec 20"], ["Kayshon Boutte", "WR", "Questionable", "Hip", "Dec 20"], ["Blake Fisher", "OT", "Questionable", "Hamstring", "Dec 20"], ["Ed Ingram", "G", "Questionable", "Ankle", "Dec 20"], ["Marlin Klein", "TE", "Questionable", "Concussion", "Dec 20"], ["David Montgomery", "RB", "IR", "Foot", "Feb 15"]],
  IND:[["Arden Key", "DE", "Questionable", "Ankle", "Dec 20"], ["Will Mallory", "TE", "Questionable", "Hamstring", "Dec 20"], ["Seth McGowan", "RB", "Questionable", "Hamstring", "Dec 20"], ["Sauce Gardner", "CB", "Out", "Neck", "Feb 15"], ["Ashton Dulin", "WR", "Questionable", "Toe", "Dec 20"], ["Micheal Clemons", "DE", "IR", "Toe", "Dec 20"], ["Alec Pierce", "WR", "IR", "Heel", "Jan 3"]],
  JAX:[["Parker Washington", "WR", "Questionable", "Shoulder - AC Joint", "Dec 20"], ["Trevor Lawrence", "QB", "Questionable", "Concussion", "Dec 20"], ["Matt Dickerson", "DE", "IR", "Neck", "Jan 11"]],
  KC:[["Omarr Norman-Lott", "DT", "Questionable", "Knee", "Dec 21"], ["Patrick Mahomes", "QB", "Questionable", "Hamstring", "Dec 21"], ["L'Jarius Sneed", "CB", "IR", "Knee", "Dec 21"], ["Tyquan Thornton", "WR", "IR", "Ankle", "Jan 17"]],
  LV:[["JJ Pegues", "DT", "Questionable", "Elbow", "Dec 20"], ["Darrell Luter Jr.", "CB", "Questionable", "Hamstring", "Dec 20"], ["Spencer Burford", "G", "Questionable", "Concussion", "Dec 20"], ["Jack Bech", "WR", "Questionable", "Concussion", "Dec 20"]],
  LAC:[["Kimani Vidal", "RB", "Doubtful", "Knee - MCL", "Dec 17"], ["Tre' Harris", "WR", "Questionable", "Back", "Dec 17"], ["Daiyan Henley", "LB", "Questionable", "Knee", "Dec 17"], ["Denzel Perryman", "LB", "IR", "Undisclosed", "Feb 15"], ["Derwin James Jr.", "S", "IR", "Hamstring", "Dec 17"], ["David Njoku", "TE", "Questionable", "Shoulder", "Dec 17"], ["Travis Burke", "OT", "Questionable", "Shoulder", "Dec 17"], ["Brenen Thompson", "WR", "IR", "Hamstring", "Jan 3"]],
  LAR:[["Omar Speights", "LB", "Doubtful", "Knee - MCL", "Dec 20"], ["Josh Wallace", "CB", "Questionable", "Hamstring", "Dec 20"], ["Warren McClendon Jr.", "OT", "Out", "Triceps", "Feb 15"], ["Puka Nacua", "WR", "IR", "Knee - MCL", "Feb 15"], ["Davante Adams", "WR", "IR", "Hamstring", "Dec 20"], ["Ethan Evans", "P", "IR", "Kneecap", "Jan 10"]],
  MIA:[["Jared Wayne", "WR", "Questionable", "Quadriceps", "Dec 20"], ["Austin Jackson", "OT", "Questionable", "Elbow", "Dec 20"], ["Ollie Gordon II", "RB", "Doubtful", "Ankle", "Dec 20"], ["Chukwuebuka Godrick", "OT", "IR", "Elbow", "Feb 15"], ["Chris Johnson", "CB", "IR", "Shoulder", "Feb 15"], ["Will Kacmarek", "TE", "Questionable", "Ankle", "Dec 20"], ["Malik Willis", "QB", "IR", "Groin", "Dec 20"], ["Caleb Douglas", "WR", "Questionable", "Quadriceps", "Dec 20"], ["Jaylin Simpson", "S", "Questionable", "Illness", "Dec 20"]],
  MIN:[["Myles Price", "WR", "Questionable", "Groin", "Dec 20"], ["Isaiah Rodgers", "CB", "Questionable", "Thigh", "Dec 20"], ["Andrew Van Ginkel", "LB", "Out", "Shoulder", "Feb 15"], ["Josh Oliver", "TE", "IR", "Biceps", "Jan 17"], ["Gavin Bartholomew", "TE", "Out", "Knee - MCL", "Dec 26"]],
  NE:[["Caleb Lomu", "OT", "Doubtful", "Knee", "Dec 21"], ["Drake Maye", "QB", "Out", "Lower Leg", "Jan 3"], ["Tommy DeVito", "QB", "Questionable", "Ribs", "Dec 21"], ["Marcus Jones", "CB", "Questionable", "Chest", "Dec 21"]],
  NO:[["Jalen Moreno-Cropper", "WR", "Questionable", "Concussion", "Dec 20"], ["Martin Emerson Jr.", "CB", "Questionable", "Shin", "Dec 20"], ["Barion Brown", "WR", "Out", "Knee", "Dec 27"], ["Tyler Shough", "QB", "Out", "Shoulder - AC Joint", "Dec 27"], ["Pete Werner", "LB", "Questionable", "Hamstring", "Dec 20"], ["CJ Donaldson", "RB", "IR", "Knee", "Jan 10"]],
  NYG:[["Bryan Hudson", "C", "Questionable", "Foot", "Dec 20"], ["Jevon Holland", "S", "Questionable", "Shoulder - AC Joint", "Dec 20"], ["Darnell Mooney", "WR", "Questionable", "Knee", "Dec 20"], ["Chauncey Golston", "DE", "IR", "Neck", "Feb 15"], ["Jaxson Dart", "QB", "IR", "Knee - Meniscus", "Feb 15"]],
  NYJ:[["Blake Freeland", "OL", "Questionable", "Back", "Dec 20"], ["Anez Cooper", "G", "IR", "Shoulder", "Dec 20"]],
  PHI:[["Riq Woolen", "CB", "Questionable", "Quadriceps", "Dec 19"], ["Kelee Ringo", "CB", "Questionable", "Hamstring", "Dec 19"], ["Jeremiah Trotter Jr.", "LB", "Questionable", "Concussion", "Dec 19"], ["Jonathan Jones", "CB", "Questionable", "Ankle", "Dec 19"], ["Dallas Goedert", "TE", "Doubtful", "Shoulder", "Dec 19"], ["Jalyx Hunt", "LB", "Questionable", "Hand", "Dec 19"], ["Michael Carter II", "CB", "Questionable", "Ribs", "Dec 19"]],
  PIT:[["Jack Sawyer", "LB", "Questionable", "Knee", "Dec 20"], ["Brandin Echols", "CB", "Questionable", "Quadriceps", "Dec 20"], ["Sean Murphy-Bunting", "CB", "Questionable", "Quadriceps", "Dec 20"], ["Travis Homer", "RB", "Questionable", "Ankle", "Dec 20"], ["Donte Kent", "CB", "Out", "Knee - ACL", "Dec 20"], ["Mason McCormick", "G", "IR", "Ankle", "Jan 3"]],
  SF:[["Deommodore Lenoir", "CB", "Questionable", "Knee - MCL", "Dec 17"], ["Dre Greenlaw", "LB", "Questionable", "Neck", "Dec 17"], ["Mac Jones", "QB", "Questionable", "Ankle", "Dec 17"], ["Dominick Puni", "G", "Questionable", "Knee", "Dec 17"], ["Upton Stout", "CB", "Questionable", "Shoulder", "Dec 17"], ["Garret Wallow", "LB", "Questionable", "Ankle", "Dec 17"], ["Siran Neal", "S", "Questionable", "Knee", "Dec 17"], ["Luke Gifford", "LB", "Questionable", "Neck", "Dec 17"], ["Deebo Samuel Sr.", "WR", "Questionable", "Shoulder", "Dec 17"], ["Mike Evans", "WR", "Questionable", "Achilles", "Dec 17"], ["De'Zhaun Stribling", "WR", "IR", "Ankle", "Dec 27"]],
  SEA:[["Nehemiah Pritchett", "CB", "Questionable", "Hamstring", "Dec 19"], ["Jarran Reed", "DT", "Questionable", "Toe", "Dec 19"], ["Abraham Lucas", "OT", "Questionable", "Ankle", "Dec 19"], ["Ty Okada", "S", "Doubtful", "Knee", "Dec 19"], ["Irv Charles", "WR", "Questionable", "Concussion", "Dec 19"], ["Anthony Bradford", "G", "IR", "Knee", "Feb 15"], ["Jadarian Price", "RB", "IR", "Knee - ACL", "Feb 15"]],
  TB:[["Antoine Winfield Jr.", "S", "Questionable", "Ankle", "Dec 20"], ["Justin Skule", "OT", "Questionable", "Calf", "Dec 20"], ["Chris Godwin Jr.", "WR", "Questionable", "Shoulder", "Dec 20"], ["Alex Anzalone", "LB", "Questionable", "Undisclosed", "Dec 20"], ["Kenny Gainwell", "RB", "IR", "Shoulder", "Jan 3"]],
  TEN:[["Truman Jones", "DE", "Questionable", "Hamstring", "Dec 20"], ["Dorian Mausi", "LB", "Questionable", "Illness", "Dec 20"], ["Dan Moore Jr.", "OT", "Questionable", "Biceps", "Dec 20"], ["Tony Adams", "S", "Questionable", "Hand", "Dec 20"], ["JC Latham", "OT", "Questionable", "Shoulder - AC Joint", "Dec 20"], ["Jackson Slater", "G", "IR", "Foot", "Dec 20"]],
  WAS:[["Antonio Williams", "WR", "Questionable", "Knee - Meniscus", "Dec 20"], ["Charles Omenihu", "DE", "Questionable", "Calf", "Dec 20"], ["Sam Cosmi", "G", "Questionable", "Ankle", "Dec 20"], ["Dyami Brown", "WR", "Out", "Knee", "Dec 26"], ["Luke McCaffrey", "WR", "IR", "Neck", "Jan 10"]],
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
