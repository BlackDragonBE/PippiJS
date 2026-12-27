// Translated from the Lingo of GPUZ by pipeline/lingo2js.py.
export default {
movie: {
  *initpgm(R, G) {
    G.f_sprite = 4;
    G.m_sprite = 38;
    G.s_sprite = 39;
    yield* R.call("makescanobj", []);
    yield* R.call("playagain", []);
  },
  *quitgame(R, G) {
    yield* R.call("clearpuzzle", []);
    yield* R.call("killmenu", []);
    yield* R.call("killsnd", []);
    yield* R.call("clearglobs", []);
    yield* R.call("go", ["xit"]);
  },
  *goback(R, G) {
    yield* R.call("go", [1, G.puz_movie]);
  },
  *selectpuzzle(R, G) {
    G.p_motiv = (yield* R.call("random", [4]));
    G.p_shape = (yield* R.call("random", [3]));
  },
  *gopuzzle(R, G) {
    yield* R.call("go", [R.cat(R.cat("p", G.p_motiv), G.p_shape)]);
  },
  *playagain(R, G) {
    yield* R.call("killmenu", []);
    yield* R.call("clearpuzzle", []);
    yield* R.call("selectpuzzle", []);
    yield* R.call("gopuzzle", []);
  },
  *clearglobs(R, G) {
    G.f_sprite = G.p_null;
    G.m_sprite = G.p_null;
    G.s_sprite = G.p_null;
    G.p_scan = G.p_null;
    G.puz_loc_h = G.p_null;
    G.puz_loc_v = G.p_null;
    G.puz_pos = G.p_null;
    G.scan_pos = G.p_null;
    G.p_motiv = G.p_null;
    G.p_shape = G.p_null;
    G.p_scanmenu = G.p_null;
    G.s_cast = G.p_null;
    G.s_piece = G.p_null;
  },
  *clearpuzzle(R, G) {
    yield* R.call("setpuppets", [R.add(G.f_sprite, 1), R.add(G.f_sprite, 16), 0]);
    yield* R.call("puppetsprite", [G.s_sprite, 0]);
    yield* R.call("puppetsound", [0]);
    R.setThe("keydownscript", "");
  },
  *getpuzlocs(R, G) {
    let v_x;
    G.puz_loc_h = [];
    G.puz_loc_v = [];
    for (v_x = 1; v_x <= 33; v_x++) {
      yield* R.call("add", [G.puz_loc_h, R.spriteProp((R.add(v_x, G.f_sprite)), "loch")]);
      yield* R.call("add", [G.puz_loc_v, R.spriteProp((R.add(v_x, G.f_sprite)), "locv")]);
    }
  },
  *makescanobj(R, G) {
    G.p_scan = G.p_null;
    G.p_scan = (yield* R.call("new", [(yield* R.call("script", ["mFact"])), 33, "", "selectPiece", "quitGame"]));
  },
  *puzsnd(R, G, v_thesnd) {
    yield* R.call("puppetsound", [v_thesnd]);
    yield* R.call("updatestage", []);
    while (R.truth((yield* R.call("soundbusy", [1])))) {
      yield;
    }
    yield* R.call("puppetsound", [0]);
  },
  *newpuzzle(R, G) {
    yield* R.call("getpuzlocs", []);
    yield* R.call("setpuppets", [R.add(G.f_sprite, 1), R.add(G.f_sprite, 16), 1]);
    yield* R.call("getstartpositions", []);
    yield* R.call("puzsnd", ["rassel"]);
    yield* R.call("setupctrls", [R.spriteProp(G.s_sprite, "membernum")]);
  },
  *getstartpositions(R, G) {
    let v_x;
    G.puz_pos = [];
    for (v_x = 1; v_x <= 32; v_x++) {
      yield* R.call("setat", [G.puz_pos, v_x, 0]);
    }
    yield* R.call("setat", [G.puz_pos, 33, 33]);
    yield* R.call("setrandompos", []);
    G.scan_pos = [];
    for (v_x = 17; v_x <= 32; v_x++) {
      yield* R.call("add", [G.scan_pos, v_x, 1]);
    }
    yield* R.call("add", [G.scan_pos, 33, 0]);
  },
  *setrandompos(R, G) {
    let v_x, v_y, v_thesprite;
    for (v_x = 1; v_x <= 16; v_x++) {
      while (R.truth(1)) {
        v_y = (yield* R.call("random", [16]));
        if (R.truth(R.eq((yield* R.call("getat", [G.puz_pos, v_y])), 0))) {
          yield* R.call("setat", [G.puz_pos, v_y, v_x]);
          break;
        }
      }
      v_thesprite = R.add(G.f_sprite, v_x);
      yield* R.call("setloc", [v_thesprite, (yield* R.call("getat", [G.puz_loc_h, v_y])), (yield* R.call("getat", [G.puz_loc_v, v_y]))]);
    }
  },
  *setupctrls(R, G, v_scancast) {
    R.setThe("keydownscript", "mKey P_SCAN");
    if (R.truth(R.lt(G.p_ctrl, 2))) {
      return;
    }
    G.s_cast = v_scancast;
    yield* R.call("puppetsprite", [G.s_sprite, 1]);
    yield* R.call("scanpieces_", []);
  },
  *autoscan(R, G) {
    yield* R.call("scan1switch", [G.p_scan]);
  },
  *scanpieces_(R, G) {
    yield* R.call("settrickmacro", [G.p_scan, "selectPiece"]);
    yield* R.call("externalscan", [G.p_scan, "scanPc"]);
    yield* R.call("putmenuitems", [G.p_scan, G.puz_pos]);
    yield* R.call("startexternalscan", [G.p_scan]);
  },
  *scanpositions_(R, G) {
    yield* R.call("settrickmacro", [G.p_scan, "selectPos"]);
    yield* R.call("externalscan", [G.p_scan, "scanPos"]);
    yield* R.call("putmenuitems", [G.p_scan, G.scan_pos]);
    yield* R.call("setcurritem", [G.p_scan, 16]);
    yield* R.call("getmenuobject", [G.p_scan]);
    yield* R.call("startexternalscan", [G.p_scan]);
  },
  *scanpc(R, G, v_theitem) {
    let v_thesprite;
    v_thesprite = R.add(G.f_sprite, (yield* R.call("getat", [G.puz_pos, v_theitem])));
    if (R.truth(R.eq(v_theitem, 33))) {
      R.setSprite(G.s_sprite, "membernum", 20);
    } else {
      R.setSprite(G.s_sprite, "membernum", G.s_cast);
    }
    yield* R.call("setloc", [G.s_sprite, R.spriteProp(v_thesprite, "loch"), R.spriteProp(v_thesprite, "locv")]);
  },
  *scanpos(R, G, v_theitem) {
    let v_thesprite, v_theh, v_thev;
    v_thesprite = R.add(G.f_sprite, G.s_piece);
    v_theh = (yield* R.call("getat", [G.puz_loc_h, v_theitem]));
    v_thev = (yield* R.call("getat", [G.puz_loc_v, v_theitem]));
    yield* R.call("setloc", [v_thesprite, v_theh, v_thev]);
    yield* R.call("setloc", [G.s_sprite, v_theh, v_thev]);
  },
  *selectpiece(R, G, v_theitem) {
    let v_x, v_tmp;
    if (R.truth(R.eq(v_theitem, 33))) {
      yield* R.call("quitgame", []);
      return;
    }
    G.s_piece = (yield* R.call("getat", [G.puz_pos, v_theitem]));
    yield* R.call("setat", [G.puz_pos, v_theitem, 0]);
    yield* R.call("setat", [G.scan_pos, v_theitem, 1]);
    for (v_x = 16; v_x >= 1; v_x--) {
      if (R.truth(R.eq((yield* R.call("getat", [G.puz_pos, v_x])), 0))) {
        v_tmp = v_x;
      }
      yield* R.call("setat", [G.scan_pos, v_x, 0]);
    }
    yield* R.call("setat", [G.scan_pos, v_tmp, 1]);
    yield* R.call("scanpositions_", []);
  },
  *selectpos(R, G, v_theitem) {
    yield* R.call("setat", [G.puz_pos, v_theitem, G.s_piece]);
    yield* R.call("setat", [G.scan_pos, v_theitem, 0]);
    if (R.truth((yield* R.call("allposok", [])))) {
      yield* R.call("startanim", []);
      return;
    }
    yield* R.call("scanpieces_", []);
  },
  *startmove(R, G) {
    let v_thesprite, v_oldpos, v_starth, v_startv, v_dh, v_dv, v_thepos;
    if (R.truth(R.gt(G.p_ctrl, 1))) {
      return;
    }
    yield* R.call("puppetsound", ["has"]);
    v_thesprite = R.the("clickon");
    v_oldpos = (yield* R.call("getpos", [(v_thesprite - G.f_sprite)]));
    v_starth = R.spriteProp(v_thesprite, "loch");
    v_startv = R.spriteProp(v_thesprite, "locv");
    v_dh = (v_starth - R.the("mouseh"));
    v_dv = (v_startv - R.the("mousev"));
    R.setSprite(G.m_sprite, "membernum", R.spriteProp(v_thesprite, "membernum"));
    R.setSprite(v_thesprite, "loch", (-100));
    while (R.truth(R.the("stilldown"))) {
      R.setSprite(G.m_sprite, "loch", R.add(R.the("mouseh"), v_dh));
      R.setSprite(G.m_sprite, "locv", R.add(R.the("mousev"), v_dv));
      yield* R.call("updatestage", []);
    }
    yield* R.call("puppetsound", ["fastnar"]);
    if (R.truth((R.truth((R.within(G.m_sprite, 1))) ? 0 : 1))) {
      R.setSprite(G.m_sprite, "loch", (-100));
      yield* R.call("setloc", [v_thesprite, v_starth, v_startv]);
      return;
    }
    if (R.truth(R.within(G.m_sprite, 3))) {
      v_thepos = (yield* R.call("findpos", [G.m_sprite]));
      R.setSprite(G.m_sprite, "loch", (-100));
      if (R.truth((yield* R.call("posbusy", [v_thepos])))) {
        yield* R.call("setloc", [v_thesprite, v_starth, v_startv]);
      } else {
        yield* R.call("setloc", [v_thesprite, (yield* R.call("getat", [G.puz_loc_h, v_thepos])), (yield* R.call("getat", [G.puz_loc_v, v_thepos]))]);
        yield* R.call("setpos", [v_thepos, (v_thesprite - G.f_sprite)]);
        if (R.truth((R.eq(v_oldpos, 0) ? 0 : 1))) {
          yield* R.call("setpos", [v_oldpos, 0]);
        }
        if (R.truth((yield* R.call("allposok", [])))) {
          yield* R.call("startanim", []);
        }
      }
    } else {
      yield* R.call("setloc", [v_thesprite, R.spriteProp(G.m_sprite, "loch"), R.spriteProp(G.m_sprite, "locv")]);
      if (R.truth((R.eq(v_oldpos, 0) ? 0 : 1))) {
        yield* R.call("setpos", [v_oldpos, 0]);
      }
    }
  },
  *posbusy(R, G, v_thepos) {
    return (yield* R.call("getat", [G.puz_pos, v_thepos]));
  },
  *setpos(R, G, v_thepos, v_thepiece) {
    yield* R.call("setat", [G.puz_pos, v_thepos, v_thepiece]);
  },
  *getpos(R, G, v_thepos) {
    let v_x;
    for (v_x = 17; v_x <= 32; v_x++) {
      if (R.truth(R.eq((yield* R.call("getat", [G.puz_pos, v_x])), v_thepos))) {
        return v_x;
      }
    }
    return 0;
  },
  *findpos(R, G, v_thesprite) {
    let v_ph, v_pv, v_thedist, v_theclosest, v_x, v_dh, v_dv, v_tdist;
    v_ph = R.spriteProp(v_thesprite, "loch");
    v_pv = R.spriteProp(v_thesprite, "locv");
    v_thedist = 1000;
    v_theclosest = 0;
    for (v_x = 17; v_x <= 32; v_x++) {
      v_dh = (yield* R.call("power", [(yield* R.call("abs", [(v_ph - (yield* R.call("getat", [G.puz_loc_h, v_x])))])), 2]));
      v_dv = (yield* R.call("power", [(yield* R.call("abs", [(v_pv - (yield* R.call("getat", [G.puz_loc_v, v_x])))])), 2]));
      v_tdist = (yield* R.call("sqrt", [R.add(v_dh, v_dv)]));
      if (R.truth(R.lt(v_tdist, v_thedist))) {
        v_thedist = v_tdist;
        v_theclosest = v_x;
      }
    }
    return v_theclosest;
  },
  *allposok(R, G) {
    let v_x;
    for (v_x = 1; v_x <= 16; v_x++) {
      if (R.truth(R.eq((yield* R.call("getat", [G.puz_pos, R.add(v_x, 16)])), 0))) {
        return 0;
      }
      if (R.truth((R.eq((yield* R.call("getat", [G.puz_pos, R.add(v_x, 16)])), v_x) ? 0 : 1))) {
        return 0;
      }
    }
    return 1;
  },
  *startanim(R, G) {
    yield* R.call("puzsnd", ["fastnar"]);
    yield* R.call("clearpuzzle", []);
    yield* R.call("hidembtns", [1]);
    yield* R.call("go", [R.cat("a", G.p_motiv)]);
    yield* R.call("preloadmember", [R.cat("animF", G.p_motiv), R.cat("animL", G.p_motiv)]);
  },
  *setloc(R, G, v_thesprite, v_hloc, v_vloc) {
    R.setSprite(v_thesprite, "loch", v_hloc);
    R.setSprite(v_thesprite, "locv", v_vloc);
  },
  *makemenu(R, G) {
    if (R.truth((yield* R.call("soundbusy", [2])))) {
      return;
    }
    if (R.truth((yield* R.call("objectp", [G.p_scanmenu])))) {
      return;
    }
    yield* R.call("hidembtns", [0]);
    G.p_scanmenu = (yield* R.call("new", [(yield* R.call("script", ["mFact"])), 2, "", "selectMenu", "quitGame"]));
    R.setThe("keydownscript", "mKey P_SCANMENU");
    if (R.truth(R.lt(G.p_ctrl, 2))) {
      return;
    }
    yield* R.call("internalscan", [G.p_scanmenu, 41, 41]);
    yield* R.call("startinternalscan", [G.p_scanmenu]);
  },
  *selectmenu(R, G, v_theitem) {
    if (R.truth(R.eq(v_theitem, 1))) {
      yield* R.call("playagain", []);
    } else {
      yield* R.call("quitgame", []);
    }
  },
  *killmenu(R, G) {
    if (R.truth((yield* R.call("objectp", [G.p_scanmenu])))) {
      yield* R.call("killptr", [G.p_scanmenu]);
    }
    G.p_scanmenu = G.p_null;
  },
  *autoscanmenu(R, G) {
    if (R.truth((yield* R.call("objectp", [G.p_scanmenu])))) {
      yield* R.call("scan1switch", [G.p_scanmenu]);
    }
  },
  *hidembtns(R, G, v_st) {
    yield* R.call("puppetsprite", [42, v_st]);
    yield* R.call("puppetsprite", [43, v_st]);
  },
  *playanimsnd(R, G) {
    R.sound.playfile(2, R.cat(G.music_folder, "PUZEND.AIF"));
  },
},
scripts: {
5: {
  *exitframe(R, G) {
    yield* R.call("playanimsnd", []);
  },
},
6: {
  *exitframe(R, G) {
    yield* R.call("initpgm", []);
  },
},
7: {
  *exitframe(R, G) {
    yield* R.call("go", [(R.the("frame") - 1)]);
  },
},
10: {
  *exitframe(R, G) {
    yield* R.call("newpuzzle", []);
  },
},
15: {
  *mousedown(R, G) {
    yield* R.call("startmove", []);
  },
},
16: {
  *exitframe(R, G) {
    yield* R.call("autoscan", []);
  },
},
18: {
  *exitframe(R, G) {
    yield* R.call("go", [R.add((yield* R.call("marker", [0])), 1)]);
  },
},
25: {
  *exitframe(R, G) {
    yield* R.call("makemenu", []);
  },
},
26: {
  *exitframe(R, G) {
    yield* R.call("goback", []);
  },
},
27: {
  *mouseup(R, G) {
    yield* R.call("quitgame", []);
  },
},
28: {
  *mouseup(R, G) {
    yield* R.call("playagain", []);
  },
},
29: {
  *exitframe(R, G) {
    yield* R.call("autoscanmenu", []);
  },
},
},
parents: {
},
}
