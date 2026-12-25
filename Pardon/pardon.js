/* Pardon: a chess engine that gives second chances. MIT License. */
(function (root) {
'use strict';
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const VAL = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
const DIR = { n: [-33,-31,-18,-14,14,18,31,33], b: [-17,-15,15,17], r: [-16,-1,1,16] };
DIR.q = DIR.k = DIR.b.concat(DIR.r);
const sq = s => (8 - +s[1]) * 16 + s.charCodeAt(0) - 97;
const name = i => 'abcdefgh'[i & 7] + (8 - (i >> 4));
const color = p => p === p.toUpperCase() ? 'w' : 'b';
const RIGHTS = { K: ['e1','h1'], Q: ['e1','a1'], k: ['e8','h8'], q: ['e8','a8'] };

class Pardon {
  constructor(fen = START) { this.load(fen); }
  load(fen) {
    const [rows, turn, castle = '-', ep = '-', half = '0', full = '1'] = fen.split(' ');
    this.b = Array(128).fill(null);
    rows.split('/').forEach((row, r) => { let f = 0;
      for (const c of row) if (c > '0' && c < '9') f += +c; else this.b[r * 16 + f++] = c; });
    Object.assign(this, { turn, castle, ep, half: +half, full: +full });
  }
  fen() {
    const rows = [];
    for (let r = 0; r < 8; r++) { let s = '', e = 0;
      for (let f = 0; f < 8; f++) { const p = this.b[r*16+f];
        if (!p) e++; else { s += (e || '') + p; e = 0; } }
      rows.push(s + (e || '')); }
    return [rows.join('/'), this.turn, this.castle, this.ep, this.half, this.full].join(' ');
  }
  attacked(i, by) {
    const at = (j, types) => { const p = !(j & 0x88) && this.b[j];
      return p && color(p) === by && types.includes(p.toLowerCase()); };
    const pd = by === 'w' ? 16 : -16;
    if (at(i+pd-1, 'p') || at(i+pd+1, 'p')) return true;
    if (DIR.n.some(d => at(i+d, 'n')) || DIR.k.some(d => at(i+d, 'k'))) return true;
    return [['b','bq'], ['r','rq']].some(([k, t]) => DIR[k].some(d => {
      let j = i + d; while (!(j & 0x88) && !this.b[j]) j += d; return at(j, t); }));
  }
  inCheck(c = this.turn) {
    return this.attacked(this.b.indexOf(c === 'w' ? 'K' : 'k'), c === 'w' ? 'b' : 'w');
  }
  pseudo() {
    const out = [], us = this.turn, them = us === 'w' ? 'b' : 'w';
    const add = (from, to, extra) => out.push({ from, to, piece: this.b[from], cap: this.b[to], ...extra });
    for (let i = 0; i < 120; i++) {
      const p = !(i & 0x88) && this.b[i];
      if (!p || color(p) !== us) continue;
      const t = p.toLowerCase();
      if (t === 'p') {
        const d = us === 'w' ? -16 : 16;
        const push = (to, extra) => {
          if ((to >> 4) % 7 === 0) for (const promo of 'qrbn') add(i, to, { ...extra, promo });
          else add(i, to, extra); };
        if (!this.b[i+d]) { push(i+d);
          if ((i >> 4) === (us === 'w' ? 6 : 1) && !this.b[i+2*d]) add(i, i+2*d, { double: true }); }
        for (const j of [i+d-1, i+d+1]) { if (j & 0x88) continue;
          if (this.b[j] && color(this.b[j]) === them) push(j);
          else if (this.ep !== '-' && j === sq(this.ep) && !this.b[j]
            && (j >> 4) === (us === 'w' ? 2 : 5)
            && this.b[j-d] === (us === 'w' ? 'p' : 'P'))
            add(i, j, { enpassant: true, cap: 'p' }); }
        continue;
      }
      for (const d of DIR[t]) for (let j = i + d; !(j & 0x88); j += d) {
        if (this.b[j]) { if (color(this.b[j]) === them) add(i, j); break; }
        add(i, j); if (t === 'n' || t === 'k') break;
      }
      if (t === 'k') for (const c of us === 'w' ? 'KQ' : 'kq') {
        if (!this.castle.includes(c)) continue;
        const [k, r] = RIGHTS[c].map(sq), s = r > k ? 1 : -1;
        if (i !== k || !this.b[r] || this.b[r].toLowerCase() !== 'r' || color(this.b[r]) !== us) continue;
        let j = k + s; while (j !== r && !this.b[j]) j += s;
        if (j === r && ![k, k+s, k+2*s].some(x => this.attacked(x, them))) add(i, k+2*s, { rook: [r, k+s] });
      }
    }
    return out;
  }
  make(m) {
    const undo = { b: this.b.slice(), turn: this.turn, castle: this.castle, ep: this.ep, half: this.half, full: this.full };
    const us = this.turn;
    this.b[m.to] = m.promo ? (us === 'w' ? m.promo.toUpperCase() : m.promo) : m.piece;
    this.b[m.from] = null;
    if (m.enpassant) this.b[m.to + (us === 'w' ? 16 : -16)] = null;
    if (m.rook) { this.b[m.rook[1]] = this.b[m.rook[0]]; this.b[m.rook[0]] = null; }
    for (const c in RIGHTS) if (RIGHTS[c].map(sq).some(x => x === m.from || x === m.to)) this.castle = this.castle.replace(c, '');
    this.castle = this.castle || '-';
    this.ep = m.double ? name((m.from + m.to) / 2) : '-';
    this.half = m.cap || m.piece.toLowerCase() === 'p' ? 0 : this.half + 1;
    if (us === 'b') this.full++;
    this.turn = us === 'w' ? 'b' : 'w';
    return undo;
  }
  legal() {
    const us = this.turn;
    return this.pseudo().filter(m => { const u = this.make(m), ok = !this.inCheck(us); Object.assign(this, u); return ok; });
  }
  static uci(m) { return name(m.from) + name(m.to) + (m.promo || ''); }
  moves() { return this.legal().map(Pardon.uci); }
  move(s) {
    const m = this.legal().find(x => Pardon.uci(x) === s || Pardon.uci(x) === s + 'q');
    if (!m) return false;
    this.make(m); return true;
  }
  status() {
    if (!this.legal().length) return this.inCheck() ? 'checkmate' : 'stalemate';
    const material=[];
    for(let i=0;i<120;i++){
      const p=!(i&0x88)&&this.b[i];
      if(p&&p.toLowerCase()!=='k')material.push({type:p.toLowerCase(),square:i});
    }
    if(!material.length||material.length===1&&['b','n'].includes(material[0].type))return 'draw';
    if(material.every(p=>p.type==='b')){
      const shade=i=>((i&7)+(i>>4))&1;
      if(material.every(p=>shade(p.square)===shade(material[0].square)))return 'draw';
    }
    return this.half >= 100 ? 'draw' : 'playing';
  }
  evaluate() {
    let s = 0;
    for (let i = 0; i < 120; i++) {
      const p = !(i & 0x88) && this.b[i];
      if (!p) continue;
      const t = p.toLowerCase(), w = color(p) === 'w';
      const centre = 6 - Math.abs((i & 7) - 3.5) - Math.abs((i >> 4) - 3.5);
      let v = VAL[t];
      if (t === 'n' || t === 'b') v += 8 * centre;
      if (t === 'p') v += 4 * centre + 5 * (w ? 6 - (i >> 4) : (i >> 4) - 1);
      s += w ? v : -v;
    }
    return this.turn === 'w' ? s : -s;
  }
  // iterative deepening alpha-beta; score is from the side to move, in centipawns
  search({ depth = 4, time = 1500 } = {}) {
    const t0 = Date.now();
    let nodes = 0, result = { move: null, score: 0, depth: 0, pv: [] };
    const order = l => l.sort((a, b) => rank(b) - rank(a));
    const rank = m => m.cap ? 10 * VAL[m.cap.toLowerCase()] - VAL[m.piece.toLowerCase()] / 10 : 0;
    const go = (d, alpha, beta, ply, limit, first) => {
      if ((++nodes & 1023) === 0 && Date.now() - t0 > time) throw 'time';
      const quiet = d <= 0;
      const checked = quiet && this.inCheck();
      if (quiet && !checked) { const s = this.evaluate(); if (s >= beta || ply > 12) return { s, pv: [] }; alpha = Math.max(alpha, s); }
      if (checked && ply > 12) return { s: this.evaluate(), pv: [] };
      const us = this.turn, list = order(this.pseudo());
      if (first) list.sort((a, b) => (Pardon.uci(b) === first) - (Pardon.uci(a) === first));
      let pv = [], any = false;
      for (const m of list) {
        if (quiet && !checked && !m.cap && !m.promo) continue;
        const u = this.make(m);
        try {
          if (this.inCheck(us)) continue;
          any = true;
          const r = go(d - 1, -beta, -alpha, ply + 1, limit);
          if (-r.s > alpha) { alpha = -r.s; pv = [Pardon.uci(m), ...r.pv]; }
        } finally { Object.assign(this, u); }
        if (alpha >= beta) break;
      }
      if ((!quiet || checked) && !any) return { s: this.inCheck() ? -100000 + ply : 0, pv: [] };
      return { s: alpha, pv };
    };
    for (let d = 1; d <= depth; d++) {
      try {
        const r = go(d, -1e9, 1e9, 0, d > 1, result.pv[0]);
        result = { move: r.pv[0] || null, score: r.s, depth: d, pv: r.pv };
      } catch (e) { if (e !== 'time') throw e; break; }
    }
    const ms = Date.now() - t0;
    return { ...result, nodes, ms, nps: Math.round(nodes * 1000 / Math.max(ms, 1)) };
  }
  // how much worse is `uci` than the best move? also names the threatened reply
  judge(uci, depth = 3) {
    const best = this.search({ depth, time: 4000 });
    const after = new Pardon(this.fen());
    if (!after.move(uci)) return null;
    const st = after.status();
    const reply = after.search({ depth: Math.max(1, best.depth - 1), time: 4000 });
    const score = st === 'checkmate' ? 100000 : st === 'playing' ? -reply.score : 0;
    const uncertain = st === 'playing' && (best.depth < 3 || reply.depth < 2);
    const loss = uncertain ? 0 : Math.max(0, best.score - score);
    const why = this.explain(uci, best, reply, st, score);
    return { loss, uncertain, best: best.move, threat: reply.move,
      why: uncertain ? 'The search is still uncertain. ' + why : why };
  }
  // plain-English description of what a good move does (side to move)
  describe(uci) {
    const N = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
    const m = this.legal().find(x => Pardon.uci(x) === uci);
    if (!m) return '';
    const us = this.turn, them = us === 'w' ? 'b' : 'w', t = m.piece.toLowerCase(), who = N[t];
    const Foe = us === 'w' ? 'Black' : 'White';
    const next = new Pardon(this.fen()); next.make(m);
    if (next.status() === 'checkmate') return `Your ${who} gives checkmate and wins the game.`;
    const out = [], safe = !next.legal().some(x => x.to === m.to);
    if (m.rook) out.push('castles, which tucks your king away and brings a rook into play');
    if (m.cap) out.push(`captures a ${N[m.cap.toLowerCase()]}${safe ? ' that '+Foe+' cannot win back from you right away' : ''}`);
    if (next.inCheck()) out.push('gives check, so '+Foe+' has to react');
    if (this.attacked(m.from, them) && safe) out.push(`gets your ${who} out of danger`);
    const guarded = [];
    for (let i = 0; i < 120; i++) {
      const p = !(i & 0x88) && i !== m.to && next.b[i];
      if (p && color(p) === us && p.toLowerCase() !== 'k' && this.b[i] && this.attacked(i, them) && !this.attacked(i, us) && next.attacked(i, us)) guarded.push(N[p.toLowerCase()]);
    }
    if (guarded.length) out.push(`protects your ${guarded[0]}, which was under attack`);
    if ((t === 'n' || t === 'b') && (m.from >> 4) === (us === 'w' ? 7 : 0)) out.push(`brings your ${who} into the game`);
    if (t === 'p' && [51, 52, 67, 68].includes(m.to)) out.push('takes space in the center');
    if (!out.length) out.push(safe ? `puts your ${who} on a square where ${Foe} cannot take it` : `improves your ${who}`);
    return `This ${who} move ${out.slice(0, 2).join(' and ')}.`;
  }
  // plain-English reason why `uci` is a mistake
  explain(uci, best, reply, st, score) {
    const N = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
    const type = p => p.toLowerCase();
    const opp = this.turn === 'w' ? 'b' : 'w', foe = opp === 'w' ? 'white' : 'black', Foe = opp === 'w' ? 'White' : 'Black';
    if (st === 'stalemate') return 'This is stalemate: the game would be a draw although you could do better.';
    const after = new Pardon(this.fen()); after.move(uci);
    const m = reply.move && after.legal().find(x => Pardon.uci(x) === reply.move);
    if (m) {
      const to = name(m.to), who = N[type(m.piece)];
      const next = new Pardon(after.fen()); next.make(m);
      if (next.status() === 'checkmate') return `This allows checkmate: the ${foe} ${who} can deliver it.`;
      if (score < -90000) return `This allows a forced checkmate, starting with a ${who} move.`;
      if (m.cap) {
        const back = next.legal().some(x => x.to === m.to);
        if (!back) return `Your ${N[type(m.cap)]} is left unprotected: the ${foe} ${who} can simply take it.`;
        if (VAL[type(m.cap)] > VAL[type(m.piece)] + 50) return `The ${foe} ${who} can take your ${N[type(m.cap)]}. Even if you recapture, you lose material.`;
      }
      next.turn = opp;
      const hit = next.pseudo().filter(x => x.from === m.to && x.cap && (type(x.cap) === 'k' || VAL[type(x.cap)] > VAL[type(m.piece)]));
      if (hit.length > 1) return `This allows a fork: the ${foe} ${who} would attack your ${hit.map(x => N[type(x.cap)]).join(' and your ')} at once.`;
    }
    const good = this.legal().find(x => Pardon.uci(x) === best.move);
    if (good && best.score > 90000) return 'You missed a forced checkmate.';
    if (good && good.cap) return `You missed a chance to capture a ${N[type(good.cap)]}.`;
    return `This loses ground over the next moves. ${Foe} gets a strong reply.`;
  }
}
if (typeof module !== 'undefined') module.exports = Pardon; else root.Pardon = Pardon;
})(this);
