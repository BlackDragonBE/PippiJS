// Translated from the Lingo of RHALL by pipeline/lingo2js.py.
export default {
movie: {
  *initpgm(R, G) {
    if (R.truth(R.eq(G.p_ctrl, 1))) {
      yield* R.call("setpuppets", [40, 48, 1]);
    }
    yield* R.call("makeswitchobj", []);
    yield* R.call("makeanimlist", []);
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
  *gotopuzzle(R, G) {
    G.puz_movie = R.the("movie");
    yield* R.call("go", [1, "GPUZ"]);
  },
  *jumpto(R, G, v_thelabel) {
    R.setThe("keydownscript", "");
    if (R.truth(R.gt(G.p_ctrl, 1))) {
      yield* R.call("killptr", [G.sw_obj]);
    }
    yield* R.call("go", [v_thelabel]);
  },
  *castname(R, G, v_thename) {
    return v_thename;
  },
  *makeswitchobj(R, G) {
    G.sw_obj = G.pi_null;
    G.sw_obj = (yield* R.call("new", [(yield* R.call("script", ["mFact"])), 7, "", "switchSelect", "nothing"]));
    yield* R.call("internalscan", [G.sw_obj, 41, 41, 0]);
  },
  *startswitch(R, G) {
    R.setThe("keydownscript", "mKey SW_OBJ");
    if (R.truth(R.gt(G.p_ctrl, 1))) {
      yield* R.call("startinternalscan", [G.sw_obj]);
    }
  },
  *switchselect(R, G, v_theitem) {
    if (R.truth(R.eq(v_theitem, 1))) {
      yield* R.call("jumpto", ["kitchen"]);
    } else {
      if (R.truth(R.eq(v_theitem, 2))) {
        yield* R.call("jumpto", ["puzzle"]);
      } else {
        if (R.truth(R.eq(v_theitem, 3))) {
          yield* R.call("jumpto", ["music"]);
        } else {
          if (R.truth(R.eq(v_theitem, 4))) {
            yield* R.call("jumpto", ["attic"]);
          } else {
            if (R.truth(R.eq(v_theitem, 5))) {
              yield* R.call("jumpto", ["bedroom"]);
            } else {
              if (R.truth(R.eq(v_theitem, 6))) {
                yield* R.call("jumpto", ["garden"]);
              } else {
                if (R.truth(R.eq(v_theitem, 7))) {
                  yield* R.call("jumpto", ["anim"]);
                }
              }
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
},
scripts: {
2: {
  *exitframe(R, G) {
    yield* R.call("startswitch", []);
  },
},
3: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["anim"]);
  },
},
4: {
  *exitframe(R, G) {
    yield* R.call("scan1switch", [G.sw_obj]);
  },
},
11: {
  *exitframe(R, G) {
    yield* R.call("initpgm", []);
  },
},
12: {
  *exitframe(R, G) {
    yield* R.call("go", [(R.the("frame") - 1)]);
  },
},
13: {
  *exitframe(R, G) {
    yield* R.call("cleanup", []);
  },
},
14: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "RGARD"]);
  },
},
15: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["garden"]);
  },
},
16: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "RKITC"]);
  },
},
17: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "RATTI"]);
  },
},
18: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "RBED"]);
  },
},
19: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["bedroom"]);
  },
},
20: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["glass"]);
  },
},
21: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["attic"]);
  },
},
22: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["kitchen"]);
  },
},
23: {
  *exitframe(R, G) {
    yield* R.call("gotopuzzle", []);
  },
},
24: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["puzzle"]);
  },
},
25: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "GMUSIC"]);
  },
},
26: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["music"]);
  },
},
27: {
  *exitframe(R, G) {
    yield* R.call("ianim", []);
  },
},
28: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["bat"]);
  },
},
29: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["jacket"]);
  },
},
30: {
  *exitframe(R, G) {
    yield* R.call("go", ["start"]);
  },
},
31: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["cuckooclock"]);
  },
},
32: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["wormcan"]);
  },
},
33: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["wormcan2"]);
  },
},
34: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Clown"]);
  },
},
35: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["dollwagon"]);
  },
},
36: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["trousers"]);
  },
},
37: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Duckumbrella"]);
  },
},
38: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["handkerchief"]);
  },
},
39: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["armchair"]);
  },
},
40: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["dollhair"]);
  },
},
41: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Lamp"]);
  },
},
42: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Fishingrod"]);
  },
},
43: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Mirror"]);
  },
},
44: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Bowl"]);
  },
},
45: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["bucket"]);
  },
},
46: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Rug"]);
  },
},
47: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Stocking"]);
  },
},
48: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["dress"]);
  },
},
49: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["mouse"]);
  },
},
50: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["doll"]);
  },
},
51: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["carpet"]);
  },
},
52: {
  *exitframe(R, G) {
    yield* R.call("playanim", []);
  },
},
107: {
  *mouseup(R, G) {
  },
},
},
parents: {
},
}
