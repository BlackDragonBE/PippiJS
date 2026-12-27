// Translated from the Lingo of SVIL2 by pipeline/lingo2js.py.
export default {
movie: {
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
      if (R.truth(R.lt(v_thescene, 14))) {
        yield* R.call("go", [v_thelabel, "SVIL1"]);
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
    yield* R.call("startscanp", [0]);
  },
},
22: {
  *exitframe(R, G) {
    if (R.truth((R.truth((yield* R.call("soundbusy", [1]))) ? 0 : 1))) {
      yield* R.call("go", [(yield* R.call("marker", [1]))]);
    }
  },
},
23: {
  *exitframe(R, G) {
    yield* R.call("startscanp", [1]);
  },
},
24: {
  *exitframe(R, G) {
    yield* R.call("startscanm", []);
  },
},
25: {
  *exitframe(R, G) {
    yield* R.call("go", [(R.the("frame") - 1)]);
  },
},
26: {
  *exitframe(R, G) {
    yield* R.call("autoscanpanel", []);
  },
},
27: {
  *exitframe(R, G) {
    yield* R.call("autoscanmap", []);
  },
},
28: {
  *exitframe(R, G) {
    yield* R.call("go", [(yield* R.call("marker", [0]))]);
  },
},
29: {
  *exitframe(R, G) {
    yield* R.call("jumpinto", []);
  },
},
30: {
  *exitframe(R, G) {
    yield* R.call("goback", []);
  },
},
41: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL14.AIF"]);
  },
},
42: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL15A.AIF"]);
  },
},
43: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL15B.AIF"]);
  },
},
44: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL16.AIF"]);
  },
},
45: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL17A.AIF"]);
  },
},
46: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL17B.AIF"]);
  },
},
47: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL18A.AIF"]);
  },
},
48: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL18B.AIF"]);
  },
},
49: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL19.AIF"]);
  },
},
50: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL20.AIF"]);
  },
},
51: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL21.AIF"]);
  },
},
52: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL22A.AIF"]);
  },
},
53: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL22B.AIF"]);
  },
},
54: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL23A.AIF"]);
  },
},
55: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL23B.AIF"]);
  },
},
56: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL24.AIF"]);
  },
},
57: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL25A.AIF"]);
  },
},
58: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL25B.AIF"]);
  },
},
59: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PL25C.AIF"]);
  },
},
},
parents: {
},
}
