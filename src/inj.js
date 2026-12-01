/* ---------- Injuries: ESPN NFL injury report (espn.com/nfl/injuries + ESPN team injury pages) ----------
   Every player ESPN lists, incl. injured reserve / PUP / NFI. Regenerate with tools/injgen.py data/espn_inj.txt "<date>". */
const INJ_ASOF="Tue Dec 1";
const INJ={
  ARI:[["Jon Gaines II", "G", "Questionable", "Ankle", "Dec 6"], ["Cody Simon", "LB", "Out", "Shoulder", "Dec 20"], ["Zaven Collins", "LB", "Questionable", "Groin", "Dec 6"], ["Harrison Wallace III", "WR", "Questionable", "Quadriceps", "Dec 6"], ["Bam Knight", "RB", "Doubtful", "Back", "Dec 6"], ["Jeremiyah Love", "RB", "IR", "Ankle", "Dec 6"], ["Carson Beck", "QB", "Questionable", "Back", "Dec 6"], ["Zachary Carter", "DT", "IR", "Knee", "Dec 6"]],
  ATL:[["Jahan Dotson", "WR", "Questionable", "Hamstring", "Dec 6"], ["DeMarcco Hellams", "S", "Questionable", "Foot", "Dec 6"], ["Matthew Bergeron", "G", "Questionable", "Back", "Dec 6"], ["Billy Bowman Jr.", "CB", "Questionable", "Hamstring", "Dec 6"], ["Zachariah Branch", "WR", "Questionable", "Hamstring", "Dec 6"], ["Delarrin Turner-Yell", "S", "IR", "Wrist", "Jan 3"], ["Mike Ford Jr.", "CB", "Questionable", "Ribs", "Dec 6"]],
  BAL:[["Nnamdi Madubuike", "DT", "Out", "Hamstring", "Dec 13"], ["Olaivavega Ioane", "G", "Out", "Hand", "Dec 13"], ["Jaylinn Hawkins", "S", "Out", "Knee", "Dec 13"], ["Tyler Loop", "PK", "IR", "Groin", "Dec 13"], ["Lamar Jackson", "QB", "IR", "Thumb", "Dec 27"]],
  BUF:[["Christian Benford", "CB", "Questionable", "Groin", "Dec 6"]],
  CAR:[["Bobby Okereke", "LB", "Questionable", "Foot", "Dec 6"], ["Patrick Jones II", "LB", "Questionable", "Ankle", "Dec 6"], ["Jonathon Brooks", "RB", "IR", "Groin", "Dec 6"], ["Brady Christensen", "G", "IR", "Hamstring", "Feb 15"]],
  CHI:[["Roschon Johnson", "RB", "Questionable", "Ankle", "Dec 6"], ["Kyler Gordon", "CB", "Questionable", "Shoulder", "Dec 6"], ["Elijah Hicks", "S", "Questionable", "Concussion", "Dec 6"], ["Colston Loveland", "TE", "Out", "Knee", "Dec 25"], ["Caleb Williams", "QB", "Questionable", "Abdomen", "Dec 6"]],
  CIN:[["Dalton Risner", "G", "Questionable", "Knee", "Dec 6"], ["Joe Burrow", "QB", "Questionable", "Ankle", "Dec 6"], ["Tee Higgins", "WR", "Questionable", "Hamstring", "Dec 6"], ["Jalen Davis", "CB", "IR", "Hamstring", "Dec 6"], ["Oren Burks", "LB", "IR", "Groin", "Dec 20"]],
  CLE:[["Derek Barnett", "DE", "Questionable", "Hamstring", "Dec 6"], ["Denzel Boston", "WR", "Questionable", "Quadriceps", "Dec 6"], ["Deshaun Watson", "QB", "Out", "Knee - ACL", "Feb 15"], ["Malachi Corley", "WR", "Questionable", "Thigh", "Dec 6"]],
  DAL:[["P.J. Locke", "S", "Questionable", "Concussion", "Dec 7"], ["Jonathan Mingo", "WR", "Questionable", "Ankle", "Dec 7"], ["Tyler Booker", "G", "Questionable", "Ankle", "Dec 7"], ["T.J. Bass", "G", "Doubtful", "Knee", "Dec 7"], ["Malachi Lawrence", "LB", "IR", "Ankle", "Dec 7"], ["Jake Ferguson", "TE", "Questionable", "Knee", "Dec 7"], ["Quinnen Williams", "DT", "Questionable", "Back", "Dec 7"], ["Devin Moore", "CB", "IR", "Hip", "Dec 7"]],
  DEN:[["Taylor Rapp", "S", "Questionable", "Quadriceps", "Dec 6"], ["Sai'vion Jones", "DE", "IR", "Hamstring", "Dec 25"], ["Caleb Lohner", "TE", "IR", "Foot", "Dec 6"], ["Jonah Elliss", "LB", "IR", "Ankle", "Dec 6"]],
  DET:[["DJ Wonnum", "LB", "Questionable", "Back", "Dec 6"], ["Ennis Rakestraw Jr.", "CB", "Questionable", "Shoulder", "Dec 6"], ["Chuck Clark", "S", "Questionable", "Hamstring", "Dec 6"], ["Devin White", "LB", "Questionable", "Forearm", "Dec 6"], ["Jack Campbell", "LB", "IR", "Neck", "Dec 28"], ["Skyler Gill-Howard", "DT", "IR", "Knee", "Feb 15"]],
  GB:[["Josh Jacobs", "RB", "Questionable", "Finger", "Dec 6"], ["Zaire Franklin", "LB", "Questionable", "Shin", "Dec 6"], ["Christian Watson", "WR", "Questionable", "Concussion", "Dec 6"], ["Barryn Sorrell", "DE", "Questionable", "Thumb", "Dec 6"]],
  HOU:[["Keylan Rutledge", "G", "Questionable", "Neck", "Dec 6"], ["Brevin Jordan", "TE", "Questionable", "Finger", "Dec 6"], ["Kayshon Boutte", "WR", "Questionable", "Hip", "Dec 6"], ["Azeez Al-Shaair", "LB", "IR", "Groin", "Jan 16"], ["Danielle Hunter", "DE", "Questionable", "Hamstring", "Dec 6"], ["Will Anderson Jr.", "DE", "Questionable", "Eye", "Dec 6"], ["Ed Ingram", "G", "Questionable", "Shoulder", "Dec 6"], ["Jake Hansen", "LB", "Questionable", "Back", "Dec 6"], ["Wade Woodaz", "LB", "Questionable", "Ankle", "Dec 6"]],
  IND:[["Jerry Tillery", "DT", "Out", "Calf", "Dec 13"], ["Jalen Travis", "OT", "Out", "Knee", "Dec 13"], ["Charvarius Ward", "CB", "Out", "Knee", "Dec 13"], ["Will Mallory", "TE", "Out", "Hamstring", "Dec 13"], ["Seth McGowan", "RB", "Out", "Hamstring", "Dec 13"], ["Arden Key", "DE", "Questionable", "Calf", "Dec 13"], ["Caden Curry", "LB", "IR", "Wrist", "Feb 15"], ["Alec Pierce", "WR", "IR", "Heel", "Jan 10"]],
  JAX:[["Parker Washington", "WR", "Questionable", "Shoulder", "Dec 6"], ["Bhayshul Tuten", "RB", "Questionable", "Ankle", "Dec 6"], ["Jarrian Jones", "CB", "Out", "Knee", "Feb 15"], ["Walker Little", "OT", "Out", "Knee", "Feb 15"], ["Brenton Strange", "TE", "Questionable", "Concussion", "Dec 6"], ["Wyatt Milum", "G", "Questionable", "Concussion", "Dec 6"], ["Kaevon Merriweather", "S", "Questionable", "Foot", "Dec 6"], ["Patrick Mekari", "G", "IR", "Back", "Dec 6"], ["B.J. Green II", "DE", "IR", "Forearm", "Dec 6"]],
  KC:[["Omarr Norman-Lott", "DT", "Questionable", "Knee", "Dec 3"], ["Jaylon Moore", "OT", "Questionable", "Ankle", "Dec 3"], ["Jalen Royals", "WR", "Questionable", "Ankle", "Dec 3"], ["Joshua Ezeudu", "G", "Questionable", "Foot", "Dec 3"], ["Trey Smith", "G", "Questionable", "Ankle", "Dec 3"]],
  LV:[["Darrell Luter Jr.", "CB", "Out", "Knee", "Dec 13"], ["JJ Pegues", "DT", "Out", "Elbow", "Dec 13"], ["Tonka Hemingway", "DT", "Out", "Upper Body", "Dec 13"], ["Adam Butler", "DT", "Out", "Concussion", "Dec 13"], ["Brock Bowers", "TE", "Out", "Ankle", "Dec 13"], ["Jackson Powers-Johnson", "G", "IR", "Achilles", "Feb 15"], ["Jermod McCoy", "CB", "Questionable", "Knee", "Dec 13"], ["Ian Thomas", "TE", "Questionable", "Ankle", "Dec 13"], ["Tim Keenan III", "DT", "IR", "Knee", "Jan 3"]],
  LAC:[["Tarheeb Still", "CB", "Questionable", "Ankle", "Dec 6"], ["Brenen Thompson", "WR", "Questionable", "Hamstring", "Dec 6"], ["Akheem Mesidor", "LB", "Questionable", "Ankle", "Dec 6"], ["Keaton Mitchell", "RB", "Questionable", "Knee", "Dec 6"], ["Daiyan Henley", "LB", "Questionable", "Knee", "Dec 6"], ["Rashawn Slater", "OT", "IR", "Ankle", "Dec 6"], ["Derwin James Jr.", "S", "IR", "Hamstring", "Dec 13"], ["Justin Herbert", "QB", "Questionable", "Concussion", "Dec 6"], ["Kimani Vidal", "RB", "Doubtful", "Knee", "Dec 6"], ["Derius Davis", "WR", "Questionable", "Concussion", "Dec 6"], ["Logan Taylor", "G", "Questionable", "Concussion", "Dec 6"]],
  LAR:[["Steve Avila", "G", "Questionable", "Hamstring", "Dec 3"], ["Kam Curl", "S", "Questionable", "Toe", "Dec 3"], ["Myles Garrett", "DE", "Questionable", "Knee", "Dec 3"], ["Tyler Higbee", "TE", "Questionable", "Chest", "Dec 3"], ["Kyren Williams", "RB", "Questionable", "Toe", "Dec 3"], ["Coleman Shelton", "C", "Out", "Hamstring", "Dec 13"], ["Bill Murray", "G", "IR", "Achilles", "Feb 15"], ["Davis Allen", "TE", "IR", "Ankle", "Jan 3"], ["Davante Adams", "WR", "IR", "Hamstring", "Dec 13"]],
  MIA:[["Jared Wayne", "WR", "Questionable", "Quadriceps", "Dec 6"], ["Bradley Pinion", "P", "Questionable", "Groin", "Dec 6"], ["JuJu Brents", "CB", "Questionable", "Neck", "Dec 6"], ["Malik Willis", "QB", "IR", "Abdomen", "Dec 13"], ["Malik Washington", "WR", "Out", "Knee - ACL", "Feb 15"], ["Willie Gay Jr.", "LB", "Questionable", "Neck", "Dec 6"], ["Ronnie Harrison Jr.", "LB", "Questionable", "Wrist", "Dec 6"], ["Austin Jackson", "OT", "Questionable", "Knee", "Dec 6"]],
  MIN:[["Isaiah Rodgers", "CB", "Questionable", "Thigh", "Dec 6"], ["Blake Cashman", "LB", "Questionable", "Back", "Dec 6"], ["Christian Darrisaw", "OT", "Questionable", "Shoulder", "Dec 6"], ["Jordan Addison", "WR", "Questionable", "Thumb", "Dec 6"]],
  NE:[["Walter Rouse", "OL", "Questionable", "Concussion", "Dec 6"], ["Carlton Davis III", "CB", "Questionable", "Knee", "Dec 6"], ["Drake Maye", "QB", "Out", "Lower Leg", "Dec 27"], ["Mack Hollins", "WR", "Questionable", "Ankle", "Dec 6"], ["A.J. Brown", "WR", "IR", "Hamstring", "Dec 27"], ["Romeo Doubs", "WR", "IR", "Shoulder", "Dec 6"]],
  NO:[["Asim Richards", "OT", "Questionable", "Knee", "Dec 6"], ["Juwan Johnson", "TE", "Questionable", "Hamstring", "Dec 6"], ["Taliese Fuaga", "OT", "Questionable", "Knee", "Dec 6"], ["Tyler Shough", "QB", "Questionable", "Shoulder", "Dec 6"], ["Quincy Riley", "CB", "Questionable", "Back", "Dec 6"]],
  NYG:[["Dru Phillips", "CB", "Questionable", "Neck", "Dec 6"], ["Elijah Campbell", "S", "Questionable", "Hamstring", "Dec 6"], ["Shelby Harris", "DT", "Questionable", "Illness", "Dec 6"], ["Francis Mauigoa", "OT", "Questionable", "Shoulder", "Dec 6"], ["Tyrone Tracy Jr.", "RB", "IR", "Hamstring", "Dec 6"], ["Cam Skattebo", "RB", "Questionable", "Calf", "Dec 6"], ["Tyler Nubin", "S", "Questionable", "Concussion", "Dec 6"], ["Colton Hood", "CB", "Questionable", "Ankle", "Dec 6"]],
  NYJ:[["Omar Cooper Jr.", "WR", "Out", "Ankle", "Dec 13"], ["David Bailey", "LB", "Questionable", "Knee", "Dec 13"], ["David Onyemata", "DT", "IR", "Abdomen", "Dec 13"]],
  PHI:[["Jonathan Jones", "CB", "Questionable", "Ankle", "Dec 6"], ["Arnold Ebiketie", "LB", "Questionable", "Oblique", "Dec 6"], ["DeVonta Smith", "WR", "Questionable", "Back", "Dec 6"], ["Dallas Goedert", "TE", "Questionable", "Shoulder", "Dec 6"], ["Gabe Hall", "DT", "Questionable", "Wrist", "Dec 6"], ["Marcus Epps", "S", "Questionable", "Foot", "Dec 6"], ["Saquon Barkley", "RB", "Questionable", "Neck", "Dec 6"], ["Cooper DeJean", "CB", "Questionable", "Concussion", "Dec 6"]],
  PIT:[["Derrick Harmon", "DT", "Out", "Foot", "Jan 3"], ["Alex Highsmith", "LB", "Questionable", "Ankle", "Dec 6"], ["Cole Holcomb", "LB", "Questionable", "Heel", "Dec 6"], ["Brandin Echols", "CB", "Questionable", "Quadriceps", "Dec 6"], ["Jack Sawyer", "LB", "Questionable", "Knee", "Dec 6"]],
  SF:[["Dominick Puni", "G", "Doubtful", "Knee", "Dec 6"], ["Jordan Watkins", "WR", "Questionable", "Groin", "Dec 6"], ["Brock Purdy", "QB", "Questionable", "Ankle", "Dec 6"], ["Deebo Samuel Sr.", "WR", "Questionable", "Shoulder", "Dec 6"], ["Renardo Green", "CB", "Questionable", "Knee", "Dec 6"], ["Colton McKivitz", "OT", "IR", "Ankle", "Feb 15"]],
  SEA:[["Jarran Reed", "DT", "Questionable", "Toe", "Dec 7"], ["Abraham Lucas", "OT", "Questionable", "Ankle", "Dec 7"], ["Quenton Nelson", "G", "Questionable", "Knee", "Dec 7"], ["Chris Stoll", "LS", "Questionable", "Neck", "Dec 7"], ["George Holani", "RB", "IR", "Knee - MCL", "Dec 25"]],
  TB:[["Jalen McMillan", "WR", "IR", "Knee - PCL", "Dec 6"], ["Antoine Winfield Jr.", "S", "Questionable", "Ankle", "Dec 6"], ["Kenny Gainwell", "RB", "Questionable", "Shoulder", "Dec 6"], ["SirVocea Dennis", "LB", "Questionable", "Back", "Dec 6"], ["Josh Hayes", "CB", "IR", "Knee", "Dec 6"], ["Benjamin Morrison", "CB", "IR", "Hamstring", "Dec 27"]],
  TEN:[["Terrell Burgess", "S", "Questionable", "Knee", "Dec 6"], ["Cor'Dale Flott", "CB", "Questionable", "Neck", "Dec 6"], ["Chandler Zavala", "G", "Questionable", "Hamstring", "Dec 6"], ["Alontae Taylor", "CB", "Questionable", "Neck", "Dec 6"], ["Fernando Carmona", "G", "IR", "Ankle", "Dec 6"]],
  WAS:[["Treylon Burks", "WR", "Questionable", "Hip", "Dec 6"], ["Amik Robertson", "CB", "Questionable", "Ankle", "Dec 6"], ["Dyami Brown", "WR", "IR", "Calf", "Dec 13"], ["Luke McCaffrey", "WR", "Questionable", "Neck", "Dec 6"], ["Antonio Williams", "WR", "Doubtful", "Knee - Meniscus", "Dec 6"], ["Ale Kaho", "LB", "Questionable", "Hamstring", "Dec 6"], ["Laremy Tunsil", "OT", "IR", "Triceps", "Dec 20"]],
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
