// Coaching explanations based on legal moves and the engine's searched line.
(function(Pardon){
  const names={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'};
  const values={p:1,n:3,b:3,r:5,q:9,k:100};
  const type=p=>p&&p.toLowerCase();
  const side=p=>p===p.toUpperCase()?'w':'b';
  const color=c=>c==='w'?'White':'Black';
  const square=i=>'abcdefgh'[i&7]+(8-(i>>4));
  const value=p=>values[type(p)]||0;
  const copy=g=>new Pardon(g.fen());
  const original=Pardon.prototype.explain;
  const moveText=m=>names[type(m.piece)]+' from '+square(m.from)+' to '+square(m.to);
  // Find a slider, a blocker, and a valuable piece behind it on the same ray.
  function lines(g,attacker){
    const result=[];
    for(let i=0;i<120;i++){
      const p=!(i&0x88)&&g.b[i],t=type(p);
      if(!p||side(p)!==attacker||!['b','r','q'].includes(t))continue;
      const dirs=t==='b'?[-17,-15,15,17]:t==='r'?[-16,-1,1,16]:[-17,-15,15,17,-16,-1,1,16];
      for(const d of dirs){
        let first=null;
        for(let j=i+d;!(j&0x88);j+=d){
          const q=g.b[j];if(!q)continue;
          if(side(q)===attacker)break;
          if(first===null){first=j;continue;}
          const front=g.b[first];
          result.push({attacker:i,front:first,back:j,king:type(q)==='k'&&type(front)!=='k'});
          break;
        }
      }
    }
    return result;
  }
  function replay(g,pv,limit=6){
    const pos=copy(g),steps=[];
    for(const u of (pv||[]).slice(0,limit)){
      const m=pos.legal().find(x=>Pardon.uci(x)===u);
      if(!m)break;
      steps.push({m,side:pos.turn,text:color(pos.turn)+' plays '+moveText(m)});
      pos.make(m);
    }
    return steps;
  }
  function kingCover(g,us){
    const king=g.b.indexOf(us==='w'?'K':'k');
    if(king<0)return 0;
    let count=0;
    for(let i=0;i<120;i++){
      const p=!(i&0x88)&&g.b[i];
      if(p&&side(p)===us&&type(p)==='p'&&Math.abs((i&7)-(king&7))<=1&&
        Math.abs((i>>4)-(king>>4))<=2&&((us==='w'&&i<king)||(us==='b'&&i>king)))count++;
    }
    return count;
  }
  function defenders(g,i,us){
    let n=0;
    for(let j=0;j<120;j++){
      const p=!(j&0x88)&&g.b[j];if(!p||side(p)!==us||j===i)continue;
      const t=type(p),d=i-j,dx=(i&7)-(j&7),dy=(i>>4)-(j>>4);
      if(t==='p'&&dy===(us==='w'?-1:1)&&Math.abs(dx)===1 ||
        t==='n'&&[1,2].includes(Math.abs(dx))&&[1,2].includes(Math.abs(dy))&&Math.abs(dx)+Math.abs(dy)===3 ||
        t==='k'&&Math.max(Math.abs(dx),Math.abs(dy))===1)n++;
      if(['b','r','q'].includes(t)){
        const diag=Math.abs(dx)===Math.abs(dy),straight=dx===0||dy===0;
        if(!(t==='q'&&(diag||straight)||t==='b'&&diag||t==='r'&&straight))continue;
        const step=Math.sign(dy)*16+Math.sign(dx);
        let k=j+step;while(k!==i&&!(k&0x88)&&!g.b[k])k+=step;
        if(k===i)n++;
      }
    }
    return n;
  }
  Pardon.prototype.explain=function(uci,best,reply,st,score){
    const us=this.turn,them=us==='w'?'b':'w',foe=color(them);
    const after=copy(this);
    if(!after.move(uci))return 'That move is not legal.';
    if(st==='stalemate')return 'This move leaves '+foe+' with no legal move and no check. The game is a draw.';
    if(st==='checkmate')return 'Checkmate! Your move wins.';
    const m=after.legal().find(x=>Pardon.uci(x)===reply.move);
    const good=this.legal().find(x=>Pardon.uci(x)===best.move);
    if(m){
      const next=copy(after);next.make(m);
      if(next.status()==='checkmate')return foe+' can checkmate with the '+moveText(m)+'. Look for a move that stops the threat.';
      if(score < -90000)return foe+' has a possible forced mate in the searched line. The first move is '+moveText(m)+'.';
      const pin=lines(next,them).find(l=>l.king&&l.attacker===m.to);
      if(pin)return 'The '+names[type(m.piece)]+' on '+square(m.to)+' pins your '+names[type(next.b[pin.front])]+
        ' to your king on '+square(pin.back)+'. Moving it off the line would expose your king.';
      const skewer=lines(next,them).find(l=>l.attacker===m.to&&value(next.b[l.front])>value(next.b[l.back]));
      if(skewer)return 'The '+names[type(m.piece)]+' attacks your '+names[type(next.b[skewer.front])]+' with your '+
        names[type(next.b[skewer.back])]+' behind it. This is a skewer threat.';
      const hits=next.pseudo().filter(x=>x.from===m.to&&x.cap&&value(x.cap)>value(m.piece));
      if(hits.length>1){
        const canTake=next.legal().some(x=>x.to===m.to&&x.cap);
        return 'The '+names[type(m.piece)]+' may fork your '+
          hits.map(x=>names[type(x.cap)]+' on '+square(x.to)).join(' and your ')+
          (canTake?'. Check whether you can capture the attacking piece.':'. You may struggle to save both.');
      }
      if(m.cap){
        const played=this.legal().find(x=>Pardon.uci(x)===uci);
        if(played&&m.to===played.to&&value(m.cap)>value(m.piece)&&score<0)
          return foe+' can accept your offered '+names[type(m.cap)]+' on '+square(m.to)+
            '. The search does not show enough compensation for the material loss.';
        const back=next.legal().some(x=>x.to===m.to&&x.cap);
        if(!back)return foe+' can take your '+names[type(m.cap)]+' on '+square(m.to)+
          '. You cannot immediately recapture on that square.';
        if(value(m.cap)>value(m.piece))return foe+' can trade a '+names[type(m.piece)]+' for your '+names[type(m.cap)]+
          ' on '+square(m.to)+'. Even after a recapture, you may lose material.';
      }
      const steps=replay(after,reply.pv||[reply.move]);
      if(steps.length>=3){
        let swing=0;
        for(const step of steps)if(step.m.cap)swing+=(step.side===us?1:-1)*value(step.m.cap);
        if(swing<=-2)return 'The engine sees a tactical risk over several moves. '+steps.slice(0,4).map(x=>x.text).join('. ')+'. This line costs you material.';
      }
      const beforeLines=lines(this,them),opened=lines(next,them).find(l=>l.attacker!==m.to&&
        !beforeLines.some(old=>old.attacker===l.attacker&&old.front===l.front&&old.back===l.back));
      if(opened)return 'The reply opens a line for the '+names[type(next.b[opened.attacker])]+
        ' toward your '+names[type(next.b[opened.front])]+'. This may be a discovered attack.';
      const abandoned=[];
      for(let i=0;i<120;i++){
        const p=!(i&0x88)&&next.b[i];
        if(p&&side(p)===us&&type(p)!=='k'&&
          defenders(after,i,us)>0&&defenders(next,i,us)===0&&next.attacked(i,them))
          abandoned.push(square(i));
      }
      if(abandoned.length)return foe+' can draw a defender away from '+abandoned.join(' and ')+
        '. Check whether you can still protect the threatened piece.';
      if(next.inCheck())return foe+' can give check with the '+moveText(m)+'. Your king needs a response.';
    }
    if(good&&best.score>90000)return 'You may have missed a forced mate. Start with your '+moveText(good)+'.';
    if(good&&good.cap)return 'You could instead capture the '+names[type(good.cap)]+' on '+square(good.to)+'.';
    const played=this.legal().find(x=>Pardon.uci(x)===uci);
    if(played&&good){
      const alternative=copy(this);alternative.make(good);
      if(kingCover(after,us)<kingCover(alternative,us))return 'Your move leaves fewer pawns near your king than the suggested move. That may make your king easier to attack.';
      for(let i=0;i<120;i++){
        const p=!(i&0x88)&&after.b[i];
        if(!p||side(p)!==us||type(p)==='k')continue;
        if(after.attacked(i,them)&&!defenders(after,i,us)&&defenders(alternative,i,us))
          return 'Your move leaves your '+names[type(p)]+' on '+square(i)+' without a defender. The suggested move helps protect it.';
      }
    }
    if(good&&type(good.piece)!=='k'&&after.inCheck(us))return 'Your king is under attack. Consider your '+moveText(good)+'.';
    return 'The search prefers '+(good?'your '+moveText(good):'another move')+
      ' because '+foe+' gets a stronger continuation. Look at the suggested move to compare your options.';
  };
  const describe=Pardon.prototype.describe;
  Pardon.prototype.describe=function(uci){
    const m=this.legal().find(x=>Pardon.uci(x)===uci);
    if(!m)return '';
    const us=this.turn,them=us==='w'?'b':'w',next=copy(this);next.make(m);
    // Examine attacks after the move as if the same side could move again.
    // This identifies threats, which the opponent may still be able to stop.
    const threats=copy(next);threats.turn=us;threats.ep='-';
    const before=this.pseudo(),attacks=threats.pseudo().filter(x=>x.cap);
    const targets=attacks.filter(x=>x.from===m.to&&value(x.cap)>=3);
    if(targets.length>=2){
      const squares=[...new Set(targets.map(x=>square(x.to)))];
      if(squares.length>=2){
        const canTake=next.legal().some(x=>x.to===m.to&&x.cap);
        return 'Your '+names[type(m.piece)]+' attacks pieces on '+squares.join(' and ')+
          ' at once. This creates a fork'+(canTake?', but your opponent can capture the attacking piece.':
          ', which may make it hard to save both targets.');
      }
    }
    const pin=lines(next,us).find(l=>l.attacker===m.to&&l.king);
    if(pin)return 'Your '+names[type(m.piece)]+' pins the opposing '+names[type(next.b[pin.front])]+
      ' on '+square(pin.front)+' to the king. Moving it off that line would expose the king.';
    const skewer=lines(next,us).find(l=>l.attacker===m.to&&value(next.b[l.front])>value(next.b[l.back]));
    if(skewer)return 'Your '+names[type(m.piece)]+' attacks the opposing '+names[type(next.b[skewer.front])]+
      ' with another piece behind it. This creates a possible skewer.';
    const opened=attacks.find(x=>x.from!==m.to&&['b','r','q'].includes(type(x.piece))&&value(x.cap)>=3&&
      !before.some(y=>y.from===x.from&&y.to===x.to));
    if(opened)return 'Moving your '+names[type(m.piece)]+' opens an attack by your '+names[type(opened.piece)]+
      ' on the opposing '+names[type(opened.cap)]+' on '+square(opened.to)+'. This is a discovered attack.';
    for(let i=0;i<120;i++){
      const p=!(i&0x88)&&next.b[i];
      if(p&&side(p)===us&&type(p)!=='k'&&this.attacked(i,them)&&
        !defenders(this,i,us)&&defenders(next,i,us))
        return 'Your move adds a defender to your '+names[type(p)]+' on '+square(i)+
          '. It was under attack and now has support.';
    }
    const offered=next.legal().filter(x=>x.to===m.to&&x.cap&&value(x.cap)>value(x.piece));
    if(offered.length){
      const reply=offered[0],line=copy(next);line.make(reply);
      const search=line.search({depth:3,time:700});
      const steps=replay(line,search.pv,3);
      const gain=steps.reduce((n,x)=>n+(x.side===us?1:-1)*value(x.m.cap),0)-value(m.piece)+value(reply.piece);
      if(search.score > 90000)return 'This move offers your '+names[type(m.piece)]+
        '. If '+color(them)+' takes it, the engine sees a possible mating continuation.';
      if(gain>=1)return 'This move offers your '+names[type(m.piece)]+'. If '+color(them)+
        ' takes it, the searched continuation may win material back. '+steps.map(x=>x.text).join('. ')+'.';
      return 'This move offers your '+names[type(m.piece)]+
        '. The short search cannot establish enough compensation. The offer may be risky; check the opponent’s replies.';
    }
    return describe.call(this,uci);
  };
})(Pardon);
