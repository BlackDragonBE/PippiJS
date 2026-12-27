// Translated from the Lingo of SCAKE by pipeline/lingo2js.py.
export default {
movie: {
  *initpgm(R, G) {
    G.story_name = "PA";
    yield* R.call("initstory", [11]);
  },
  *goback(R, G) {
    yield* R.call("go", [1, "RATTI"]);
  },
  *nextscene(R, G) {
    yield* R.call("puppetsprite", [42, 0]);
    yield* R.call("go", [(yield* R.call("label", [1]))]);
  },
  *mapselect(R, G, v_thescene) {
    yield* R.call("stopscanm", []);
    if (R.truth(R.eq(v_thescene, G.m_c))) {
      yield* R.call("closemap", []);
    } else {
      yield* R.call("go", [R.cat("PF", v_thescene)]);
    }
  },
},
scripts: {
11: {
  *exitframe(R, G) {
    if (R.truth((R.truth((yield* R.call("soundbusy", [1]))) ? 0 : 1))) {
      yield* R.call("go", [(yield* R.call("marker", [1]))]);
    }
  },
},
12: {
  *exitframe(R, G) {
    yield* R.call("goback", []);
  },
},
13: {
  *exitframe(R, G) {
    if (R.truth((yield* R.call("soundbusy", [2])))) {
      yield* R.call("go", [(yield* R.call("label", [0]))]);
    }
  },
},
14: {
  *exitframe(R, G) {
    yield* R.call("go", [(yield* R.call("marker", [0]))]);
  },
},
15: {
  *exitframe(R, G) {
    yield* R.call("initpgm", []);
  },
},
16: {
  *exitframe(R, G) {
    yield* R.call("iscene", []);
  },
},
17: {
  *exitframe(R, G) {
    yield* R.call("startscanp", [0]);
  },
},
18: {
  *exitframe(R, G) {
    yield* R.call("autoscanpanel", []);
  },
},
19: {
  *exitframe(R, G) {
    yield* R.call("autoscanmap", []);
  },
},
20: {
  *exitframe(R, G) {
    yield* R.call("go", [(R.the("frame") - 1)]);
  },
},
21: {
  *exitframe(R, G) {
    yield* R.call("startscanm", []);
  },
},
22: {
  *exitframe(R, G) {
    yield* R.call("startscanp", [1]);
  },
},
41: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PA01.AIF"]);
  },
},
42: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PA02.AIF"]);
  },
},
43: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PA03.AIF"]);
  },
},
44: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PA04A.AIF"]);
  },
},
45: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PA04B.AIF"]);
  },
},
46: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PA05A.AIF"]);
  },
},
47: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PA05B.AIF"]);
  },
},
48: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PA06A.AIF"]);
  },
},
49: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PA06B.AIF"]);
  },
},
50: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PA06C.AIF"]);
  },
},
51: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PA07.AIF"]);
  },
},
52: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PA08.AIF"]);
  },
},
53: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PA09.AIF"]);
  },
},
54: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PA10A.AIF"]);
  },
},
55: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PA10B.AIF"]);
  },
},
},
parents: {
},
}
