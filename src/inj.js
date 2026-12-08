/* ---------- Injuries: ESPN NFL injury report (espn.com/nfl/injuries + ESPN team injury pages) ----------
   Every player ESPN lists, incl. injured reserve / PUP / NFI. Regenerate with tools/injgen.py data/espn_inj.txt "<date>". */
const INJ_ASOF="Tue Dec 8";
const INJ={
  ARI:[["Eku Leota", "LB", "Out", "Ribs", "Dec 20"], ["Max Melton", "CB", "Out", "Foot", "Dec 20"], ["Cody Simon", "LB", "Out", "Shoulder", "Dec 20"], ["Jon Gaines II", "G", "Out", "Ankle", "Dec 20"], ["Carson Beck", "QB", "Out", "Back", "Dec 20"], ["Jeremiyah Love", "RB", "IR", "Ankle", "Dec 20"], ["Bam Knight", "RB", "Out", "Back", "Dec 20"]],
  ATL:[["Jahan Dotson", "WR", "Questionable", "Hamstring", "Dec 13"], ["Billy Bowman Jr.", "CB", "Questionable", "Hamstring", "Dec 13"], ["Michael Penix Jr.", "QB", "Out", "Shoulder", "Dec 20"], ["Beaux Collins", "WR", "Questionable", "Concussion", "Dec 13"], ["Austin Hooper", "TE", "Questionable", "Head", "Dec 13"], ["Sydney Brown", "S", "Questionable", "Calf", "Dec 13"], ["Divine Deablo", "LB", "IR", "Hamstring", "Jan 3"]],
  BAL:[["Nnamdi Madubuike", "DT", "Questionable", "Hamstring", "Dec 13"], ["Jaylinn Hawkins", "S", "Questionable", "Knee", "Dec 13"], ["Olaivavega Ioane", "G", "Questionable", "Hand", "Dec 13"], ["Tyler Loop", "PK", "IR", "Groin", "Dec 13"], ["Lamar Jackson", "QB", "IR", "Thumb", "Dec 27"]],
  BUF:[["T.J. Sanders", "DT", "Questionable", "Shoulder", "Dec 13"], ["Greg Rousseau", "LB", "Questionable", "Knee", "Dec 13"], ["Terrel Bernard", "LB", "Questionable", "Hip", "Dec 13"], ["Joshua Palmer", "WR", "IR", "Hamstring", "Dec 13"]],
  CAR:[["Xavier Legette", "WR", "IR", "Knee", "Jan 3"], ["Jaycee Horn", "CB", "IR", "Quadriceps", "Dec 13"]],
  CHI:[["Kyler Gordon", "CB", "Questionable", "Shoulder", "Dec 13"], ["Josh Blackwell", "CB", "Questionable", "Ankle", "Dec 13"], ["Colston Loveland", "TE", "Out", "Knee", "Dec 19"], ["Caleb Williams", "QB", "Questionable", "Finger", "Dec 13"], ["Hayden Large", "TE", "IR", "Abdomen", "Dec 13"], ["Coby Bryant", "S", "IR", "Knee", "Dec 19"]],
  CIN:[["Demetrius Knight Jr.", "LB", "Questionable", "Knee", "Dec 13"], ["Tee Higgins", "WR", "Questionable", "Hamstring", "Dec 13"]],
  CLE:[["Malachi Corley", "WR", "Questionable", "Quadriceps", "Dec 13"], ["Derek Barnett", "DE", "Questionable", "Hamstring", "Dec 13"], ["Carson Schwesinger", "LB", "Out", "Lower Leg", "Feb 15"], ["Toriano Pride Jr.", "CB", "Questionable", "Concussion", "Dec 13"], ["Deshaun Watson", "QB", "IR", "Knee - ACL", "Feb 15"]],
  DAL:[["KaVontae Turpin", "WR", "Out", "Toe", "Dec 20"], ["Jonathan Mingo", "WR", "Out", "Ankle", "Dec 20"], ["Jake Ferguson", "TE", "Out", "Knee", "Dec 20"], ["Otito Ogbonnia", "DT", "Questionable", "Ankle", "Dec 20"], ["T.J. Bass", "G", "IR", "Knee", "Jan 16"], ["LT Overton", "DT", "IR", "Shoulder", "Jan 10"], ["Malik Davis", "RB", "IR", "Hip", "Feb 15"]],
  DEN:[["Caleb Lohner", "TE", "IR", "Foot", "Dec 13"], ["Sai'vion Jones", "DE", "IR", "Hamstring", "Dec 25"]],
  DET:[["Derrick Moore", "DE", "Questionable", "Ankle", "Dec 13"], ["Ennis Rakestraw Jr.", "CB", "Questionable", "Shoulder", "Dec 13"], ["Penei Sewell", "OT", "Out", "Knee - MCL", "Jan 10"], ["Jahmyr Gibbs", "RB", "Questionable", "Ankle", "Dec 13"], ["Malcolm Rodriguez", "LB", "IR", "Ankle", "Jan 3"], ["Isiah Pacheco", "RB", "IR", "Back", "Dec 13"], ["Jack Campbell", "LB", "IR", "Neck", "Dec 28"]],
  GB:[["Kevin Zeitler", "G", "Questionable", "Back", "Dec 13"], ["Aaron Banks", "G", "Questionable", "Elbow", "Dec 13"], ["Jonathan Ford", "DT", "IR", "Calf", "Dec 13"]],
  HOU:[["Nikko Remigio", "WR", "Questionable", "Concussion", "Dec 13"], ["Jake Hansen", "LB", "Questionable", "Back", "Dec 13"], ["Danielle Hunter", "DE", "Questionable", "Hamstring", "Dec 13"], ["Kayshon Boutte", "WR", "Questionable", "Hip", "Dec 13"], ["Aireontae Ersery", "OT", "Questionable", "Groin", "Dec 13"], ["Jake Hummel", "LB", "IR", "Abdomen", "Jan 4"]],
  IND:[["Jerry Tillery", "DT", "Questionable", "Calf", "Dec 13"], ["Jalen Travis", "OT", "Questionable", "Knee", "Dec 13"], ["Charvarius Ward", "CB", "Questionable", "Knee", "Dec 13"], ["Will Mallory", "TE", "Questionable", "Hamstring", "Dec 13"], ["Seth McGowan", "RB", "Questionable", "Hamstring", "Dec 13"], ["Alec Pierce", "WR", "IR", "Heel", "Jan 3"], ["Arden Key", "DE", "Questionable", "Calf", "Dec 13"], ["Caden Curry", "LB", "IR", "Wrist", "Feb 15"]],
  JAX:[["Brenton Strange", "TE", "Questionable", "Concussion", "Dec 14"], ["Bhayshul Tuten", "RB", "Questionable", "Ankle", "Dec 14"], ["Parker Washington", "WR", "Questionable", "Shoulder", "Dec 14"], ["Kaevon Merriweather", "S", "Questionable", "Foot", "Dec 14"], ["Wyatt Milum", "G", "Questionable", "Concussion", "Dec 14"], ["Matt Dickerson", "DE", "IR", "Undisclosed", "Jan 11"], ["Cole Van Lanen", "OT", "Questionable", "Knee", "Dec 14"], ["Caleb Ransaw", "S", "Questionable", "Concussion", "Dec 14"], ["Jalen McLeod", "LB", "Questionable", "Concussion", "Dec 14"], ["Walker Little", "OT", "IR", "Knee", "Feb 15"]],
  KC:[["Peter Woods", "DT", "Questionable", "Ankle", "Dec 13"], ["Trey Smith", "G", "Questionable", "Ankle", "Dec 13"], ["Jaylon Moore", "OT", "Questionable", "Ankle", "Dec 13"], ["Omarr Norman-Lott", "DT", "Questionable", "Knee", "Dec 13"], ["Joshua Ezeudu", "G", "Questionable", "Foot", "Dec 13"], ["Tyquan Thornton", "WR", "IR", "Ankle", "Jan 17"], ["R Mason Thomas", "DE", "Questionable", "Ankle", "Dec 13"], ["Jalen Royals", "WR", "IR", "Ankle", "Jan 3"]],
  LV:[["Darrell Luter Jr.", "CB", "Questionable", "Knee", "Dec 13"], ["JJ Pegues", "DT", "Questionable", "Elbow", "Dec 13"], ["Adam Butler", "DT", "Questionable", "Concussion", "Dec 13"], ["Tonka Hemingway", "DT", "Questionable", "Upper Body", "Dec 13"], ["Brock Bowers", "TE", "Questionable", "Ankle", "Dec 13"], ["Jackson Powers-Johnson", "G", "IR", "Achilles", "Feb 15"], ["Jermod McCoy", "CB", "Questionable", "Knee", "Dec 13"], ["Ian Thomas", "TE", "Questionable", "Ankle", "Dec 13"], ["Tim Keenan III", "DT", "IR", "Knee", "Jan 3"]],
  LAC:[["Logan Taylor", "G", "Questionable", "Concussion", "Dec 13"], ["Kimani Vidal", "RB", "Doubtful", "Knee - MCL", "Dec 13"], ["Derius Davis", "WR", "Questionable", "Concussion", "Dec 13"], ["Bud Dupree", "LB", "Questionable", "Illness", "Dec 13"], ["Daiyan Henley", "LB", "Questionable", "Knee", "Dec 13"], ["Brenen Thompson", "WR", "IR", "Hamstring", "Jan 3"]],
  LAR:[["Omar Speights", "LB", "Doubtful", "Knee - MCL", "Dec 13"], ["Coleman Shelton", "C", "Questionable", "Hamstring", "Dec 13"], ["Ethan Evans", "P", "Out", "Kneecap", "Jan 10"], ["Kyren Williams", "RB", "Questionable", "Toe", "Dec 13"], ["Myles Garrett", "DE", "Questionable", "Hamstring", "Dec 13"], ["Davante Adams", "WR", "IR", "Hamstring", "Dec 20"], ["Matthew Stafford", "QB", "Questionable", "Shoulder", "Dec 13"]],
  MIA:[["Jared Wayne", "WR", "Questionable", "Quadriceps", "Dec 13"], ["Bradley Pinion", "P", "Questionable", "Groin", "Dec 13"], ["Willie Gay Jr.", "LB", "Questionable", "Neck", "Dec 13"], ["Austin Jackson", "OT", "Questionable", "Elbow", "Dec 13"], ["JuJu Brents", "CB", "Questionable", "Neck", "Dec 13"], ["Rodney McGraw", "DE", "Out", "Ankle", "Dec 20"], ["Seydou Traore", "TE", "Out", "Calf", "Dec 20"], ["Trey Moore", "LB", "IR", "Ankle", "Dec 20"], ["Ollie Gordon II", "RB", "Questionable", "Ankle", "Dec 13"], ["Malik Willis", "QB", "IR", "Groin", "Dec 13"]],
  MIN:[["Isaiah Rodgers", "CB", "Questionable", "Thigh", "Dec 10"], ["Andrew Van Ginkel", "LB", "Questionable", "Shoulder", "Dec 10"], ["Blake Cashman", "LB", "Questionable", "Back", "Dec 10"], ["Myles Price", "WR", "Questionable", "Groin", "Dec 10"], ["Charles Demmings", "CB", "Questionable", "Shoulder", "Dec 10"], ["Joe Huber", "G", "Questionable", "Knee", "Dec 10"], ["Christian Darrisaw", "OT", "Questionable", "Shoulder", "Dec 10"], ["Jordan Addison", "WR", "Questionable", "Thumb", "Dec 10"]],
  NE:[["Carlton Davis III", "CB", "Questionable", "Knee", "Dec 10"], ["Christian Barmore", "DT", "Questionable", "Knee", "Dec 10"], ["Marcus Jones", "CB", "Questionable", "Ankle", "Dec 10"], ["Christian Elliss", "LB", "Questionable", "Foot", "Dec 10"], ["DeMario Douglas", "WR", "Questionable", "Ankle", "Dec 10"], ["Charles Woods", "CB", "Questionable", "Ankle", "Dec 10"], ["Morgan Moses", "OT", "Questionable", "Foot", "Dec 10"], ["Reggie Gilliam", "FB", "Questionable", "Knee", "Dec 10"], ["Drake Maye", "QB", "Out", "Lower Leg", "Dec 27"], ["A.J. Brown", "WR", "IR", "Hamstring", "Dec 27"]],
  NO:[["Quincy Riley", "CB", "Questionable", "Back", "Dec 13"], ["Martin Emerson Jr.", "CB", "Questionable", "Shin", "Dec 13"], ["CJ Donaldson", "RB", "Questionable", "Knee", "Dec 13"], ["Barion Brown", "WR", "Doubtful", "Knee", "Dec 13"], ["Tyler Shough", "QB", "Out", "Shoulder - AC Joint", "Dec 27"]],
  NYG:[["Tavierre Thomas", "S", "Questionable", "Hamstring", "Dec 13"], ["Francis Mauigoa", "OT", "Questionable", "Neck", "Dec 13"], ["Abdul Carter", "LB", "Questionable", "Neck", "Dec 13"], ["Tyrone Tracy Jr.", "RB", "IR", "Hamstring", "Dec 13"], ["Cam Skattebo", "RB", "Questionable", "Calf", "Dec 13"], ["Colton Hood", "CB", "Questionable", "Concussion", "Dec 13"], ["Korie Black", "CB", "IR", "Groin", "Dec 13"], ["Jaxson Dart", "QB", "IR", "Knee - Meniscus", "Jan 17"]],
  NYJ:[["Omar Cooper Jr.", "WR", "Questionable", "Ankle", "Dec 13"], ["Anez Cooper", "G", "IR", "Shoulder", "Dec 13"], ["David Bailey", "LB", "Questionable", "Knee", "Dec 13"], ["David Onyemata", "DT", "IR", "Abdomen", "Dec 13"]],
  PHI:[["Jonathan Jones", "CB", "Questionable", "Ankle", "Dec 13"], ["Marcus Epps", "S", "Questionable", "Foot", "Dec 13"], ["Dallas Goedert", "TE", "Questionable", "Shoulder", "Dec 13"], ["Riq Woolen", "CB", "Questionable", "Undisclosed", "Dec 13"], ["Jalen Hurts", "QB", "IR", "Calf", "Feb 15"], ["Jeremiah Trotter Jr.", "LB", "Questionable", "Concussion", "Dec 13"], ["Tank Bigsby", "RB", "IR", "Abdomen", "Dec 13"]],
  PIT:[["Jack Sawyer", "LB", "Questionable", "Knee", "Dec 14"], ["Brandin Echols", "CB", "Questionable", "Quadriceps", "Dec 14"], ["Rico Dowdle", "RB", "Questionable", "Concussion", "Dec 14"], ["DeShon Elliott", "S", "IR", "Knee", "Feb 15"], ["Derrick Harmon", "DT", "IR", "Foot", "Jan 3"]],
  SF:[["Dominick Puni", "G", "Questionable", "Knee", "Dec 13"], ["C.J. West", "DT", "Out", "Knee", "Dec 27"], ["Malik Mustapha", "S", "Out", "Forearm", "Jan 3"], ["Deebo Samuel Sr.", "WR", "Questionable", "Shoulder", "Dec 13"], ["De'Zhaun Stribling", "WR", "IR", "Ankle", "Dec 27"]],
  SEA:[["Abraham Lucas", "OT", "Questionable", "Ankle", "Dec 13"], ["Jarran Reed", "DT", "Questionable", "Toe", "Dec 13"], ["Jadarian Price", "RB", "Out", "Knee - ACL", "Feb 15"], ["Anthony Bradford", "G", "Out", "Knee", "Feb 15"], ["Drew Lock", "QB", "IR", "Elbow", "Feb 15"], ["Chris Stoll", "LS", "IR", "Neck", "Jan 3"]],
  TB:[["Antoine Winfield Jr.", "S", "Questionable", "Ankle", "Dec 13"], ["Kenny Gainwell", "RB", "IR", "Shoulder", "Jan 3"]],
  TEN:[["Chandler Zavala", "G", "Questionable", "Hamstring", "Dec 13"], ["Alontae Taylor", "CB", "Questionable", "Neck", "Dec 13"], ["Dan Moore Jr.", "OT", "Questionable", "Biceps", "Dec 13"], ["Terrell Burgess", "S", "Questionable", "Knee", "Dec 13"], ["John Franklin-Myers", "DE", "Questionable", "Back", "Dec 13"], ["Truman Jones", "DE", "Questionable", "Hamstring", "Dec 13"], ["Chimere Dike", "WR", "IR", "Shoulder", "Feb 15"], ["Jackson Slater", "G", "IR", "Foot", "Dec 13"]],
  WAS:[["Amik Robertson", "CB", "Questionable", "Ankle", "Dec 13"], ["Luke McCaffrey", "WR", "Questionable", "Neck", "Dec 13"], ["Jayden Daniels", "QB", "Questionable", "Ankle", "Dec 13"], ["Antonio Williams", "WR", "Out", "Knee - Meniscus", "Dec 20"], ["Ale Kaho", "LB", "IR", "Hamstring", "Jan 3"]],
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
