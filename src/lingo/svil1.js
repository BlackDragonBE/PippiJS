// Translated from the Lingo of SVIL1 by pipeline/lingo2js.py.
export default {
movie: {
  *initpgm(R, G) {
    G.story_name = "PL";
    yield* R.call("initstory", [26]);
    yield* R.call("go", ["PF1"]);
  },
  *jumpinto(R, G) {
    if (R.truth(R.eq(G.show_text, 2))) {
      yield* R.call("puppetsprite", [41, 1]);
    }
    yield* R.call("setuplanguage", []);
    yield* R.call("go", [(yield* R.call("marker", [1]))]);
  },
  *goback(R, G) {
    yield* R.call("go", [1, "RGARD"]);
  },
  *nextscene(R, G) {
    yield* R.call("puppetsprite", [42, 0]);
    yield* R.call("go", [(yield* R.call("label", [2]))]);
  },
  *mapselect(R, G, v_thescene) {
    let v_thelabel;
    yield* R.call("stopscanm", []);
    if (R.truth(R.eq(v_thescene, G.m_c))) {
      yield* R.call("closemap", []);
    } else {
      v_thescene = (yield* R.call("integer", [v_thescene]));
      v_thelabel = R.cat("S", v_thescene);
      if (R.truth(R.gt(v_thescene, 13))) {
        yield* R.call("go", [v_thelabel, "SVIL2"]);
      } else {
        yield* R.call("go", [R.cat("PF", v_thescene)]);
      }
    }
  },
},
scripts: {
5: {
  *exitframe(R, G) {
    yield* R.call("go", [(R.the("frame") - 1)]);
  },
},
21: {
  *exitframe(R, G) {
    yield* R.call("autoscanpanel", []);
  },
},
22: {
  *exitframe(R, G) {
    yield* R.call("initpgm", []);
  },
},
23: {
  *exitframe(R, G) {
    yield* R.call("goback", []);
  },
},
24: {
  *exitframe(R, G) {
    yield* R.call("go", [(yield* R.call("marker", [0]))]);
  },
},
25: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "SVIL2"]);
  },
},
26: {
  *exitframe(R, G) {
    yield* R.call("startscanp", [1]);
  },
},
27: {
  *exitframe(R, G) {
    yield* R.call("go", [(R.the("frame") - 1)]);
  },
},
28: {
  *exitframe(R, G) {
    yield* R.call("startscanm", []);
  },
},
29: {
  *exitframe(R, G) {
    R.sound.fadeout(2, (5 * 60));
  },
},
30: {
  *exitframe(R, G) {
    yield* R.call("autoscanmap", []);
  },
},
31: {
  *exitframe(R, G) {
    yield* R.call("jumpinto", []);
  },
},
51: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL01.AIF"]);
  },
},
52: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL02.AIF"]);
  },
},
53: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL03.AIF"]);
  },
},
54: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL04.AIF"]);
  },
},
55: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL05.AIF"]);
  },
},
56: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL06A.AIF"]);
  },
},
57: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL06B.AIF"]);
  },
},
58: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL07A.AIF"]);
  },
},
59: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL07B.AIF"]);
  },
},
60: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL08.AIF"]);
  },
},
61: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL09.AIF"]);
  },
},
62: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL10A.AIF"]);
  },
},
63: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL10B.AIF"]);
  },
},
64: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL11.AIF"]);
  },
},
65: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL12.AIF"]);
  },
},
66: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL13.AIF"]);
  },
},
},
parents: {
},
}
