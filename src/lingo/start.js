// Translated from the Lingo of START by pipeline/lingo2js.py.
export default {
movie: {
  *initpgm(R, G) {
    yield* R.call("setversion", ["1.4"]);
    G.dev_mode = (yield* R.call("voidp", [G.projector]));
    G.col_depth = 0;
    yield* R.call("initmachinetype", []);
    if (R.truth(R.eq((yield* R.call("filesizes", [])), 0))) {
      yield* R.call("halt", []);
    }
    yield* R.call("checkcolordepth", []);
    yield* R.call("getprefsfile", []);
    yield* R.call("go", ["start"]);
  },
  *abortstartup(R, G) {
    yield* R.call("exittofinder", []);
  },
  *exittofinder(R, G) {
    if (R.truth((R.eq(G.col_depth, 0) ? 0 : 1))) {
      R.setThe("colordepth", G.col_depth);
    }
    yield* R.call("halt", []);
  },
  *startit(R, G) {
    yield* R.call("go", [1, "LOGO"]);
  },
  *setversion(R, G, v_thevers) {
    G.pi_version = v_thevers;
    R.setField("piVers", R.cat("Version ", G.pi_version));
  },
  *initmachinetype(R, G) {
    if (R.truth(G.dev_mode)) {
      G.macintosh = (R.truth((R.eq(R.the("machinetype"), 256))) ? 0 : 1);
    } else {
      G.macintosh = R.eq(G.projector, "mac");
    }
    if (R.truth(G.macintosh)) {
      G.dir_delim = ":";
    } else {
      G.dir_delim = "\\";
    }
  },
  *checkcolordepth(R, G) {
    if (R.truth(G.macintosh)) {
      yield* R.call("macscreen", []);
    } else {
      yield* R.call("pcscreen", []);
    }
  },
  *macscreen(R, G) {
    G.col_depth = R.the("colordepth");
    if (R.truth((R.eq(G.col_depth, 8) ? 0 : 1))) {
      R.setThe("colordepth", 8);
    }
    if (R.truth(R.eq(R.the("colordepth"), 8))) {
      return;
    }
    yield* R.call("go", ["noColor"]);
    yield* R.call("abort", []);
  },
  *pcscreen(R, G) {
    if (R.truth(R.gt(R.the("colordepth"), 7))) {
      return;
    }
    yield* R.call("go", ["noColor"]);
    yield* R.call("abort", []);
  },
  *getprefsfile(R, G) {
    if (R.truth(G.macintosh)) {
      G.prefs_file = R.cat((yield* R.call("basysfolder", ["prefs"])), "Pippi 1.4 prefs");
    } else {
      G.prefs_file = R.cat((yield* R.call("basysfolder", ["windows"])), "Pippi1_4.ini");
    }
  },
  *filesizes(R, G) {
    let v_longname;
    v_longname = R.cat(R.the("pathname"), "PL1");
    if (R.truth(R.eq((yield* R.call("filesize", [v_longname])), 450906112))) {
      return 1;
    }
    if (R.truth(R.eq((yield* R.call("filesize", [v_longname])), 16))) {
      return 1;
    } else {
      return 0;
    }
  },
  *filesize(R, G, v_longname) {
    return (yield* R.call("bafilesize", [v_longname]));
  },
},
scripts: {
11: {
  *exitframe(R, G) {
    yield* R.call("initpgm", []);
  },
},
12: {
  *exitframe(R, G) {
    yield* R.call("abortstartup", []);
  },
},
13: {
  *exitframe(R, G) {
    yield* R.call("startit", []);
  },
},
15: {
  *exitframe(R, G) {
    yield* R.call("go", [(R.the("frame") - 1)]);
  },
},
41: {
  *mouseup(R, G) {
    yield* R.call("abortstartup", []);
  },
},
},
parents: {
},
}
