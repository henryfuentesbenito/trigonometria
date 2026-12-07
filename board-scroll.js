/* Independent scroll viewport: ink and mathematical objects stay in board coordinates. */
(()=>{
const board=$('board'), dock=$('inkDock'), viewport=document.createElement('div');
viewport.id='boardViewport';viewport.tabIndex=0;viewport.setAttribute('role','region');viewport.setAttribute('aria-label','Pizarra de explicación desplazable');
board.before(viewport);viewport.append(board);
const positions=new Map();let last=current,lastReveal=revealed,follow=false;
function dockPosition(){const top=window.innerWidth<=650?0:Math.min(viewport.scrollTop,Math.max(0,board.clientHeight-dock.offsetHeight-84));dock.style.transform=`translateY(${top}px)`;}
function bottom(){viewport.scrollTop=viewport.scrollHeight;dockPosition();}
function scheduleBottom(){follow=true;requestAnimationFrame(()=>{if(follow)bottom()});}
viewport.addEventListener('scroll',()=>{dockPosition();positions.set(current,viewport.scrollTop)},{passive:true});
viewport.addEventListener('wheel',()=>{follow=false},{passive:true});viewport.addEventListener('pointerdown',()=>{follow=false},{capture:true,passive:true});viewport.addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End'].includes(e.key))follow=false;});
const base=render;render=function(){const old=last,oldReveal=lastReveal,oldTop=viewport.scrollTop;positions.set(old,oldTop);follow=false;base();last=current;lastReveal=revealed;if(old!==current){viewport.scrollTop=positions.get(current)||0;}else if(revealed>oldReveal){scheduleBottom();}else if(revealed<oldReveal){viewport.scrollTop=0;}else{viewport.scrollTop=oldTop;}dockPosition();};
new ResizeObserver(()=>{if(follow)bottom();else dockPosition()}).observe(board);
$('showPracticeHint').addEventListener('click',scheduleBottom);
$('resetPracticeHints').addEventListener('click',()=>{follow=false;viewport.scrollTop=0;});
$('v4BoardFull').onclick=()=>{if(document.fullscreenElement===viewport)document.exitFullscreen?.();else viewport.requestFullscreen?.();};
window.addEventListener('resize',dockPosition);document.addEventListener('fullscreenchange',dockPosition);
// Keep the existing object drag bounds based on the full board, not the viewport.
dockPosition();
})();
