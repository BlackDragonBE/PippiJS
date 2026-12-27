// Translated from the Lingo of RKITC by pipeline/lingo2js.py.
export default {
movie: {
  *initpgm(R, G) {
    let v_x;
    if (R.truth(R.eq(G.p_ctrl, 1))) {
      yield* R.call("setpuppets", [41, 47, 1]);
    }
    yield* R.call("makeswitchobj", []);
    yield* R.call("makeanimlist", []);
    for (v_x = 1; v_x <= 4; v_x++) {
      yield* R.call("centerregpoint", [R.cat("r", v_x)]);
    }
  },
  *cleanup(R, G) {
    yield* R.call("killsnd", []);
    yield* R.call("killglobs", []);
  },
  *killglobs(R, G) {
    G.anim_list = G.pi_null;
    G.anim_play = G.pi_null;
    G.sw_obj = G.pi_null;
  },
  *jumpto(R, G, v_thelabel) {
    R.setThe("keydownscript", "");
    if (R.truth(R.gt(G.p_ctrl, 1))) {
      yield* R.call("killptr", [G.sw_obj]);
    }
    yield* R.call("go", [v_thelabel]);
  },
  *castname(R, G, v_thename) {
    if (R.truth(R.eq(v_thename, "Plate2"))) {
      return "Plate1";
    }
    if (R.truth(R.eq(v_thename, "Table1"))) {
      return "Table";
    }
    if (R.truth(R.eq(v_thename, "Floor"))) {
      return "Floor";
    }
    if (R.truth(R.eq(R.chunk("char", 1, 5, v_thename), "Floor"))) {
      return "";
    }
    if (R.truth(R.eq(v_thename, "Borste"))) {
      return "";
    }
    if (R.truth(R.eq(v_thename, "Cups2"))) {
      return "Cups1";
    }
    return v_thename;
  },
  *playmusicsnd(R, G, v_thesnd) {
    R.sound.playfile(1, R.cat(G.music_folder, v_thesnd));
  },
  *makeswitchobj(R, G) {
    G.sw_obj = G.pi_null;
    G.sw_obj = (yield* R.call("birth", [(yield* R.call("script", ["mFact"])), 5, "", "switchSelect", "nothing"]));
    yield* R.call("internalscan", [G.sw_obj, 42, 42, 0]);
  },
  *startswitch(R, G) {
    R.setThe("keydownscript", "mKey SW_OBJ");
    if (R.truth(R.gt(G.p_ctrl, 1))) {
      yield* R.call("startinternalscan", [G.sw_obj]);
    }
  },
  *switchselect(R, G, v_theitem) {
    if (R.truth(R.eq(v_theitem, 1))) {
      yield* R.call("jumpto", ["garden"]);
    } else {
      if (R.truth(R.eq(v_theitem, 2))) {
        yield* R.call("jumpto", ["pancakes"]);
      } else {
        if (R.truth(R.eq(v_theitem, 3))) {
          yield* R.call("jumpto", ["memory"]);
        } else {
          if (R.truth(R.eq(v_theitem, 4))) {
            yield* R.call("jumpto", ["hall"]);
          } else {
            if (R.truth(R.eq(v_theitem, 5))) {
              yield* R.call("jumpto", ["anim"]);
            }
          }
        }
      }
    }
  },
  *makeanimlist(R, G) {
    G.anim_list = (yield* R.call("value", [(yield* R.call("field", ["animList"]))]));
    G.anim_play = 1;
  },
  *playanim(R, G) {
    let v_thelabel;
    while (R.truth(1)) {
      v_thelabel = (yield* R.call("getat", [G.anim_list, G.anim_play]));
      if (R.truth(R.eq(G.anim_play, (yield* R.call("count", [G.anim_list]))))) {
        G.anim_play = 1;
      } else {
        G.anim_play = R.add(G.anim_play, 1);
      }
      if (R.truth((R.eq(v_thelabel, 0) ? 0 : 1))) {
        break;
      }
    }
    yield* R.call("go", [v_thelabel]);
  },
  *killanim(R, G, v_thelabel, v_thecast) {
    let v_thepos;
    v_thepos = (yield* R.call("getpos", [G.anim_list, v_thelabel]));
    if (R.truth((R.eq(v_thepos, 0) ? 0 : 1))) {
      yield* R.call("setat", [G.anim_list, v_thepos, 0]);
    }
    R.set((yield* R.call("member", [v_thecast])), "regpoint", (yield* R.call("point", [150, 150])));
  },
  *centerregpoint(R, G, v_thecast) {
    let v_therect, v_ph, v_pv;
    v_therect = R.get((yield* R.call("member", [v_thecast])), "rect");
    v_ph = R.add((R.div((((yield* R.call("getat", [v_therect, 3])) - (yield* R.call("getat", [v_therect, 1])))), 2)), (yield* R.call("getat", [v_therect, 1])));
    v_pv = R.add((R.div((((yield* R.call("getat", [v_therect, 4])) - (yield* R.call("getat", [v_therect, 2])))), 2)), (yield* R.call("getat", [v_therect, 2])));
    R.set((yield* R.call("member", [v_thecast])), "regpoint", (yield* R.call("point", [v_ph, v_pv])));
  },
},
scripts: {
2: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Floor"]);
  },
},
3: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Plate2"]);
  },
},
4: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Plate1"]);
  },
},
5: {
  *exitframe(R, G) {
    yield* R.call("killanim", ["Plate2", "r4"]);
  },
},
6: {
  *exitframe(R, G) {
    yield* R.call("killanim", ["Plate1", "r3"]);
  },
},
7: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Tulips"]);
  },
},
8: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Curtains"]);
  },
},
9: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Table"]);
  },
},
10: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Stool"]);
  },
},
11: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Floor1"]);
  },
},
12: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Floor2"]);
  },
},
13: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Floor3"]);
  },
},
14: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Carpet"]);
  },
},
15: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Sill"]);
  },
},
16: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Chair1"]);
  },
},
17: {
  *exitframe(R, G) {
    yield* R.call("killanim", ["Cups1", "r1"]);
  },
},
18: {
  *exitframe(R, G) {
    yield* R.call("killanim", ["Cups2", "r2"]);
  },
},
19: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Pan"]);
  },
},
20: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Caterpillar"]);
  },
},
21: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Elephant"]);
  },
},
22: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Chair2"]);
  },
},
23: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Crate"]);
  },
},
24: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Greenthing"]);
  },
},
25: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Cactus"]);
  },
},
26: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Dishbrush"]);
  },
},
27: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Sandwich2"]);
  },
},
28: {
  *exitframe(R, G) {
    yield* R.call("go", ["start"]);
  },
},
29: {
  *exitframe(R, G) {
    yield* R.call("go", [(R.the("frame") - 1)]);
  },
},
30: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Ship"]);
  },
},
31: {
  *exitframe(R, G) {
    yield* R.call("ianim", []);
  },
},
32: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Sink"]);
  },
},
33: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Sandwich1"]);
  },
},
34: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["hall"]);
  },
},
35: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["garden"]);
  },
},
36: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "RGARD"]);
  },
},
37: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["memory"]);
  },
},
38: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "RHALL"]);
  },
},
39: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["pancakes"]);
  },
},
40: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "GMEM"]);
  },
},
41: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "GCAKE"]);
  },
},
42: {
  *exitframe(R, G) {
    yield* R.call("go", [(yield* R.call("marker", [(yield* R.call("random", [6]))]))]);
  },
},
43: {
  *exitframe(R, G) {
    yield* R.call("go", [(yield* R.call("marker", [(yield* R.call("random", [3]))]))]);
  },
},
44: {
  *exitframe(R, G) {
    yield* R.call("cleanup", []);
  },
},
45: {
  *exitframe(R, G) {
    yield* R.call("initpgm", []);
  },
},
46: {
  *exitframe(R, G) {
    yield* R.call("playanim", []);
  },
},
47: {
  *exitframe(R, G) {
    yield* R.call("startswitch", []);
  },
},
48: {
  *exitframe(R, G) {
    yield* R.call("scan1switch", [G.sw_obj]);
  },
},
49: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["anim"]);
  },
},
50: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Cups1"]);
  },
},
51: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Cups2"]);
  },
},
52: {
  *exitframe(R, G) {
    if (R.truth((yield* R.call("soundbusy", [1])))) {
      yield* R.call("go", [(R.the("frame") - 1)]);
    }
  },
},
53: {
  *exitframe(R, G) {
    if (R.truth((yield* R.call("soundbusy", [1])))) {
      yield* R.call("go", [(yield* R.call("marker", [0]))]);
    }
  },
},
},
parents: {
},
}
