(function(){
'use strict';
const {e,button,field,dialog,icon,badge}=window.SH;
const {seeds,directions,screens}=window.SHViews;
const params=new URLSearchParams(location.search);
const all=['landing','dashboard','products','avatar','hud','mobile','components','compare'];
const view=all.includes(params.get('view'))?params.get('view'):'landing';
const studyViews=['landing','dashboard','products','hud'];
const studies={harbor:['C','Harbor Workspace'],counter:['C1','Quay Counter'],almanac:['C2','Harbor Almanac']};
const requested=params.get('direction')||'';
const study=studyViews.includes(view)&&['counter','almanac'].includes(requested);
const dir=study||Object.hasOwn(directions,requested)?requested:'harbor';
const locale=params.get('lang')==='ja'?'ja':'en';
const tr=(en,ja)=>locale==='ja'?ja:en;
const href=(v=view,d=dir,l=locale)=>{
 const target=new URLSearchParams({view:v,direction:d,lang:l});
 if(v===view&&v==='products'){if(state.query)target.set('q',state.query);if(state.filter!=='all')target.set('stock',state.filter);}
 if(v===view&&v==='hud'&&state.place)target.set('place','store');
 return '?'+target;
};
const money=n=>new Intl.NumberFormat(locale==='ja'?'ja-JP':'en-US',{style:'currency',currency:'JPY',maximumFractionDigits:0}).format(n);
const day=new Intl.DateTimeFormat(locale,{weekday:'long',month:'long',day:'numeric',timeZone:'UTC'}).format(new Date(Date.UTC(2026,11,3)));
const key='storehood-ds2/demo/v1';
const base={tasks:[true,true,false,false],products:seeds,look:'moss',journal:'',name:'Aoi',remaining:1500,end:0,decor:'none'};
let stored={};try{const raw=JSON.parse(localStorage.getItem(key)||'{}');if(raw&&typeof raw==='object')stored=raw;}catch{}
const state={...structuredClone(base),...stored,place:params.get('place')==='store'?1:0,query:params.get('q')||'',filter:['instock','out'].includes(params.get('stock'))?params.get('stock'):'all',fixture:['hover','pressed','focus','disabled','loading','error','selected','empty','saved','recovery'].includes(params.get('fixture'))?params.get('fixture'):'normal',mini:'orders'};
const $=(s,root=document)=>root.querySelector(s);
let toastTimeout, dialogTrigger, skipDirty=false, draftLook=state.look;
function persist(){
 try{localStorage.setItem(key,JSON.stringify(Object.fromEntries(Object.keys(base).map(k=>[k,state[k]]))));return true;}
 catch{show(tr('Storage is unavailable. Changes stay here until you close this page.','保存領域を使えません。変更はこのページを閉じるまで保持されます。'));return false;}
}
function show(msg){
 const toast=$('dialog[open] [data-dialog-status]')||$('#notification');toast.textContent=msg;
 clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>{toast.textContent='';},4500);
}
const left=()=>Math.max(0,state.end?Math.ceil((state.end-Date.now())/1000):state.remaining);
const minutes=()=>`${String(Math.floor(left()/60)).padStart(2,'0')}:${String(left()%60).padStart(2,'0')}`;
const context=()=>screens({tr,url:href,dir,state,view,locale,money,day,minutes});
function rememberFilter(){
 const target=new URL(location.href);
 for(const [k,v] of Object.entries({q:state.query,stock:state.filter==='all'?'':state.filter,fixture:state.fixture==='normal'?'':state.fixture})) {if(v)target.searchParams.set(k,v); else target.searchParams.delete(k);}
 try {history.replaceState(null,'',target);}catch{}
 refreshDirectionLinks();
}
function renderFocus(action){
 if(action)document.querySelector(`[data-action="${CSS.escape(action)}"]`)?.focus({preventScroll:true});
}
function render(focus){
 const s=context();
 $('#preview').innerHTML=view==='mobile'?s.dashboard(true):s[view]();
 renderFocus(focus);
}
function catalog(){
 const node=$('#product-results');if(node){node.innerHTML=context().productRows();$('#product-announcement').textContent=node.querySelector('.result-count')?.textContent||tr('No matching products','一致する商品がありません');}
}
function refreshDirectionLinks(){
 for(const a of $('#direction-nav').querySelectorAll('[data-variation]')) a.href=href(view,a.dataset.variation);
}
function paintCatalogNav(){
 const nav=$('#view-nav');
 nav.innerHTML=all.map(v=>`<a href="${e(href(v,study&&!studyViews.includes(v)?'harbor':dir))}" ${v===view?'aria-current="page"':''}>${e(context().title(v))}</a>`).join('');
 $('#direction-nav').innerHTML=Object.entries(studyViews.includes(view)&&!(dir==='modern'||dir==='playful')?studies:directions).map(([k,d])=>`<a data-variation="${k}" href="${e(href(view,k))}" ${dir===k?'aria-current="true"':''}><span class="letter">${d[0]}</span><span>${e(d[1])}</span></a>`).join('');
}
document.documentElement.lang=locale;document.documentElement.dataset.theme=study?'harbor':dir;
$('#language').value=locale;
const fixture=$('.fixture-label');
fixture.textContent=tr('Demo data · Local only','デモデータ・ローカル専用');
const compareLink=document.createElement('a');
compareLink.className='hr-review-link';
compareLink.href='harbor-review.html';
compareLink.textContent=tr('C / C1 / C2 Review','C・C1・C2 比較');
fixture.before(compareLink);
$('.skip').textContent=tr('Skip to preview','プレビューへ移動');
document.title=`${context().title(view)} · Storehood v2`;
paintCatalogNav();render();
function openModal(t,d,body,sheet=false){
 dialogTrigger=document.activeElement;
 $('#modal-root').innerHTML=dialog(t,d,body,tr('Close dialog','閉じる'),sheet);
 const el=$('dialog');
 el.addEventListener('close',()=>{ $('#modal-root').replaceChildren(); if(dialogTrigger?.isConnected)dialogTrigger.focus(); else $('[data-action="add-product"]')?.focus(); },{once:true});
 el.showModal();
 const first=el.querySelector('[data-initial]')||(matchMedia('(pointer: coarse)').matches?el.querySelector('#dialog-title'):el.querySelector('input:not([type=hidden])'))||el.querySelector('button');
 first?.focus();
}
function productDialog(p){
 openModal(p?tr('Edit Product','商品を編集'):tr('Add Product','商品を追加'),tr('Changes apply to this local catalog only.','変更はこのブラウザのサンプルにのみ反映されます。'),`<form id="product-form" novalidate><input type="hidden" name="product-id" value="${e(p?.id||'')}"><div class="sh-form-message error-text" aria-live="polite"></div>${field({id:'item-name',label:tr('Product Name','商品名'),value:p?.name||'',required:true,hint:tr('A short, recognizable name.','見分けやすい短い名前。')})}${field({id:'item-price',label:tr('Price (JPY)','価格（円）'),value:p?.price??'',type:'number',required:true,hint:tr('Whole yen, 0–9,999,999.','0〜9,999,999 円の整数。')})}${field({id:'item-stock',label:tr('Stock','在庫数'),value:p?.stock??'',type:'number',required:true,hint:tr('0–9,999 units.','0〜9,999 個の整数。')})}<div class="actions">${button(tr('Save Product','商品を保存'),{type:'submit',variant:'primary'})}${button(tr('Cancel','キャンセル'),{action:'close-dialog'})}</div></form>`);
 for(const [id,max] of [['item-price',9999999],['item-stock',9999]]){const inp=$('#'+id);inp.min=0;inp.max=max;inp.step=1;inp.inputMode='numeric';}
}
function editForm(form){
 let first;for(const x of [...form.querySelectorAll('input:not([type=hidden])')]){
  const note=$('#'+x.id+'-note',form);
  if(!x.value.trim()||!x.validity.valid){ x.setAttribute('aria-invalid','true');note.textContent=x.type==='number'?tr('Enter a whole number within the allowed range.','入力範囲内の整数を入力してください。'):tr('Enter a product name.','商品名を入力してください。');note.classList.add('error-text');first??=x;}
  else{x.removeAttribute('aria-invalid');note.textContent='';note.classList.remove('error-text');}
 }
 if(first){form.querySelector(".sh-form-message").textContent=tr("Check the highlighted fields.","入力内容を確認してください。");first.focus();return;}
 const id=form.elements["product-id"].value||String(Date.now()); const index=state.products.findIndex(p=>p.id===id);
 const product={id,name:form.elements['item-name'].value.trim(),price:Number(form.elements['item-price'].value),stock:Number(form.elements['item-stock'].value),state:2};
 if(index>=0)state.products[index]={...state.products[index],...product,ja:undefined}; else state.products.push(product);
 catalog();if(index>=0)dialogTrigger=document.querySelector(`[data-action="edit-product:${CSS.escape(id)}"]`);$('dialog').close();if(persist())show(tr('Product saved.','商品を保存しました。'));
}
function syncClock(){
 const remaining=left();document.querySelectorAll('#clock,[data-clock]').forEach(n=>{if(n.textContent!==minutes())n.textContent=minutes()});
 if(state.end&&remaining===0){state.end=0;state.remaining=1500;persist();syncTimerLabels();show(tr('Focus session complete.','集中セッションが終わりました。'));}
}
function syncTimerLabels(){
 document.querySelectorAll('[data-action="timer"]').forEach(x=>x.querySelector('span').textContent=state.end?tr('Pause','一時停止'):tr('Start','開始'));
}
function journalDirty(){return Boolean($('#journal')&&$('#journal').value!==state.journal);}
function setNoticeFromAction(k){
 switch(k){
 case 'demo-notice':show(tr('Example: the shop is open.','通知例：店を開けました。'));break;
 case 'demo-save':show(tr('Example draft saved.','下書き保存の見本です。'));break;
 case 'demo-restore':show(tr('Example draft restored.','下書きを復元した見本です。'));break;
 }
}
document.addEventListener('click',evt=>{
 const a=evt.target.closest('[data-action]'); if(!a)return;const k=a.dataset.action;
 if(k.startsWith('place:')){state.place=Number(k.at(-1));try{history.replaceState(null,'',href());}catch{}refreshDirectionLinks();render(k);return;}
 if(k.startsWith('edit-product:')){productDialog(state.products.find(p=>p.id===k.split(':')[1]));return;}
 if(k.startsWith('mini:')){state.mini=k.split(':')[1]; const current=$('#tab-'+state.mini);for(const tab of document.querySelectorAll('[role=tab]')){tab.tabIndex=tab===current?0:-1;tab.setAttribute('aria-selected',String(tab===current));}
 const panel=$('#tab-content');panel.setAttribute('aria-labelledby',current.id);panel.textContent=state.mini==='orders'?tr('3 sample orders','サンプル注文3件'):tr('3 sample products','サンプル商品3件');current.focus();return;}
 if(k.startsWith('decor:')){state.decor=k.split(':')[1];if(persist())show(tr('Decoration preference saved.','装飾の設定を保存しました。'));$('dialog')?.querySelectorAll('[data-action^="decor:"]').forEach(x=>x.setAttribute('aria-pressed',String(x===a)));return;}
 switch(k){
 case 'close-dialog':$('dialog')?.close();break;
 case 'add-product':productDialog();break;
 case 'clear-products':state.query='';state.filter='all';$('#product-query').value='';$('#inventory-status').value='all';rememberFilter();catalog();$('#product-query').focus();break;
 case 'save-avatar':state.look=draftLook;state.name=$('#keeper-name').value.trim()||'Aoi';$('#keeper-name').value=state.name;if(persist())show(tr('Avatar saved.','アバターを保存しました。'));break;
 case 'restore-note':
  if(journalDirty()){openModal(tr('Restore saved note?','保存したメモに戻しますか？'),tr('Your unsaved text will be replaced.','まだ保存していない入力は置き換わります。'),`<div class="actions">${button(tr('Keep Editing','編集を続ける'),{action:'close-dialog',extra:'data-initial'})}${button(tr('Restore Saved','保存済みを復元'),{action:'apply-restore',variant:'primary'})}</div>`);}else show(tr('The saved note is already here.','保存したメモが表示されています。'));
  break;
 case 'apply-restore':$('#journal').value=state.journal;$('dialog').close();show(tr('Saved note restored.','保存したメモに戻しました。'));break;
 case 'timer':if(state.end){state.remaining=left();state.end=0;}else{state.remaining=state.remaining||1500;state.end=Date.now()+state.remaining*1000;}persist();syncTimerLabels();syncClock();break;
 case 'reset-clock':state.end=0;state.remaining=1500;persist();syncTimerLabels();syncClock();break;
 case 'inventory':openModal(tr('Inventory','持ち物'),tr('Workshop objects ready to use.','店づくりに使えるアイテムです。'),`<ul class="inventory">${[['shop',tr('Striped Awning','縞模様のひさし'),'1'],['spark',tr('Brass Lantern','真鍮のランタン'),'2'],['box',tr('Oak Crate','オーク材の木箱'),'3']].map(([ic,n,q])=>`<li>${icon(ic)}<span>${e(n)}</span>${badge(q)}</li>`).join('')}</ul><div class="actions">${button(tr('Close','閉じる'),{action:'close-dialog',variant:'primary'})}</div>`,true);break;
 case 'decorate':openModal(tr('Decorate the Shop','店先を飾る'),tr('Choose a preference. This prototype does not regenerate artwork.','好きな装飾を選びます。この見本ではイラストは変わりません。'),`<div class="pick-list">${[['awning',tr('Striped Awning','縞模様のひさし')],['lantern',tr('Brass Lantern','真鍮のランタン')],['none',tr('No Decoration','装飾なし')]].map(([v,t])=>button(t,{action:'decor:'+v,pressed:state.decor===v})).join('')}</div><p class="dialog-status" role="status" aria-live="polite" data-dialog-status></p>`,true);break;
 case 'focus-dialog':openModal(tr('Focus Session','集中セッション'),tr('A quiet 25-minute session. No sound plays.','25分の集中タイマー。音は鳴りません。'),`<p class="modal-clock" data-clock>${e(minutes())}</p><div class="actions">${button(state.end?tr('Pause','一時停止'):tr('Start','開始'),{variant:'primary',action:'timer',glyph:'clock'})}${button(tr('Reset','リセット'),{action:'reset-clock'})}</div>`,true);break;
 case 'demo-dialog':case 'sheet':openModal(tr('Save Changes?','変更を保存しますか？'),tr('This is a sample interaction.','これは操作の見本です。'),`<div class="actions">${button(tr('Cancel','キャンセル'),{action:'close-dialog',extra:'data-initial'})}${button(tr('Save Changes','変更を保存'),{action:'sample-confirm',variant:'primary'})}</div>`,k==='sheet');break;
 case 'sample-confirm':$('dialog').close();show(tr('Example changes saved.','変更保存の見本です。'));break;
 case 'delete-demo':openModal(tr('Remove this draft?','この下書きを削除しますか？'),tr('This removes only the demo item.','削除対象は見本の項目だけです。'),`<div class="actions">${button(tr('Keep Draft','下書きを残す'),{action:'close-dialog',extra:'data-initial'})}${button(tr('Remove Draft','下書きを削除'),{action:'remove-confirm',variant:'danger-btn'})}</div>`);break;
 case 'remove-confirm':$('dialog').close();show(tr('Example draft removed.','下書き削除の見本です。'));break;
 default:setNoticeFromAction(k);
 }
});
document.addEventListener('keydown',evt=>{
 if(evt.target.getAttribute('role')!=='tab'||!['ArrowLeft','ArrowRight','Home','End'].includes(evt.key))return;
 evt.preventDefault();const tabs=[...evt.target.closest('[role=tablist]').querySelectorAll('[role=tab]')];const ix=tabs.indexOf(evt.target);
 tabs[evt.key==='Home'?0:evt.key==='End'?tabs.length-1:(ix+(evt.key==='ArrowLeft'?-1:1)+tabs.length)%tabs.length].click();
});
document.addEventListener('change',evt=>{
 const t=evt.target;
 if(t.id==='language'){if(journalDirty()&&!confirm(tr('Leave without saving your note?','メモを保存せずに移動しますか？'))){t.value=locale;return;}skipDirty=true;location.href=href(view,dir,t.value);}
 if(t.id==='fixture-state'){state.fixture=t.value;rememberFilter();render();$('#fixture-state').focus();}
 if(t.id==='inventory-status'){state.filter=t.value;rememberFilter();catalog();}
 if(t.name==='avatar-look'){draftLook=t.value;$('.avatar-plate').className=`avatar-plate look-${draftLook}`;}
 if(t.dataset.task!==undefined){state.tasks[Number(t.dataset.task)]=t.checked;persist();const count=state.tasks.filter(Boolean).length; if($('#task-progress')){$('#task-progress').value=count;$('#task-count').textContent=count+'/4';}}
});
document.addEventListener('input',evt=>{if(evt.target.id==='product-query'&&!evt.isComposing){state.query=evt.target.value;rememberFilter();catalog();}});
document.addEventListener('compositionend',evt=>{if(evt.target.id==='product-query'){state.query=evt.target.value;rememberFilter();catalog();}});
document.addEventListener('submit',evt=>{
 if(evt.target.id==='journal-form'){evt.preventDefault();state.journal=$('#journal').value;if(persist())show(tr('Note saved.','メモを保存しました。'));}
 if(evt.target.matches("form#product-form")){evt.preventDefault();editForm(evt.target);}
});
window.addEventListener('beforeunload',evt=>{if(!skipDirty&&journalDirty()){evt.preventDefault();evt.returnValue='';}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncClock();});
setInterval(syncClock,250);
const p=$('#product-results');if(p){const n=document.createElement('span');n.id='product-announcement';n.className='sr';n.setAttribute('role','status');p.before(n);}
})();
