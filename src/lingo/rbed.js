// Translated from the Lingo of RBED by pipeline/lingo2js.py.
export default {
movie: {
  *initpgm(R, G) {
    if (R.truth(R.eq(G.p_ctrl, 1))) {
      yield* R.call("setpuppets", [40, 46, 1]);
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
    G.sw_obj = (yield* R.call("new", [(yield* R.call("script", ["mFact"])), 5, "", "switchSelect", "nothing"]));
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
        yield* R.call("jumpto", ["puzzle"]);
      } else {
        if (R.truth(R.eq(v_theitem, 3))) {
          yield* R.call("jumpto", ["tramps"]);
        } else {
          if (R.truth(R.eq(v_theitem, 4))) {
            yield* R.call("jumpto", ["garden"]);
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
},
scripts: {
2: {
  *exitframe(R, G) {
    yield* R.call("go", [(R.the("frame") - 1)]);
  },
},
3: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Can"]);
  },
},
4: {
  *exitframe(R, G) {
    yield* R.call("ianim", []);
  },
},
5: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Teddy"]);
  },
},
6: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Cupboard"]);
  },
},
7: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Alarmclock"]);
  },
},
8: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Toothbrush"]);
  },
},
9: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Bigflower"]);
  },
},
10: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Smallflower"]);
  },
},
11: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Bedlamp"]);
  },
},
12: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Switch"]);
  },
},
13: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Sock"]);
  },
},
14: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Carpet"]);
  },
},
15: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Mouse"]);
  },
},
16: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Needle"]);
  },
},
17: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Candy"]);
  },
},
18: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Pippipainting"]);
  },
},
19: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Tramps"]);
  },
},
20: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Paper"]);
  },
},
21: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Toothpaste"]);
  },
},
22: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Boatpainting"]);
  },
},
23: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Bag"]);
  },
},
24: {
  *exitframe(R, G) {
    yield* R.call("go", ["Start"]);
  },
},
25: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "RHALL"]);
  },
},
26: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "RGARD"]);
  },
},
27: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["hall"]);
  },
},
28: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["garden"]);
  },
},
29: {
  *exitframe(R, G) {
    yield* R.call("gotopuzzle", []);
  },
},
30: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["puzzle"]);
  },
},
31: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "STRAM"]);
  },
},
32: {
  *exitframe(R, G) {
    yield* R.call("cleanup", []);
  },
},
33: {
  *exitframe(R, G) {
    yield* R.call("playanim", []);
  },
},
34: {
  *exitframe(R, G) {
    yield* R.call("startswitch", []);
  },
},
35: {
  *exitframe(R, G) {
    yield* R.call("initpgm", []);
  },
},
36: {
  *exitframe(R, G) {
    yield* R.call("scan1switch", [G.sw_obj]);
  },
},
37: {
  *exitframe(R, G) {
    if (R.truth((yield* R.call("soundbusy", [2])))) {
      yield* R.call("go", [(R.the("frame") - 1)]);
    }
  },
},
38: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Pippibed"]);
  },
},
39: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["Puzzlebox"]);
  },
},
40: {
  *mouseup(R, G) {
    yield* R.call("jumpto", ["anim"]);
  },
},
},
parents: {
},
}
