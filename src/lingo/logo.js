// Translated from the Lingo of LOGO by pipeline/lingo2js.py.
export default {
movie: {
  *preloadsplash(R, G, v_thesplash) {
    let v_firstcast, v_lastcast;
    yield* R.call("unloadmember", []);
    v_firstcast = R.cat(v_thesplash, "_F");
    v_lastcast = R.cat(v_thesplash, "_L");
    yield* R.call("preloadmember", [v_firstcast, v_lastcast]);
  },
},
scripts: {
3: {
  *exitframe(R, G) {
    yield* R.call("preloadsplash", ["AHM"]);
  },
},
4: {
  *exitframe(R, G) {
    yield* R.call("starttimer", []);
  },
},
5: {
  *exitframe(R, G) {
    if (R.truth(R.lt(R.the("timer"), ((4 * 60))))) {
      yield* R.call("go", [(R.the("frame") - 1)]);
    }
  },
},
6: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "MENU"]);
  },
},
},
parents: {
},
}
