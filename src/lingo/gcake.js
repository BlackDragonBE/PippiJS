// Translated from the Lingo of GCAKE by pipeline/lingo2js.py.
export default {
movie: {
  *initpgm(R, G) {
    G.t_cake = 0;
    G.plate_sprite = 7;
    G.plate_cast = 102;
    G.cake_sprite = 8;
    G.ape_sprite = 9;
    G.horse_sprite = 10;
    G.score_spr1 = 17;
    G.score_spr2 = 19;
    G.max_cakes = 20;
    G.t_cake = (yield* R.call("new", [(yield* R.call("script", ["aCake"])), G.cake_sprite]));
    G.oj_cast = R.memberNumber("oj0");
    R.setThe("actorlist", []);
    R.setThe("timeoutmouse", 0);
    R.setThe("timeoutkeydown", 0);
  },
  *quitgame(R, G) {
    R.setThe("timeoutscript", "");
    R.setThe("keydownscript", "");
    yield* R.call("puppetsprite", [G.cake_sprite, 0]);
    yield* R.call("puppetsprite", [G.ape_sprite, 0]);
    yield* R.call("puppetsprite", [G.plate_sprite, 0]);
    yield* R.call("killsnd", []);
    yield* R.call("killscanmenu", []);
    yield* R.call("killglobs", []);
    yield* R.call("go", ["xit"]);
  },
  *killglobs(R, G) {
    G.r_f = G.p_null;
    G.scan_menu = G.p_null;
    G.n_dir = G.p_null;
    G.t_cake = G.p_null;
    G.oj_cast = G.p_null;
    G.smet_left = G.p_null;
    G.cake_score = G.p_null;
    G.cake_speed = G.p_null;
    G.carry_count = G.p_null;
    G.ape_sprite = G.p_null;
    G.plate_sprite = G.p_null;
    G.plate_cast = G.p_null;
    G.cake_sprite = G.p_null;
    G.horse_sprite = G.p_null;
    G.score_spr1 = G.p_null;
    G.score_spr2 = G.p_null;
    G.anim_count = G.p_null;
    G.max_cakes = G.p_null;
  },
  *gameover(R, G) {
    R.setThe("timeoutscript", "");
    R.setThe("keydownscript", "");
    while (R.truth((yield* R.call("soundbusy", [1])))) {
      yield;
    }
    yield* R.call("puppetsprite", [G.cake_sprite, 0]);
    yield* R.call("go", ["gameOver"]);
  },
  *makescanmenu(R, G) {
    if (R.truth(R.eq(G.p_ctrl, 1))) {
      return;
    }
    G.scan_menu = (yield* R.call("new", [(yield* R.call("script", ["mFact"])), 2, "", "gMenu", "quitGame"]));
    yield* R.call("internalscan", [G.scan_menu, 11, 11, 0]);
    yield* R.call("startinternalscan", [G.scan_menu]);
    R.setThe("keydownscript", "scanKeyDown");
  },
  *killscanmenu(R, G) {
    if (R.truth((yield* R.call("objectp", [G.scan_menu])))) {
      yield* R.call("killptr", [G.scan_menu]);
    }
  },
  *autoscanmenu(R, G) {
    if (R.truth((yield* R.call("objectp", [G.scan_menu])))) {
      yield* R.call("scan1switch", [G.scan_menu]);
    }
  },
  *scankeydown(R, G) {
    yield* R.call("mkey", [G.scan_menu]);
  },
  *gamekeydown(R, G) {
    if (R.truth(R.eq(R.the("key"), "0"))) {
      yield* R.call("quitgame", []);
    } else {
      yield* R.call("gameclick", []);
    }
  },
  *gmenu(R, G, v_theitem) {
    if (R.truth(R.eq(v_theitem, 1))) {
      yield* R.call("restartgame", []);
    } else {
      yield* R.call("quitgame", []);
    }
  },
  *restartgame(R, G) {
    yield* R.call("killscanmenu", []);
    yield* R.call("go", [((yield* R.call("label", ["run1"])) - 1)]);
  },
  *newgame(R, G) {
    G.cake_score = 0;
    G.smet_left = G.max_cakes;
    yield* R.call("resetcarry", []);
    G.cake_speed = 5;
  },
  *startright(R, G) {
    G.n_dir = 1;
    R.setThe("keydownscript", "gameKeydown");
    yield* R.call("startktimer", []);
  },
  *startleft(R, G) {
    G.n_dir = 0;
  },
  *gameclick(R, G) {
    let v_foffset;
    G.n_dir = (R.truth(G.n_dir) ? 0 : 1);
    v_foffset = (((yield* R.call("label", [1])) - R.the("frame")) - 1);
    yield* R.call("go", [R.add((yield* R.call("label", [R.cat("run", G.n_dir)])), v_foffset)]);
  },
  *updatecakepile(R, G) {
    let v_x, v_vbase;
    for (v_x = 1; v_x <= G.cake_score; v_x++) {
      v_vbase = R.spriteProp(G.score_spr1, "locv");
      R.setSprite((R.add(G.score_spr1, 1)), "locv", (v_vbase - ((v_x * 5))));
      yield* R.call("updatestage", []);
    }
  },
  *updatesmetlevel(R, G) {
    let v_temp, v_x, v_vbase;
    v_temp = (G.max_cakes - G.smet_left);
    if (R.truth(R.eq(v_temp, 0))) {
      return;
    }
    for (v_x = 1; v_x <= v_temp; v_x++) {
      v_vbase = R.spriteProp(G.score_spr2, "locv");
      R.setSprite((R.add(G.score_spr2, 1)), "locv", R.add(v_vbase, ((v_x * 5))));
      yield* R.call("updatestage", []);
    }
  },
  *getacake(R, G) {
    if (R.truth(R.eq(G.carry_count, 4))) {
      yield* R.call("lostall", []);
    } else {
      G.carry_count = R.add(G.carry_count, 1);
      yield* R.call("duplicate", [(yield* R.call("member", [R.add(R.add(G.plate_cast, 1), G.carry_count)])), G.plate_cast]);
      yield* R.call("puppetsound", ["good"]);
      yield* R.call("startktimer", []);
    }
  },
  *resetcarry(R, G) {
    G.carry_count = 0;
    yield* R.call("duplicate", [(yield* R.call("member", [R.add(G.plate_cast, 1)])), G.plate_cast]);
  },
  *decrsmet(R, G) {
    G.smet_left = (G.smet_left - 1);
    G.cake_speed = R.add((R.div(((G.max_cakes - G.smet_left)), 2)), 5);
  },
  *startdelivery(R, G) {
    R.setThe("timeoutscript", "");
    R.setThe("keydownscript", "");
    G.n_dir = 2;
    if (R.truth((R.eq(G.carry_count, 0) ? 0 : 1))) {
      yield* R.call("puppetsound", ["moreCakes"]);
    }
  },
  *deliverem(R, G) {
    G.cake_score = R.add(G.cake_score, G.carry_count);
    yield* R.call("resetcarry", []);
    yield* R.call("updatecakepile", []);
    if (R.truth((R.truth((R.eq(G.smet_left, 0))) && R.truth((R.eq(R.get(G.t_cake, "mystate"), 0))) ? 1 : 0))) {
      yield* R.call("gameover", []);
    }
  },
  *newcake(R, G) {
    if (R.truth(R.eq((yield* R.call("startcake", [G.t_cake])), 0))) {
      return;
    }
    yield* R.call("decrsmet", []);
    yield* R.call("updatesmetlevel", []);
  },
  *gotone(R, G) {
    yield* R.call("getacake", []);
  },
  *lostone(R, G) {
    yield* R.call("loststart", []);
    yield* R.call("puppetsprite", [G.ape_sprite, 1]);
    yield* R.call("puppetsprite", [G.plate_sprite, 1]);
    R.setSprite(G.ape_sprite, "membernum", R.add(G.oj_cast, G.n_dir));
    yield* R.call("go", ["lostOneS"]);
  },
  *lostall(R, G) {
    yield* R.call("loststart", []);
    yield* R.call("resetcarry", []);
    yield* R.call("puppetsprite", [G.ape_sprite, 1]);
    R.setSprite(G.ape_sprite, "membernum", R.memberNumber((R.cat("oja", G.n_dir))));
    yield* R.call("go", ["lostAllS"]);
  },
  *loststart(R, G) {
    R.setThe("timeoutscript", "");
    R.setThe("keydownscript", "");
    G.r_f = R.the("frame");
  },
  *lostend(R, G) {
    yield* R.call("puppetsprite", [G.ape_sprite, 0]);
    yield* R.call("puppetsprite", [G.plate_sprite, 0]);
    if (R.truth((R.truth((R.eq(G.smet_left, 0))) && R.truth((R.eq(G.carry_count, 0))) ? 1 : 0))) {
      yield* R.call("gameover", []);
    } else {
      yield* R.call("go", [G.r_f]);
      R.setThe("keydownscript", "gameKeydown");
      yield* R.call("startktimer", []);
    }
  },
  *makehorse(R, G) {
    yield* R.call("add", [R.the("actorlist"), (yield* R.call("new", [(yield* R.call("script", ["aHorse"])), G.horse_sprite, R.add(G.horse_sprite, 2), R.get(G.t_cake, "myh")]))]);
  },
  *startktimer(R, G) {
    R.setThe("timeoutlength", R.add((yield* R.call("random", [180])), 60));
    R.setThe("timeoutlapsed", 0);
    R.setThe("timeoutscript", "newCake");
  },
  *ianim(R, G) {
    yield* R.call("preloadmember", ["endF", "endL"]);
    G.anim_count = 0;
    R.sound.playfile(2, R.cat(G.music_folder, "PKEND.AIF"));
  },
  *countanim(R, G) {
    if (R.truth(R.eq(G.anim_count, G.cake_score))) {
      yield* R.call("go", [R.cat("anim", R.div(((G.cake_score - 1)), 4))]);
    } else {
      G.anim_count = R.add(G.anim_count, 1);
    }
  },
},
scripts: {
4: {
  *exitframe(R, G) {
    R.setThe("actorlist", []);
  },
},
5: {
  *exitframe(R, G) {
    yield* R.call("makehorse", []);
  },
},
6: {
  *exitframe(R, G) {
    R.playDone();
  },
},
7: {
  *exitframe(R, G) {
    if (R.truth((yield* R.call("soundbusy", [2])))) {
      yield* R.call("go", [(R.the("frame") - 1)]);
    }
  },
},
8: {
  *exitframe(R, G) {
    R.playFrame("horsie");
  },
},
9: {
  *exitframe(R, G) {
    yield* R.call("makescanmenu", []);
  },
},
10: {
  *exitframe(R, G) {
    yield* R.call("autoscanmenu", []);
  },
},
11: {
  *exitframe(R, G) {
    yield* R.call("lostend", []);
  },
},
12: {
  *exitframe(R, G) {
    yield* R.call("go", ["run1"]);
  },
},
13: {
  *exitframe(R, G) {
    yield* R.call("initpgm", []);
  },
},
14: {
  *mouseup(R, G) {
    yield* R.call("quitgame", []);
  },
},
15: {
  *exitframe(R, G) {
    yield* R.call("go", [1, "RKITC"]);
  },
},
16: {
  *mouseup(R, G) {
    yield* R.call("gameclick", []);
  },
},
17: {
  *enterframe(R, G) {
    yield* R.call("startright", []);
  },
},
18: {
  *enterframe(R, G) {
    yield* R.call("startleft", []);
  },
},
19: {
  *exitframe(R, G) {
    yield* R.call("startdelivery", []);
  },
},
20: {
  *exitframe(R, G) {
    yield* R.call("stepframe", [G.t_cake]);
  },
},
21: {
  *exitframe(R, G) {
    yield* R.call("deliverem", []);
  },
},
23: {
  *exitframe(R, G) {
    yield* R.call("newgame", []);
  },
},
24: {
  *mouseup(R, G) {
    yield* R.call("restartgame", []);
  },
},
25: {
  *exitframe(R, G) {
    yield* R.call("go", [R.add((yield* R.call("label", [0])), 1)]);
  },
},
26: {
  *exitframe(R, G) {
    yield* R.call("ianim", []);
  },
},
27: {
  *exitframe(R, G) {
    yield* R.call("countanim", []);
  },
},
28: {
  *exitframe(R, G) {
    yield* R.call("go", ["anim4"]);
  },
},
},
parents: {
"acake": {
  *"new"(R, G, me, v_thesprite) {
    me.mysprite = v_thesprite;
    me.mystate = 0;
    return me;
  },
  *resetcake(R, G, me) {
    yield* R.call("puppetsprite", [me.mysprite, 0]);
    R.setSprite(me.mysprite, "locv", (-10));
    me.mystate = 0;
  },
  *startcake(R, G, me) {
    let v_desth, v_vsteps;
    if (R.truth(R.eq(G.smet_left, 0))) {
      return 0;
    }
    if (R.truth(R.eq(me.mystate, 1))) {
      return 0;
    }
    yield* R.call("puppetsprite", [me.mysprite, 1]);
    me.cakespeed = G.cake_speed;
    v_desth = R.add((yield* R.call("random", [410])), 130);
    R.setSprite(me.mysprite, "loch", 221);
    R.setSprite(me.mysprite, "locv", 77);
    me.myh = R.spriteProp(me.mysprite, "loch");
    me.myv = R.spriteProp(me.mysprite, "locv");
    v_vsteps = R.div(((384 - R.spriteProp(me.mysprite, "locv"))), me.cakespeed);
    me.deltah = R.div(((v_desth - (R.spriteProp((me.mysprite * 1.0), "loch")))), v_vsteps);
    me.mystate = 1;
    return 1;
  },
  *movecake(R, G, me) {
    me.myv = R.add(me.myv, me.cakespeed);
    me.myh = (yield* R.call("integer", [R.add(me.myh, me.deltah)]));
    R.setSprite(me.mysprite, "loch", me.myh);
    R.setSprite(me.mysprite, "locv", me.myv);
    if (R.truth(R.intersects(me.mysprite, G.plate_sprite))) {
      yield* R.call("gotone", []);
      yield* R.call("resetcake", [me]);
    } else {
      if (R.truth(R.gt(R.spriteProp(me.mysprite, "locv"), 384))) {
        yield* R.call("resetcake", [me]);
        yield* R.call("lostone", []);
      }
    }
  },
  *stepframe(R, G, me) {
    if (R.truth(R.eq(me.mystate, 1))) {
      yield* R.call("movecake", [me]);
    }
  },
},
"ahorse": {
  *"new"(R, G, me, v_hs, v_ts, v_lh) {
    me.horse = v_hs;
    me.tounge = v_ts;
    me.phase = 1;
    yield* R.call("puppetsprite", [me.horse, 1]);
    yield* R.call("puppetsprite", [me.tounge, 1]);
    R.setSprite(me.horse, "loch", v_lh);
    R.setSprite(me.tounge, "loch", v_lh);
    return me;
  },
  *killhorse(R, G, me) {
    yield* R.call("puppetsprite", [me.horse, 0]);
    yield* R.call("puppetsprite", [me.tounge, 0]);
    me.phase = 2;
  },
  *stepframe(R, G, me) {
    if (R.truth(R.eq(me.phase, 1))) {
      yield* R.call("anim1", [me]);
    }
  },
  *anim1(R, G, me) {
    if (R.truth(R.eq(R.spriteProp((R.add(me.horse, 1)), "type"), 0))) {
      yield* R.call("phase2", [me]);
    } else {
      R.setSprite(me.horse, "locv", R.spriteProp((R.add(me.horse, 1)), "locv"));
      R.setSprite(me.tounge, "locv", R.spriteProp((R.add(me.horse, 1)), "locv"));
      R.setSprite(me.tounge, "membernum", R.spriteProp((R.add(me.tounge, 1)), "membernum"));
    }
  },
  *phase2(R, G, me) {
    me.phase = 2;
    yield* R.call("killhorse", [me]);
  },
},
},
}
