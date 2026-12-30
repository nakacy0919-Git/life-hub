/* LIFE HUB: photo-based dinner picker. No account or remote API required. */
'use strict';
const dinnerMoods=[
 ['all','おまかせ','迷ったときに'],['hearty','がっつり','お腹いっぱい'],['fresh','さっぱり','軽やかに'],['warm','ほっとする','温かい料理'],['quick','パパッと','約20分以内'],['family','みんなで','家族の定番'],['veg','野菜も','野菜を楽しむ']
];
const dinnerMenu=[
 ['curry','カレーライス',40,['hearty','warm','family'],['豚肉','玉ねぎ','にんじん','じゃがいも','カレールウ','ご飯'],'グリーンサラダ・ヨーグルト'],
 ['teriyaki','鶏の照り焼き',20,['hearty','quick','family'],['鶏もも肉','しょうゆ','みりん','キャベツ','ご飯'],'冷ややっこ・みそ汁'],
 ['hamburg','ハンバーグ',35,['hearty','family'],['合いびき肉','玉ねぎ','卵','パン粉','デミグラスソース','にんじん'],'温野菜・コンソメスープ'],
 ['tonkatsu','とんかつ',30,['hearty','family'],['豚ロース肉','卵','小麦粉','パン粉','キャベツ','ご飯'],'千切りキャベツ・みそ汁'],
 ['salmon','焼き鮭定食',20,['fresh','quick','veg'],['鮭','大根','ご飯','みそ','わかめ','青菜'],'大根おろし・青菜のおひたし・みそ汁'],
 ['oyakodon','親子丼',20,['warm','quick','family'],['鶏もも肉','卵','玉ねぎ','だし','ご飯'],'小松菜のおひたし・みそ汁'],
 ['ginger','豚のしょうが焼き',20,['quick','hearty','family'],['豚薄切り肉','しょうが','玉ねぎ','しょうゆ','キャベツ','ご飯'],'千切りキャベツ・みそ汁'],
 ['mapo','麻婆豆腐',20,['quick','warm','hearty'],['豆腐','豚ひき肉','長ねぎ','しょうが','豆板醤','ご飯'],'もやしナムル・卵スープ'],
 ['udon','きつねうどん',15,['quick','warm','fresh'],['うどん','油揚げ','長ねぎ','だし','しょうゆ'],'ほうれん草のおひたし'],
 ['soba','ざるそば',15,['quick','fresh'],['そば','めんつゆ','長ねぎ','のり'],'冷ややっこ・だし巻き卵'],
 ['tamagoyaki','だし巻き卵定食',15,['quick','fresh','warm'],['卵','だし','大根','ご飯','青菜','みそ'],'大根おろし・青菜・みそ汁'],
 ['nabe','鶏と野菜の鍋',30,['warm','veg','family'],['鶏もも肉','白菜','長ねぎ','きのこ','豆腐','だし'],'締めにうどん・雑炊'],
 ['pasta','ミートソースパスタ',30,['hearty','family'],['スパゲッティ','合いびき肉','玉ねぎ','トマト缶','粉チーズ'],'グリーンサラダ・スープ'],
 ['omurice','オムライス',25,['hearty','family','warm'],['卵','鶏肉','玉ねぎ','ケチャップ','ご飯'],'サラダ・コンソメスープ'],
 ['gyoza','焼き餃子',30,['hearty','family'],['餃子の皮','豚ひき肉','キャベツ','にら','しょうが','ご飯'],'中華スープ・きゅうりの和え物'],
 ['salad','チキンと彩り野菜のサラダ',20,['fresh','quick','veg'],['鶏むね肉','レタス','トマト','パプリカ','ブロッコリー','ドレッシング'],'パン・具だくさんスープ']
].map(([id,name,time,moods,ingredients,sides],index)=>({id,name,time,moods,ingredients,sides,index}));
function dinnerMatching(mood,query=''){
 const q=query.trim().toLowerCase();
 return dinnerMenu.filter(d=>(mood==='all'||d.moods.includes(mood))&&(!q||[d.name,...d.ingredients].some(s=>s.toLowerCase().includes(q))));
}
function dinnerSuggested(items,previousId='',recentNames=new Set(),random=Math.random){
 if(!items.length)return null;
 let pool=items.filter(d=>d.id!==previousId&&!recentNames.has(d.name));
 if(!pool.length)pool=items.filter(d=>d.id!==previousId);
 if(!pool.length)pool=items;
 return pool[Math.floor(random()*pool.length)];
}
function dinnerPhoto(d,kind=''){
 const x=(d.index%4)*100/3,y=Math.floor(d.index/4)*100/3;
 return '<span class="dinner-photo '+kind+'" style="--photo-x:'+x+'%;--photo-y:'+y+'%" aria-hidden="true"></span>';
}
function dinnerReason(d,mood){
 return ({all:'今日のおすすめ。気になる料理は写真から選び直せます。',hearty:'食べ応えのある主菜で、しっかり食べたい日に。',fresh:'さっぱりした味わいを楽しみたい日に。',warm:'温かい料理で、ほっとひと息つきたい日に。',quick:'調理時間の目安は約'+d.time+'分。忙しい日にも。',family:'家族で囲みやすい定番の一品。',veg:'野菜も一緒に楽しめる献立です。'})[mood];
}
function dinnerRecent(){
 const day=parseDate(selected);day.setDate(day.getDate()-7);
 const start=dateKey(day);
 return new Set(state.home.meals.filter(x=>x.meal==='夕食'&&x.date>=start&&x.date<=selected).map(x=>x.title));
}
function dinnerAddMeal(d,day){
 if(state.home.meals.some(x=>x.date===day&&x.meal==='夕食'&&x.title===d.name))return false;
 state.home.meals.push(normalizeItem('home','meals',{id:id(),title:d.name,date:day,meal:'夕食',detail:'組み合わせ：'+d.sides}));
 return true;
}
function dinnerAddIngredients(d){
 const pending=new Set(state.home.shopping.filter(x=>!x.done).map(x=>x.title));
 const fresh=d.ingredients.filter(n=>!pending.has(n));
 state.home.shopping.push(...fresh.map(title=>normalizeItem('home','shopping',{id:id(),title,done:false})));
 return fresh.length;
}
function openDinnerPicker(){
 if(mode!=='home')return;
 const dlg=Q('#modal');
 if(!dlg||dlg.open)return;
 const launch=document.activeElement;
 let mood='all',query='',picked=dinnerSuggested(dinnerMenu,'',dinnerRecent()),recommendation=picked?.id;
 const day=selected;
 dlg.classList.add('dinner-dialog');
 dlg.innerHTML='<div class="dinner-shell"><header class="dinner-top"><div><span class="dinner-date">'+esc(dateJP(day))+' の夕食</span><h2 id="modal-title">今日は、何を食べよう？</h2></div><button type="button" class="dinner-close" data-dinner-action="close" aria-label="閉じる">×</button></header><div class="dinner-controls"><div class="dinner-moods" aria-label="気分で選ぶ" role="group">'+dinnerMoods.map(([key,title,sub])=>'<button type="button" class="dinner-mood" data-dinner-action="mood" data-mood="'+key+'" aria-pressed="'+(key===mood)+'"><strong>'+title+'</strong><small>'+sub+'</small></button>').join('')+'</div><div class="dinner-tools"><label class="dinner-search"><span>⌕</span><input type="search" id="dinner-query" placeholder="料理名・食材で探す" aria-label="料理名・食材で検索"></label><button type="button" class="dinner-random" data-dinner-action="shuffle">'+icon('spark')+' 選んでもらう</button></div></div><div class="dinner-body"><section class="dinner-results" aria-label="料理一覧"><div class="dinner-results-heading"><h3>夕食の候補</h3><span id="dinner-count" aria-live="polite"></span></div><div id="dinner-grid" class="dinner-grid"></div></section><aside class="dinner-detail" id="dinner-detail" aria-label="選んだ料理"></aside></div><p class="dinner-foot">料理写真はAI生成イメージ。調理時間は目安です。献立と買い物リストは端末内に保存されます。</p></div>';
 function visible(){return dinnerMatching(mood,query)}
 function paintGrid(){
  const list=visible();
  Q('#dinner-count',dlg).textContent=list.length+'品';
  Q('#dinner-grid',dlg).innerHTML=list.length?list.map(d=>'<button class="dinner-card'+(picked?.id===d.id?' is-selected':'')+'" type="button" data-dinner-action="pick" data-dinner-id="'+d.id+'" aria-pressed="'+(picked?.id===d.id)+'">'+dinnerPhoto(d)+(d.id===recommendation?'<span class="dinner-badge">おすすめ</span>':'')+'<span class="dinner-card-copy"><strong>'+esc(d.name)+'</strong><small>約'+d.time+'分</small></span></button>').join(''):'<div class="dinner-empty">該当する料理はありません。別の食材や気分を試してください。</div>';
  Q('[data-dinner-action=shuffle]',dlg).disabled=!list.length;
 }
 function paintDetail(){
  const d=picked,box=Q('#dinner-detail',dlg);
  if(!d){box.innerHTML='<div class="dinner-empty">条件に合う料理を選ぶと、ここに献立が表示されます。</div>';return}
  const saved=state.home.meals.some(x=>x.date===day&&x.meal==='夕食'&&x.title===d.name);
  const added=d.ingredients.every(n=>state.home.shopping.some(x=>x.title===n&&!x.done));
  box.innerHTML='<div class="dinner-detail-photo">'+dinnerPhoto(d,'large')+'<span class="dinner-detail-label">'+(d.id===recommendation?'今日のおすすめ':'選んだ料理')+'</span></div><div class="dinner-detail-copy"><div class="dinner-detail-title"><h3>'+esc(d.name)+'</h3><span>約'+d.time+'分</span></div><p>'+esc(dinnerReason(d,mood))+'</p><div class="dinner-sides"><strong>一緒にどうぞ</strong><span>'+esc(d.sides)+'</span></div><div><h4>主な材料</h4><div class="dinner-ingredients">'+d.ingredients.map(n=>'<span>'+esc(n)+'</span>').join('')+'</div></div><div class="dinner-actions"><button type="button" class="dinner-save" data-dinner-action="save" '+(saved?'disabled':'')+'>'+icon('check')+(saved?'献立に追加済み':'この夕食にする')+'</button><button type="button" class="dinner-shop" data-dinner-action="shopping" '+(added?'disabled':'')+'>'+icon('cart')+(added?'材料は追加済み':'材料を買い物リストへ')+'</button></div></div>';
 }
 function suggest(previous=''){
  picked=dinnerSuggested(visible(),previous,dinnerRecent());recommendation=picked?.id;paintGrid();paintDetail();
 }
 dlg.onclick=e=>{
  const el=e.target.closest('[data-dinner-action]');if(!el)return;
  switch(el.dataset.dinnerAction){
   case 'close':dlg.close();break;
   case 'mood':mood=el.dataset.mood;dlg.querySelectorAll('.dinner-mood').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mood===mood)));suggest();break;
   case 'shuffle':suggest(picked?.id);break;
   case 'pick':picked=dinnerMenu.find(d=>d.id===el.dataset.dinnerId);paintGrid();paintDetail();Q('[data-dinner-id="'+picked.id+'"]',dlg)?.focus({preventScroll:true});if(window.matchMedia('(max-width:720px)').matches)Q('#dinner-detail',dlg)?.scrollIntoView({block:'nearest',behavior:'smooth'});break;
   case 'save':if(!picked)return;if(dinnerAddMeal(picked,day)){save();toast(dateJP(day)+' の夕食に追加しました')}dlg.close();render();Q('.dinner-launch')?.focus({preventScroll:true});break;
   case 'shopping':if(!picked)return;{
    const count=dinnerAddIngredients(picked);if(count)save();paintDetail();toast(count?count+'件の材料を追加しました':'材料は追加済みです');
    const shoppingPanel=Q('.home-grid .shopping .panel-body');if(shoppingPanel)shoppingPanel.innerHTML=checks('shopping');
   }break;
  }
 };
 Q('#dinner-query',dlg).addEventListener('input',e=>{query=e.target.value;suggest()});
 dlg.onclose=()=>{dlg.classList.remove('dinner-dialog');dlg.onclick=null;dlg.onclose=null;launch?.focus?.({preventScroll:true})};
 paintGrid();paintDetail();dlg.showModal();Q('.dinner-mood',dlg)?.focus({preventScroll:true});
}
