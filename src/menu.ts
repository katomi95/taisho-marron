const content=$('#content');
let panel='',saveTo='',ask='',restoreMusic='',restoreMute=false,restoreVolume=52;
function openSheet(id:string,name:string,html:string){
 mode('stop');
 panel=modal.dataset.mode=id;
 $('#panelTitle').textContent=name;content.innerHTML=html;
 if(!modal.open)modal.showModal();content.scrollTop=0
}
function closeSheet(){
 if(panel==='picture'){album('stills');return}
 if(panel==='confirm'&&ask==='save'){slots(true);return}
 if(panel==='confirm'&&ask==='load'){slots(false);return}
 modal.close();panel='';
}
modal.onclose=()=>{if(restoreMusic){prefs.mute=restoreMute;prefs.volume=restoreVolume;mix(restoreMusic);restoreMusic=''}};
modal.addEventListener('cancel',e=>{e.preventDefault();closeSheet()});
modal.onclick=e=>{if(e.target===modal)closeSheet()};
const menuButton=(a:string,s:string,ic='')=>'<button class="paper" data-a="'+a+'">'+(ic?icon(ic):'')+s+'</button>';
function openMenu(){
 openSheet('menu','メニュー','<div class="stack">'+menuButton('save','セーブ','save')+menuButton('load','ロード','book')+menuButton('log','履歴','log')+menuButton('options','設定','settings')+menuButton('title','タイトル','home')+menuButton('close','戻る')+'</div>')
}
function backlog(){
 let lines='',chapter=-1;
 for(let i=0;i<=pos;i++){
  let line=pages[i];if(!visible(line))continue;
  if(line.chapter!==chapter){chapter=line.chapter;lines+='<div class="logrow mark">'+chapters[chapter].slice(0,2).join('　')+'</div>'}
  let t=rubyHTML(markedText(line));
  if(line.choices.length){let sel=answers[chapter];t+='　'+(sel===undefined?'':(' ◆ '+rubyHTML(line.choices[sel])))}
  if(i===pos&&writing)t=displayedLine();
  if(t)lines+='<div class="logrow">'+(line.who?'<b>'+line.who+'</b>':'')+t+'</div>'
 }
 openSheet('log','履歴',lines);content.scrollTop=content.scrollHeight;
}
function options(){
 const row=(key:'speed'|'volume'|'delay',title:string,min:number,max:number)=>'<label class="setting">'+title+'<input type="range" data-setting="'+key+'" min="'+min+'" max="'+max+'" value="'+(key==='volume'&&prefs.mute?0:prefs[key])+'"><output></output></label>';
 openSheet('options','環境設定',row('speed','文字表示速度',1,100)+row('delay','オート待ち時間',6,80)+(systemVolume?'<p>音量は端末の音量ボタンで調整できます。</p>':row('volume','音楽音量',0,100))+
 '<label class="ruby-setting">ふりがな<input id="rubyToggle" type="checkbox" '+(prefs.ruby?'checked':'')+'>難しい漢字に表示</label>'+
 '<div class="twoway">'+menuButton('reset','初期値に戻す')+menuButton('close','決定')+'</div><p class="help">画面を押すと文章が進み、表示中に押すと全文が現れます。オートと既読スキップは画面を押すか選択肢で停止します。右上の目の印で絵だけを表示できます。<br>Enter・空白　次へ　／　H　文章を隠す　／　L　履歴<br>A　オート　／　S　既読スキップ　／　Esc　メニュー・戻る</p>');
 const rubySwitch=$<HTMLInputElement>('#rubyToggle');
 rubySwitch.onchange=()=>{prefs.ruby=rubySwitch.checked;applyReadings();keep('prefs',prefs)};
 content.querySelectorAll<HTMLInputElement>('input[data-setting]').forEach(input=>{
  const k=input.dataset.setting as 'speed'|'volume'|'delay';
  const update=()=>input.nextElementSibling!.textContent=k==='delay'?(+input.value/10).toFixed(1)+'秒':k==='speed'&&input.value==='100'?'一括':input.value+'%';
  input.oninput=()=>{prefs[k]=Number(input.value);update();if(k==='volume'){prefs.mute=!prefs.volume;unlocked=true;mix()}keep('prefs',prefs)};update()
 })
}
const readSlot=(id:string)=>{
 let s=retrieve<Save|null>(id,null);
 return s&&Number.isInteger(s.pos)&&pages[s.pos]&&Array.isArray(s.answers)&&s.answers.every(x=>Number.isInteger(x)&&x>=0&&x<=2)&&Number.isFinite(s.date)?s:null
};
function slots(saving:boolean){
 let html='';
 for(const key of (saving?[]:['auto']).concat(['1','2','3','4','5'])){
  const s=readSlot(key),p=s?pages[s.pos]:null;
  let date=s?new Date(s.date).toLocaleString('ja-JP',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}):'';
  html+='<button class="slot" data-a="slot" data-id="'+key+'" '+(!saving&&!s?'disabled':'')+'>'+(p?'<img alt="" src="'+art(p.scene)+'">':'<i></i>')+'<div><small>'+(key==='auto'?'自動保存':'記録　'+['','一','二','三','四','五'][+key])+'<time>'+date+'</time></small>'+(p?chapters[p.chapter].slice(0,2).join('　')+'<span>'+rubyHTML(markedText(p))+'</span>':'空き')+'</div></button>';
 }
 if(!saving&&!['auto','1','2','3','4','5'].some(readSlot))html='<p style="text-align:center">まだ記録がありません。</p><div class="twoway">'+menuButton('new','はじめから')+'</div>';
 openSheet(saving?'save':'load',saving?'セーブ':'ロード',html)
}
function confirmAction(action:string,msg:string){
 ask=action;
 openSheet('confirm','ご確認','<p style="text-align:center">'+msg+'</p><div class="twoway">'+menuButton('close','いいえ')+'<button class="paper primary" data-a="ok">はい</button></div>')
}
function storeSlot(){keep(saveTo,snapshot());modal.close();toast(memoryOnly?'画面を閉じるまで保存しました':'物語を保存しました')}
function manageSlot(key:string){
 saveTo=key;
 if(panel==='save'){
  if(readSlot(key))confirmAction('save','この記録に上書きしますか？');else storeSlot()
 }else if(panel==='load'){
  if(gameOn())confirmAction('load','現在の進行を離れ、この記録から再開しますか？');
  else play(readSlot(key)!)
 }
}
function album(tab:string){
 let html='<div class="tabs">'+[['stills','画廊'],['cast','人物帖'],['music','音楽室']].map(([k,v])=>'<button class="'+(k===tab?'selected':'')+'" data-a="tab" data-id="'+k+'">'+v+'</button>').join('')+'</div>';
 if(tab==='stills'){
  html+='<div class="shelf">'+Object.entries(stills).map(([k,v])=>'<button class="tile" data-a="pic" data-id="'+k+'" '+(gallery.has(k)?'><img src="'+art(k)+'" alt=""><span>'+rubyHTML(v)+'</span>':'disabled><div>'+icon('lock')+'</div>未見')+'</button>').join('')+'</div>'
 }else if(tab==='cast'){
  html+=Object.entries(people).map(([k,[name,age,desc]])=>'<div class="bio"><img src="'+art(k)+'" alt=""><div><b>'+rubyHTML(nameReadings[k]||name)+'　<small>'+age+'</small></b>'+rubyHTML(desc)+'</div></div>').join('')
 }else{
  if(!restoreMusic){restoreMusic=music;restoreMute=prefs.mute;restoreVolume=prefs.volume}
  html+=Object.entries(scores).map(([k,[title,info]])=>'<button class="track '+(music===k&&!prefs.mute?'now':'')+'" data-a="track" data-id="'+k+'">'+icon(music===k&&!prefs.mute?'sound':'play')+'<span>'+rubyHTML(title)+'</span><b>'+info+'</b></button>').join('')
 }
 openSheet('album','鑑賞室',html)
}
function act(action:string,id:string){
 switch(action){
  case 'new': if(readSlot('auto'))confirmAction('new','新しい物語を始めますか？<br>自動保存は新しい記録に置き換わります。');else play();break;
  case 'sound':speakerToggle();break;
  case 'full':(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>toast('全画面表示を利用できません'));break;
  case 'hide':hideText(true);break;
  case 'menu':openMenu();break;
  case 'title':if(gameOn())confirmAction('title','タイトルへ戻りますか？<br>今の位置は自動保存されています。');else titleScreen();break;
  case 'close':closeSheet();break;
  case 'ok':
   if(ask==='title')titleScreen();else if(ask==='new')play();else if(ask==='save')storeSlot();else if(ask==='load')play(readSlot(saveTo)!);
   break;
  case 'load':case 'save':slots(action==='save');break;
  case 'slot':manageSlot(id);break;
  case 'options':options();break;
  case 'reset':Object.assign(prefs,{speed:68,volume:52,delay:30,mute:false,ruby:true});applyReadings();keep('prefs',prefs);mix();options();break;
  case 'auto':case 'skip':toggleReading(action);break;
  case 'log':backlog();break;
  case 'pick':decide(Number(id));break;
  case 'album':album('stills');break;
  case 'tab':album(id);break;
  case 'track':
   if(id===music&&!prefs.mute&&prefs.volume)prefs.mute=true;
   else{prefs.mute=false;if(!prefs.volume)prefs.volume=52}
   mix(id);album('music');break;
  case 'pic':if(gallery.has(id))openSheet('picture',stripRuby(stills[id]),'<img src="'+art(id)+'" alt="'+stripRuby(stills[id])+'" id="bigPic" data-a="close">');break;
 }
}
document.addEventListener('click',e=>{
 const target=(e.target as HTMLElement).closest<HTMLElement>('[data-a]');
 if(target?.dataset.a!=='sound')unlock();
 if(target){
  if(e.detail>0)target.blur();
  act(target.dataset.a!,target.dataset.id||'');
 }
});
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
 if(e.key==='Escape'&&modal.open){e.preventDefault();closeSheet();return}
 if(modal.open)return;
 unlock();if(!gameOn())return;
 const k=e.key.toLowerCase();
 if((k===' '||k==='enter')&&document.activeElement instanceof HTMLButtonElement)return;
 if(hiddenUI){e.preventDefault();hideText(false);return}
 if(k==='escape'){e.preventDefault();openMenu();return}
 if(k==='l'){backlog();return}
 if(choiceOn()){
  if(['1','2','3'].includes(k))decide(Number(k)-1);
  return
 }
 if(['enter',' ','arrowright'].includes(k)){e.preventDefault();advance()}
 if(k==='a')toggleReading('auto');
 if(k==='s')toggleReading('skip');
 if(k==='h')hideText(true);
});
game.addEventListener('contextmenu',e=>{if(gameOn()&&!modal.open){e.preventDefault();if(!choiceOn())hideText(!hiddenUI)}});
game.addEventListener('wheel',e=>{if(gameOn()&&!modal.open&&!hiddenUI&&e.deltaY<-25)backlog()},{passive:true});
