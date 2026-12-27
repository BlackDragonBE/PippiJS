// Translated from the Lingo of STRAM by pipeline/lingo2js.py.
export default {
movie: {
  *initpgm(R, G) {
    G.story_name = "PT";
    yield* R.call("initstory", [29]);
  },
  *goback(R, G) {
    yield* R.call("go", [1, "RBED"]);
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
  *playhuvva(R, G) {
    R.sound.playfile(2, R.cat(G.music_folder, "HUVVA.AIF"));
  },
},
scripts: {
5: {
  *exitframe(R, G) {
    yield* R.call("go", [(R.the("frame") - 1)]);
  },
},
11: {
  *exitframe(R, G) {
    yield* R.call("add", [R.the("actorlist"), (yield* R.call("new", [(yield* R.call("script", ["randomSound"]))]))]);
  },
},
12: {
  *exitframe(R, G) {
    yield* R.call("playhuvva", []);
  },
},
13: {
  *exitframe(R, G) {
    R.sound.stop(2);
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
    yield* R.call("goback", []);
  },
},
17: {
  *exitframe(R, G) {
    yield* R.call("startscanm", []);
  },
},
18: {
  *exitframe(R, G) {
    yield* R.call("startscanp", [1]);
  },
},
19: {
  *exitframe(R, G) {
    yield* R.call("startscanp", [0]);
  },
},
20: {
  *exitframe(R, G) {
    if (R.truth((R.truth((yield* R.call("soundbusy", [1]))) ? 0 : 1))) {
      yield* R.call("go", [(yield* R.call("marker", [1]))]);
    }
  },
},
21: {
  *exitframe(R, G) {
    yield* R.call("go", [(R.the("frame") - 1)]);
  },
},
22: {
  *exitframe(R, G) {
    yield* R.call("autoscanmap", []);
  },
},
23: {
  *exitframe(R, G) {
    yield* R.call("autoscanpanel", []);
  },
},
41: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT01.AIF"]);
  },
},
42: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT02.AIF"]);
  },
},
43: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT03.AIF"]);
  },
},
44: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT04.AIF"]);
  },
},
45: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT05A.AIF"]);
  },
},
46: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT05B.AIF"]);
  },
},
47: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT05C.AIF"]);
  },
},
48: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT06.AIF"]);
  },
},
49: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT07.AIF"]);
  },
},
50: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT08.AIF"]);
  },
},
51: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT09.AIF"]);
  },
},
52: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT10A.AIF"]);
  },
},
53: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT10B.AIF"]);
  },
},
54: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT11.AIF"]);
  },
},
55: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT12.AIF"]);
  },
},
56: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT13.AIF"]);
  },
},
57: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT14A.AIF"]);
  },
},
58: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT14B.AIF"]);
  },
},
59: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT14C.AIF"]);
  },
},
60: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT15.AIF"]);
  },
},
61: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT16.AIF"]);
  },
},
62: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT17.AIF"]);
  },
},
63: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT18.AIF"]);
  },
},
64: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT19A.AIF"]);
  },
},
65: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT19B.AIF"]);
  },
},
66: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT20A.AIF"]);
  },
},
67: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT20B.AIF"]);
  },
},
68: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT21A.AIF"]);
  },
},
69: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT21B.AIF"]);
  },
},
70: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT22A.AIF"]);
  },
},
71: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT22B.AIF"]);
  },
},
72: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT23A.AIF"]);
  },
},
73: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT23B.AIF"]);
  },
},
74: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT24A.AIF"]);
  },
},
75: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT24B.AIF"]);
  },
},
76: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT25.AIF"]);
  },
},
77: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT26.AIF"]);
  },
},
78: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT27.AIF"]);
  },
},
79: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT28.AIF"]);
  },
},
80: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT29A.AIF"]);
  },
},
81: {
  *exitframe(R, G) {
    yield* R.call("playstsnd", ["PT29B.AIF"]);
  },
},
},
parents: {
"randomsound": {
  *"new"(R, G, me) {
    me.mysounds = ["UGGLA.AIF", "SYRSA.AIF"];
    yield* R.call("startmytimer", [me]);
    return me;
  },
  *stepframe(R, G, me) {
    if (R.truth(R.gt(R.the("ticks"), me.mytimeout))) {
      yield* R.call("playsnd", [me]);
    }
  },
  *startmytimer(R, G, me) {
    me.mytimeout = R.add(R.add(R.the("ticks"), 600), (yield* R.call("random", [300])));
  },
  *playsnd(R, G, me) {
    if (R.truth((yield* R.call("soundbusy", [2])))) {
      return;
    }
    R.sound.playfile(2, R.cat(G.music_folder, (yield* R.call("getat", [me.mysounds, (yield* R.call("random", [(yield* R.call("count", [me.mysounds]))]))]))));
    yield* R.call("startmytimer", [me]);
  },
},
},
}
