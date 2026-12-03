(function(){
'use strict';
const {e,icon,button,link,field,select,badge}=window.SH;
const escape=e;
window.SHHarborStudies=function(h){
const {tr,url,dir,state,day,heading,panel,img,navigation,orderTable,checkList,stat,chart,note,clock,productRows,tcount}=h;
const counter=dir==='counter', type=counter?'counter':'almanac';
const loc=(en,ja)=>escape(tr(en,ja));
const sector=(n,label,body,cls='')=>`<section class="hr-block ${cls}"><div class="hr-section"><small>${n}</small><h2>${escape(label)}</h2></div>${body}</section>`;
const actions=()=>`<div class="actions">${link(tr('Open the Daybook','店舗手帳を開く'),url('dashboard'),'primary','arrow')}${link(tr('Walk the Harbor','港をのぞく'),url('hud'),'secondary','quay')}</div>`;
const benefits=()=>`<ol class="hr-benefits">${[
 ['Trade','商い','Work through orders without leaving your desk.','机から注文をまとめて進める。'],
 ['Make It Yours','店づくり','Change the shopfront one detail at a time.','店先の細部をひとつずつ整える。'],
 ['Find Your Rhythm','自分のペース','Keep a task list, a journal, and a focus timer close.','タスク、日誌、集中タイマーを手元に。']
].map(([a,b,c,d],i)=>`<li><span>0${i+1}</span><div><h2>${loc(a,b)}</h2><p>${loc(c,d)}</p></div></li>`).join('')}</ol>`;
const banner=()=>`<div class="hr-banner"><span><i aria-hidden="true"></i> <b translate="no">Harbor Goods</b></span><span>${loc('Counter 01 · Harbor Quay','カウンター 01・波止場')}</span></div>`;
const dates=()=>`<div class="hr-date"><span>${loc('HARBOR GOODS / DAYBOOK','ハーバーグッズ / 店舗手帳')}</span><time datetime="2026-12-03">${escape(day)}</time></div>`;
const taskBody=()=>`<div class="progress-line"><progress id="task-progress" max="4" value="${tcount}" aria-label="${loc('Tasks complete','完了したタスク')}"></progress><span id="task-count">${tcount}/4</span></div>${checkList()}`;
const orderLink=()=>link(tr('Manage Products','商品を管理'),url('products'),'quiet-link','arrow');
const compactNav=()=>navigation(['dashboard','products','hud','avatar'],'hr-subnav');
const review=()=>`<aside class="hr-trace"><span>${loc('Design study · sample data','デザイン候補・サンプルデータ')}</span><a href="harbor-review.html">${loc('Sources & comparisons','参考元と3案比較')} ${icon('arrow')}</a></aside>`;
function landing(){
 const title=`<h1><span>${loc('Your store.','あなたの店。')}</span><span>${loc('Your story.','あなたの物語。')}</span></h1>`;
 const intro=`<p>${loc('Run a real shop from a little harbor town. Pack orders, make the space yours, and settle into a day of work.','港町の小さな店から、現実の仕事を。注文を梱包して、店を自分らしく飾り、今日の仕事を始めよう。')}</p>`;
 return `<article class="screen harbor-study hr-${type} hr-landing">${counter?
 `<div class="hr-splithero"><div class="hr-water"><div class="hr-coordinate"><span>STOREHOOD</span><span>01 / QUAY</span></div><figure>${img('store',true)}</figure><div class="hr-coordinate"><span>${loc('HARBOR GOODS / SHOPFRONT','ハーバーグッズ / 店先')}</span><span>SH.01</span></div></div><div class="hr-pitch"><span class="hr-kicker">${loc('A SHOP BY THE WATER','水辺の小さな店')}</span>${title}${intro}${actions()}</div></div>`:
 `<div class="hr-editorial"><div class="hr-mast"><span>THE STOREHOOD ALMANAC</span><span>${loc('01 / ARRIVAL','01 / 港へ')}</span></div><div class="hr-broadsheet"><div class="hr-pitch"><span class="hr-kicker">${loc('A FIELD GUIDE TO KEEPING SHOP','港町で店を営む手引き')}</span>${title}</div><div class="hr-welcome">${intro}${actions()}</div></div><figure class="hr-panorama">${img('lane',true)}<figcaption><span>${loc('01 · The harbor district','01・港の商店街')}</span><span>STOREHOOD / HARBOUR EDITION</span></figcaption></figure></div>`}
 ${benefits()}${review()}</article>`;
}
function dashboard(){
 const h1=`<h1>${loc('Open for business.','今日も、開店。')}</h1>`;
 const tasks=sector(counter?'02':'01',tr('Today’s Tasks','今日のタスク'),taskBody(),'hr-tasks');
 const orders=sector(counter?'01':'02',tr('Recent Orders','最近の注文'),orderTable()+`<div class="hr-rowfoot">${orderLink()}</div>`,'hr-orders');
 const trends=sector(counter?'03':'04',tr('Sales This Week','今週の売上'),chart(),'hr-trends');
 const journal=sector(counter?'04':'03',tr('Shop Journal','店舗日誌'),note(),'hr-journal');
 const jump=link(tr('Focus Timer','集中タイマー'),'#focus-session','quiet-link','clock');
 const body=counter?`<div class="hr-counter-desk"><aside class="hr-spine">${banner()}${compactNav()}<div class="hr-railnum">SH / 01</div></aside><div class="hr-deskbody"><header>${dates()}<div class="hr-heading-row">${h1}${jump}</div></header>${stat()}<div class="hr-ledgergrid">${orders}${tasks}${trends}${journal}${clock()}</div></div></div>`:
 `<div class="hr-book"><header class="hr-booktop">${banner()}${compactNav()}${dates()}<div class="hr-heading-row">${h1}${jump}</div></header><div class="hr-bookspread"><div class="hr-leaf">${tasks}${orders}${journal}</div><aside class="hr-fieldnotes"><figure>${img('quay')}<figcaption>${loc('FIELD NOTE / MORNING ON THE QUAY','観察帖 / 波止場の朝')}</figcaption></figure>${stat()}${trends}${clock()}</aside></div></div>`;
 return `<article class="screen harbor-study hr-${type} hr-daybook">${body}${review()}</article>`;
}
function products(){
 const search=field({id:'product-query',label:tr('Search Products','商品を検索'),placeholder:tr('Harbor Mug…','港のマグカップ…'),value:state.query,type:'search'});
 const filter=select('inventory-status',tr('Availability','在庫'),[['all',tr('All Products','すべて')],['instock',tr('In Stock','在庫あり')],['out',tr('Out of Stock','在庫切れ')]],state.filter);
 const add=button(tr('Add Product','商品を追加'),{variant:'primary',glyph:'plus',action:'add-product'});
 const head=`<header class="hr-cataloghead"><span class="hr-kicker">${loc('CATALOG / COUNTER 01','商品台帳 / 01')}</span><h1>${loc('Goods on the shelf','棚に並ぶ商品')}</h1><p>${loc('Local sample catalog. No inventory or orders leave this preview.','サンプルの商品管理です。在庫や注文は外部に送信されません。')}</p></header>`;
 const list=`<div id="product-results">${productRows()}</div>`;
 return `<article class="screen harbor-study hr-${type} hr-products">${counter?
 `<div class="hr-counter-desk"><aside class="hr-spine">${banner()}${compactNav()}<div class="hr-railnum">SH / 01</div></aside><div class="hr-deskbody"><div class="hr-heading-row">${head}${add}</div><div class="hr-filters">${search}${filter}</div>${list}</div></div>`:
 `<div class="hr-stockbook">${banner()}${compactNav()}<div class="hr-stockgrid"><aside>${head}<figure>${img('store')}<figcaption>${loc('HARBOR GOODS / SHOPFRONT','ハーバーグッズ / 店先')}</figcaption></figure>${add}</aside><section aria-label="${loc('Inventory register','在庫台帳')}"><div class="hr-section"><small>01</small><h2>${loc('Stock register','在庫台帳')}</h2></div><div class="hr-filters">${search}${filter}</div>${list}</section></div></div>`}${review()}</article>`;
}
function hud(){
 const place=state.place?tr('My Store','わたしの店'):tr('Harbor Quay','港の波止場');
 const scene=`<figure class="hr-scene">${img(state.place?'store':'quay',true)}</figure>`;
 const moves=`<div class="hr-moves"><span class="hr-kicker">${loc('LOCATIONS','行き先')}</span>${button(tr('Quay','波止場'),{glyph:'quay',action:'place:0',pressed:state.place===0})}${button(tr('My Store','わたしの店'),{glyph:'shop',action:'place:1',pressed:state.place===1})}</div>`;
 const tools=`<div class="hr-tools">${button(tr('Inventory','持ち物'),{glyph:'box',action:'inventory'})}${button(tr('Decorate','装飾'),{glyph:'spark',action:'decorate'})}${button(tr('Focus','集中'),{glyph:'clock',action:'focus-dialog'})}</div>`;
 const head=`<header class="hr-hudhead"><div><span class="hr-kicker">${loc('SCENE PREVIEW','シーン見本')}</span><h1>${loc('The Harbor','港町')}</h1></div><strong>${escape(place)}</strong></header>`;
 const hint=`<p class="hr-hudhint">${loc('Switch scenes or open your tools. The artwork is a preview.','行き先を切り替えたり、道具を開いたりできます。風景は見本です。')}</p>`;
 return `<article class="screen harbor-study hr-${type} hr-hud">${counter?
 `<div class="hr-console">${head}<div class="hr-stage">${scene}<aside class="hr-toolwell">${moves}<span class="hr-kicker">${loc('SHOP TOOLS','店の道具')}</span>${tools}</aside></div><div class="hr-hudfoot">${compactNav()}</div></div>`:
 `<div class="hr-postcard">${head}${scene}<div class="hr-shorebelt">${moves}${tools}</div>${compactNav()}</div>`}${hint}${review()}</article>`;
}
return {landing,dashboard,products,hud};
};
})();
