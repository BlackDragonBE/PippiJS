// Translated from the Lingo of GCLOTH by pipeline/lingo2js.py.
export default {
movie: {
  *initpgm(R, G) {
    G.b_sprite = 5;
    G.s1_sprite = 24;
    G.s2_sprite = 25;
    yield* R.call("setpuppets", [14, 18, 1]);
    yield* R.call("setpuppets", [22, 23, 1]);
    yield* R.call("setstartlook", []);
    yield* R.call("makescanobjects", []);
  },
  *setstartlook(R, G) {
    yield* R.call("selshoes", [7]);
    yield* R.call("seldress", [7]);
    yield* R.call("selhat", [7]);
    yield* R.call("selxtra", [7]);
  },
  *makescanobjects(R, G) {
    G.scan_1 = 0;
    G.scan_2 = 0;
    G.scan_1 = (yield* R.call("new", [(yield* R.call("script", ["mFact"])), 6, "", "selBox", "quitGame"]));
    G.scan_2 = (yield* R.call("new", [(yield* R.call("script", ["mFact"])), 8, "", "selItem", "closeBox"]));
    if (R.truth(R.lt(G.p_ctrl, 2))) {
      return;
    }
    yield* R.call("puppetsprite", [G.s1_sprite, 1]);
    yield* R.call("puppetsprite", [G.s2_sprite, 1]);
    yield* R.call("externalscan", [G.scan_1, "scanBox"]);
    yield* R.call("internalscan", [G.scan_2, 5, 25, 0]);
  },
  *quitgame(R, G) {
    yield* R.call("puppetsound", [0]);
    yield* R.call("killsnd", []);
    R.setThe("keydownscript", "");
    yield* R.call("setpuppets", [14, 18, 0]);
    yield* R.call("setpuppets", [22, 23, 0]);
    yield* R.call("puppetsprite", [G.s1_sprite, 0]);
    yield* R.call("puppetsprite", [G.s2_sprite, 0]);
    yield* R.call("killglobs", []);
    yield* R.call("go", ["xit"]);
  },
  *killglobs(R, G) {
    G.scan_1 = G.p_null;
    G.scan_2 = G.p_null;
    G.s1_sprite = G.p_null;
    G.s2_sprite = G.p_null;
    G.k_sprites = G.p_null;
    G.k_casts = G.p_null;
    G.k_frame = G.p_null;
    G.b_sprite = G.p_null;
    G.k_box = G.p_null;
    G.k_item = G.p_null;
  },
  *scan1(R, G) {
    yield* R.call("scan1switch", [G.scan_1]);
  },
  *scan2(R, G) {
    yield* R.call("scan1switch", [G.scan_2]);
  },
  *scanbox(R, G, v_thebox) {
    R.setSprite(G.s1_sprite, "member", (yield* R.call("member", [R.cat("bh", v_thebox)])));
    R.setSprite(G.s1_sprite, "loch", R.spriteProp((R.add(G.b_sprite, v_thebox)), "loch"));
    R.setSprite(G.s1_sprite, "locv", R.spriteProp((R.add(G.b_sprite, v_thebox)), "locv"));
  },
  *selbox(R, G, v_thebox) {
    G.k_box = v_thebox;
    R.setSprite(G.s1_sprite, "locv", 500);
    if (R.truth(R.lt(v_thebox, 6))) {
      yield* R.call("go", ["openBox"]);
    } else {
      yield* R.call("leavemenu", [G.scan_1]);
    }
  },
  *showbox(R, G) {
    yield* R.call("go", [R.cat("b", G.k_box)]);
    yield* R.call("setcurritem", [G.scan_2, 1]);
    yield* R.call("startinternalscan", [G.scan_2]);
    R.setThe("keydownscript", "mKey SCAN_2");
  },
  *closebox(R, G) {
    yield* R.call("killptr", [G.scan_2]);
    yield* R.call("go", ["chest"]);
    R.setThe("keydownscript", "mKey SCAN_1");
    if (R.truth(R.eq(G.p_ctrl, 1))) {
      return;
    }
    yield* R.call("setcurritem", [G.scan_1, 1]);
    yield* R.call("startexternalscan", [G.scan_1]);
  },
  *selitem(R, G, v_theitem) {
    if (R.truth(R.eq(v_theitem, 8))) {
      yield* R.call("closebox", []);
      return;
    }
    G.k_item = v_theitem;
    if (R.truth(R.eq(G.k_box, 1))) {
      yield* R.call("selshoes", [v_theitem]);
    } else {
      if (R.truth(R.eq(G.k_box, 2))) {
        yield* R.call("selhat", [v_theitem]);
      } else {
        if (R.truth(R.eq(G.k_box, 3))) {
          yield* R.call("selcost", [v_theitem]);
        } else {
          if (R.truth(R.eq(G.k_box, 4))) {
            yield* R.call("seldress", [v_theitem]);
          } else {
            if (R.truth(R.eq(G.k_box, 5))) {
              yield* R.call("selxtra", [v_theitem]);
            }
          }
        }
      }
    }
  },
  *selshoes(R, G, v_theshoes) {
    R.setSprite(17, "member", (yield* R.call("member", [R.cat("shoes", v_theshoes)])));
    if (R.truth(R.eq(v_theshoes, 6))) {
      yield* R.call("playanim", ["anim16", [17]]);
    } else {
      if (R.truth(R.eq(v_theshoes, 3))) {
        yield* R.call("playanim", ["anim13", []]);
      } else {
        if (R.truth(R.eq(v_theshoes, 4))) {
          yield* R.call("playanim", ["anim14", []]);
        }
      }
    }
  },
  *selhat(R, G, v_thehat) {
    R.setSprite(23, "member", (yield* R.call("member", [R.cat("hat", v_thehat)])));
    if (R.truth(R.eq(v_thehat, 4))) {
      yield* R.call("playanim", ["anim24", [23]]);
    } else {
      if (R.truth(R.eq(v_thehat, 6))) {
        yield* R.call("playanim", ["anim26", [23]]);
      } else {
        if (R.truth(R.eq(v_thehat, 1))) {
          yield* R.call("playanim", ["anim21", [23]]);
        }
      }
    }
  },
  *selcost(R, G, v_thecost) {
    R.setSprite(16, "member", (yield* R.call("member", [R.cat("cost", v_thecost)])));
    if (R.truth(R.eq(v_thecost, 1))) {
      R.setSprite(18, "member", (yield* R.call("member", ["cost1"])));
    } else {
      R.setSprite(18, "member", (yield* R.call("member", ["noItem"])));
    }
    if (R.truth(R.eq(v_thecost, 4))) {
      yield* R.call("playanim", ["anim34", []]);
    }
    if (R.truth(R.eq(v_thecost, 6))) {
      yield* R.call("playanim", ["anim36", []]);
    }
    if (R.truth(R.eq(v_thecost, 3))) {
      yield* R.call("playanim", ["anim33", []]);
    }
  },
  *seldress(R, G, v_thedress) {
    R.setSprite(16, "member", (yield* R.call("member", [R.cat("dress", v_thedress)])));
    if (R.truth(R.eq(v_thedress, 4))) {
      R.setSprite(18, "member", (yield* R.call("member", ["dress4"])));
    } else {
      if (R.truth(R.eq(v_thedress, 1))) {
        R.setSprite(18, "member", (yield* R.call("member", ["dress1"])));
      } else {
        if (R.truth(R.eq(v_thedress, 2))) {
          R.setSprite(18, "member", (yield* R.call("member", ["dress2"])));
        } else {
          R.setSprite(18, "member", (yield* R.call("member", ["noItem"])));
        }
      }
    }
    if (R.truth((R.truth(R.the("shiftdown")) && R.truth(R.the("controldown")) ? 1 : 0))) {
      R.setSprite(16, "member", (yield* R.call("member", ["noItem"])));
    }
    if (R.truth(R.eq(v_thedress, 2))) {
      yield* R.call("playanim", ["anim42", []]);
    } else {
      if (R.truth(R.eq(v_thedress, 3))) {
        yield* R.call("playanim", ["anim43", []]);
      } else {
        if (R.truth(R.eq(v_thedress, 5))) {
          yield* R.call("playanim", ["anim45", [16]]);
        }
      }
    }
  },
  *selxtra(R, G, v_thextra) {
    R.setSprite(22, "member", (yield* R.call("member", [R.cat("xtra", v_thextra)])));
    if (R.truth(R.eq(v_thextra, 3))) {
      R.setSprite(14, "member", (yield* R.call("member", ["xtra3b"])));
    } else {
      R.setSprite(14, "member", (yield* R.call("member", ["noItem"])));
    }
    if (R.truth(R.eq(v_thextra, 2))) {
      yield* R.call("playanim", ["anim52", []]);
    } else {
      if (R.truth(R.eq(v_thextra, 4))) {
        yield* R.call("playanim", ["anim54", [22]]);
      } else {
        if (R.truth(R.eq(v_thextra, 5))) {
          yield* R.call("playanim", ["anim55", []]);
        }
      }
    }
  },
  *playanim(R, G, v_theanim, v_thesprites) {
    let v_x;
    G.k_sprites = v_thesprites;
    G.k_casts = [];
    G.k_frame = R.the("frame");
    R.setThe("keydownscript", "");
    for (v_x = 1; v_x <= (yield* R.call("count", [v_thesprites])); v_x++) {
      yield* R.call("puppetsprite", [(yield* R.call("getat", [v_thesprites, v_x])), 0]);
      yield* R.call("add", [G.k_casts, R.spriteProp((yield* R.call("getat", [v_thesprites, v_x])), "membernum")]);
    }
    yield* R.call("go", [v_theanim]);
  },
  *endanim(R, G, v_thesprites, v_thecast, v_jumpaddr) {
    let v_x, v_thesprite;
    for (v_x = 1; v_x <= (yield* R.call("count", [G.k_sprites])); v_x++) {
      v_thesprite = (yield* R.call("getat", [G.k_sprites, v_x]));
      yield* R.call("puppetsprite", [v_thesprite, 1]);
      R.setSprite(v_thesprite, "membernum", (yield* R.call("getat", [G.k_casts, v_x])));
    }
    yield* R.call("updatestage", []);
    yield* R.call("go", [G.k_frame]);
    R.setThe("keydownscript", "mKey SCAN_2");
  },
  *ploadanim(R, G) {
    yield* R.call("preloadmember", [R.cat(R.cat("animF", G.k_box), G.k_item), R.cat(R.cat("animL", G.k_box), G.k_item)]);
  },
},
scripts: {
5: {
  *exitframe(R, G) {
    if (R.truth((yield* R.call("soundbusy", [1])))) {
      yield* R.call("go", [(R.the("frame") - 1)]);
    }
  },
},
52: {
  *exitframe(R, G) {
    yield* R.call("ploadanim", []);
  },
},
53: {
  *exitframe(R, G) {
    yield* R.call("initpgm", []);
  },
},
54: {
  *exitframe(R, G) {
    yield* R.call("showbox", []);
  },
},
55: {
  *exitframe(R, G) {
    yield* R.call("go", [(R.the("frame") - 1)]);
  },
},
56: {
  *mouseup(R, G) {
    yield* R.call("closebox", []);
  },
},
57: {
  *exitframe(R, G) {
    yield* R.call("scan1", []);
  },
},
58: {
  *exitframe(R, G) {
    yield* R.call("scan2", []);
  },
},
59: {
  *mouseup(R, G) {
    yield* R.call("quitgame", []);
  },
},
60: {
  *exitframe(R, G) {
    yield* R.call("closebox", []);
  },
},
61: {
  *mouseup(R, G) {
    yield* R.call("selbox", [1]);
  },
},
62: {
  *mouseup(R, G) {
    yield* R.call("selbox", [2]);
  },
},
63: {
  *mouseup(R, G) {
    yield* R.call("selbox", [3]);
  },
},
64: {
  *mouseup(R, G) {
    yield* R.call("selbox", [4]);
  },
},
65: {
  *mouseup(R, G) {
    yield* R.call("selbox", [5]);
  },
},
66: {
  *mouseup(R, G) {
    yield* R.call("selitem", [1]);
  },
},
67: {
  *mouseup(R, G) {
    yield* R.call("selitem", [2]);
  },
},
68: {
  *mouseup(R, G) {
    yield* R.call("selitem", [3]);
  },
},
69: {
  *mouseup(R, G) {
    yield* R.call("selitem", [4]);
  },
},
70: {
  *mouseup(R, G) {
    yield* R.call("selitem", [5]);
  },
},
71: {
  *mouseup(R, G) {
    yield* R.call("selitem", [6]);
  },
},
72: {
  *mouseup(R, G) {
    yield* R.call("selitem", [7]);
  },
},
73: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "RATTI"]);
  },
},
74: {
  *exitframe(R, G) {
    yield* R.call("endanim", []);
  },
},
},
parents: {
},
}
