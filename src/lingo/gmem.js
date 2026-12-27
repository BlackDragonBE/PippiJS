// Translated from the Lingo of GMEM by pipeline/lingo2js.py.
export default {
movie: {
  *initpgm(R, G) {
    yield* R.call("killglobs", []);
    G.m_piccst1 = R.memberNumber("pict1");
    G.m_symcst1 = R.memberNumber("symbol1");
    G.m_piccst2 = R.memberNumber("pict2");
    G.m_symcst2 = R.memberNumber("symbol2");
    G.m_boxcst = R.memberNumber("closedBox");
    G.m_boxes = [];
    G.scan_spr = 35;
    G.m_boxspr = 1;
    yield* R.call("makescanobjects", []);
  },
  *quitgame(R, G) {
    R.setThe("keydownscript", "");
    yield* R.call("killsnd", []);
    yield* R.call("killglobs", []);
    yield* R.call("setpuppets", [1, 48, 0]);
    yield* R.call("go", ["xit"]);
  },
  *killglobs(R, G) {
    G.m_type = G.p_null;
    G.m_mode = G.p_null;
    G.m_items = G.p_null;
    G.m_open1 = G.p_null;
    G.m_open2 = G.p_null;
    G.m_odereditems = G.p_null;
    G.m_piccst1 = G.p_null;
    G.m_boxcst = G.p_null;
    G.m_boxspr = G.p_null;
    G.m_boxes = G.p_null;
    G.m_symcst1 = G.p_null;
    G.m_count = G.p_null;
    G.m_symcst2 = G.p_null;
    G.m_piccst2 = G.p_null;
    G.m_scanobj = G.p_null;
    G.scan_game = G.p_null;
    G.scan_menu = G.p_null;
    G.m_status = G.p_null;
  },
  *newgame(R, G) {
    let v_x;
    if (R.truth((R.truth((R.the("optiondown"))) ? 0 : 1))) {
      yield* R.call("selectmode", []);
    }
    G.m_items = (yield* R.call("selectitems", [G.m_type, G.m_mode]));
    G.m_boxes = [];
    for (v_x = 1; v_x <= 17; v_x++) {
      yield* R.call("add", [G.m_boxes, 1]);
    }
    if (R.truth((yield* R.call("objectp", [G.scan_game])))) {
      yield* R.call("putmenuitems", [G.scan_game, G.m_boxes]);
    }
    G.m_open1 = 0;
    G.m_count = 0;
    G.m_status = 0;
  },
  *gameover(R, G) {
    yield* R.call("cursor", [0]);
    R.setThe("keydownscript", "");
    yield* R.call("puppetsprite", [G.scan_spr, 0]);
    yield* R.call("go", ["gameOver"]);
  },
  *restartgame(R, G) {
    yield* R.call("setpuppets", [1, 48, 0]);
    R.setThe("keydownscript", "");
    if (R.truth(R.the("optiondown"))) {
      yield* R.call("go", ["test"]);
    } else {
      yield* R.call("go", ["game"]);
    }
  },
  *makescanobjects(R, G) {
    if (R.truth(R.eq(G.p_ctrl, 1))) {
      return;
    }
    G.scan_game = (yield* R.call("new", [(yield* R.call("script", ["mFact"])), 17, "", "scanSelect", "quitGame"]));
    yield* R.call("externalscan", [G.scan_game, "scanGamesprite"]);
    G.scan_menu = (yield* R.call("new", [(yield* R.call("script", ["mFact"])), 2, "", "gMenu", "quitGame"]));
    yield* R.call("internalscan", [G.scan_menu, G.scan_spr, G.scan_spr, 0]);
  },
  *startmenuscan(R, G) {
    if (R.truth((R.truth((yield* R.call("objectp", [G.scan_game]))) ? 0 : 1))) {
      return;
    }
    yield* R.call("puppetsprite", [G.scan_spr, 1]);
    yield* R.call("setcurritem", [G.scan_menu, 1]);
    yield* R.call("startinternalscan", [G.scan_menu]);
    R.setThe("keydownscript", "mKey SCAN_MENU");
  },
  *scanmenu(R, G) {
    if (R.truth((R.truth((yield* R.call("objectp", [G.scan_game]))) ? 0 : 1))) {
      return;
    }
    yield* R.call("scan1switch", [G.scan_menu]);
  },
  *gmenu(R, G, v_theitem) {
    if (R.truth(R.eq(v_theitem, 1))) {
      yield* R.call("restartgame", []);
    } else {
      yield* R.call("quitgame", []);
    }
  },
  *startgamescan(R, G) {
    if (R.truth((R.truth((yield* R.call("objectp", [G.scan_game]))) ? 0 : 1))) {
      return;
    }
    yield* R.call("puppetsprite", [G.scan_spr, 1]);
    yield* R.call("setcurritem", [G.scan_game, 1]);
    yield* R.call("startexternalscan", [G.scan_game]);
    R.setThe("keydownscript", "gameKeydown");
  },
  *gamekeydown(R, G) {
    let v_temp;
    if (R.truth((R.truth((R.eq(G.p_ctrl, 2))) && R.truth(((R.eq(G.m_status, 0) ? 0 : 1))) ? 1 : 0))) {
      v_temp = G.m_status;
      yield* R.call("closeprevious", []);
      if (R.truth(R.eq(v_temp, 2))) {
        yield* R.call("startexternalscan", [G.scan_game]);
      }
    } else {
      yield* R.call("closeprevious", []);
      yield* R.call("mkey", [G.scan_game]);
    }
  },
  *scangame(R, G) {
    if (R.truth((R.truth((yield* R.call("objectp", [G.scan_game]))) ? 0 : 1))) {
      return;
    }
    if (R.truth((R.eq(G.m_status, 0) ? 0 : 1))) {
      return;
    }
    yield* R.call("scan1switch", [G.scan_game]);
  },
  *scangamesprite(R, G, v_theitem) {
    if (R.truth(R.eq(v_theitem, 17))) {
      R.setSprite(G.scan_spr, "membernum", 13);
      R.setSprite(G.scan_spr, "loch", R.spriteProp(37, "loch"));
      R.setSprite(G.scan_spr, "locv", R.spriteProp(37, "locv"));
    } else {
      R.setSprite(G.scan_spr, "membernum", 64);
      R.setSprite(G.scan_spr, "loch", R.spriteProp((R.add(v_theitem, G.m_boxspr)), "loch"));
      R.setSprite(G.scan_spr, "locv", R.spriteProp((R.add(v_theitem, G.m_boxspr)), "locv"));
    }
  },
  *scanselect(R, G, v_theitem) {
    if (R.truth(R.eq(v_theitem, 17))) {
      yield* R.call("quitgame", []);
    } else {
      yield* R.call("selectbox", [v_theitem]);
    }
  },
  *clickbox(R, G) {
    let v_thebox;
    v_thebox = (R.the("clickon") - G.m_boxspr);
    yield* R.call("closeprevious", []);
    yield* R.call("selectbox", [v_thebox]);
  },
  *selectbox(R, G, v_theitem) {
    if (R.truth(R.eq((yield* R.call("getat", [G.m_boxes, v_theitem])), 0))) {
      return;
    }
    yield* R.call("openone", [v_theitem]);
    if (R.truth(R.eq(G.m_open1, 0))) {
      G.m_open1 = v_theitem;
    } else {
      yield* R.call("checkmatch", [v_theitem]);
    }
  },
  *closeprevious(R, G) {
    if (R.truth(R.eq(G.m_status, 1))) {
      yield* R.call("goon", []);
    } else {
      if (R.truth(R.eq(G.m_status, 2))) {
        yield* R.call("closeboxes", []);
      }
    }
    G.m_status = 0;
  },
  *openone(R, G, v_theitem) {
    let v_thepict, v_thebox;
    yield* R.call("setat", [G.m_boxes, v_theitem, 0]);
    v_thepict = R.add(v_theitem, G.m_boxspr);
    v_thebox = R.add(v_thepict, 16);
    yield* R.call("puppetsprite", [v_thepict, 1]);
    yield* R.call("puppetsprite", [v_thebox, 1]);
    R.setSprite(v_thepict, "membernum", (yield* R.call("getat", [G.m_items, v_theitem])));
    R.setSprite(v_thebox, "membernum", R.add(G.m_boxcst, 1));
    yield* R.call("playmsnd", ["mOpen", 0]);
  },
  *closeone(R, G, v_theitem) {
    let v_thepict, v_thebox;
    yield* R.call("setat", [G.m_boxes, v_theitem, 1]);
    v_thepict = R.add(v_theitem, G.m_boxspr);
    v_thebox = R.add(v_thepict, 16);
    yield* R.call("puppetsprite", [v_thepict, 0]);
    R.setSprite(v_thebox, "membernum", G.m_boxcst);
    yield* R.call("puppetsprite", [v_thebox, 0]);
    yield* R.call("playmsnd", ["mClose", 0]);
  },
  *checkmatch(R, G, v_theitem) {
    let v_pict1, v_pict2, v_pos1;
    G.m_open2 = v_theitem;
    v_pict1 = R.spriteProp((R.add(G.m_open1, G.m_boxspr)), "membernum");
    v_pict2 = R.spriteProp((R.add(G.m_open2, G.m_boxspr)), "membernum");
    v_pos1 = (yield* R.call("getpos", [G.m_odereditems, v_pict1]));
    if (R.truth(R.gt(v_pos1, 8))) {
      yield* R.call("matchnomatch", [R.eq(v_pict2, (yield* R.call("getat", [G.m_odereditems, (v_pos1 - 8)])))]);
    } else {
      yield* R.call("matchnomatch", [R.eq(v_pict2, (yield* R.call("getat", [G.m_odereditems, R.add(v_pos1, 8)])))]);
    }
  },
  *matchnomatch(R, G, v_tf) {
    if (R.truth(v_tf)) {
      yield* R.call("gotone", []);
    } else {
      yield* R.call("lostone", []);
    }
  },
  *gotone(R, G) {
    G.m_count = R.add(G.m_count, 1);
    yield* R.call("playmsnd", ["Positiv1", 1]);
    G.m_status = 1;
  },
  *goon(R, G) {
    yield* R.call("animpict", [G.m_open1, 1]);
    yield* R.call("animpict", [G.m_open2, 0]);
    G.m_open1 = 0;
    if (R.truth(R.gt(G.m_count, 7))) {
      yield* R.call("gameover", []);
      return;
    }
  },
  *animpict(R, G, v_thepos, v_lower) {
    let v_thecast, v_thesprite, v_theh, v_thev;
    if (R.truth(R.eq(G.m_type, 1))) {
      v_thecast = R.add(((yield* R.call("getat", [G.m_items, v_thepos])) - G.m_symcst1), G.m_symcst2);
    } else {
      v_thecast = R.add(((yield* R.call("getat", [G.m_items, v_thepos])) - G.m_piccst1), G.m_piccst2);
    }
    v_thesprite = R.add(v_thepos, G.m_boxspr);
    v_theh = R.add(((G.m_count * 40)), 0);
    if (R.truth(v_lower)) {
      v_thev = 370;
    } else {
      v_thev = 346;
    }
    R.setSprite(v_thesprite, "membernum", v_thecast);
    R.setSprite(v_thesprite, "loch", v_theh);
    R.setSprite(v_thesprite, "locv", v_thev);
    yield* R.call("playmsnd", ["mMatch2", 0]);
  },
  *lostone(R, G) {
    yield* R.call("playmsnd", ["Felljud3", 1]);
    G.m_status = 2;
  },
  *closeboxes(R, G) {
    yield* R.call("closeone", [G.m_open1]);
    yield* R.call("closeone", [G.m_open2]);
    G.m_open1 = 0;
    yield* R.call("puppetsound", [0]);
  },
  *selectmode(R, G) {
    G.m_type = (yield* R.call("random", [2]));
    G.m_mode = (yield* R.call("random", [3]));
  },
  *selectitems(R, G, v_thetype, v_themode) {
    let v_outlist;
    if (R.truth(R.eq(v_thetype, 1))) {
      v_outlist = (yield* R.call("selectsymbols", [v_themode]));
    } else {
      v_outlist = (yield* R.call("selectpictures", [v_themode]));
    }
    G.m_odereditems = (yield* R.call("value", [(yield* R.call("string", [v_outlist]))]));
    return (yield* R.call("scramblelist", [v_outlist]));
    return v_outlist;
  },
  *selectsymbols(R, G, v_themode) {
    if (R.truth(R.eq(v_themode, 1))) {
      return (yield* R.call("smode1", []));
    } else {
      if (R.truth(R.eq(v_themode, 2))) {
        return (yield* R.call("smode2", []));
      } else {
        if (R.truth(R.eq(v_themode, 3))) {
          return (yield* R.call("smode3", []));
        }
      }
    }
  },
  *smode1(R, G) {
    let v_outlist, v_x, v_nval;
    v_outlist = [];
    for (v_x = 1; v_x <= 8; v_x++) {
      while (R.truth(1)) {
        v_nval = (yield* R.call("random", [64]));
        v_nval = (R.add(v_nval, G.m_symcst1) - 1);
        if (R.truth(R.eq((yield* R.call("getpos", [v_outlist, v_nval])), 0))) {
          break;
        }
      }
      yield* R.call("setat", [v_outlist, v_x, v_nval]);
      yield* R.call("setat", [v_outlist, R.add(v_x, 8), v_nval]);
    }
    return v_outlist;
  },
  *smode2(R, G) {
    let v_outlist, v_x, v_num1, v_num2;
    v_outlist = [];
    for (v_x = 0; v_x <= 7; v_x++) {
      v_num1 = (yield* R.call("random", [8]));
      while (R.truth(1)) {
        v_num2 = (yield* R.call("random", [8]));
        if (R.truth((R.eq(v_num2, v_num1) ? 0 : 1))) {
          break;
        }
      }
      yield* R.call("setat", [v_outlist, R.add(v_x, 1), (R.add(R.add(((v_x * 8)), v_num1), G.m_symcst1) - 1)]);
      yield* R.call("setat", [v_outlist, R.add(v_x, 9), (R.add(R.add(((v_x * 8)), v_num2), G.m_symcst1) - 1)]);
    }
    return v_outlist;
  },
  *smode3(R, G) {
    let v_outlist, v_x, v_num1, v_num2;
    v_outlist = [];
    for (v_x = 1; v_x <= 8; v_x++) {
      v_num1 = (yield* R.call("random", [8]));
      while (R.truth(1)) {
        v_num2 = (yield* R.call("random", [8]));
        if (R.truth((R.eq(v_num2, v_num1) ? 0 : 1))) {
          break;
        }
      }
      yield* R.call("setat", [v_outlist, v_x, (R.add(R.add(((v_num1 * 8)), v_x), G.m_symcst1) - 9)]);
      yield* R.call("setat", [v_outlist, R.add(v_x, 8), (R.add(R.add(((v_num2 * 8)), v_x), G.m_symcst1) - 9)]);
    }
    return v_outlist;
  },
  *selectpictures(R, G, v_themode) {
    if (R.truth(R.eq(v_themode, 1))) {
      return (yield* R.call("pmode", [0]));
    } else {
      if (R.truth(R.eq(v_themode, 2))) {
        return (yield* R.call("pmode", [(-1)]));
      } else {
        if (R.truth(R.eq(v_themode, 3))) {
          return (yield* R.call("pmode", [1]));
        }
      }
    }
  },
  *pmode(R, G, v_ocst) {
    let v_outlist, v_x, v_nval;
    v_outlist = [];
    for (v_x = 1; v_x <= 8; v_x++) {
      while (R.truth(1)) {
        v_nval = (yield* R.call("random", [21]));
        v_nval = (R.add(((v_nval * 5)), G.m_piccst1) - 5);
        if (R.truth(R.eq((yield* R.call("getpos", [v_outlist, v_nval])), 0))) {
          break;
        }
      }
      yield* R.call("setat", [v_outlist, v_x, v_nval]);
      yield* R.call("setat", [v_outlist, R.add(v_x, 8), R.add(v_nval, v_ocst)]);
    }
    return v_outlist;
  },
  *scramblelist(R, G, v_inlist) {
    let v_outlist, v_thevalue;
    v_outlist = [];
    while (R.truth(1)) {
      if (R.truth(R.eq((yield* R.call("count", [v_inlist])), 0))) {
        break;
      }
      v_thevalue = (yield* R.call("getat", [v_inlist, (yield* R.call("random", [(yield* R.call("count", [v_inlist]))]))]));
      yield* R.call("add", [v_outlist, v_thevalue]);
      yield* R.call("deleteat", [v_inlist, (yield* R.call("getone", [v_inlist, v_thevalue]))]);
    }
    return v_outlist;
  },
  *playmsnd(R, G, v_thesnd, v_nowait) {
    yield* R.call("puppetsound", [v_thesnd]);
    if (R.truth(v_nowait)) {
      return;
    }
    yield* R.call("updatestage", []);
    while (R.truth((yield* R.call("soundbusy", [1])))) {
      yield;
    }
  },
  *itest(R, G) {
    R.set((yield* R.call("member", ["t2"])), "hilite", 1);
    R.set((yield* R.call("member", ["m1"])), "hilite", 1);
    G.m_type = 2;
    G.m_mode = 1;
  },
  *testalgs(R, G, v_thetype, v_themode) {
    let v_plist, v_x;
    yield* R.call("go", ["test"]);
    yield* R.call("setpuppets", [2, 17, 1]);
    v_plist = (yield* R.call("selectitems", [v_thetype, v_themode]));
    for (v_x = 1; v_x <= 16; v_x++) {
      R.setSprite((R.add(v_x, 1)), "membernum", (yield* R.call("getat", [v_plist, v_x])));
    }
  },
},
scripts: {
2: {
  *mouseup(R, G) {
    yield* R.call("gmenu", [1]);
  },
},
3: {
  *exitframe(R, G) {
    yield* R.call("go", [(R.the("frame") - 1)]);
  },
},
4: {
  *exitframe(R, G) {
    yield* R.call("newgame", []);
  },
},
5: {
  *mouseup(R, G) {
    yield* R.call("clickbox", []);
  },
},
6: {
  *exitframe(R, G) {
    yield* R.call("itest", []);
  },
},
7: {
  *exitframe(R, G) {
    yield* R.call("initpgm", []);
  },
},
8: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "RKITC"]);
  },
},
9: {
  *mouseup(R, G) {
    yield* R.call("gmenu", [2]);
  },
},
10: {
  *exitframe(R, G) {
    yield* R.call("startmenuscan", []);
  },
},
24: {
  *exitframe(R, G) {
    if (R.truth((yield* R.call("soundbusy", [2])))) {
      yield* R.call("go", [(R.the("frame") - 1)]);
    }
  },
},
25: {
  *exitframe(R, G) {
    yield* R.call("startgamescan", []);
  },
},
26: {
  *exitframe(R, G) {
    yield* R.call("scangame", []);
  },
},
27: {
  *exitframe(R, G) {
    yield* R.call("scanmenu", []);
  },
},
28: {
  *mouseup(R, G) {
    yield* R.call("closeprevious", []);
  },
},
31: {
  *exitframe(R, G) {
    yield* R.call("preloadmember", ["FanfarF", "FanfarL"]);
  },
},
51: {
  *mouseup(R, G) {
    R.set((yield* R.call("member", ["t2"])), "hilite", 1);
    R.set((yield* R.call("member", ["t1"])), "hilite", 0);
    G.m_type = 2;
  },
},
52: {
  *mouseup(R, G) {
    R.set((yield* R.call("member", ["t2"])), "hilite", 0);
    R.set((yield* R.call("member", ["t1"])), "hilite", 1);
    G.m_type = 1;
  },
},
53: {
  *mouseup(R, G) {
    R.set((yield* R.call("member", ["m1"])), "hilite", 1);
    R.set((yield* R.call("member", ["m2"])), "hilite", 0);
    R.set((yield* R.call("member", ["m3"])), "hilite", 0);
    G.m_mode = 1;
  },
},
54: {
  *mouseup(R, G) {
    R.set((yield* R.call("member", ["m1"])), "hilite", 0);
    R.set((yield* R.call("member", ["m2"])), "hilite", 1);
    R.set((yield* R.call("member", ["m3"])), "hilite", 0);
    G.m_mode = 2;
  },
},
55: {
  *mouseup(R, G) {
    R.set((yield* R.call("member", ["m1"])), "hilite", 0);
    R.set((yield* R.call("member", ["m2"])), "hilite", 0);
    R.set((yield* R.call("member", ["m3"])), "hilite", 1);
    G.m_mode = 3;
  },
},
56: {
  *mouseup(R, G) {
    yield* R.call("go", ["game"]);
  },
},
57: {
  *mouseup(R, G) {
    yield* R.call("quitgame", []);
  },
},
},
parents: {
},
}
