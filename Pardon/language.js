// Interface and coaching translations.
const PardonLanguage=(()=>{
  const ui={
    'Orange shows captures. Red shows an attack on your selected piece.':'Orange zeigt Schlagzüge. Rot zeigt einen Angriff auf deine ausgewählte Figur.',
    'It attacks two valuable pieces at once. Your opponent may struggle to save both.':'Es greift zwei wertvolle Figuren gleichzeitig an. Der Gegner kann möglicherweise nicht beide retten.',
    'It pins a piece to the king, so that piece cannot move off the line.':'Es fesselt eine Figur an den König. Die Figur kann die Linie nicht verlassen.',
    'It attacks the front piece. If it moves, the piece behind may be lost.':'Es greift die vordere Figur an. Zieht sie weg, kann die Figur dahinter verloren gehen.',
    'It opens a line for another piece to attack.':'Es öffnet eine Angriffslinie für eine andere Figur.',
    'It gives check, so your opponent must respond.':'Es gibt Schach. Dein Gegner muss reagieren.',
    'It is checkmate.':'Es ist Schachmatt.',
    'This move checkmates the opposing king.':'Dieser Zug setzt den gegnerischen König matt.',
    'You give check, so your opponent must respond.':'Du gibst Schach. Dein Gegner muss reagieren.',
    'You open an attack for another piece.':'Du öffnest einen Angriff für eine andere Figur.',
    'Castling helps protect your king and brings your rook into play.':'Die Rochade schützt deinen König und bringt deinen Turm ins Spiel.',
    'Your pawn reaches the last rank and promotes.':'Dein Bauer erreicht die letzte Reihe und wird umgewandelt.',
    'Your pawn takes space in the center.':'Dein Bauer gewinnt Raum im Zentrum.',
    'The engine prefers this move, but I cannot explain a clear reason yet.':'Die Engine bevorzugt diesen Zug, kann den Grund aber noch nicht klar erklären.',
    'Your knight comes into play and can reach more squares.':'Dein Springer kommt ins Spiel und kann mehr Felder erreichen.',
    'Your bishop gets a new diagonal to work on.':'Dein Läufer bekommt eine neue Diagonale.',
    'Try the suggested move to avoid a stronger reply.':'Versuche den vorgeschlagenen Zug, um eine stärkere Antwort zu vermeiden.',
    'A fork attacks two valuable pieces at once. Your opponent may struggle to save both.':'Eine Gabel greift zwei wertvolle Figuren gleichzeitig an. Der Gegner kann möglicherweise nicht beide retten.',
    'A pin ties a piece to its king. Moving it off the line would expose the king.':'Eine Fesselung bindet eine Figur an ihren König. Verlässt sie die Linie, steht der König im Schach.',
    'A skewer attacks the more valuable piece in front. If it moves, the piece behind it may be vulnerable.':'Ein Spieß greift die wertvollere Figur vorne an. Zieht sie weg, kann die Figur dahinter gefährdet sein.',
    'Moving one piece opens a line for another piece to attack.':'Indem du eine Figur ziehst, öffnest du eine Angriffslinie für eine andere Figur.',
    'A check forces the opponent to respond to the threat against their king.':'Ein Schach zwingt den Gegner, auf die Drohung gegen seinen König zu reagieren.',
    'This move checkmates the opposing king.':'Dieser Zug setzt den gegnerischen König matt.',
    'Orange arrows show the targets after the suggested move.':'Orange Pfeile zeigen die Ziele nach dem vorgeschlagenen Zug.',
    'Start game':'Spiel starten','New game':'Neues Spiel','Draw arrows':'Pfeile zeichnen',
    "I'm lost":'Ich brauche Hilfe','Take it back':'Zurücknehmen','Show a better move':'Besseren Zug zeigen',
    'Keep my move':'Zug behalten','Help':'Hilfe','Play as':'Spielen als',
    'Guide me':'Mit Anleitung','Explain mistakes':'Fehler erklären','Just play':'Einfach spielen',
    'I find out myself':'Selbst herausfinden','White':'Weiß','Black':'Schwarz','Random':'Zufällig',
    'Settings':'Einstellungen','Language':'Sprache','Coaching style':'Coaching-Stil','Pardon waits before moving':'Pardon wartet vor dem Zug',
    'not at all':'gar nicht','1 second':'1 Sekunde','2.5 seconds':'2,5 Sekunden',
    'Engine strength':'Spielstärke','Opponent strength':'Gegnerstärke','Coaching analysis depth':'Analysetiefe','Max coaching depth':'Maximale Analysetiefe',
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
  Object.assign(ui,{
    'Deep coaching':'Tiefgehendes Coaching',
    'Blue shows legal moves, orange captures, purple friendly support, and red attacks on the selected piece.':'Blau zeigt erlaubte Züge, Orange Schläge, Violett eigene Deckung und Rot Angriffe auf die ausgewählte Figur.',
    'Blue arrows show legal moves for the selected piece. Orange arrows show possible captures.':'Blaue Pfeile zeigen erlaubte Züge der ausgewählten Figur. Orange Pfeile zeigen mögliche Schläge.',
    'Choose promotion':'Umwandlung wählen','Cancel':'Abbrechen',
    'Queen':'Dame','Rook':'Turm','Bishop':'Läufer','Knight':'Springer',
    'A pawn reaching the last rank can become a queen, rook, bishop or knight. Choose the piece that best fits the position.':'Ein Bauer auf der letzten Reihe kann zur Dame, zum Turm, Läufer oder Springer werden. Wähle die Figur, die am besten zur Stellung passt.',
    'Capturing toward the center often improves central control. Check tactics first.':'Schlagen zur Mitte stärkt oft die Zentrumskontrolle. Prüfe zuerst die Taktik.',
    'Before exchanging pieces, compare the position after the recapture.':'Vergleiche vor einem Figurentausch die Stellung nach dem Zurückschlagen.',
    'Your pawn captures toward the center, bringing it closer to the central files.':'Dein Bauer schlägt zur Mitte und rückt näher an die Zentrallinien.',
    'Protect your king before opening lines.':'Schütze deinen König, bevor du Linien öffnest.',
    'A passed pawn becomes more dangerous as it approaches promotion.':'Ein Freibauer wird gefährlicher, je näher er der Umwandlung kommt.',
    'Try to control the center so your pieces have room to work.':'Versuche das Zentrum zu kontrollieren, damit deine Figuren mehr Platz haben.',
    'Rooks usually work best on open lines and together.':'Türme arbeiten meist am besten auf offenen Linien und zusammen.',
    'Look at the pawn structure before exchanging pawns.':'Betrachte die Bauernstruktur, bevor du Bauern tauschst.',
    'Before moving or trading, count attackers and defenders.':'Zähle vor einem Zug oder Tausch die Angreifer und Verteidiger.',
    'Knights usually have more options near the center.':'Springer haben nahe dem Zentrum meist mehr Möglichkeiten.',
    'Give your bishops clear diagonals to work on.':'Gib deinen Läufern freie Diagonalen.',
    'Develop your minor pieces before bringing the queen out early.':'Entwickle deine Leichtfiguren, bevor du die Dame früh herausbringst.',
    'Check whether your pieces are safe on their new squares.':'Prüfe, ob deine Figuren auf den neuen Feldern sicher stehen.',
    'Your knight is on the edge of the board. It has fewer possible jumps there.':'Dein Springer steht am Brettrand und hat dort weniger Sprungmöglichkeiten.',
    'Your pawn is one step from promotion. Watch whether the opponent can stop it.':'Dein Bauer steht kurz vor der Umwandlung. Prüfe, ob der Gegner ihn stoppen kann.',
    'Your rook is behind a friendly pawn on the same file. It can support the pawn as it advances.':'Dein Turm steht hinter einem eigenen Bauern auf derselben Linie und kann ihn beim Vorrücken unterstützen.',
    'Your pawn captures diagonally and changes the pawn structure. Look for newly opened lines.':'Dein Bauer schlägt diagonal und verändert die Bauernstruktur. Achte auf neu geöffnete Linien.',
    'Your bishop has friendly support on its new square and is not directly attacked.':'Dein Läufer ist auf seinem neuen Feld gedeckt und wird nicht direkt angegriffen.',
    'Your knight attacks more enemy pieces from its new square. Look for tactical opportunities.':'Dein Springer greift vom neuen Feld aus mehr gegnerische Figuren an. Suche nach taktischen Möglichkeiten.',
    'Your rook moves along the back rank. It may be able to work with your other rook.':'Dein Turm zieht auf der Grundreihe. Vielleicht kann er mit dem anderen Turm zusammenarbeiten.',
    'Your king moves away from some nearby pawn cover. Check the opponent’s checking moves.':'Dein König verlässt einen Teil seines Bauernschutzes. Prüfe mögliche gegnerische Schachgebote.',
    'Your advanced pawn is attacked and has no direct defender. Check whether it can be taken safely.':'Dein vorgerückter Bauer wird angegriffen und ist ungedeckt. Prüfe, ob der Gegner ihn gefahrlos schlagen kann.',
    'Your bishop moves to an attacked square with more friendly support. Check the trade sequence.':'Dein Läufer zieht auf ein angegriffenes Feld mit mehr eigener Unterstützung. Prüfe die Tauschfolge.',
    'Castling shelters your king and brings a rook closer to the center.':'Die Rochade bringt deinen König in Sicherheit und einen Turm näher zum Zentrum.',
    'Promotion turns your pawn into a stronger piece.':'Durch die Umwandlung wird dein Bauer zu einer stärkeren Figur.',
    'Your move gives check, so the opponent must answer the threat to their king.':'Dein Zug gibt Schach. Der Gegner muss auf die Drohung gegen seinen König reagieren.',
    'Your knight develops toward the center, where it can reach more squares.':'Dein Springer entwickelt sich zur Mitte und erreicht dort mehr Felder.',
    'Your bishop develops onto an active diagonal.':'Dein Läufer entwickelt sich auf eine aktive Diagonale.',
    'Your pieces control more central squares after this move.':'Deine Figuren kontrollieren nach diesem Zug mehr Zentrumsfelder.',
    'Your pawn occupies a central square and limits the opponent’s space.':'Dein Bauer besetzt ein Zentrumsfeld und nimmt dem Gegner Raum.',
    'Your rook reaches an open file, where no pawns block its path.':'Dein Turm erreicht eine offene Linie ohne Bauern.',
    'Your rook reaches a semi-open file with no friendly pawn in front of it.':'Dein Turm erreicht eine halboffene Linie ohne eigenen Bauern davor.',
    'Your rook reaches the opponent’s second rank, where it can pressure pawns.':'Dein Turm erreicht die zweite gegnerische Reihe und kann Bauern angreifen.',
    'This pawn has no friendly pawns on neighboring files. Watch for an isolated pawn.':'Dieser Bauer hat keine eigenen Bauern auf den Nachbarlinien. Ein isolierter Bauer kann schwächer sein.',
    'This creates doubled pawns on one file. They can be harder to defend.':'Dadurch entstehen Doppelbauern. Sie können schwerer zu verteidigen sein.',
    'Your pawn has no enemy pawn ahead on its file or neighboring files. It may become a passed pawn.':'Vor deinem Bauern stehen auf seiner Linie und den Nachbarlinien keine gegnerischen Bauern. Er könnte ein Freibauer werden.',
    'Your advanced pawn has more friendly support on its new square.':'Dein vorgerückter Bauer wird auf dem neuen Feld besser gedeckt.',
    'Your knight occupies a central square with friendly support.':'Dein Springer steht gedeckt auf einem Zentrumsfeld.',
    'Your bishops can work together on diagonals of both colors.':'Deine Läufer können auf beiden Feldfarben zusammenarbeiten.',
    'Your pawn move adds protection near your king.':'Dein Bauernzug stärkt den Schutz deines Königs.',
    'Your moved piece is no longer directly attacked on its new square.':'Deine Figur wird auf dem neuen Feld nicht mehr direkt angegriffen.',
    'Your queen leaves its starting rank. Watch for attacks that could force it to move again.':'Deine Dame verlässt die Grundreihe. Achte auf Angriffe, die sie zu einem weiteren Zug zwingen könnten.'
  });
  let lang='en';
  try{lang=localStorage.getItem('pardon-language')==='de'?'de':'en';}catch(e){}
  function set(value){
    lang=value==='de'?'de':'en';
    document.documentElement.lang=lang;
    try{localStorage.setItem('pardon-language',lang);}catch(e){}
  }
  const pieceName=p=>p==='pawn'?'Bauer':pieces[p]||p;
  const sideName=c=>ui[c]||c;
  function germanSentence(text){
    let m;
    if((m=text.match(/^(White|Black) can capture your (\w+) on ([a-h][1-8])\.$/)))
      return ui[m[1]]+' kann deine Figur ('+pieceName(m[2])+') auf '+m[3]+' schlagen.';
    if((m=text.match(/^(White|Black) can give check with ([a-h][1-8])–([a-h][1-8])\.$/)))
      return ui[m[1]]+' kann mit '+m[2]+'–'+m[3]+' Schach geben.';
    if((m=text.match(/^Green arrow — Try ([a-h][1-8])–([a-h][1-8])\. (.+)$/)))
      return 'Grüner Pfeil — Versuche '+m[1]+'–'+m[2]+'. '+translate(m[3]);
    if((m=text.match(/^Your move captures an opposing (\w+)\. Check the possible recaptures before trading\.$/)))
      return 'Dein Zug schlägt eine gegnerische Figur ('+(m[1]==='pawn'?'Bauer':pieces[m[1]])+'). Prüfe mögliche Gegenschläge.';
    if((m=text.match(/^This (\w+) move (.+)\.$/))){
      const clauses=m[2].split(' and ');
      const translated=clauses.map(clause=>{
        let x;
        if(clause==='takes space in the center')return 'gewinnt Raum im Zentrum';
        if(clause==='brings your '+m[1]+' into the game')return 'bringt deine Figur ('+pieceName(m[1])+') ins Spiel';
        if(clause==='gives check, so White has to react'||clause==='gives check, so Black has to react')return 'gibt Schach und erzwingt eine Reaktion';
        if(clause==='castles, which tucks your king away')return 'rochiert und bringt deinen König in Sicherheit';
        if(clause==='brings a rook into play')return 'bringt einen Turm ins Spiel';
        if((x=clause.match(/^captures a (\w+)(.*)$/)))return 'schlägt eine gegnerische Figur ('+pieceName(x[1])+')'+(x[2]?', die der Gegner nicht sofort zurückschlagen kann':'');
        if((x=clause.match(/^gets your (\w+) out of danger$/)))return 'bringt deine Figur ('+pieceName(x[1])+') aus der Gefahr';
        if((x=clause.match(/^protects your (\w+), which was under attack$/)))return 'deckt deine angegriffene Figur ('+pieceName(x[1])+')';
        if((x=clause.match(/^puts your (\w+) on a square where (White|Black) cannot take it$/)))return 'zieht mit deiner Figur ('+pieceName(x[1])+') auf ein sicheres Feld';
        if((x=clause.match(/^improves your (\w+)$/)))return 'verbessert die Stellung deiner Figur ('+pieceName(x[1])+')';
        return null;
      });
      if(translated.every(Boolean))return 'Dieser Zug ('+pieceName(m[1])+') '+translated.join(' und ')+'.';
    }
    if((m=text.match(/^Your (\w+) gives checkmate and wins the game\.$/)))return 'Deine Figur ('+pieceName(m[1])+') setzt matt. Du gewinnst!';
    if((m=text.match(/^The (\w+) on ([a-h][1-8]) pins your (\w+) to your king on ([a-h][1-8])\. Moving it off the line would expose your king\.$/)))
      return 'Die gegnerische Figur ('+pieceName(m[1])+') auf '+m[2]+' fesselt deine Figur ('+pieceName(m[3])+') an den König auf '+m[4]+'. Verlassen der Linie würde den König angreifbar machen.';
    if((m=text.match(/^The (\w+) attacks your (\w+) with your (\w+) behind it\. This is a skewer threat\.$/)))
      return 'Die gegnerische Figur ('+pieceName(m[1])+') greift deine Figur ('+pieceName(m[2])+') an. Dahinter steht deine Figur ('+pieceName(m[3])+'). Es droht ein Spieß.';
    if((m=text.match(/^The (\w+) may fork your (.+)\.( Check whether you can capture the attacking piece\.| You may struggle to save both\.)$/)))
      return 'Die gegnerische Figur ('+pieceName(m[1])+') droht eine Gabel auf '+m[2].replace(/pawn|knight|bishop|rook|queen|king/g,pieceName).replaceAll(' on ',' auf ').replaceAll(' and your ',' und ')+'.'+
        (m[3].includes('capture')?' Prüfe, ob du die angreifende Figur schlagen kannst.':' Vielleicht kannst du nicht beide Figuren retten.');
    if((m=text.match(/^(.+) can trade a (\w+) for your (\w+) on ([a-h][1-8])\. Even after a recapture, you may lose material\.$/)))
      return sideName(m[1])+' kann auf '+m[4]+' die Figur ('+pieceName(m[3])+') gegen eine Figur ('+pieceName(m[2])+') tauschen. Auch nach dem Zurückschlagen kannst du Material verlieren.';
    if((m=text.match(/^(.+) can accept your offered (\w+) on ([a-h][1-8])\. The search does not show enough compensation for the material loss\.$/)))
      return sideName(m[1])+' kann dein Opfer ('+pieceName(m[2])+') auf '+m[3]+' annehmen. Die Suche zeigt keinen ausreichenden Ausgleich für den Materialverlust.';
    if((m=text.match(/^Your (\w+) pins the opposing (\w+) on ([a-h][1-8]) to the king\. Moving it off that line would expose the king\.$/)))
      return 'Deine Figur ('+pieceName(m[1])+') fesselt die gegnerische Figur ('+pieceName(m[2])+') auf '+m[3]+' an den König. Sie darf die Linie nicht verlassen.';
    if((m=text.match(/^Your (\w+) attacks pieces on (.+) at once\. This creates a fork(.*)\.$/)))
      return 'Deine Figur ('+pieceName(m[1])+') greift gleichzeitig auf '+m[2].replace(' and ',' und ')+' an. Das ist eine Gabel'+
        (m[3].includes('can capture')?', aber der Gegner kann die angreifende Figur schlagen.':'. Der Gegner kann möglicherweise nicht beide Ziele retten.');
    if((m=text.match(/^Your move adds a defender to your (\w+) on ([a-h][1-8])\. It was under attack and now has support\.$/)))
      return 'Dein Zug deckt deine angegriffene Figur ('+pieceName(m[1])+') auf '+m[2]+'.';
    if((m=text.match(/^Your move leaves your (\w+) on ([a-h][1-8]) without a defender\. The suggested move helps protect it\.$/)))
      return 'Deine Figur ('+pieceName(m[1])+') auf '+m[2]+' bleibt ungedeckt. Der vorgeschlagene Zug hilft bei der Verteidigung.';
    if((m=text.match(/^Moving your (\w+) opens an attack by your (\w+) on the opposing (\w+) on ([a-h][1-8])\. This is a discovered attack\.$/)))
      return 'Durch den Zug deiner Figur ('+pieceName(m[1])+') greift deine Figur ('+pieceName(m[2])+') die gegnerische Figur ('+pieceName(m[3])+') auf '+m[4]+' an. Das ist ein Abzugsangriff.';
    if((m=text.match(/^Your (\w+) attacks the opposing (\w+) with another piece behind it\. This creates a possible skewer\.$/)))
      return 'Deine Figur ('+pieceName(m[1])+') greift die gegnerische Figur ('+pieceName(m[2])+') an. Dahinter steht eine weitere Figur. Es droht ein Spieß.';
    if((m=text.match(/^This move offers your (\w+)(.*)$/))){
      let suffix=m[2];
      if(suffix.includes('short search'))return 'Du bietest deine Figur ('+pieceName(m[1])+') zum Opfer an. Die kurze Suche zeigt keinen sicheren Ausgleich. Prüfe die gegnerischen Antworten.';
      if(suffix.includes('mating continuation'))return 'Du bietest deine Figur ('+pieceName(m[1])+') zum Opfer an. Wenn der Gegner sie schlägt, ist möglicherweise ein Matt möglich.';
      if(suffix.includes('searched continuation'))return 'Du bietest deine Figur ('+pieceName(m[1])+') zum Opfer an. In der berechneten Folge kannst du möglicherweise Material zurückgewinnen. '+
        translate(suffix.slice(suffix.indexOf('back.')+5).trim());
    }
    if((m=text.match(/^(White|Black) plays (\w+) ([a-h][1-8])(?:–| to )([a-h][1-8])$/)))
      return sideName(m[1])+' zieht mit '+pieceName(m[2])+' von '+m[3]+' nach '+m[4];
    if((m=text.match(/^(White|Black) can give check with the (\w+) from ([a-h][1-8]) to ([a-h][1-8])\. Your king needs a response\.$/)))
      return sideName(m[1])+' kann mit '+m[3]+'–'+m[4]+' Schach geben. Dein König braucht eine Antwort.';
    if((m=text.match(/^You may have missed a forced mate\. Start with your (\w+) from ([a-h][1-8]) to ([a-h][1-8])\.$/)))
      return 'Du hast möglicherweise ein erzwungenes Matt verpasst. Beginne mit '+m[2]+'–'+m[3]+'.';
    if((m=text.match(/^(White|Black) has a possible forced mate in the searched line\. The first move is (\w+) from ([a-h][1-8]) to ([a-h][1-8])\.$/)))
      return sideName(m[1])+' hat in der berechneten Folge möglicherweise ein erzwungenes Matt. Der erste Zug ist '+m[3]+'–'+m[4]+'.';
    if((m=text.match(/^The engine sees a tactical risk over several moves\. (.+)\. This line costs you material\.$/)))
      return 'Die Engine sieht ein taktisches Risiko über mehrere Züge. '+translate(m[1])+'. Diese Folge kostet dich Material.';
    if((m=text.match(/^The reply opens a line for the (\w+) toward your (\w+)\. This may be a discovered attack\.$/)))
      return 'Die Antwort öffnet eine Angriffslinie für die Figur ('+pieceName(m[1])+') auf deine Figur ('+pieceName(m[2])+'). Das könnte ein Abzugsangriff sein.';
    if((m=text.match(/^(White|Black) can draw a defender away from (.+)\. Check whether you can still protect the threatened piece\.$/)))
      return sideName(m[1])+' kann einen Verteidiger von '+m[2].replace(' and ',' und ')+' weglocken. Prüfe, ob du die bedrohte Figur noch schützen kannst.';
    if(text==='Your move leaves fewer pawns near your king than the suggested move. That may make your king easier to attack.')
      return 'Nach deinem Zug stehen weniger Bauern am König als nach dem Vorschlag. Dadurch könnte dein König leichter angreifbar sein.';
    if(text==='Your king is under attack. Consider your move.')return 'Dein König steht unter Angriff. Prüfe deinen Zug.';
    if((m=text.match(/^Your (\w+) move is a mistake(?: \(costs about ([\d.]+) pawns\))?\.$/)))
      return 'Dein Zug mit der Figur ('+pieceName(m[1])+') ist ein Fehler'+(m[2]?' (etwa '+m[2].replace('.',',')+' Bauern)':'')+'.';
    if((m=text.match(/^It leaves you about ([\d.]+) pawns better off than your move\.$/)))
      return 'Der Vorschlag ist laut Bewertung etwa '+m[1].replace('.',',')+' Bauern besser als dein Zug.';
    if((m=text.match(/^Your move would let (White|Black) force checkmate, this one does not\.$/)))
      return 'Nach deinem Zug könnte '+sideName(m[1])+' ein Matt erzwingen. Beim Vorschlag sieht die Suche das nicht.';
    if((m=text.match(/^Possible continuation: (.+)\.$/)))
      return 'Mögliche Zugfolge: '+m[1].split('; ').map(s=>translate(s)).join('; ')+'.';
    if((m=text.match(/^([a-h][1-8]): (White|Black) (can|cannot immediately) recapture on ([a-h][1-8])\.$/)))
      return m[1]+': '+sideName(m[2])+(m[3]==='can'?' kann':' kann nicht sofort')+' auf '+m[4]+' zurückschlagen.';
    if((m=text.match(/^(White|Black) plays (\w+) ([a-h][1-8])–([a-h][1-8])(?:; (White|Black) plays (\w+) ([a-h][1-8])–([a-h][1-8]))?$/))){
      const move=(c,p,a,b)=>sideName(c)+' zieht mit '+pieceName(p)+' '+a+'–'+b;
      return move(m[1],m[2],m[3],m[4])+(m[5]?'; '+move(m[5],m[6],m[7],m[8]):'');
    }
    if(text.startsWith('The search is still uncertain. '))return 'Die Suche ist noch unsicher. '+translate(text.slice('The search is still uncertain. '.length));
    if(text==='That move is not legal.')return 'Dieser Zug ist nicht erlaubt.';
    if(text==='This is stalemate: the game would be a draw although you could do better.')return 'Das ist Patt. Die Partie endet remis, obwohl ein besserer Zug möglich wäre.';
    if((m=text.match(/^(.+) can checkmate with the (\w+) from ([a-h][1-8]) to ([a-h][1-8])\. Look for a move that stops the threat\.$/)))
      return sideName(m[1])+' kann mit '+m[3]+'–'+m[4]+' mattsetzen. Suche einen Zug, der die Drohung abwehrt.';
    if((m=text.match(/^This move offers your (\w+)\. If (White|Black) takes it, the searched continuation may win material back\.(.*)$/)))
      return 'Du bietest deine Figur ('+pieceName(m[1])+') zum Opfer an. Wenn '+sideName(m[2])+' sie schlägt, kannst du in der berechneten Folge möglicherweise Material zurückgewinnen. '+translate(m[3].trim());
    if(text==='The search is still uncertain.')return 'Die Suche ist noch unsicher.';
    if(text==='You are in check: move your king, block, or capture the attacker.')return 'Dein König steht im Schach. Ziehe ihn weg, blockiere den Angriff oder schlage die angreifende Figur.';
    if(text==='That move is a mistake. Look at what your opponent can do, then try again.')return 'Dieser Zug ist ein Fehler. Schau, was dein Gegner tun kann, und versuche es erneut.';
    if(text==='I could not analyze that move. Please try again.')return 'Ich konnte den Zug nicht analysieren. Versuche es erneut.';
    return null;
  }
  function translate(text){
    if(lang==='en'||typeof text!=='string')return text;
    if(ui[text])return ui[text];
    let m;
    if(text.endsWith(' Move it, protect it, or look for a stronger move.'))
      return translate(text.slice(0,-' Move it, protect it, or look for a stronger move.'.length))+' Zieh sie weg, decke sie oder suche einen stärkeren Zug.';
    if((m=text.match(/^Orange arrows show what your (\w+) can capture: ([a-h1-8, ]+)\.$/)))
      return 'Orange Pfeile zeigen, was deine Figur ('+pieceName(m[1])+') schlagen kann: '+m[2]+'.';
    if((m=text.match(/^Red arrow — (White|Black)'s (\w+) on ([a-h][1-8]) attacks your (\w+) on ([a-h][1-8])\.$/)))
      return 'Roter Pfeil — Die gegnerische Figur ('+pieceName(m[2])+') auf '+m[3]+' greift deine Figur ('+pieceName(m[4])+') auf '+m[5]+' an.';
    if(text.startsWith('Green arrow — Tactical idea: '))
      return 'Grüner Pfeil — Taktische Idee: '+translate(text.slice('Green arrow — Tactical idea: '.length));
    if(text.endsWith(' Orange arrows show the targets after this move.'))
      return translate(text.slice(0,-' Orange arrows show the targets after this move.'.length))+' Orange Pfeile zeigen die Ziele nach diesem Zug.';
    if((m=text.match(/^Tactical idea: ([a-h][1-8])–([a-h][1-8])\. (.+)$/)))
      return 'Taktische Idee: '+m[1]+'–'+m[2]+'. '+translate(m[3]);
    if(text.startsWith('Your move: '))return 'Dein Zug: '+translate(text.slice(11));
    if((m=text.match(/^Your (\w+) on ([a-h][1-8]) attacks ([a-h][1-8](?: and [a-h][1-8])+)\. This is a fork\.$/)))
      return 'Deine Figur ('+pieceName(m[1])+') auf '+m[2]+' greift '+m[3].replaceAll(' and ',' und ')+' an. Das ist eine Gabel.';
    if((m=text.match(/^Your (\w+) pins the piece on ([a-h][1-8]) to the king\.$/)))
      return 'Deine Figur ('+pieceName(m[1])+') fesselt die Figur auf '+m[2]+' an den König.';
    if((m=text.match(/^Your (\w+) attacks ([a-h][1-8])\. The piece on ([a-h][1-8]) is behind it\.$/)))
      return 'Deine Figur ('+pieceName(m[1])+') greift '+m[2]+' an. Die Figur auf '+m[3]+' steht dahinter.';
    if((m=text.match(/^You capture a (\w+)\.$/)))return 'Du schlägst eine gegnerische Figur ('+pieceName(m[1])+').';
    if((m=text.match(/^Your (\w+) comes into play and controls more squares\.$/)))
      return 'Deine Figur ('+pieceName(m[1])+') kommt ins Spiel und kontrolliert mehr Felder.';
    if((m=text.match(/^Tactical idea: ([a-h][1-8])–([a-h][1-8])\.$/)))
      return 'Taktische Idee: '+m[1]+'–'+m[2]+'.';
    if(text.startsWith('Move played: '))return 'Gespielter Zug: '+translate(text.slice(13));
    if(text.startsWith('Remember: ')){
      const marker=' On the board: ',i=text.indexOf(marker);
      if(i>=0){
        const principle=text.slice(10,i),example=text.slice(i+marker.length);
        const m=example.match(/^(\w+) ([a-h][1-8])–([a-h][1-8])\. (.*)$/);
        if(m)return 'Merke dir: '+(ui[principle]||principle)+' Auf dem Brett: '+pieceName(m[1])+' '+m[2]+'–'+m[3]+'. '+translate(m[4]);
      }
    }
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
    if(text.startsWith('Good move! '))return 'Guter Zug! '+translate(text.slice(11));
    if(text.startsWith('Why it helps: '))return 'Warum er hilft: '+translate(text.slice(13).trim());
    if(text.startsWith('Why it is better: '))return 'Warum er besser ist: '+translate(text.slice(18));
    if(text.startsWith('Green arrow: '))return 'Grüner Pfeil: '+translate(text.slice(13));
    const direct=germanSentence(text);
    if(direct)return direct;
    // Coaching often combines several independently generated sentences.
    const sentences=text.split(/(?<=\.)\s+/);
    if(sentences.length>1)return sentences.map(s=>translate(s)).join(' ');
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
