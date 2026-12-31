type Line={chapter:number,scene:string,members:string,track:string,fx:string,who:string,text:string,marked:string,when:string,choices:string[]};
type Save={pos:number,answers:number[],date:number};
function parseChapters(){
 const pages:Line[]=[];
 manuscript.forEach((part,chapter)=>{
  let cues:string[]=[];
  for(let row of part.trim().split(/\r?\n/)){
   row=row.trim();if(!row)continue;
   if(row.startsWith('@')){cues=row.substring(1).split(' ').map((a,i)=>a==='+'?cues[i]:a);continue}
   let when='';
   if(row.startsWith('[')){when=row.slice(1,3);row=row.slice(4)}
   let who='',text=row,choices:string[]=[];
   if(row.startsWith('?'))[text,...choices]=row.slice(1).split('|');
   else if(row.includes('|'))[who,text]=row.split('|');
   const [scene,members,track,fx]=cues;
   pages.push({chapter,scene,members,track,fx,who,text:stripRuby(text),marked:text,when,choices});
  }
 });
 return pages
}
const pages=parseChapters();
const readSet=new Set<number>(retrieve('read',[])),gallery=new Set<string>(['cover',...retrieve<string[]>('gallery',[])]);
let pos=0,answers:number[]=[],auto=false,skip=false,waitTimer=0,letterTimer=0,sceneTimer=0;
let writing=false,fromRead=false,shown=0,fullText='',opening=false,hiddenUI=false;
const gameOn=()=>game.dataset.view==='play';
const choiceOn=()=>gameOn()&&pages[pos].choices.length>0;
const visible=(p:Line)=>!p.when||answers[Number(p.when[0])-1]===Number(p.when[1]);
const words=$('#words'),cursor=$('#cursor'),choice=$('#choice'),card=$('#interlude');
const showText=(p:Line)=>p.who?'「'+p.text+'」':p.text;
const markedText=(p:Line)=>p.who?'「'+p.marked+'」':p.marked;
let lineGroups:Glyph[]=[],nextGroup=0;
function displayedLine(){
 return lineGroups.slice(0,nextGroup).map(g=>g.html).join('')
}
const snapshot=():Save=>({pos,answers:[...answers],date:Date.now()});
function hideText(on:boolean){hiddenUI=on;game.classList.toggle('hidden-ui',on);if(on)mode('stop')}
function mode(m:'auto'|'skip'|'stop'){
 clearTimeout(waitTimer);auto=m==='auto';skip=m==='skip';
 for(const k of ['auto','skip']){button(k).classList.toggle('active',k===m);button(k).setAttribute('aria-pressed',String(k===m))}
}
function remember(){
 if(!readSet.has(pos)){readSet.add(pos);keep('read',Array.from(readSet))}
}
function schedule(){
 clearTimeout(waitTimer);
 if(!gameOn()||opening||document.hidden||modal.open||choiceOn()||hiddenUI)return;
 if(skip){waitTimer=window.setTimeout(next,100);return}
 if(writing)return;
 if(auto){
  let delay=prefs.delay*100+fullText.length*43;
  if(fullText.includes('……')&&fullText.length<12)delay+=1400;
  if(pages[pos].text.startsWith('それが風に'))delay+=1600;
  waitTimer=window.setTimeout(next,delay)
 }
}
function finish(){
 clearTimeout(letterTimer);writing=false;shown=fullText.length;nextGroup=lineGroups.length;
 words.innerHTML=displayedLine();cursor.hidden=false;remember();schedule()
}
function type(){
 if(!writing||opening)return;
 if(modal.open||document.hidden||hiddenUI){letterTimer=window.setTimeout(type,120);return}
 if(prefs.speed>=100||shown>=fullText.length||skip){finish();return}
 const unit=lineGroups[nextGroup++];
 shown+=unit.base.length;
 // The hidden suffix reserves the final line breaks and the space for furigana.
 const rest=lineGroups.slice(nextGroup).map(g=>g.html).join('');
 words.innerHTML=displayedLine()+'<span aria-hidden="true">'+rest+'</span>';
 const gap=9+(100-prefs.speed)*.82;
 letterTimer=window.setTimeout(type,gap*('、。？！…'.includes(unit.base)?3.9:unit.base.length))
}
function endCard(){clearTimeout(sceneTimer);opening=false;card.hidden=true;type()}
function render(changing=false){
 clearTimeout(waitTimer);clearTimeout(letterTimer);clearTimeout(sceneTimer);
 const p=pages[pos];card.hidden=true;opening=false;
 fromRead=readSet.has(pos);
 if(skip&&!fromRead)mode('stop');
 if(p.choices.length)mode('stop');
 const [num,name,date,place]=chapters[p.chapter];
 $('#chapter small').textContent=num;$('#chapter span').textContent=name;
 scenery(p.scene,p.members,p.who,p.fx);
 if(music!==p.track)mix(p.track);
 if(stills[p.scene]&&!gallery.has(p.scene)){gallery.add(p.scene);keep('gallery',Array.from(gallery))}
 for(let i=pos+1;i<Math.min(pos+5,pages.length);i++){
  const q=pages[i];
  if(q.scene!==p.scene||q.members!==p.members){
   for(const k of [q.scene,...q.members.split(',')])if(k!=='-'){let im=new Image();im.src=art(k)}
   break
  }
 }
 keep('auto',snapshot());game.classList.toggle('choosing',choiceOn());
 choice.hidden=!choiceOn();writing=false;
 if(choiceOn()){
  choice.innerHTML='<h2>'+rubyHTML(p.marked)+'</h2>'+p.choices.map((c,i)=>'<button class="pick" data-a="pick" data-id="'+i+'">'+rubyHTML(c)+'</button>').join('');
  return;
 }
 $('#who').textContent=p.who;words.textContent='';words.scrollTop=0;cursor.hidden=true;
 fullText=showText(p);lineGroups=groupText(markedText(p));nextGroup=0;writing=true;shown=0;
 if(changing&&!skip&&!reduced.matches){
  opening=true;card.innerHTML='<span>'+num+'</span><b>'+name+'</b><small>'+date+'　・　'+place+'</small>';
  void card.offsetWidth;card.hidden=false;sceneTimer=window.setTimeout(endCard,2400);
 }else type()
}
function next(){
 if(!gameOn()||modal.open||document.hidden||hiddenUI||choiceOn())return;
 let i=pos+1;while(i<pages.length&&!visible(pages[i]))i++;
 if(i===pages.length){endNovel();return}
 let transition=pages[i].chapter!==pages[pos].chapter;pos=i;render(transition)
}
function advance(){
 if(!gameOn()||modal.open||choiceOn())return;
 if(hiddenUI){hideText(false);return}
 if(auto||skip){mode('stop');return}
 if(opening){endCard();return}
 if(writing)finish();else next()
}
function decide(i:number){
 if(!choiceOn()||!pages[pos].choices[i])return;
 answers[pages[pos].chapter]=i;remember();choice.hidden=true;
 let j=pos+1;while(j<pages.length&&!visible(pages[j]))j++;pos=j;render();
}
function view(v:string){
 game.dataset.view=v;
 for(const id of ['novel','title','fin'])$('#'+id).hidden=(id==='novel'?'play':id)!==v;
 button('menu').hidden=button('hide').hidden=v!=='play';button('full').hidden=!document.fullscreenEnabled||v!=='title';
 hideText(false);game.classList.remove('choosing');mode('stop');
 clearTimeout(waitTimer);clearTimeout(letterTimer);clearTimeout(sceneTimer);
 opening=false;writing=false;
}
function play(s?:Save){
 if(modal.open)modal.close();
 pos=s?s.pos:0;answers=s?[...s.answers]:[];
 view('play');render(!s)
}
function titleScreen(){
 if(modal.open)modal.close();
 view('title');weather=game.dataset.fx='maple';mix('title')
}
function endNovel(){
 keep('complete',true);view('fin');scenery('vow','-','','sakura');mix('spring')
}
function toggleReading(which:'auto'|'skip'){
 if(!gameOn()||modal.open||choiceOn())return;
 if((which==='auto'&&auto)||(which==='skip'&&skip)){mode('stop');return}
 if(which==='skip'&&!(fromRead||readSet.has(pos))){toast('未読の文章で停止しました');return}
 mode(which);if(skip){if(opening)endCard();if(writing)finish()}schedule()
}
$('#readarea').onclick=advance;$('#writing').onclick=advance;
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){clearTimeout(waitTimer);singlePlayer?.pause();voices.forEach(a=>a.pause())}
 else {mix();schedule()}
});
