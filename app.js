
const GAMES={
 ludo:{name:"Phantom Ludo",icon:"🎲",desc:"Classic four-colour Ludo. Roll, move, capture and race all four tokens home."},
 ttt:{name:"Tic Tac Toe",icon:"❎",desc:"A quick strategy classic. Play with a friend or challenge the computer."},
 snake:{name:"Phantom Snake",icon:"🐍",desc:"Collect the glowing dots, grow longer and avoid the walls and yourself."},
 memory:{name:"Memory Vault",icon:"🧠",desc:"Flip the cards and match every pair using your memory."},
 reaction:{name:"Reaction Rush",icon:"⚡",desc:"Wait for the signal, then tap as quickly as you can."}
};
const $=s=>document.querySelector(s);
function go(url){location.href=url}
function header(){return `<header><a class="brand" href="index.html">PHANTOM <span>WORLD</span></a><nav><a href="index.html">Home</a><a href="games.html">Games</a><a href="profile.html">Profile</a><a href="leaderboard.html">Leaderboard</a><a href="friends.html">Friends</a><a href="store.html">Store</a><a href="settings.html">Settings</a></nav></header>`}
function shell(title,body){document.body.innerHTML=header()+`<main>${title?`<div class="page-title"><div class="eyebrow">PHANTOM WORLD</div><h1>${title}</h1></div>`:""}${body}</main><footer>ENTER THE UNKNOWN. RULE THE GAME. · @xabhi.xvn</footer>`}
function gameCards(){return Object.entries(GAMES).map(([id,g])=>`<a class="card" href="${id}.html"><div class="game-icon">${g.icon}</div><h3>${g.name}</h3><p>${g.desc}</p><span class="btn">Open game</span></a>`).join("")}
function setupPage(){
 const page=document.body.dataset.page, game=document.body.dataset.game;
 if(page==="home") shell("",`<section class="hero"><div class="eyebrow">WELCOME TO THE ARENA</div><h1>PHANTOM<br><span style="color:var(--gold)">WORLD</span></h1><p>Enter the unknown. Rule the game. Your gaming arena for quick challenges, classic games and friendly competition.</p><div class="actions"><a class="btn" href="games.html">Explore Games</a><a class="btn secondary" href="profile.html">My Profile</a></div></section><h2>Choose your arena</h2><div class="grid">${gameCards()}</div>`);
 if(page==="games") shell("All Games",`<p class="center muted">Choose a game. Each game has its own mode, player setup and play page.</p><div class="grid">${gameCards()}</div>`);
 if(GAMES[page]) shell(GAMES[page].name,`<div class="panel center"><div class="game-icon">${GAMES[page].icon}</div><p>${GAMES[page].desc}</p><p class="muted">Choose a mode on the next page, set the player count, then start.</p><a class="btn" href="${page}-mode.html">Continue</a></div>`);
 if(page==="mode"){
   const g=GAMES[game];shell(g.name+" · Select Mode",`<div class="panel center"><h2>How do you want to play?</h2><div class="choices"><button class="choice" data-mode="pass"><strong>👥 Pass & Play</strong><span class="muted">Take turns on the same device.</span></button><button class="choice" data-mode="computer"><strong>🤖 VS Computer</strong><span class="muted">Play against the computer.</span></button><button class="choice" data-mode="online"><strong>🌐 Online Multiplayer</strong><span class="muted">COMING SOON</span></button></div><p class="small">Online multiplayer is not active yet.</p><button class="btn" id="next" disabled>Continue</button></div>`);
   let selected="";document.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{if(b.dataset.mode==="online"){alert("COMING SOON");return}selected=b.dataset.mode;document.querySelectorAll("[data-mode]").forEach(x=>x.classList.toggle("selected",x===b));$("#next").disabled=false});$("#next").onclick=()=>go(`${game}-players.html?mode=${selected}`);
 }
 if(page==="players"){
   const mode=new URLSearchParams(location.search).get("mode")||"pass";const opts=game==="ludo"?(mode==="computer"?[2,3,4]:[2,3,4]):(mode==="computer"?[2]:[2]);
   shell(GAMES[game].name+" · Players",`<div class="panel center"><h2>Select players</h2><p class="muted">${mode==="computer"?"You will play against computer opponent(s).":"Players take turns on this device."}</p><div class="field"><label for="count">Number of players</label><select id="count">${opts.map(n=>`<option value="${n}">${n} Players</option>`).join("")}</select></div><button class="btn" id="start">Start Game</button></div>`);
   $("#start").onclick=()=>go(`${game}-play.html?mode=${mode}&players=${$("#count").value}`);
 }
 if(page==="play") startGame(game);
}
function startGame(game){
 const params=new URLSearchParams(location.search),mode=params.get("mode")||"pass",players=+(params.get("players")||2);
 shell(GAMES[game].name,`<div class="game-layout"><div class="game-board" id="board"></div><aside class="side"><h2>Game Controls</h2><div id="game-controls"></div><div class="status" id="status">Game ready.</div><div class="actions"><a class="btn secondary" href="${game}.html">Exit game</a></div></aside></div>`);
 if(game==="ludo") ludo(players,mode); if(game==="ttt") ttt(mode);if(game==="snake") snake();if(game==="memory") memory();if(game==="reaction") reaction();
}
function ttt(mode){
 const b=$("#board"),c=$("#game-controls");b.innerHTML='<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:420px;margin:auto" id="tttgrid"></div>';c.innerHTML='<button class="btn secondary" id="reset">Restart</button>';let cells=Array(9).fill(""),turn="X",done=false;
 function render(){ $("#tttgrid").innerHTML=cells.map((v,i)=>`<button data-i="${i}" style="aspect-ratio:1;background:#171923;color:#e8bd62;border:1px solid #806638;border-radius:12px;font-size:clamp(32px,8vw,58px);font-weight:900">${v}</button>`).join("");$("#status").textContent=done?"Round finished.":`Turn: ${turn}`;$("#tttgrid").querySelectorAll("button").forEach(x=>x.onclick=()=>move(+x.dataset.i));}
 function winner(){for(let a of [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]])if(cells[a[0]]&&cells[a[0]]===cells[a[1]]&&cells[a[1]]===cells[a[2]])return cells[a[0]];return cells.every(Boolean)?"draw":""}
 function move(i){if(done||cells[i])return;cells[i]=turn;let w=winner();if(w){done=true;$("#status").textContent=w==="draw"?"It's a draw!":w+" wins!";render();return}turn=turn==="X"?"O":"X";render();if(mode==="computer"&&turn==="O"){let free=cells.map((v,i)=>v?null:i).filter(v=>v!==null);setTimeout(()=>move(free[Math.floor(Math.random()*free.length)]),350)}}
 $("#reset").onclick=()=>{cells=Array(9).fill("");turn="X";done=false;render()};render();
}
function memory(){
 const b=$("#board"),c=$("#game-controls");let vals=["🌙","👑","🎮","⚡","🐉","💎","🌙","👑","🎮","⚡","🐉","💎"].sort(()=>Math.random()-.5),open=[],matched=[];b.innerHTML='<div id="memgrid" style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px"></div>';c.innerHTML='<button class="btn secondary" id="reset">Shuffle</button><p class="muted">Find all six matching pairs.</p>';
 function draw(){ $("#memgrid").innerHTML=vals.map((v,i)=>`<button data-i="${i}" style="aspect-ratio:1;background:#171923;color:#e8bd62;border:1px solid #806638;border-radius:12px;font-size:30px">${matched.includes(i)||open.includes(i)?v:"?"}</button>`).join("");$("#memgrid").querySelectorAll("button").forEach(x=>x.onclick=()=>flip(+x.dataset.i));$("#status").textContent=`Pairs found: ${matched.length/2}/6`;}
 function flip(i){if(open.length===2||open.includes(i)||matched.includes(i))return;open.push(i);draw();if(open.length===2){if(vals[open[0]]===vals[open[1]]){matched.push(...open);open=[];draw();if(matched.length===12)$("#status").textContent="You cleared the Memory Vault!"}else setTimeout(()=>{open=[];draw()},750)}}
 $("#reset").onclick=()=>{vals.sort(()=>Math.random()-.5);open=[];matched=[];draw()};draw();
}
function reaction(){
 const b=$("#board"),c=$("#game-controls");b.innerHTML='<div style="min-height:300px;display:grid;place-items:center;text-align:center;background:#11131b;border-radius:12px;padding:20px"><div><div style="font-size:64px" id="signal">⏳</div><h2 id="signaltext">Press Start, then wait for green</h2><button class="btn" id="reactstart">Start</button></div></div>';c.innerHTML='<p class="muted">Tap only when the panel turns green.</p>';let state="idle",timer,started=0;
 $("#reactstart").onclick=()=>{clearTimeout(timer);state="wait";$("#signal").textContent="⏳";$("#signaltext").textContent="Wait for green…";$("#reactstart").textContent="Wait";timer=setTimeout(()=>{state="go";started=performance.now();$("#signal").textContent="🟢";$("#signaltext").textContent="TAP NOW!";},1200+Math.random()*2800)};
 b.onclick=()=>{if(state==="wait"){state="idle";clearTimeout(timer);$("#signaltext").textContent="Too early! Press Start again.";$("#status").textContent="False start."}else if(state==="go"){let ms=Math.round(performance.now()-started);state="idle";$("#signaltext").textContent=ms+" ms";$("#status").textContent="Your reaction time: "+ms+" ms";$("#reactstart").textContent="Try again"}};
}
function snake(){
 const b=$("#board"),c=$("#game-controls");b.innerHTML='<canvas id="snakecanvas" width="420" height="420"></canvas>';c.innerHTML='<p class="muted">Use arrow keys or swipe to steer.</p><button class="btn secondary" id="snakerestart">Restart</button>';let cv=$("#snakecanvas"),ctx=cv.getContext("2d"),cell=21,snake=[{x:10,y:10}],dir={x:1,y:0},food={x:5,y:8},score=0,run=true;
 function reset(){snake=[{x:10,y:10}];dir={x:1,y:0};food={x:5,y:8};score=0;run=true;$("#status").textContent="Score: 0"}
 function tick(){if(!run)return;let h={x:snake[0].x+dir.x,y:snake[0].y+dir.y};if(h.x<0||h.y<0||h.x>=20||h.y>=20||snake.some(p=>p.x===h.x&&p.y===h.y)){run=false;$("#status").textContent="Game over · Score: "+score;return}snake.unshift(h);if(h.x===food.x&&h.y===food.y){score++;food={x:Math.floor(Math.random()*20),y:Math.floor(Math.random()*20)}}else snake.pop();draw();$("#status").textContent="Score: "+score}
 function draw(){ctx.fillStyle="#10131b";ctx.fillRect(0,0,420,420);ctx.fillStyle="#e8bd62";ctx.fillRect(food.x*cell+2,food.y*cell+2,cell-4,cell-4);snake.forEach((p,i)=>{ctx.fillStyle=i?"#65c88b":"#e8bd62";ctx.fillRect(p.x*cell+1,p.y*cell+1,cell-2,cell-2)})}
 document.onkeydown=e=>{let d={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}}[e.key];if(d&&!(d.x===-dir.x&&d.y===-dir.y))dir=d};$("#snakerestart").onclick=reset;draw();setInterval(tick,135);
}
function ludo(players,mode){
 const canvas=document.createElement("canvas");canvas.width=600;canvas.height=600;$("#board").appendChild(canvas);const ctx=canvas.getContext("2d");
 const colors=["#e74c3c","#2f86dc","#28a66a","#e8bd35"],names=["Red","Blue","Green","Yellow"];
 // Cross-shaped 15x15 board. Main track is a 52-cell loop, with four home lanes.
 const track=[[6,1],[6,2],[6,3],[6,4],[6,5],[5,6],[4,6],[3,6],[2,6],[1,6],[0,6],[0,7],[0,8],[1,8],[2,8],[3,8],[4,8],[5,8],[6,9],[6,10],[6,11],[6,12],[6,13],[6,14],[7,14],[8,14],[8,13],[8,12],[8,11],[8,10],[8,9],[9,8],[10,8],[11,8],[12,8],[13,8],[14,8],[14,7],[14,6],[13,6],[12,6],[11,6],[10,6],[9,6],[8,5],[8,4],[8,3],[8,2],[8,1],[8,0],[7,0],[6,0]];
 const starts=[0,13,26,39],safe=[0,8,13,21,26,34,39,47];
 const bases=[[[1,1],[4,1],[1,4],[4,4]],[[10,1],[13,1],[10,4],[13,4]],[[10,10],[13,10],[10,13],[13,13]],[[1,10],[4,10],[1,13],[4,13]]];
 const homeLanes=[[[7,1],[7,2],[7,3],[7,4],[7,5],[7,6]],[[13,7],[12,7],[11,7],[10,7],[9,7],[8,7]],[[7,13],[7,12],[7,11],[7,10],[7,9],[7,8]],[[1,7],[2,7],[3,7],[4,7],[5,7],[6,7]]];
 let tokens=colors.map(()=>Array.from({length:4},()=>({step:-1,done:false}))),turn=0,dice=0,rolled=false,selected=null,finished=false;
 const pathFor=(p,step)=>{let idx=(starts[p]+step)%52;return track[idx]};
 function cell(x,y,fill,stroke="#777"){ctx.fillStyle=fill;ctx.fillRect(x*40,y*40,40,40);ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.strokeRect(x*40,y*40,40,40)}
 function draw(){
  ctx.clearRect(0,0,600,600);ctx.fillStyle="#f4f0e5";ctx.fillRect(0,0,600,600);
  // Base quadrants
  [[0,0],[9,0],[9,9],[0,9]].forEach(([x,y],i)=>{ctx.fillStyle=colors[i];ctx.fillRect(x*40,y*40,240,240);ctx.fillStyle="#fff";ctx.fillRect(x*40+40,y*40+40,160,160)});
  // Track cells
  track.forEach(([x,y],i)=>cell(x,y,safe.includes(i)?"#f7df9d":"#fff"));
  // home lanes
  homeLanes.forEach((lane,p)=>lane.forEach(([x,y],j)=>cell(x,y,j===5?colors[p]:"#f8f6ed")));
  // center
  ctx.fillStyle="#e8bd62";ctx.beginPath();ctx.moveTo(280,240);ctx.lineTo(360,240);ctx.lineTo(360,360);ctx.lineTo(240,360);ctx.lineTo(240,240);ctx.closePath();ctx.fill();
  // Base circles
  bases.forEach((group,p)=>group.forEach(([x,y])=>{ctx.beginPath();ctx.fillStyle="#f5f2e9";ctx.strokeStyle=colors[p];ctx.lineWidth=4;ctx.arc(x*40+20,y*40+20,13,0,Math.PI*2);ctx.fill();ctx.stroke()}));
  // Token positions: stack tokens fan out in mini-offsets, never draw directly on top of each other.
  let spots={};
  tokens.forEach((group,p)=>group.forEach((t,i)=>{let pos;if(t.done)return;if(t.step<0)pos=bases[p][i];else if(t.step<51)pos=pathFor(p,t.step);else pos=homeLanes[p][Math.min(5,t.step-51)];let key=pos.join(",");(spots[key]??=[]).push({p,i,pos})}));
  Object.values(spots).forEach(list=>list.forEach((v,j)=>{let [x,y]=v.pos,offsets=list.length===1?[[0,0]]:[[-8,-8],[8,-8],[-8,8],[8,8],[0,0]];let off=offsets[j%offsets.length];ctx.beginPath();ctx.fillStyle=colors[v.p];ctx.strokeStyle="#28242a";ctx.lineWidth=2;ctx.arc(x*40+20+off[0],y*40+20+off[1],list.length>1?10:13,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle="#fff";ctx.font="bold 9px Arial";ctx.textAlign="center";ctx.fillText(String(v.i+1),x*40+20+off[0],y*40+23+off[1])}));
  ctx.fillStyle="#201a12";ctx.font="bold 13px Arial";ctx.textAlign="center";ctx.fillText("PHANTOM LUDO",300,300);
 }
 function status(msg){$("#status").textContent=msg;$("#dice").textContent=dice||"🎲";$("#turnlabel").textContent=names[turn]+"'s turn"}
 function legal(){return tokens[turn].map((t,i)=>!t.done&&(t.step<0?dice===6:t.step+dice<=56)?i:-1).filter(i=>i>=0)}
 function nextTurn(extra=false){if(!extra)turn=(turn+1)%players;rolled=false;selected=null;$("#roll").disabled=false;$("#moves").innerHTML="";status(names[turn]+"'s turn. Roll the dice.");}
 function roll(){if(rolled||finished)return;dice=1+Math.floor(Math.random()*6);rolled=true;$("#roll").disabled=true;let moves=legal();status(`${names[turn]} rolled ${dice}. Choose a highlighted token.`);$("#moves").innerHTML=moves.length?moves.map(i=>`<button class="btn secondary" data-token="${i}">Move token ${i+1}</button>`).join(" "):`<span class="muted">No legal move.</span>`;$("#moves").querySelectorAll("button").forEach(b=>b.onclick=()=>move(+b.dataset.token));if(!moves.length)setTimeout(()=>nextTurn(dice===6),650);if(mode==="computer"&&turn!==0&&moves.length)setTimeout(()=>move(moves[Math.floor(Math.random()*moves.length)]),700)}
 function move(i){if(!rolled||!legal().includes(i))return;let t=tokens[turn][i];if(t.step<0)t.step=0;else t.step+=dice;if(t.step>=56){t.done=true;t.step=56}if(t.step<51){let pos=pathFor(turn,t.step);let trackIdx=(starts[turn]+t.step)%52;if(!safe.includes(trackIdx)){tokens.forEach((group,p)=>{if(p===turn)return;group.forEach(o=>{if(o.step>=0&&o.step<51){let op=pathFor(p,o.step);if(op[0]===pos[0]&&op[1]===pos[1])o.step=-1}})})}}
 draw();let won=tokens[turn].every(x=>x.done);if(won){finished=true;status(names[turn]+" wins! All four tokens are home.");$("#moves").innerHTML="<h2>🏆 "+names[turn]+" wins!</h2>";return}nextTurn(dice===6)}
 $("#game-controls").innerHTML=`<div class="dice" id="dice">🎲</div><div id="turnlabel">Red's turn</div><button class="btn" id="roll">Roll Dice</button><div id="moves" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px"></div><div class="token-legend">${names.map((n,i)=>`<div class="legend-item"><span style="color:${colors[i]}">●</span> ${n}: 4 tokens</div>`).join("")}</div><p class="small">Rules: roll 6 to leave base; capture opponents on non-safe squares; roll the exact number to finish. Six gives another turn.</p>`;
 $("#roll").onclick=roll;draw();status("Red's turn. Roll the dice.");
}
function startGameFromBody(){const p=document.body.dataset.page;if(p==="play")startGame(document.body.dataset.game)}
document.addEventListener("DOMContentLoaded",()=>{setupPage()});
