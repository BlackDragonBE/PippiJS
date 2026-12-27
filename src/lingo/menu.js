// Translated from the Lingo of MENU by pipeline/lingo2js.py.
export default {
movie: {
  *imenu(R, G) {
    G.p_menu = R.the("movie");
    G.p_hold = 30;
    G.music_folder = (yield* R.call("musicfolder", []));
    yield* R.call("initlanguages", []);
    yield* R.call("initsettings", []);
    yield* R.call("setrunmode", []);
    if (R.truth(R.eq(G.p_language, 0))) {
      yield* R.call("go", ["selLingo"]);
    } else {
      if (R.truth(R.eq(G.run_mode, 2))) {
        yield* R.call("go", ["skipMenu"]);
      } else {
        yield* R.call("showmenu", []);
      }
    }
  },
  *quitbtn(R, G) {
    if (R.truth(R.gt(G.run_mode, 0))) {
      return;
    }
    yield* R.call("writesettings", []);
    yield* R.call("exittofinder", []);
  },
  *setrunmode(R, G) {
    if (R.truth((R.eq((yield* R.call("chartonum", [R.the("key")])), 8) ? 0 : 1))) {
      return;
    }
    if (R.truth((R.truth(R.the("optiondown")) && R.truth(R.the("shiftdown")) ? 1 : 0))) {
      yield* R.call("runmode1", []);
    }
    if (R.truth((R.truth(R.the("controldown")) && R.truth(R.the("shiftdown")) ? 1 : 0))) {
      yield* R.call("runmode2", []);
    }
    yield* R.call("writesettings", []);
  },
  *runmode1(R, G) {
    G.run_mode = 1;
    yield* R.call("alert", [R.cat(R.cat("Entering safe mode 1", "\n"), "(Quit button disabled.)")]);
  },
  *runmode2(R, G) {
    let v_templanguage;
    v_templanguage = G.p_language;
    yield* R.call("setdefaults", []);
    G.run_mode = 2;
    if (R.truth(R.eq(v_templanguage, 0))) {
      G.p_language = (yield* R.call("getat", [G.lang_list, 1]));
    } else {
      G.p_language = v_templanguage;
    }
    yield* R.call("alert", [R.cat(R.cat("Entering safe mode 2", "\n"), "(Title page disabled.)")]);
  },
  *musicfolder(R, G) {
    if (R.truth(G.macintosh)) {
      return R.cat("Pippi CD:", "PIMUSIC:");
    } else {
      return R.cat(R.the("moviepath"), "PIMUSIC\\");
    }
  },
  *startgame(R, G) {
    yield* R.call("go", [1, "RGARD"]);
  },
  *showmenu(R, G) {
    yield* R.call("go", [R.cat("TL", G.p_language)]);
  },
  *playinfo1(R, G) {
    R.playFrame("info1");
  },
  *showsettings(R, G) {
    yield* R.call("updatesettings", []);
    yield* R.call("go", [R.cat("SE", G.p_language)]);
    yield* R.call("showscanctrls", []);
  },
  *settingstotitle(R, G) {
    yield* R.call("puppetsprite", [16, 0]);
    yield* R.call("writesettings", []);
    yield* R.call("showmenu", []);
  },
  *sellingo(R, G, v_thelanguage) {
    yield* R.call("setlanguage", [v_thelanguage]);
    yield* R.call("writesettings", []);
    yield* R.call("showmenu", []);
  },
  *selctrl(R, G, v_thectrl) {
    let v_x;
    for (v_x = 1; v_x <= 3; v_x++) {
      R.set((yield* R.call("member", [R.cat("ctrl", v_x)])), "hilite", 0);
    }
    R.set((yield* R.call("member", [R.cat("ctrl", v_thectrl)])), "hilite", 1);
    G.p_ctrl = v_thectrl;
    yield* R.call("showscanctrls", []);
  },
  *showscanctrls(R, G) {
    let v_thesprite;
    v_thesprite = 17;
    if (R.truth((R.eq(G.p_ctrl, 2) ? 0 : 1))) {
      yield* R.call("puppetsprite", [v_thesprite, 0]);
    } else {
      yield* R.call("puppetsprite", [v_thesprite, 1]);
      R.setSprite(v_thesprite, "loch", (-200));
    }
  },
  *selspeed(R, G, v_thespeed) {
    let v_x;
    for (v_x = 1; v_x <= 3; v_x++) {
      R.set((yield* R.call("member", [R.cat("speed", v_x)])), "hilite", 0);
    }
    R.set((yield* R.call("member", [R.cat("speed", v_thespeed)])), "hilite", 1);
    yield* R.call("setspeed", [v_thespeed]);
  },
  *setspeed(R, G, v_thespeed) {
    G.p_speed = v_thespeed;
    if (R.truth(R.eq(G.p_speed, 1))) {
      G.p_speed2 = 150;
    } else {
      if (R.truth(R.eq(G.p_speed, 2))) {
        G.p_speed2 = 100;
      } else {
        if (R.truth(R.eq(G.p_speed, 3))) {
          G.p_speed2 = 50;
        }
      }
    }
  },
  *sellanguage(R, G, v_thelanguage) {
    yield* R.call("updatelangbtns", [v_thelanguage]);
    yield* R.call("go", [R.add((yield* R.call("label", [R.cat("SE", G.p_language)])), 1)]);
  },
  *updatelangbtns(R, G, v_thelanguage) {
    let v_x;
    for (const item0 of R.list(G.lang_list)) { v_x = item0;
      R.set((yield* R.call("member", [R.cat("LG", v_x)])), "hilite", 0);
    }
    R.set((yield* R.call("member", [R.cat("LG", v_thelanguage)])), "hilite", 1);
    yield* R.call("setlanguage", [v_thelanguage]);
  },
  *selshowtext(R, G, v_theshow) {
    R.set((yield* R.call("member", ["showText1"])), "hilite", 0);
    R.set((yield* R.call("member", ["showText2"])), "hilite", 0);
    R.set((yield* R.call("member", [R.cat("showText", v_theshow)])), "hilite", 1);
    G.show_text = v_theshow;
  },
  *selctrlsnd(R, G) {
    G.ctrl_snd = R.get((yield* R.call("member", ["ctrlSnd"])), "hilite");
  },
  *initlanguages(R, G) {
    G.lang_list = ["swe", "dan", "fin", "nor", "eng", "gbe", "ger", "fra", "spa", "hol", "jap", "ita"];
    if (R.truth(G.macintosh)) {
      G.snd_path = "PIPPI CD:PIPPISND:";
    } else {
      G.snd_path = R.cat(R.the("moviepath"), "PIPPISND\\");
    }
  },
  *setlanguage(R, G, v_thelanguage) {
    G.p_language = v_thelanguage;
  },
  *initsettings(R, G) {
    if (R.truth((R.truth((yield* R.call("readsettings", []))) ? 0 : 1))) {
      yield* R.call("setdefaults", []);
    }
  },
  *setdefaults(R, G) {
    let v_thespeed;
    G.p_ctrl = 1;
    v_thespeed = 2;
    yield* R.call("setspeed", [v_thespeed]);
    G.user_name = "Mr Nilsson";
    G.ctrl_snd = 1;
    G.p_language = 0;
    G.show_text = 1;
    G.run_mode = 0;
  },
  *updatesettings(R, G) {
    yield* R.call("selctrl", [G.p_ctrl]);
    yield* R.call("selspeed", [G.p_speed]);
    R.setField("userName", G.user_name);
    R.set((yield* R.call("member", ["ctrlSnd"])), "hilite", G.ctrl_snd);
    yield* R.call("updatelangbtns", [G.p_language]);
    yield* R.call("selshowtext", [G.show_text]);
  },
  *readsettings(R, G) {
    let v_thedata, v_inlist, v_thelanguage, v_thespeed;
    v_thedata = (yield* R.call("bareadini", ["PIPPI_DATA", "DATA", "Error", G.prefs_file]));
    if (R.truth(R.eq(v_thedata, "Error"))) {
      return 0;
    }
    v_inlist = (yield* R.call("value", [v_thedata]));
    if (R.truth((R.truth((yield* R.call("listp", [v_inlist]))) ? 0 : 1))) {
      return 0;
    }
    G.p_ctrl = (yield* R.call("getaprop", [v_inlist, "pctrl"]));
    G.ctrl_snd = (yield* R.call("getaprop", [v_inlist, "ctrlsnd"]));
    G.user_name = (yield* R.call("getaprop", [v_inlist, "username"]));
    v_thelanguage = (yield* R.call("getaprop", [v_inlist, "planguage"]));
    yield* R.call("setlanguage", [v_thelanguage]);
    G.show_text = (yield* R.call("getaprop", [v_inlist, "showtext"]));
    v_thespeed = (yield* R.call("getaprop", [v_inlist, "pspeed"]));
    yield* R.call("setspeed", [v_thespeed]);
    G.run_mode = (yield* R.call("getaprop", [v_inlist, "pmode"]));
    return 1;
  },
  *writesettings(R, G) {
    let v_outlist, v_okflag;
    v_outlist = R.proplist([]);
    yield* R.call("addprop", [v_outlist, "pctrl", G.p_ctrl]);
    yield* R.call("addprop", [v_outlist, "ctrlsnd", G.ctrl_snd]);
    yield* R.call("addprop", [v_outlist, "username", G.user_name]);
    yield* R.call("addprop", [v_outlist, "planguage", G.p_language]);
    yield* R.call("addprop", [v_outlist, "showtext", G.show_text]);
    yield* R.call("addprop", [v_outlist, "pspeed", G.p_speed]);
    yield* R.call("addprop", [v_outlist, "pmode", G.run_mode]);
    v_okflag = (yield* R.call("bawriteini", ["PIPPI_DATA", "DATA", (yield* R.call("string", [v_outlist])), G.prefs_file]));
    if (R.truth((R.truth(G.macintosh) && R.truth(v_okflag) ? 1 : 0))) {
      if (R.truth((R.eq((yield* R.call("bafiletype", [G.prefs_file])), "pref") ? 0 : 1))) {
        yield* R.call("basetfileinfo", [G.prefs_file, "pref", "cv67"]);
      }
    }
  },
},
scripts: {
11: {
  *exitframe(R, G) {
    yield* R.call("startgame", []);
  },
},
12: {
  *exitframe(R, G) {
    yield* R.call("imenu", []);
  },
},
13: {
  *exitframe(R, G) {
    yield* R.call("go", [(R.the("frame") - 1)]);
  },
},
21: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("startgame", []);
    }
  },
},
22: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("showsettings", []);
    }
  },
},
23: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("playinfo1", []);
    }
  },
},
24: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("quitbtn", []);
    }
  },
},
25: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("settingstotitle", []);
    }
  },
},
26: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      R.playDone();
    }
  },
},
84: {
  *exitframe(R, G) {
    yield* R.call("go", [(yield* R.call("label", [0]))]);
  },
},
129: {
  *mouseup(R, G) {
    yield* R.call("nothing", []);
  },
},
131: {
  *mouseup(R, G) {
    yield* R.call("selctrl", [1]);
  },
},
132: {
  *mouseup(R, G) {
    yield* R.call("selctrl", [2]);
  },
},
133: {
  *mouseup(R, G) {
    yield* R.call("selctrl", [3]);
  },
},
134: {
  *mouseup(R, G) {
    yield* R.call("selspeed", [1]);
  },
},
135: {
  *mouseup(R, G) {
    yield* R.call("selspeed", [2]);
  },
},
136: {
  *mouseup(R, G) {
    yield* R.call("selspeed", [3]);
  },
},
137: {
  *mouseup(R, G) {
    yield* R.call("selshowtext", [1]);
  },
},
138: {
  *mouseup(R, G) {
    yield* R.call("selshowtext", [2]);
  },
},
139: {
  *mouseup(R, G) {
    yield* R.call("selctrlsnd", []);
  },
},
161: {
  *mouseup(R, G) {
    yield* R.call("sellanguage", ["eng"]);
  },
},
162: {
  *mouseup(R, G) {
    yield* R.call("sellanguage", ["swe"]);
  },
},
163: {
  *mouseup(R, G) {
    yield* R.call("sellanguage", ["fra"]);
  },
},
164: {
  *mouseup(R, G) {
    yield* R.call("sellanguage", ["spa"]);
  },
},
165: {
  *mouseup(R, G) {
    yield* R.call("sellanguage", ["ger"]);
  },
},
166: {
  *mouseup(R, G) {
    yield* R.call("sellanguage", ["jap"]);
  },
},
167: {
  *mouseup(R, G) {
    yield* R.call("sellanguage", ["nor"]);
  },
},
168: {
  *mouseup(R, G) {
    yield* R.call("sellanguage", ["dan"]);
  },
},
169: {
  *mouseup(R, G) {
    yield* R.call("sellanguage", ["fin"]);
  },
},
170: {
  *mouseup(R, G) {
    yield* R.call("sellanguage", ["hol"]);
  },
},
171: {
  *mouseup(R, G) {
    yield* R.call("sellanguage", ["gbe"]);
  },
},
172: {
  *mouseup(R, G) {
    yield* R.call("sellanguage", ["ita"]);
  },
},
201: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("sellingo", ["eng"]);
    }
  },
},
202: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("sellingo", ["swe"]);
    }
  },
},
203: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("sellingo", ["fra"]);
    }
  },
},
204: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("sellingo", ["spa"]);
    }
  },
},
205: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("sellingo", ["ger"]);
    }
  },
},
206: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("sellingo", ["jap"]);
    }
  },
},
207: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("sellingo", ["nor"]);
    }
  },
},
208: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("sellingo", ["dan"]);
    }
  },
},
209: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("sellingo", ["fin"]);
    }
  },
},
210: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("sellingo", ["hol"]);
    }
  },
},
211: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("sellingo", ["gbe"]);
    }
  },
},
212: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("sellingo", ["ita"]);
    }
  },
},
},
parents: {
},
}
