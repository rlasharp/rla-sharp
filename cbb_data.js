/* 🏀 College basketball (D-I men) — tools/collegefetch.py (ESPN: teams, rankings, games, lines, box scores) */
var CBB_GEN="Sun Dec 27 08:59 AM ET";
var CBB_TM={};  /* id -> a: abbr, n: name, s: short name, c: colour, cf: conference, rk: AP rank */
var CBB_RANK=[];
var CBB_G=[];  /* window games: a/h = [team id, record, rank, score]; ln = ESPN line (sp = home spread), pred = CFB predictor win % [away, home] */
var CBB_RES={};  /* team id -> [[date, opp id, opp abbr, H/A, pts for, pts against, event id, neutral], ...] */
var CBB_TS={};
var CBB_P={};  /* athlete id -> n, t (team id), p (pos), g: [[date, opp, H/A, min, pts, fgm, fga, 3pm, 3pa, ftm, fta, reb, ast, to, stl, blk], ...] */
var CBB_TSX={};  /* team id -> n games, o: per-game stats, d: what opponents did against them (box scores) */
var CBB_TR={};  /* strength-of-schedule ratings: o = points above average on offense, d = points allowed above average (lower = better), r = o - d, rk; lg below */
var CBB_LG=0;
var CBB_EFF={};  /* pace + efficiency, opponent-adjusted: o / d = points per 100 possessions above average (d: allowed, lower = better), t = possessions per game above average, rk */
var CBB_EFFLG=null;  /* [league points per 100, league possessions per game, home edge per 100] */
var CBB_WX={};  /* game id -> [temp F, wind mph, gusts mph, rain chance %, WMO weather code] at kickoff */
var CBB_BT={"v":{"tr":{"sp":{"2":[0,0,0],"4":[0,0,0],"6":[0,0,0],"8":[0,0,0]},"tot":{"2":[0,0,0],"4":[0,0,0],"6":[0,0,0],"8":[0,0,0]}},"mix":{"sp":{"2":[0,0,0],"4":[0,0,0],"6":[0,0,0],"8":[0,0,0]},"tot":{"2":[0,0,0],"4":[0,0,0],"6":[0,0,0],"8":[0,0,0]}}},"n":0,"wk":0,"sp":{"2":[0,0,0],"4":[0,0,0],"6":[0,0,0],"8":[0,0,0]},"tot":{"2":[0,0,0],"4":[0,0,0],"6":[0,0,0],"8":[0,0,0]}};  /* backtest: leans by how far our ratings were from ESPN's closing line (≥ threshold) -> [won, lost, push]; n games, wk weeks */
var CBB_TRV={};  /* game id -> {a, h}: miles from where each team last played */
var CBB_ATS={};  /* team id -> [[date, opp, H/A, pts for, pts against, team spread (- = favoured), total, event id], ...] */
var CBB_LEAD={"Points":[],"Rebounds":[],"Assists":[],"3-pointers":[],"Steals":[],"Blocks":[]};  /* category -> [[athlete id, name, team id, pos, per game, total, games], ...] */
var CBB_STAND=[];  /* conference standings: [{n, r: [[team id, conference record, overall, streak], ...]}] */
var CBB_INJ={};  /* team id -> [[name, pos, status, note, date], ...] (ESPN) */
var CBB_H2H={};  /* window game id -> meetings [[date, home team's H/A, home pts, away pts, neutral], ...] newest first (home = this game's home team) */
var CBB_OK=1;
