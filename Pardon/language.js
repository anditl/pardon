// Interface and coaching translations.
const PardonLanguage=(()=>{
  const ui={
    'Start game':'Spiel starten','New game':'Neues Spiel','Draw arrows':'Pfeile zeichnen',
    "I'm lost":'Ich brauche Hilfe','Take it back':'Zurücknehmen','Show a better move':'Besseren Zug zeigen',
    'Keep my move':'Zug behalten','Help':'Hilfe','Play as':'Spielen als',
    'Guide me':'Mit Anleitung','Explain mistakes':'Fehler erklären','Just play':'Einfach spielen',
    'I find out myself':'Selbst herausfinden','White':'Weiß','Black':'Schwarz','Random':'Zufällig',
    'Settings':'Einstellungen','Language':'Sprache','Coaching style':'Coaching-Stil','Pardon waits before moving':'Pardon wartet vor dem Zug',
    'not at all':'gar nicht','1 second':'1 Sekunde','2.5 seconds':'2,5 Sekunden',
    'Engine strength':'Spielstärke','Opponent strength':'Gegnerstärke','Coaching analysis depth':'Analysetiefe',
    'Easy':'Leicht','Casual':'Gelegenheit','Strong':'Stark','Expert':'Experte',
    'Volume':'Lautstärke','Sound: on':'Ton: an','Sound: off':'Ton: aus',
    'Stop me when a move loses':'Anhalten bei einem Verlust von','1 pawn or more':'1 Bauer oder mehr',
    '2 pawns or more':'2 Bauern oder mehr','3 pawns or more':'3 Bauern oder mehr',
    'Show whether the opponent can recapture':'Gegenschlag anzeigen','Debug info':'Debug-Informationen',
    'Your move.':'Du bist am Zug.','Try again.':'Versuche es erneut.',
    'Checkmate. Pardon wins.':'Schachmatt. Pardon gewinnt.','Checkmate. You win!':'Schachmatt. Du gewinnst!',
    'Draw.':'Remis.','Wait until it is your turn for a hint.':'Ein Hinweis ist verfügbar, wenn du am Zug bist.',
    'I could not find a move to suggest.':'Ich konnte keinen Zug vorschlagen.',
    'I could not analyze deeply enough to judge this move confidently.':'Die Suche war zu kurz für eine sichere Bewertung.'
  };
  const pieces={pawn:'Bauern',knight:'Springer',bishop:'Läufer',rook:'Turm',queen:'Dame',king:'König'};
  let lang='en';
  try{lang=localStorage.getItem('pardon-language')==='de'?'de':'en';}catch(e){}
  function set(value){
    lang=value==='de'?'de':'en';
    document.documentElement.lang=lang;
    try{localStorage.setItem('pardon-language',lang);}catch(e){}
  }
  function translate(text){
    if(lang==='en'||typeof text!=='string')return text;
    if(ui[text])return ui[text];
    let m;
    if((m=text.match(/^You play (White|Black)\. Press Start game when you are ready\.$/)))
      return 'Du spielst '+ui[m[1]]+'. Starte das Spiel, wenn du bereit bist.';
    if((m=text.match(/^Green arrow — Try moving your (\w+) from ([a-h][1-8]) to ([a-h][1-8])\./)))
      return 'Grüner Pfeil — Ziehe deinen '+pieces[m[1]]+' von '+m[2]+' nach '+m[3]+'. '+translate(text.slice(m[0].length).trim());
    if((m=text.match(/^Hint: try your (\w+) from ([a-h][1-8]) to ([a-h][1-8])\.$/)))
      return 'Hinweis: Ziehe deinen '+pieces[m[1]]+' von '+m[2]+' nach '+m[3]+'.';
    if((m=text.match(/^Careful: your (\w+) is in danger\. Move it, protect it, or find something even stronger\.$/)))
      return 'Achtung: Dein '+pieces[m[1]]+' ist in Gefahr. Ziehe ihn weg, decke ihn oder finde einen stärkeren Zug.';
    if((m=text.match(/^Good move! This (\w+) move brings your (\w+) into the game\.$/)))
      return 'Guter Zug! Du bringst deinen '+pieces[m[2]]+' ins Spiel.';
    if((m=text.match(/^Good move! This (\w+) move takes space in the center\.$/)))
      return 'Guter Zug! Du gewinnst Raum im Zentrum.';
    if((m=text.match(/^Your (\w+) move is a mistake(?: \(costs about ([\d.]+) pawns\))?\.$/)))
      return 'Dein Zug mit '+pieces[m[1]]+' ist ein Fehler'+(m[2]?' (kostet etwa '+m[2].replace('.',',')+' Bauern)':'')+'.';
    if(text.startsWith('Why: '))return 'Warum: '+translate(text.slice(5));
    if((m=text.match(/^(White|Black) can take your (\w+) on ([a-h][1-8])\. You cannot immediately recapture on that square\.$/)))
      return ui[m[1]]+' kann deine Figur ('+pieces[m[2]]+') auf '+m[3]+' schlagen. Du kannst dort nicht sofort zurückschlagen.';
    if((m=text.match(/^Red arrow — (White|Black)'s (\w+) can move from ([a-h][1-8]) to ([a-h][1-8])(.*)\.$/)))
      return 'Roter Pfeil — '+ui[m[1]]+' kann mit '+pieces[m[2]]+' von '+m[3]+' nach '+m[4]+' ziehen.'+
        (m[5].includes('capturing')?' Dabei wird deine Figur geschlagen.':'')+
        (m[5].includes('proposed')?' Nach deinem vorgeschlagenen Zug.':'');
    if((m=text.match(/^Green arrow — Suggested move: your (\w+) from ([a-h][1-8]) to ([a-h][1-8])\.$/)))
      return 'Grüner Pfeil — Vorschlag: Ziehe deinen '+pieces[m[1]]+' von '+m[2]+' nach '+m[3]+'.';
    if((m=text.match(/^(White|Black) can checkmate with the (\w+) from ([a-h][1-8]) to ([a-h][1-8])\. Look for a move that stops the threat\.$/)))
      return ui[m[1]]+' kann mit '+m[3]+'–'+m[4]+' mattsetzen. Suche einen Zug, der die Drohung abwehrt.';
    if((m=text.match(/^(White|Black) can take your (\w+) on ([a-h][1-8])\. You cannot immediately recapture on that square\.$/)))
      return ui[m[1]]+' kann deine Figur ('+pieces[m[2]]+') auf '+m[3]+' schlagen. Du kannst nicht sofort zurückschlagen.';
    if((m=text.match(/^The search prefers your (\w+) from ([a-h][1-8]) to ([a-h][1-8]) because (White|Black) gets a stronger continuation\. Look at the suggested move to compare your options\.$/)))
      return 'Die Suche bevorzugt '+m[2]+'–'+m[3]+', weil '+ui[m[4]]+' danach weniger Möglichkeiten hat. Vergleiche den vorgeschlagenen Zug.';
    if((m=text.match(/^You could instead capture the (\w+) on ([a-h][1-8])\.$/)))
      return 'Du könntest stattdessen die gegnerische Figur ('+pieces[m[1]]+') auf '+m[2]+' schlagen.';
    if(text==='Checkmate! Your move wins.')return 'Schachmatt! Dein Zug gewinnt.';
    if(text==='This move leaves White with no legal move and no check. The game is a draw.')return 'Weiß ist patt. Die Partie endet remis.';
    if(text==='This move leaves Black with no legal move and no check. The game is a draw.')return 'Schwarz ist patt. Die Partie endet remis.';
    return text;
  }
  function interfaceText(){
    const walker=document.createTreeWalker(document.querySelector('main'),NodeFilter.SHOW_TEXT);
    const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
    for(const node of nodes){
      if(node.parentElement.closest('script,style,#chat,#arrow-help,#recapture-help,#log,#stats,#language-control'))continue;
      if(!node.__english)node.__english=node.textContent;
      const original=node.__english,trim=original.trim();
      if(trim&&ui[trim])node.textContent=original.replace(trim,lang==='de'?ui[trim]:trim);
    }
    document.documentElement.lang=lang;
  }
  return {translate,set,interfaceText,get current(){return lang;}};
})();
