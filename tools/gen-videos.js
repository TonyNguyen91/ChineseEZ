// Sinh lại js/data/videos.js từ dữ liệu bài: node tools/gen-videos.js  (GHI ĐÈ file — chỉ chạy khi chưa sửa tay kịch bản)
global.window=global;
const R=__dirname+'/../js/';
require(R+'pinyin.js');require(R+'data/pron.js');require(R+'data/course.js');require(R+'data/course-hsk2.js');require(R+'data/course-hsk3.js');require(R+'data/lessons-extra.js');require(R+'data/lessons-extra-hsk2.js');require(R+'data/lessons-extra-hsk3.js');
const P=window.Pinyin;
const NAMES={li:'Lý Na',wang:'quản lý Vương',shop:'người bán hàng',minh:'Minh'};
const out={};
function sub(w){return {h:w.h,p:w.p,v:w.v};}
COURSE.chapters.forEach(ch=>ch.lessons.forEach(l=>{
  const ex=LESSON_EXTRA[l.id]||{};
  const scenes=[];
  // 1. mở đầu
  scenes.push({bg:'class',title:'Mở đầu',chars:[{id:'panda',pos:'center'}],beats:[
    {who:'panda',lang:'vi',say:'Xin chào! Mình là thầy Bảo Bảo. Hôm nay chúng ta học bài: '+(l.sayTitle||l.title)+'.',mood:'happy'},
    ...(l.intro?[{who:'panda',lang:'vi',say:l.intro,mood:'talk'}]:[])
  ]});
  // 1b. phát âm mẫu (bài Pinyin): mỗi âm đọc mẫu chuẩn 2 lần rồi giảng mẹo
  if(l.sounds&&l.sounds.length){
    const pb=[{who:'panda',lang:'vi',say:'Nghe thầy đọc mẫu từng âm, rồi đọc theo nhé.',mood:'talk'}];
    l.sounds.forEach(k=>{const it=PRON.find(k);if(!it)return;const sb={h:k,p:it.p+' · '+it.h,v:'âm mẫu'};
      pb.push({who:'panda',lang:'zh',say:it.h+'，'+it.h,rate:0.7,sub:sb,mood:'talk'});
      pb.push({who:'panda',lang:'vi',say:it.vi,sub:sb,mood:'talk'});});
    scenes.push({bg:'class',title:'Phát âm',chars:[{id:'panda',pos:'center'}],beats:pb});
  }
  // 2. từ vựng
  const words=l.words.slice(0,6);
  const wb=[];
  words.forEach((w,i)=>{
    wb.push({who:'panda',lang:'zh',say:w.say||w.h,sub:sub(w),mood:'talk'});
    if(l.type==='pinyin'){const t=P.tone(w.p.split(' ')[0]);wb.push({who:'panda',lang:'vi',say:'Âm này mang '+(t===5?'thanh nhẹ':'thanh '+t)+', nghĩa là '+w.v+'.',sub:sub(w),mood:'talk'});}
    else wb.push({who:'panda',lang:'vi',say:'Nghĩa là '+w.v+'.',sub:sub(w),mood:i%3===2?'happy':'talk'});
  });
  if(l.words.length>words.length) wb.push({who:'panda',lang:'vi',say:'Còn '+(l.words.length-words.length)+' từ nữa, vào phần từ vựng để học nhé.',mood:'talk'});
  scenes.push({bg:'class',title:'Từ vựng',chars:[{id:'panda',pos:'center'}],beats:wb});
  // 3. ngữ pháp
  if(ex.grammar){
    const g=ex.grammar;
    const gb=[{who:'panda',lang:'vi',say:'Điểm ngữ pháp: '+g.title+'.',mood:'talk'},{who:'panda',lang:'vi',say:g.explain,mood:'think'}];
    g.examples.slice(0,2).forEach(e=>{gb.push({who:'panda',lang:'zh',say:e.h.join(''),sub:{h:e.h.join(''),p:e.p,v:e.v},mood:'talk'});});
    scenes.push({bg:'class',title:'Ngữ pháp',chars:[{id:'panda',pos:'center'}],beats:gb});
  }
  // 4. hội thoại
  if(ex.dialogue){
    const others=[...new Set(ex.dialogue.map(x=>x.s).filter(s=>s!=='minh'))].slice(0,2);
    const bg=others.includes('shop')?'shop':others.includes('wang')?'office':'street';
    const chars=[{id:'minh',pos:'right'}].concat(others.map((id,i)=>({id,pos:i?'mid':'left'})));
    const db=[];
    ex.dialogue.forEach(x=>db.push({who:x.s,lang:'zh',say:x.h,sub:{h:x.h,p:x.p,v:x.v},mood:'talk'}));
    scenes.push({bg:'office' ,title:'Tình huống',chars,beats:db,intro:'Cùng xem Minh nói chuyện với '+others.map(o=>NAMES[o]).join(' và ')+' nhé.'});
    scenes[scenes.length-1].bg=bg;
  }
  // 5. kết
  scenes.push({bg:'class',title:'Kết',chars:[{id:'panda',pos:'center'}],beats:[{who:'panda',lang:'vi',say:'Giỏi lắm! Giờ bắt đầu luyện tập thôi nào.',mood:'praise'}]});
  out[l.id]={scenes};
}));
const s='/* Kịch bản video bài giảng hoạt hình — mỗi bài gồm các cảnh (scene); mỗi cảnh có nhân vật (chars) và các lời thoại (beats).\n * beat: { who: mã nhân vật, lang: "vi" | "zh", say: câu đọc ({b} = âm pinyin đọc mẫu), rate?: tốc độ đọc, sub?: {h,p,v} phụ đề chữ Hán–pinyin–nghĩa, mood?: biểu cảm }\n * scene.intro (tuỳ chọn): lời dẫn của thầy Bảo Bảo trước cảnh hội thoại.\n * Thêm bài mới: thêm một mục có cùng cấu trúc — không cần viết code. */\nwindow.VIDEOS = '+'{\n'+Object.keys(out).map(k=>JSON.stringify(k)+': '+JSON.stringify(out[k]).replace(/\},\{"bg"/g,'},\n  {"bg"')).join(',\n')+'\n}'+';\n';
require('fs').writeFileSync(R+'data/videos.js',s);
console.log(Object.keys(out).length,'bài',s.length);
let beats=0;Object.values(out).forEach(v=>v.scenes.forEach(sc=>beats+=sc.beats.length));console.log('beats',beats);
