import {artilleryFresh,artilleryMove} from './artillery.js?v=130';
import {poolFresh,poolMove} from './pool.js?v=130';
import {dominoFresh,dominoMove} from './extras.js?v=130';
import {LocalChess} from './chess-local.js?v=130';
export const catalog={artillery:{name:"Cañones del cielo",icon:"💥",desc:"Artillería por equipos · 2, 4 o 6 jugadores",n:2},pool:{name:"Billar",icon:"🎱",desc:"Pool de ocho bolas · 2 jugadores",n:2},domino:{name:'Dominó',icon:'⚄',desc:'Doble seis · 2–4 jugadores',n:4},chess:{name:'Ajedrez',icon:'♞',desc:'Reglas completas · 2 jugadores',n:2},checkers:{name:'Damas',icon:'⛀',desc:'Damas inglesas · captura obligatoria',n:2},chinese:{name:'Damas chinas',icon:'✶',desc:'Estrella de madera · 121 huecos · 2, 3, 4 o 6 jugadores',n:6},connect:{name:'Conecta 4',icon:'◉',desc:'Cuatro en línea · 2 jugadores',n:2},tic:{name:'Tres en raya',icon:'✕',desc:'Tres en línea · 2 jugadores',n:2}};
export let Chess=LocalChess;export async function loadChess(){return true}
export const colors=['#e9dbb9','#273647','#e06568','#62a7e8','#e6b650','#79c995'];
const dirs=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
export const holes=[];const tip=(q,r)=>{const s=-q-r;return q>4?0:r>4?1:s>4?2:q< -4?3:r< -4?4:s< -4?5:-1};
for(let r=-8;r<=8;r++)for(let q=-8;q<=8;q++){let s=-q-r;let a=[q,r,s];if(a.every(v=>Math.abs(v)<=4)||a.some((v,i)=>Math.abs(v)>4&&Math.abs(v)<=8&&a.every((u,j)=>j===i||(Math.abs(u)<=4&&u*v<=0))))holes.push({q,r,id:`${q},${r}`,tip:tip(q,r)})}
const holeSet=new Set(holes.map(h=>h.id));
const arms={2:[0,3],3:[0,1,2],4:[0,1,3,4],6:[4,0,5,1,3,2]};
export function fresh(type,n=2){let g={type,turn:0,winner:null,log:[],n:type==='chinese'&&arms[n]?n:2};if(type==='artillery')return artilleryFresh(g,n);if(type==='pool')return poolFresh(g);if(type==='domino')return dominoFresh(g,n);if(type==='chess'){g.moves=[];g.captured={w:[],b:[]};}if(type==='checkers'){g.board=Array(64).fill(null);for(let i=0;i<64;i++)if((Math.floor(i/8)+i%8)%2){if(i<24)g.board[i]={p:1,k:false};if(i>=40)g.board[i]={p:0,k:false}}g.chain=null;g.quiet=0}if(type==='chinese'){g.arms=arms[g.n];g.board={};for(const h of holes){let p=g.arms.indexOf(h.tip);if(p>=0)g.board[h.id]=p}}if(type==='connect')g.board=Array(42).fill(null);if(type==='tic')g.board=Array(9).fill(null);return g}
export function chessFor(g){if(!Chess)return null;const c=new Chess();for(const m of g.moves)c.move(m);return c}
function checkMoves(g,i,only=false){const piece=g.board[i];if(!piece||piece.p!==g.turn)return [];const r=Math.floor(i/8),c=i%8,dr=piece.k?[-1,1]:[piece.p===0?-1:1],out=[];for(const y of dr)for(const x of [-1,1]){let a=r+y,b=c+x;if(a<0||a>7||b<0||b>7)continue;let t=a*8+b,v=g.board[t];if(!v&&!only)out.push({to:t});if(v&&v.p!==piece.p){a+=y;b+=x;if(a>=0&&a<8&&b>=0&&b<8&&!g.board[a*8+b])out.push({to:a*8+b,cap:t})}}return out}
function checkAll(g){if(g.chain!==null)return checkMoves(g,g.chain,true).map(m=>({...m,from:g.chain}));let a=g.board.flatMap((p,i)=>p?.p===g.turn?checkMoves(g,i).map(m=>({...m,from:i})):[]);return a.some(m=>m.cap!==undefined)?a.filter(m=>m.cap!==undefined):a}
// Each destination has one deterministic legal route; direct steps take priority,
// and breadth-first search chooses the shortest chain when several are possible.
function chineseRoutes(g,from){
  const routes=new Map();if(g.board[from]!==g.turn)return routes;
  const [q,r]=from.split(',').map(Number),occupied=id=>id!==from&&Object.hasOwn(g.board,id);
  for(const [dq,dr] of dirs){const to=`${q+dq},${r+dr}`;if(holeSet.has(to)&&!occupied(to))routes.set(to,[from,to]);}
  const visited=new Set([from]),queue=[[q,r,[from]]];
  for(let i=0;i<queue.length;i++){const [x,y,path]=queue[i];for(const [dq,dr] of dirs){
    const mid=`${x+dq},${y+dr}`,to=`${x+2*dq},${y+2*dr}`;
    if(holeSet.has(to)&&occupied(mid)&&!occupied(to)&&!visited.has(to)){
      visited.add(to);const next=[...path,to];if(!routes.has(to))routes.set(to,next);queue.push([x+2*dq,y+2*dr,next]);
    }
  }}return routes;
}
function chineseTargets(g,from){return [...chineseRoutes(g,from).keys()]}
// Old hosts only send the move log. Reconstruct the route from the previous board.
export function chineseLastMove(g){
  if(g.type!=='chinese'||!g.log.length)return null;
  if(g.lastMove)return g.lastMove;
  const m=/^(\d+): (-?\d+,-?\d+) → (-?\d+,-?\d+)$/.exec(g.log.at(-1));if(!m)return null;
  const player=+m[1]-1,from=m[2],to=m[3];if(!holeSet.has(from)||!holeSet.has(to)||g.board[to]!==player||Object.hasOwn(g.board,from))return null;
  const board={...g.board,[from]:player};delete board[to];
  const path=chineseRoutes({...g,board,turn:player},from).get(to);return {player,from,to,path:path||[from,to]};
}
export function targets(g,from){if(g.winner!==null)return [];if(g.type==='chess'){try{return [...new Set(chessFor(g)?.moves({square:from,verbose:true}).map(m=>m.to)||[])]}catch{return []}}if(g.type==='checkers')return checkAll(g).filter(m=>m.from===from).map(m=>m.to);if(g.type==='chinese')return chineseTargets(g,from);return []}
function lineWin(b,i,width,height,p,k){let r=Math.floor(i/width),c=i%width;for(const [dy,dx] of [[0,1],[1,0],[1,1],[1,-1]]){let count=1;for(const s of [-1,1]){let y=r+s*dy,x=c+s*dx;while(y>=0&&y<height&&x>=0&&x<width&&b[y*width+x]===p){count++;y+=s*dy;x+=s*dx}}if(count>=k)return true}return false}
export function move(g,m){if(g.winner!==null)return null;let a=structuredClone(g),p=a.turn;try{if(a.type==='artillery')return artilleryMove(a,m);if(a.type==='pool')return poolMove(a,m);if(a.type==='domino')return dominoMove(a,m);if(a.type==='chess'){let c=chessFor(a);if(!c)return null;let result=c.move({from:m.from,to:m.to,promotion:m.promotion||'q'});if(!result)return null;a.moves.push({from:result.from,to:result.to,...(result.promotion?{promotion:result.promotion}:{})});a.log.push(result.san);if(result.captured)(a.captured??={w:[],b:[]})[p===0?'w':'b'].push(result.captured);a.turn=1-p;if(c.isCheckmate())a.winner=p;else if(c.isDraw())a.winner='draw';return a}
if(a.type==='checkers'){let v=checkAll(a).find(x=>x.from===m.from&&x.to===m.to);if(!v)return null;let piece=a.board[v.from];a.board[v.from]=null;a.board[v.to]=piece;if(v.cap!==undefined)a.board[v.cap]=null;let crowned=!piece.k&&(piece.p===0?v.to<8:v.to>=56);if(crowned)piece.k=true;a.log.push(`${v.from+1}${v.cap!==undefined?'×':'–'}${v.to+1}`);a.quiet=v.cap!==undefined||crowned?0:a.quiet+1;if(v.cap!==undefined&&!crowned&&checkMoves(a,v.to,true).length){a.chain=v.to;return a}a.chain=null;a.turn=1-p;if(!checkAll(a).length)a.winner=p;else if(a.quiet>=80)a.winner='draw';return a}
if(a.type==='chinese'){const path=chineseRoutes(a,m.from).get(m.to);if(!path)return null;a.lastMove={player:p,from:m.from,to:m.to,path};delete a.board[m.from];a.board[m.to]=p;a.log.push(`${p+1}: ${m.from} → ${m.to}`);if(holes.filter(h=>h.tip===(a.arms[p]+3)%6).every(h=>a.board[h.id]===p))a.winner=p;else a.turn=(p+1)%a.n;return a}
if(a.type==='connect'||a.type==='tic'){let i=m.to,w=a.type==='connect'?7:3,h=a.type==='connect'?6:3;if(!Number.isInteger(i)||i<0||i>=w*h)return null;if(a.type==='connect'){let c=i%7;i=-1;for(let r=5;r>=0;r--)if(a.board[r*7+c]===null){i=r*7+c;break}}if(i<0||a.board[i]!==null)return null;a.board[i]=p;a.log.push(`${p+1}: ${i+1}`);if(lineWin(a.board,i,w,h,p,a.type==='connect'?4:3))a.winner=p;else if(a.board.every(v=>v!==null))a.winner='draw';a.turn=1-p;return a}}catch(e){return null}return null}
