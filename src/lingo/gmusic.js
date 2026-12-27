// Translated from the Lingo of GMUSIC by pipeline/lingo2js.py.
export default {
movie: {
  *initpgm(R, G) {
    if (R.truth(R.eq(G.p_ctrl, 1))) {
      yield* R.call("setpuppets", [35, 47, 1]);
    }
    G.save_ctrl_snd = G.ctrl_snd;
    G.ctrl_snd = 0;
    yield* R.call("makeswitchobj", []);
    yield* R.call("makelabellist", []);
  },
  *cleanup(R, G) {
    G.ctrl_snd = G.save_ctrl_snd;
    yield* R.call("killsnd", []);
    yield* R.call("killglobs", []);
  },
  *killglobs(R, G) {
    G.song_list = G.pi_null;
    G.save_ctrl_snd = G.pi_null;
    G.m_sound = G.pi_null;
  },
  *preloadstart(R, G) {
    yield* R.call("preloadmember", ["MrNintroF", "MrNintroL"]);
    yield* R.call("preloadmember", ["PippiintroF", "PippiintroL"]);
  },
  *makelabellist(R, G) {
    G.song_list = ["Tommy"];
    yield* R.call("add", [G.song_list, "Annika"]);
    yield* R.call("add", [G.song_list, "MrN"]);
    yield* R.call("add", [G.song_list, "Horse"]);
    yield* R.call("add", [G.song_list, "Pippi"]);
    yield* R.call("add", [G.song_list, "Palm"]);
    yield* R.call("add", [G.song_list, "Mirrortable"]);
    yield* R.call("add", [G.song_list, "Manpainting"]);
    yield* R.call("add", [G.song_list, "Bigpalm"]);
    yield* R.call("add", [G.song_list, "Shortpalm"]);
    yield* R.call("add", [G.song_list, "xit"]);
  },
  *castname(R, G, v_thename) {
    return v_thename;
  },
  *playanim(R, G, v_theanim) {
    let v_animlabel;
    v_animlabel = (yield* R.call("getat", [G.song_list, v_theanim]));
    if (R.truth((R.truth((R.eq(v_animlabel, "xit"))) && R.truth((yield* R.call("objectp", [G.sw_obj]))) ? 1 : 0))) {
      yield* R.call("killptr", [G.sw_obj]);
    }
    yield* R.call("go", [v_animlabel]);
  },
  *everyframe(R, G) {
    yield* R.call("scan1switch", [G.sw_obj]);
    if (R.truth((R.truth((yield* R.call("soundbusy", [1]))) ? 0 : 1))) {
      yield* R.call("restartmusic", []);
    }
  },
  *playmusicsnd(R, G, v_thesnd) {
    G.m_sound = v_thesnd;
    yield* R.call("restartmusic", []);
  },
  *restartmusic(R, G) {
    R.sound.playfile(1, R.cat(G.music_folder, G.m_sound));
  },
  *makeswitchobj(R, G) {
    G.sw_obj = G.pi_null;
    G.sw_obj = (yield* R.call("new", [(yield* R.call("script", ["mFact"])), 11, "", "playAnim", "nothing"]));
    yield* R.call("internalscan", [G.sw_obj, 36, 36, 0]);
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
},
scripts: {
2: {
  *exitframe(R, G) {
    yield* R.call("go", [R.add((yield* R.call("label", [0])), 2)]);
  },
},
3: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "RHALL"]);
  },
},
4: {
  *exitframe(R, G) {
    yield* R.call("cleanup", []);
  },
},
5: {
  *exitframe(R, G) {
    yield* R.call("ianim", []);
  },
},
6: {
  *exitframe(R, G) {
    yield* R.call("preloadstart", []);
  },
},
7: {
  *exitframe(R, G) {
    yield* R.call("initpgm", []);
  },
},
8: {
  *exitframe(R, G) {
    yield* R.call("everyframe", []);
  },
},
9: {
  *exitframe(R, G) {
    yield* R.call("go", [R.add(R.the("frame"), 2)]);
  },
},
10: {
  *exitframe(R, G) {
    yield* R.call("go", [R.add((yield* R.call("label", [0])), 6)]);
  },
},
11: {
  *exitframe(R, G) {
    yield* R.call("playmusicsnd", ["PTECH.AIF"]);
  },
},
12: {
  *exitframe(R, G) {
    yield* R.call("playmusicsnd", ["PCLASS.AIF"]);
  },
},
13: {
  *exitframe(R, G) {
    yield* R.call("playmusicsnd", ["PGRUND.AIF"]);
  },
},
14: {
  *exitframe(R, G) {
    yield* R.call("playmusicsnd", ["PTWIST.AIF"]);
  },
},
15: {
  *exitframe(R, G) {
    yield* R.call("playmusicsnd", ["PJAZZW"]);
  },
},
16: {
  *exitframe(R, G) {
    yield* R.call("playmusicsnd", ["PDRUM.AIF"]);
  },
},
17: {
  *exitframe(R, G) {
    yield* R.call("playmusicsnd", ["PHORSE.AIF"]);
  },
},
18: {
  *exitframe(R, G) {
    yield* R.call("playmusicsnd", ["PDRAG.AIF"]);
  },
},
19: {
  *exitframe(R, G) {
    yield* R.call("playmusicsnd", ["PREAGG.AIF"]);
  },
},
20: {
  *exitframe(R, G) {
    yield* R.call("playmusicsnd", ["PBLGRA.AIF"]);
  },
},
21: {
  *exitframe(R, G) {
    yield* R.call("playmusicsnd", ["PGURA.AIF"]);
  },
},
22: {
  *exitframe(R, G) {
    yield* R.call("startswitch", []);
  },
},
23: {
  *exitframe(R, G) {
    yield* R.call("go", [R.add((yield* R.call("label", [0])), 1)]);
  },
},
31: {
  *mouseup(R, G) {
    yield* R.call("playanim", [1]);
  },
},
32: {
  *mouseup(R, G) {
    yield* R.call("playanim", [2]);
  },
},
33: {
  *mouseup(R, G) {
    yield* R.call("playanim", [3]);
  },
},
34: {
  *mouseup(R, G) {
    yield* R.call("playanim", [4]);
  },
},
35: {
  *mouseup(R, G) {
    yield* R.call("playanim", [5]);
  },
},
36: {
  *mouseup(R, G) {
    yield* R.call("playanim", [6]);
  },
},
37: {
  *mouseup(R, G) {
    yield* R.call("playanim", [7]);
  },
},
38: {
  *mouseup(R, G) {
    yield* R.call("playanim", [8]);
  },
},
39: {
  *mouseup(R, G) {
    yield* R.call("playanim", [9]);
  },
},
40: {
  *mouseup(R, G) {
    yield* R.call("playanim", [10]);
  },
},
41: {
  *mouseup(R, G) {
    yield* R.call("playanim", [11]);
  },
},
},
parents: {
},
}
