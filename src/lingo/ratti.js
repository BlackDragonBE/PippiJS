// Translated from the Lingo of RATTI by pipeline/lingo2js.py.
export default {
movie: {
  *initpgm(R, G) {
    if (R.truth(R.eq(G.p_ctrl, 1))) {
      yield* R.call("setpuppets", [40, 47, 1]);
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
    G.croc_anim = G.pi_null;
    G.cage_anim = G.pi_null;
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
    if (R.truth(R.eq(v_thename, "Hole2"))) {
      return "Hole1";
    }
    if (R.truth(R.eq(v_thename, "Hole3"))) {
      return "Hole1";
    }
    if (R.truth(R.contains(v_thename, "Cage"))) {
      return "Cage";
    }
    return v_thename;
  },
  *playcroc(R, G) {
    if (R.truth((R.truth((yield* R.call("integerp", [G.croc_anim]))) ? 0 : 1))) {
      G.croc_anim = 1;
    } else {
      if (R.truth(R.eq(G.croc_anim, 3))) {
        G.croc_anim = 1;
      } else {
        G.croc_anim = R.add(G.croc_anim, 1);
      }
    }
    yield* R.call("go", [R.cat("Croc", G.croc_anim)]);
  },
  *playcage(R, G) {
    if (R.truth((R.truth((yield* R.call("integerp", [G.cage_anim]))) ? 0 : 1))) {
      G.cage_anim = 1;
    } else {
      if (R.truth(R.eq(G.cage_anim, 3))) {
        G.cage_anim = 1;
      } else {
        G.cage_anim = R.add(G.cage_anim, 1);
      }
    }
    yield* R.call("go", [R.cat("Cage", G.cage_anim)]);
  },
  *makeswitchobj(R, G) {
    G.sw_obj = G.pi_null;
    G.sw_obj = (yield* R.call("new", [(yield* R.call("script", ["mFact"])), 6, "", "switchSelect", "nothing"]));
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
      yield* R.call("jumpto", ["hall"]);
    } else {
      if (R.truth(R.eq(v_theitem, 2))) {
        yield* R.call("jumpto", ["pancake"]);
      } else {
        if (R.truth(R.eq(v_theitem, 3))) {
          yield* R.call("jumpto", ["garden"]);
        } else {
          if (R.truth(R.eq(v_theitem, 4))) {
            yield* R.call("jumpto", ["clothes"]);
          } else {
            if (R.truth(R.eq(v_theitem, 5))) {
              yield* R.call("jumpto", ["puzzle"]);
            } else {
              if (R.truth(R.eq(v_theitem, 6))) {
                yield* R.call("jumpto", ["anim"]);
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
    yield* R.call("go", ["Start"]);
  },
},
3: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Mask3"]);
  },
},
4: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Mask4"]);
  },
},
5: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Mask5"]);
  },
},
6: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Mask7"]);
  },
},
7: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Mask6"]);
  },
},
8: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Mask8"]);
  },
},
9: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Mask9"]);
  },
},
10: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Bike"]);
  },
},
11: {
  *exitframe(R, G) {
    yield* R.call("ianim", []);
  },
},
12: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Hole1"]);
  },
},
13: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Hole2"]);
  },
},
14: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Hole3"]);
  },
},
15: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Trap"]);
  },
},
16: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Lucka"]);
  },
},
17: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Bongo"]);
  },
},
18: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Bagman"]);
  },
},
19: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Bagshot"]);
  },
},
20: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Crocodile"]);
  },
},
21: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Cage"]);
  },
},
22: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["YoYo"]);
  },
},
23: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Coffin"]);
  },
},
24: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Horn"]);
  },
},
25: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Arrows"]);
  },
},
26: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Spider"]);
  },
},
27: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Shield"]);
  },
},
28: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Spear"]);
  },
},
29: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Bigbox"]);
  },
},
30: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Smallbox"]);
  },
},
31: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "RHALL"]);
  },
},
32: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "RGARD"]);
  },
},
33: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["garden"]);
  },
},
34: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["hall"]);
  },
},
35: {
  *exitframe(R, G) {
    yield* R.call("go", [(R.the("frame") - 1)]);
  },
},
36: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["clothes"]);
  },
},
37: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "GCLOTH"]);
  },
},
38: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Key"]);
  },
},
39: {
  *exitframe(R, G) {
    yield* R.call("cleanup", []);
  },
},
40: {
  *exitframe(R, G) {
    yield* R.call("initpgm", []);
  },
},
41: {
  *exitframe(R, G) {
    yield* R.call("startswitch", []);
  },
},
42: {
  *exitframe(R, G) {
    yield* R.call("playanim", []);
  },
},
43: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "SCAKE"]);
  },
},
44: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["pancake"]);
  },
},
45: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["anim"]);
  },
},
46: {
  *exitframe(R, G) {
    yield* R.call("scan1switch", [G.sw_obj]);
  },
},
47: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Hole4"]);
  },
},
48: {
  *exitframe(R, G) {
    yield* R.call("gotopuzzle", []);
  },
},
49: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["puzzle"]);
  },
},
50: {
  *exitframe(R, G) {
    yield* R.call("playcroc", []);
  },
},
51: {
  *exitframe(R, G) {
    yield* R.call("playcage", []);
  },
},
},
parents: {
},
}
