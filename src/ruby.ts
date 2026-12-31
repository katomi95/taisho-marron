// The script uses ｜親文字《よみ》. A group is revealed in one step.
// Reading marks never count towards the length of the actual line.
type Glyph = { base:string, html:string };
function escapeText(value:string){
 return value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
}
function stripRuby(value:string){
 return value.replace(/｜([^｜《》]+)《([^｜《》]+)》/gu,'$1')
}
function rubyHTML(value:string){
 return escapeText(value).replace(/｜([^｜《》]+)《([^｜《》]+)》/gu,'<ruby>$1<rt>$2</rt></ruby>')
}
function groupText(value:string):Glyph[]{
 return Array.from(value.matchAll(/｜([^｜《》]+)《([^｜《》]+)》|./gu),([raw,base])=>({
  base:base||raw,html:base?rubyHTML(raw):escapeText(raw)
 }))
}
const nameReadings:Record<string,string>={
 sei:'｜栗原《くりはら》 ｜誠一郎《せいいちろう》',ko:'｜小春《こはる》',aya:'｜九条《くじょう》 ｜綾子《あやこ》',
 kao:'｜西園寺《さいおんじ》 ｜薫《かおる》',gen:'｜栗原《くりはら》 ｜源蔵《げんぞう》',gun:'｜鬼頭《きとう》 ｜軍平《ぐんぺい》'
};
