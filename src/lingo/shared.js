// Translated from the Lingo of SHARED by pipeline/lingo2js.py.
export default {
movie: {
  *exittofinder(R, G) {
    if (R.truth((R.eq(G.col_depth, 0) ? 0 : 1))) {
      R.setThe("colordepth", G.col_depth);
    }
    yield* R.call("halt", []);
  },
  *killstoryglobs(R, G) {
    G.c_scene = G.pi_null;
    G.ret_frame = G.pi_null;
    G.scan_panel = G.pi_null;
    G.scan_map = G.pi_null;
    G.m_c = G.pi_null;
    G.story_name = G.pi_null;
    G.scan_flag = G.pi_null;
    G.f_c = G.pi_null;
    R.setThe("actorlist", []);
  },
  *initstory(R, G, v_numscenes) {
    G.m_c = v_numscenes;
    if (R.truth(R.eq(G.show_text, 2))) {
      yield* R.call("puppetsprite", [41, 1]);
    }
    if (R.truth(R.gt(G.p_ctrl, 1))) {
      yield* R.call("makescanobjects", []);
    }
    yield* R.call("setuplanguage", []);
  },
  *quitstory(R, G) {
    yield* R.call("puppetsprite", [42, 0]);
    yield* R.call("killsnd", []);
    yield* R.call("killstoryglobs", []);
    yield* R.call("go", ["xit"]);
  },
  *showtext(R, G) {
    let v_thescene;
    if (R.truth(R.eq(G.show_text, 2))) {
      return;
    }
    yield* R.call("puppetsprite", [42, 1]);
    v_thescene = G.c_scene;
    v_thescene = R.deleteChunk("char", 1, 2, v_thescene);
    R.setSprite(42, "member", (yield* R.call("member", [(yield* R.call("integer", [R.add(G.txt_cast, v_thescene)])), 1])));
  },
  *changelanguage(R, G, v_thelanguage) {
    G.p_language = v_thelanguage;
    yield* R.call("setuplanguage", []);
  },
  *setuplanguage(R, G) {
    G.txt_cast = R.memberNumber((yield* R.call("string", [G.p_language])));
    G.snd_folder = R.cat(R.cat(R.cat(R.cat(R.cat(G.snd_path, "P"), G.p_language), G.dir_delim), G.story_name), G.dir_delim);
    yield* R.call("switchlangbtns", []);
  },
  *switchlangbtns(R, G) {
    let v_origcast;
    v_origcast = R.memberNumber((R.cat(G.p_language, "BTN")));
    yield* R.call("duplicate", [(yield* R.call("member", [v_origcast])), (yield* R.call("member", [113, "SHARED"]))]);
    R.set((yield* R.call("member", [113, "SHARED"])), "name", "");
    yield* R.call("duplicate", [(yield* R.call("member", [R.add(v_origcast, 30)])), (yield* R.call("member", [114, "SHARED"]))]);
  },
  *iscene(R, G) {
    let v_lastcast;
    G.c_scene = R.the("framelabel");
    v_lastcast = G.c_scene;
    v_lastcast = R.putChunk("char", 2, 2, v_lastcast, "L");
    yield* R.call("preloadmember", [G.c_scene, v_lastcast]);
    yield* R.call("showtext", []);
  },
  *repeatscene(R, G) {
    yield* R.call("go", [G.c_scene]);
  },
  *makescanobjects(R, G) {
    G.scan_panel = (yield* R.call("new", [(yield* R.call("script", ["mFact"])), 5, "", "clickPanel", "quitPanel"]));
    yield* R.call("externalscan", [G.scan_panel, "scanPanelP"]);
    G.scan_map = (yield* R.call("new", [(yield* R.call("script", ["mFact"])), G.m_c, "", "mapSelect", "quitMap"]));
    yield* R.call("externalscan", [G.scan_map, "scanMap"]);
    G.f_c = R.add((yield* R.call("count", [G.lang_list])), 1);
    G.scan_flag = (yield* R.call("new", [(yield* R.call("script", ["mFact"])), G.f_c, "", "flagScanSelect", "quitFlag"]));
    yield* R.call("externalscan", [G.scan_flag, "scanFlag"]);
  },
  *startscanp(R, G, v_fwd) {
    if (R.truth((R.truth((yield* R.call("objectp", [G.scan_panel]))) ? 0 : 1))) {
      return;
    }
    if (R.truth(v_fwd)) {
      yield* R.call("enablefwdbtn", []);
    } else {
      yield* R.call("disablefwdbtn", []);
    }
    yield* R.call("puppetsprite", [43, 1]);
    yield* R.call("startexternalscan", [G.scan_panel]);
    R.setThe("keydownscript", "mKey SCAN_PANEL");
  },
  *stopscanp(R, G) {
    if (R.truth((R.truth((yield* R.call("objectp", [G.scan_panel]))) ? 0 : 1))) {
      return;
    }
    yield* R.call("puppetsprite", [43, 0]);
    R.setThe("keydownscript", "");
  },
  *autoscanpanel(R, G) {
    if (R.truth(R.eq(G.p_ctrl, 2))) {
      yield* R.call("scan1switch", [G.scan_panel]);
    }
  },
  *scanpanelp(R, G, v_theitem) {
    R.setSprite(43, "member", (yield* R.call("member", [R.add(120, v_theitem), "SHARED"])));
    R.setSprite(43, "loch", R.spriteProp((R.add(43, v_theitem)), "loch"));
    R.setSprite(43, "locv", R.spriteProp((R.add(43, v_theitem)), "locv"));
  },
  *clickpanel(R, G, v_theitem) {
    yield* R.call("stopscanp", []);
    R.setThe("actorlist", []);
    if (R.truth(R.eq(v_theitem, 1))) {
      yield* R.call("nextscene", []);
    } else {
      if (R.truth(R.eq(v_theitem, 2))) {
        yield* R.call("showflagmap", []);
      } else {
        if (R.truth(R.eq(v_theitem, 3))) {
          yield* R.call("showmap", []);
        } else {
          if (R.truth(R.eq(v_theitem, 4))) {
            yield* R.call("quitstory", []);
          } else {
            if (R.truth(R.eq(v_theitem, 5))) {
              yield* R.call("repeatscene", []);
            }
          }
        }
      }
    }
  },
  *quitpanel(R, G) {
    yield* R.call("clickpanel", [4]);
  },
  *disablefwdbtn(R, G) {
    yield* R.call("putmenuitems", [G.scan_panel, [0, 1, 1, 1, 1]]);
  },
  *enablefwdbtn(R, G) {
    yield* R.call("putmenuitems", [G.scan_panel, [1, 1, 1, 1, 1]]);
  },
  *showmap(R, G) {
    G.ret_frame = ((yield* R.call("marker", [0])) - 1);
    yield* R.call("puppetsprite", [42, 0]);
    yield* R.call("go", ["map"]);
  },
  *startscanm(R, G) {
    let v_thepos;
    yield* R.call("puppetsprite", [48, 1]);
    v_thepos = (yield* R.call("integer", [R.chunk("char", 3, (yield* R.call("length", [G.c_scene])), G.c_scene)]));
    if (R.truth((yield* R.call("objectp", [G.scan_map])))) {
      yield* R.call("setcurritem", [G.scan_map, v_thepos]);
      yield* R.call("startexternalscan", [G.scan_map]);
      R.setThe("keydownscript", "mKey SCAN_MAP");
    } else {
      R.setSprite(48, "loch", R.spriteProp((R.add(v_thepos, 1)), "loch"));
      R.setSprite(48, "locv", R.spriteProp((R.add(v_thepos, 1)), "locv"));
    }
  },
  *stopscanm(R, G) {
    yield* R.call("puppetsprite", [48, 0]);
    R.setThe("keydownscript", "");
  },
  *autoscanmap(R, G) {
    if (R.truth(R.eq(G.p_ctrl, 2))) {
      yield* R.call("scan1switch", [G.scan_map]);
    }
  },
  *scanmap(R, G, v_theitem) {
    if (R.truth(R.eq(v_theitem, G.m_c))) {
      R.setSprite(48, "member", (yield* R.call("member", [75, "SHARED"])));
      R.setSprite(48, "loch", R.spriteProp(44, "loch"));
      R.setSprite(48, "locv", R.spriteProp(44, "locv"));
    } else {
      R.setSprite(48, "member", (yield* R.call("member", [71, "SHARED"])));
      R.setSprite(48, "loch", R.spriteProp((R.add(v_theitem, 1)), "loch"));
      R.setSprite(48, "locv", R.spriteProp((R.add(v_theitem, 1)), "locv"));
    }
  },
  *closemap(R, G) {
    yield* R.call("showtext", []);
    yield* R.call("go", [G.ret_frame]);
  },
  *quitmap(R, G) {
    yield* R.call("mapselect", [G.m_c]);
  },
  *showflagmap(R, G) {
    G.ret_frame = ((yield* R.call("marker", [0])) - 1);
    yield* R.call("puppetsprite", [42, 0]);
    yield* R.call("go", ["flagMap"]);
  },
  *startscanf(R, G) {
    let v_thepos;
    yield* R.call("puppetsprite", [48, 1]);
    v_thepos = (yield* R.call("getpos", [G.lang_list, G.p_language]));
    if (R.truth((yield* R.call("objectp", [G.scan_flag])))) {
      yield* R.call("setcurritem", [G.scan_flag, v_thepos]);
      yield* R.call("startexternalscan", [G.scan_flag]);
      R.setThe("keydownscript", "mKey SCAN_FLAG");
    } else {
      R.setSprite(48, "loch", R.spriteProp((R.add(v_thepos, 2)), "loch"));
      R.setSprite(48, "locv", R.spriteProp((R.add(v_thepos, 2)), "locv"));
    }
  },
  *stopscanf(R, G) {
    yield* R.call("puppetsprite", [48, 0]);
    R.setThe("keydownscript", "");
  },
  *autoscanflag(R, G) {
    if (R.truth(R.eq(G.p_ctrl, 2))) {
      yield* R.call("scan1switch", [G.scan_flag]);
    }
  },
  *scanflag(R, G, v_theitem) {
    if (R.truth(R.eq(v_theitem, G.f_c))) {
      R.setSprite(48, "member", (yield* R.call("member", [108, "SHARED"])));
      R.setSprite(48, "loch", R.spriteProp(44, "loch"));
      R.setSprite(48, "locv", R.spriteProp(44, "locv"));
    } else {
      R.setSprite(48, "member", (yield* R.call("member", [102, "SHARED"])));
      R.setSprite(48, "loch", R.spriteProp((R.add(v_theitem, 2)), "loch"));
      R.setSprite(48, "locv", R.spriteProp((R.add(v_theitem, 2)), "locv"));
    }
  },
  *flagscanselect(R, G, v_langnum) {
    let v_thelanguage;
    if (R.truth(R.lt(v_langnum, G.f_c))) {
      v_thelanguage = (yield* R.call("getat", [G.lang_list, v_langnum]));
    } else {
      v_thelanguage = "nochange";
    }
    yield* R.call("flagselect", [v_thelanguage]);
  },
  *flagselect(R, G, v_thelanguage) {
    yield* R.call("stopscanf", []);
    if (R.truth((R.eq(v_thelanguage, "nochange") ? 0 : 1))) {
      yield* R.call("changelanguage", [v_thelanguage]);
    }
    yield* R.call("closeflagmap", []);
  },
  *closeflagmap(R, G) {
    yield* R.call("showtext", []);
    yield* R.call("go", [G.ret_frame]);
  },
  *quitflag(R, G) {
    yield* R.call("flagselect", ["nochange"]);
  },
  *playstsnd(R, G, v_thesnd) {
    R.sound.playfile(1, R.cat(G.snd_folder, v_thesnd));
  },
  *waitstsndlabel(R, G) {
    if (R.truth((yield* R.call("soundbusy", [1])))) {
      yield* R.call("go", [(yield* R.call("marker", [0]))]);
    }
  },
  *waitstsndframe(R, G) {
    if (R.truth((yield* R.call("soundbusy", [1])))) {
      yield* R.call("go", [(R.the("frame") - 1)]);
    }
  },
  *setpuppets(R, G, v_fs, v_ls, v_st) {
    let v_x;
    for (v_x = v_fs; v_x <= v_ls; v_x++) {
      yield* R.call("puppetsprite", [v_x, v_st]);
    }
  },
  *killsnd(R, G) {
    R.sound.stop(1);
    R.sound.stop(2);
  },
  *clickit(R, G) {
    let v_snum, v_cnum, v_theresult;
    v_snum = R.the("clickon");
    v_cnum = R.spriteProp(v_snum, "membernum");
    v_theresult = 1;
    while (R.truth(R.the("stilldown"))) {
      v_theresult = (yield* R.call("rollover", [v_snum]));
      if (R.truth(v_theresult)) {
        R.setSprite(v_snum, "membernum", R.add(v_cnum, 1));
        yield* R.call("puppetsound", ["Klick1 In"]);
        yield* R.call("updatestage", []);
        while (R.truth((yield* R.call("rollover", [v_snum])))) {
          yield;
          if (R.truth((R.truth((R.the("stilldown"))) ? 0 : 1))) {
            break;
          }
        }
        continue;
      }
      R.setSprite(v_snum, "membernum", v_cnum);
      yield* R.call("puppetsound", ["Klick1 Ut"]);
      yield* R.call("updatestage", []);
      while (R.truth((R.truth((yield* R.call("rollover", [v_snum]))) ? 0 : 1))) {
        yield;
        if (R.truth((R.truth((R.the("stilldown"))) ? 0 : 1))) {
          break;
        }
      }
    }
    if (R.truth(v_theresult)) {
      R.setSprite(v_snum, "membernum", v_cnum);
      yield* R.call("puppetsound", ["Klick1 Ut"]);
      yield* R.call("updatestage", []);
    }
    while (R.truth((yield* R.call("soundbusy", [1])))) {
      yield;
      yield* R.call("nothing", []);
    }
    yield* R.call("puppetsound", [0]);
    return v_theresult;
  },
  *ianim(R, G) {
    let v_firstcast, v_lastcast;
    v_firstcast = (yield* R.call("castname", [R.the("framelabel")]));
    v_lastcast = v_firstcast;
    v_firstcast = R.cat(v_firstcast, "F");
    v_firstcast = R.cat(v_firstcast, "L");
    yield* R.call("preloadmember", [v_firstcast, v_lastcast]);
  },
},
scripts: {
7: {
  *mousedown(R, G) {
  },
},
41: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("clickpanel", [4]);
    }
  },
},
42: {
  *exitframe(R, G) {
    yield* R.call("iscene", []);
  },
},
43: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("clickpanel", [2]);
    }
  },
},
44: {
  *exitframe(R, G) {
    yield* R.call("waitstsndlabel", []);
  },
},
45: {
  *exitframe(R, G) {
    yield* R.call("waitstsndframe", []);
  },
},
46: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("clickpanel", [1]);
    }
  },
},
47: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("clickpanel", [3]);
    }
  },
},
48: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("clickpanel", [5]);
    }
  },
},
49: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("mapselect", [(R.the("clickon") - 1)]);
    }
  },
},
103: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("quitflag", []);
    }
  },
},
104: {
  *exitframe(R, G) {
    yield* R.call("startscanf", []);
  },
},
105: {
  *exitframe(R, G) {
    yield* R.call("autoscanflag", []);
  },
},
191: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("flagselect", ["eng"]);
    }
  },
},
192: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("flagselect", ["swe"]);
    }
  },
},
193: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("flagselect", ["fra"]);
    }
  },
},
194: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("flagselect", ["spa"]);
    }
  },
},
195: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("flagselect", ["ger"]);
    }
  },
},
196: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("flagselect", ["jap"]);
    }
  },
},
197: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("flagselect", ["nor"]);
    }
  },
},
198: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("flagselect", ["dan"]);
    }
  },
},
199: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("flagselect", ["fin"]);
    }
  },
},
200: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("flagselect", ["hol"]);
    }
  },
},
201: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("flagselect", ["gbe"]);
    }
  },
},
202: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("flagselect", ["ita"]);
    }
  },
},
},
parents: {
"mfact": {
  *"new"(R, G, me, v_nitms, v_objkeys, v_trmacro, v_exmacro) {
    let v_x;
    me.nitems = v_nitms;
    me.objectkeys = v_objkeys;
    me.trickmacro = v_trmacro;
    me.exitmacro = v_exmacro;
    me.showmenuitems = [];
    for (v_x = 1; v_x <= me.nitems; v_x++) {
      yield* R.call("setat", [me.showmenuitems, v_x, 1]);
    }
    me.ptr1 = 0;
    me.ptr2 = 0;
    me.curritem = (yield* R.call("count", [me.showmenuitems]));
    yield* R.call("getmenuobject", [me]);
    return me;
  },
  *putmenuitems(R, G, me, v_smi) {
    me.showmenuitems = v_smi;
    me.curritem = (yield* R.call("count", [me.showmenuitems]));
    yield* R.call("getmenuobject", [me]);
  },
  *setcurritem(R, G, me, v_theitem) {
    me.curritem = v_theitem;
  },
  *setobjectkeys(R, G, me, v_thekeys) {
    me.objectkeys = v_thekeys;
  },
  *settrickmacro(R, G, me, v_themacro) {
    me.trickmacro = v_themacro;
  },
  *selectlastitem(R, G, me) {
    me.curritem = (yield* R.call("count", [me.showmenuitems]));
  },
  *internalscan(R, G, me, v_firstmenu, v_sprite1, v_sprite2) {
    me.firstmenusprite = v_firstmenu;
    me.ptr1 = v_sprite1;
    me.ptr2 = v_sprite2;
    me.extscan = 0;
  },
  *startinternalscan(R, G, me) {
    if (R.truth(R.lt(G.p_ctrl, 2))) {
    } else {
      if (R.truth(R.eq(G.p_ctrl, 2))) {
        yield* R.call("initmenupointer", [me]);
        me.scantimeout = R.add(R.the("ticks"), G.p_speed2);
      } else {
        if (R.truth(R.eq(G.p_ctrl, 3))) {
          yield* R.call("initmenupointer", [me]);
        }
      }
    }
  },
  *initmenupointer(R, G, me) {
    yield* R.call("puppetsprite", [me.ptr1, 1]);
    if (R.truth((R.eq(me.ptr2, 0) ? 0 : 1))) {
      yield* R.call("puppetsprite", [me.ptr2, 1]);
    }
    yield* R.call("go", [R.add(R.the("frame"), 1)]);
    yield* R.call("setmenuptr", [me]);
  },
  *setmenuptrloc(R, G, me) {
    R.setSprite(me.ptr1, "loch", R.spriteProp((R.add(me.curritem, me.firstmenusprite)), "loch"));
    R.setSprite(me.ptr1, "locv", R.spriteProp((R.add(me.curritem, me.firstmenusprite)), "locv"));
    if (R.truth(R.eq(me.ptr2, 0))) {
      return;
    }
    R.setSprite(me.ptr2, "loch", R.spriteProp((R.add(me.curritem, me.firstmenusprite)), "loch"));
    R.setSprite(me.ptr2, "locv", R.spriteProp((R.add(me.curritem, me.firstmenusprite)), "locv"));
  },
  *externalscan(R, G, me, v_themacro) {
    me.scanmacro = v_themacro;
    me.extscan = 1;
  },
  *startexternalscan(R, G, me) {
    me.scantimeout = R.add(R.the("ticks"), G.p_speed2);
    yield* R.call("setmenuptr", [me]);
  },
  *mkey(R, G, me) {
    if (R.truth(R.lt(G.p_ctrl, 2))) {
      yield* R.call("mousemenukeys", [me]);
    } else {
      if (R.truth(R.eq(G.p_ctrl, 2))) {
        yield* R.call("switch1menukeys", [me]);
      } else {
        if (R.truth(R.eq(G.p_ctrl, 3))) {
          yield* R.call("switch2menukeys", [me]);
        }
      }
    }
  },
  *mousemenukeys(R, G, me) {
    if (R.truth(R.eq(R.the("key"), "0"))) {
      yield* R.call("leavemenu", [me]);
    } else {
      yield* R.call("checkobjkeys", [me]);
    }
  },
  *switch1menukeys(R, G, me) {
    if (R.truth(R.eq(R.the("key"), "2"))) {
      yield* R.call("dotrick", [me, me.curritem]);
    } else {
      if (R.truth(R.eq(R.the("key"), "0"))) {
        yield* R.call("leavemenu", [me]);
      } else {
        yield* R.call("checkobjkeys", [me]);
      }
    }
  },
  *switch2menukeys(R, G, me) {
    if (R.truth(R.eq(R.the("key"), "1"))) {
      if (R.truth(R.gt(R.the("ticks"), G.selecttimeout))) {
        yield* R.call("getmenuobject", [me]);
        yield* R.call("setmenuptr", [me]);
        G.selecttimeout = R.add(R.the("ticks"), G.p_hold);
      }
    } else {
      if (R.truth(R.eq(R.the("key"), "2"))) {
        yield* R.call("dotrick", [me, me.curritem]);
      } else {
        if (R.truth(R.eq(R.the("key"), "0"))) {
          yield* R.call("leavemenu", [me]);
        } else {
          yield* R.call("checkobjkeys", [me]);
        }
      }
    }
  },
  *checkobjkeys(R, G, me) {
    let v_theitem;
    v_theitem = (yield* R.call("offset", [R.the("key"), me.objectkeys]));
    if (R.truth((R.eq(v_theitem, 0) ? 0 : 1))) {
      yield* R.call("dotrick", [me, v_theitem]);
    }
  },
  *setupmenu(R, G, me) {
    let v_x;
    for (v_x = 1; v_x <= (yield* R.call("count", [me.showmenuitems])); v_x++) {
      if (R.truth(R.eq((yield* R.call("getat", [me.showmenuitems, v_x])), 0))) {
        yield* R.call("puppetsprite", [R.add(v_x, me.firstmenusprite), 1]);
      }
    }
  },
  *scan1switch(R, G, me) {
    if (R.truth((R.eq(G.p_ctrl, 2) ? 0 : 1))) {
      return;
    }
    if (R.truth(R.gt(R.the("ticks"), me.scantimeout))) {
      yield* R.call("getmenuobject", [me]);
      yield* R.call("setmenuptr", [me]);
      me.scantimeout = R.add(R.the("ticks"), G.p_speed2);
    }
  },
  *getmenuobject(R, G, me) {
    let v_newobject;
    v_newobject = 0;
    while (R.truth(R.eq(v_newobject, 0))) {
      if (R.truth(R.eq(me.curritem, (yield* R.call("count", [me.showmenuitems]))))) {
        me.curritem = 1;
      } else {
        me.curritem = R.add(me.curritem, 1);
      }
      if (R.truth((yield* R.call("getat", [me.showmenuitems, me.curritem])))) {
        v_newobject = 1;
      }
    }
  },
  *setmenuptr(R, G, me) {
    if (R.truth(G.ctrl_snd)) {
      yield* R.call("puppetsound", ["Klick"]);
    }
    if (R.truth(R.eq(me.extscan, 1))) {
      yield* R.call("do", [R.cat(R.cat(me.scanmacro, " "), me.curritem)]);
    } else {
      yield* R.call("setmenuptrloc", [me]);
    }
    yield* R.call("updatestage", []);
    if (R.truth((R.truth(G.ctrl_snd) ? 0 : 1))) {
      return;
    }
    while (R.truth((yield* R.call("soundbusy", [1])))) {
      yield;
    }
    yield* R.call("puppetsound", [0]);
  },
  *leavemenu(R, G, me) {
    if (R.truth(R.eq(me.exitmacro, "nothing"))) {
      return;
    }
    R.setThe("keydownscript", "");
    if (R.truth(R.eq(me.extscan, 0))) {
      yield* R.call("killptr", [me]);
    }
    yield* R.call("do", [me.exitmacro]);
  },
  *dotrick(R, G, me, v_thetrick) {
    yield* R.call("do", [R.cat(R.cat(me.trickmacro, " "), v_thetrick)]);
  },
  *killptr(R, G, me) {
    yield* R.call("puppetsprite", [me.ptr1, 0]);
    if (R.truth((R.eq(me.ptr2, 0) ? 0 : 1))) {
      yield* R.call("puppetsprite", [me.ptr2, 0]);
    }
  },
},
},
}
