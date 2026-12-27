// Translated from the Lingo of RGARD by pipeline/lingo2js.py.
export default {
movie: {
  *initpgm(R, G) {
    if (R.truth(R.eq(G.p_ctrl, 1))) {
      yield* R.call("setpuppets", [10, 13, 1]);
    }
    if (R.truth(R.eq(G.run_mode, 2))) {
      yield* R.call("duplicate", [(yield* R.call("member", [63])), 61]);
    }
    yield* R.call("makeswitchobj", []);
  },
  *cleanup(R, G) {
    yield* R.call("killsnd", []);
    yield* R.call("killglobs", []);
  },
  *killglobs(R, G) {
    G.sw_obj = G.pi_null;
  },
  *jumpto(R, G, v_thelabel) {
    R.setThe("keydownscript", "");
    if (R.truth(R.gt(G.p_ctrl, 1))) {
      yield* R.call("killptr", [G.sw_obj]);
    }
    yield* R.call("go", [v_thelabel]);
  },
  *makeswitchobj(R, G) {
    G.sw_obj = G.pi_null;
    G.sw_obj = (yield* R.call("new", [(yield* R.call("script", ["mFact"])), 2, "", "switchSelect", "nothing"]));
    yield* R.call("internalscan", [G.sw_obj, 11, 11, 0]);
  },
  *startswitch(R, G) {
    R.setThe("keydownscript", "mKey SW_OBJ2");
    if (R.truth(R.gt(G.p_ctrl, 1))) {
      yield* R.call("startinternalscan", [G.sw_obj]);
    }
  },
  *switchselect(R, G, v_theitem) {
    if (R.truth(R.eq(v_theitem, 1))) {
      yield* R.call("jumpto", ["p1"]);
    } else {
      if (R.truth(R.eq(v_theitem, 2))) {
        yield* R.call("jumpto", ["p2"]);
      }
    }
  },
  *gotomenu(R, G) {
    yield* R.call("go", [R.cat("TL", G.p_language), G.p_menu]);
  },
},
scripts: {
2: {
  *exitframe(R, G) {
    yield* R.call("initpgm", []);
  },
},
3: {
  *exitframe(R, G) {
    yield* R.call("go", [(R.the("frame") - 2)]);
  },
},
4: {
  *mousedown(R, G) {
    if (R.truth((yield* R.call("clickit", [])))) {
      yield* R.call("jumpto", ["p3"]);
    }
  },
},
5: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["p1"]);
  },
},
6: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["p2"]);
  },
},
7: {
  *exitframe(R, G) {
    yield* R.call("gotomenu", []);
  },
},
8: {
  *exitframe(R, G) {
    yield* R.call("cleanup", []);
  },
},
9: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "RHALL"]);
  },
},
10: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "SVIL1"]);
  },
},
11: {
  *exitframe(R, G) {
    yield* R.call("startswitch", []);
  },
},
12: {
  *exitframe(R, G) {
    yield* R.call("scan1switch", [G.sw_obj]);
  },
},
},
parents: {
},
}
