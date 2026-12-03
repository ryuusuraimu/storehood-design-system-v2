(function () {
  'use strict';
  const e = s => String(s ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const paths = {
    shop:'M3 9h18M5 9v11h14V9M3 9l2-5h14l2 5M9 20v-6h6v6',
    quay:'M3 18c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2h2M5 13h14l-2 3M12 3v10M12 4l6 7h-6',
    box:'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10',
    book:'M3 5h7l2 2 2-2h7v14h-7l-2 2-2-2H3zM12 7v14',
    clock:'M12 8v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
    grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
    user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21v-2a8 8 0 0 1 16 0v2',
    arrow:'M4 12h15m-6-6 6 6-6 6',
    check:'M4 12l5 5L20 6',
    plus:'M12 4v16M4 12h16',
    left:'M15 5l-7 7 7 7',
    right:'M9 5l7 7-7 7',
    close:'M5 5l14 14M5 19 19 5',
    receipt:'M5 3h14v18l-3-2-4 2-4-2-3 2zM8 8h8M8 12h8',
    spark:'M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z',
    chart:'M3 3v17h18M6 15l4-5 4 2 5-7'
  };
  const icon = (name)=>`<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]||paths.spark}"/></svg>`;
  function button(label, {variant='secondary', glyph='', action='', disabled=false, busy=false, pressed, type='button', extra=''}={}) {
    return `<button type="${type}" class="sh-btn ${variant}" ${action?`data-action="${e(action)}"`:''} ${disabled||busy?'disabled':''} ${busy?'aria-busy="true"':''} ${typeof pressed==='boolean'?`aria-pressed="${pressed}"`:''} ${extra}>${busy?'<span class="spinner" aria-hidden="true"></span>':glyph?icon(glyph):''}<span>${e(label)}</span></button>`;
  }
  function link(label, href, variant='secondary', glyph='') {
    return `<a class="sh-btn ${variant}" href="${e(href)}">${glyph?icon(glyph):''}<span>${e(label)}</span></a>`;
  }
  // Badge anatomy adapted from Wedges (MIT): outer status treatment, inner readable label.
  const badge = (label,tone='info')=>`<span class="sh-badge ${e(tone)}"><span>${e(label)}</span></span>`;
  // 8bitcn Kbd/KbdGroup (MIT) port to native markup; no retro.css or Tailwind.
  const keycap = (label)=>`<kbd data-slot="kbd" class="sh-keycap">${e(label)}</kbd>`;
  const keys = (...labels)=>`<span data-slot="kbd-group" class="sh-keys">${labels.map(keycap).join('')}</span>`;
  const field = ({id,label,value='',hint='',error='',type='text',placeholder='',required=false,disabled=false})=>`<div class="sh-field"><label for="${e(id)}">${e(label)}</label><input id="${e(id)}" name="${e(id)}" type="${e(type)}" value="${e(value)}" ${placeholder?`placeholder="${e(placeholder)}"`:''} autocomplete="off" ${required?'required':''} ${disabled?'disabled':''} ${error?'aria-invalid="true"': ''} ${hint||error?`aria-describedby="${e(id)}-note"`:''}>${hint||error?`<small id="${e(id)}-note" class="${error?'error-text':''}">${e(error||hint)}</small>`:''}</div>`;
  const select = (id,label,opts,current)=>`<div class="sh-field"><label for="${e(id)}">${e(label)}</label><select id="${e(id)}" name="${e(id)}" autocomplete="off">${opts.map(([v,t])=>`<option value="${e(v)}" ${v===current?'selected':''}>${e(t)}</option>`).join('')}</select></div>`;
  const empty = (title,body,action='')=>`<div class="sh-empty">${icon('box')}<strong>${e(title)}</strong><p>${e(body)}</p>${action}</div>`;
  const figure = (src,alt,w,h,cls='',hi=false)=>`<img src="assets/${e(src)}" alt="${e(alt)}" width="${w}" height="${h}" class="${e(cls)}" ${hi?'fetchpriority="high"':'loading="lazy"'}>`;
  const rail = (items,label,klass='dock')=>`<nav class="${e(klass)}" aria-label="${e(label)}">${items.map(i=>`<a href="${e(i.href)}" ${i.current?'aria-current="page"':''}>${icon(i.icon)}<span>${e(i.label)}</span></a>`).join('')}</nav>`;
  const table = ({headers,rows,caption})=>`<table class="sh-table"><caption class="sr">${e(caption)}</caption><thead><tr>${headers.map((h,i)=>`<th scope="col" ${i===1?'class="numeric"':''}>${e(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr><th scope="row">${row[0]}</th>${row.slice(1).map((td,i)=>`<td ${i===0?'class="numeric"':''}>${td}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const dialog = (title,desc,body,headingClose,sheet=false)=>`<dialog class="sh-dialog ${sheet?'sheet':''}" aria-labelledby="dialog-title" ${desc?'aria-describedby="dialog-description"':''}><div class="dialog-top"><div><h2 id="dialog-title" tabindex="-1">${e(title)}</h2>${desc?`<p id="dialog-description">${e(desc)}</p>`:''}</div><button class="icon-btn" type="button" data-action="close-dialog" aria-label="${e(headingClose)}">${icon('close')}</button></div>${body}</dialog>`;
  window.SH = Object.freeze({e,icon,button,link,badge,keycap,keys,field,select,empty,figure,rail,table,dialog});
})();
