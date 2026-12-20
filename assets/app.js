window.TOKI_DATA={"products": [{"id": "01", "cat": "tops", "name": "オーガニックコットン クルーネックTシャツ", "price": 4400, "sizes": ["S", "M", "L", "XL"], "colors": [{"n": "ホワイト", "h": "#E9E6DE"}, {"n": "ブラック", "h": "#2A2A2A"}, {"n": "ブルー", "h": "#8FA3B8"}]}, {"id": "02", "cat": "tops", "name": "ヘビーウェイト ポケットTシャツ", "price": 4160, "sizes": ["S", "M", "L", "XL"], "colors": [{"n": "チャコール", "h": "#3A3A3C"}, {"n": "ホワイト", "h": "#E9E6DE"}]}, {"id": "03", "cat": "tops", "name": "オックスフォード ボタンダウンシャツ", "price": 9800, "sizes": ["S", "M", "L", "XL"], "colors": [{"n": "サックス", "h": "#9DB4CE"}, {"n": "ホワイト", "h": "#FFFFFF"}, {"n": "ネイビー", "h": "#2E3B55"}]}, {"id": "04", "cat": "tops", "name": "ウールブレンド クルーネックニット", "price": 13200, "sizes": ["S", "M", "L", "XL"], "colors": [{"n": "ベージュ", "h": "#C9B99C"}, {"n": "チャコール", "h": "#3A3A3C"}, {"n": "ワイン", "h": "#7A3E3E"}]}, {"id": "05", "cat": "outer", "name": "ベルテッド ロングコート", "price": 32000, "sizes": ["S", "M", "L", "XL"], "colors": [{"n": "オリーブ", "h": "#4A5238"}, {"n": "ブラック", "h": "#2B2B2B"}]}, {"id": "06", "cat": "bottoms", "name": "テーパード ウールトラウザー", "price": 8800, "sizes": ["S", "M", "L", "XL"], "colors": [{"n": "ネイビー", "h": "#1F2430"}, {"n": "グレー", "h": "#6B6B66"}]}, {"id": "07", "cat": "bottoms", "name": "ワイド コットンチノパンツ", "price": 9900, "sizes": ["S", "M", "L", "XL"], "colors": [{"n": "ベージュ", "h": "#CDBB98"}, {"n": "オリーブ", "h": "#4A5238"}, {"n": "ブラック", "h": "#2A2A2A"}]}, {"id": "08", "cat": "bags", "name": "ヘビーキャンバス トートバッグ", "price": 4900, "sizes": ["F"], "colors": [{"n": "アイボリー", "h": "#E3DED2"}, {"n": "ブラック", "h": "#2A2A2A"}]}]};
(function(){
'use strict';
var D=window.TOKI_DATA||{products:[]};
var PR=D.products;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function yen(v){return '¥'+Number(v).toLocaleString('ja-JP')}
function byId(id){for(var i=0;i<PR.length;i++){if(PR[i].id===id)return PR[i]}return null}
function page(){return document.body.getAttribute('data-page')||''}

/* ---------- Wingify custom events ---------- */
var _tq=[],_tt=0,_tn=0;
function _flush(){
  var V=window.VWO;
  if(V&&!Array.isArray(V)&&typeof V.event==='function'){
    while(_tq.length){var a=_tq.shift();try{V.event(a[0],a[1])}catch(e){}}
    return true;
  }
  return false;
}
function track(name,props){
  try{
    props=props||{}; props.page=page();
    if(_tq.length<200)_tq.push([name,props]);
    if(!_flush()&&!_tt){
      _tt=setInterval(function(){
        if(_flush()||++_tn>60){clearInterval(_tt);_tt=0;_tn=0}
      },500);
    }
  }catch(e){}
}
window.tokiTrack=track;

/* ---------- cart (localStorage) ---------- */
var KEY='toki_cart_v1', CKEY='toki_coupon_v1', OKEY='toki_order_v1';
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')||[]}catch(e){return []}}
function save(c){try{localStorage.setItem(KEY,JSON.stringify(c))}catch(e){}}
function coupon(){try{return localStorage.getItem(CKEY)||''}catch(e){return ''}}
function setCoupon(v){try{if(v)localStorage.setItem(CKEY,v);else localStorage.removeItem(CKEY)}catch(e){}}
function totals(c){
  var sub=0,n=0;
  c.forEach(function(l){var p=byId(l.id);if(!p)return;sub+=p.price*l.qty;n+=l.qty});
  var disc=(coupon()==='WINTER10')?Math.floor(sub*0.1):0;
  var after=sub-disc;
  var ship=(n===0)?0:(after>=11000?0:600);
  return {n:n,sub:sub,disc:disc,ship:ship,total:after+ship,after:after};
}
function header(){
  var t=totals(load());
  var a=$('#cc'),b=$('#ct');
  if(a)a.textContent=t.n;
  if(b)b.textContent=yen(t.sub);
}
function addToCart(id,size,color,qty,src){
  var c=load(),found=false;
  c.forEach(function(l){if(l.id===id&&l.size===size&&l.color===color){l.qty+=qty;found=true}});
  if(!found)c.push({id:id,size:size,color:color,qty:qty});
  save(c);header();
  var p=byId(id)||{};
  track('add_to_cart',{product:p.name,price:p.price,size:size,source:src});
}
var toastT;
function toast(html){
  var t=$('#toast'); if(!t)return;
  t.innerHTML=html; t.classList.add('on');
  clearTimeout(toastT); toastT=setTimeout(function(){t.classList.remove('on')},4200);
}

/* ---------- common: nav / search / footer / scroll ---------- */
function common(){
  header();
  var sf=$('#sf');
  if(sf){sf.addEventListener('submit',function(e){
    e.preventDefault();
    var q=($('#q').value||'').trim();
    track('search_submit',{q:q});
    location.href='products.html'+(q?('?q='+encodeURIComponent(q)):'');
  })}
  document.addEventListener('click',function(e){
    var t=e.target;
    var n=t.closest('nav.main a'); if(n)track('nav_click',{label:n.textContent.trim()});
    var b=t.closest('a.bar'); if(b)track('banner_click',{label:'sale_banner'});
    var f=t.closest('footer.site a'); if(f)track('footer_link_click',{label:f.textContent.trim()});
    var cta=t.closest('[data-vwo="hero-cta"]'); if(cta)track('cta_click',{label:'hero_primary'});
    var pc=t.closest('.card a'); if(pc){var cd=pc.closest('.card');track('product_click',{product:cd?cd.getAttribute('data-name'):'',from:page()})}
    var tl=t.closest('a.tile'); if(tl)track('category_tile_click',{label:tl.textContent.trim()});
  });
  var sent={};
  window.addEventListener('scroll',function(){
    var h=document.documentElement.scrollHeight-innerHeight; if(h<=0)return;
    var pc=Math.round(scrollY/h*100);
    [25,50,75,100].forEach(function(m){if(pc>=m&&!sent[m]){sent[m]=1;track('scroll_depth',{percent:m})}});
  },{passive:true});
}

/* ---------- list pages (home, category, products, sale) ---------- */
function quickAdd(){
  $$('[data-add]').forEach(function(b){
    b.addEventListener('click',function(){
      var p=byId(b.getAttribute('data-add')); if(!p)return;
      var size=(p.sizes.indexOf('M')>=0)?'M':p.sizes[0];
      addToCart(p.id,size,p.colors[0].n,1,'quick_add');
      toast('カートに追加しました(サイズ: '+size+') <a href="cart.html">カートを見る</a>');
    });
  });
}
function search(){
  var m=location.search.match(/[?&]q=([^&]*)/);
  if(!m)return;
  var q=decodeURIComponent(m[1].replace(/\+/g,' ')).trim().toLowerCase();
  if(!q)return;
  var qi=$('#q'); if(qi)qi.value=q;
  var hits=0;
  $$('.card').forEach(function(c){
    var hay=(c.getAttribute('data-name')+' '+c.getAttribute('data-cat')+' '+c.getAttribute('data-kw')).toLowerCase();
    var ok=hay.indexOf(q)>=0; c.style.display=ok?'':'none'; if(ok)hits++;
  });
  var cnt=$('#count'); if(cnt)cnt.textContent='「'+q+'」の検索結果: '+hits+'件';
  var em=$('#empty'); if(em)em.style.display=hits===0?'block':'none';
  track('search_result',{q:q,hits:hits});
}

/* ---------- product detail ---------- */
function product(){
  var id=document.body.getAttribute('data-pid'); var p=byId(id); if(!p)return;
  var size=null,color=p.colors[0].n,qty=1;
  track('view_product',{product:p.name,price:p.price,category:p.cat});
  var img=$('#pimg');
  $$('[data-color]').forEach(function(b){
    b.addEventListener('click',function(){
      $$('[data-color]').forEach(function(x){x.setAttribute('aria-pressed','false')});
      b.setAttribute('aria-pressed','true');
      color=b.getAttribute('data-color');
      if(img)img.src=b.getAttribute('data-img');
      var cl=$('#clabel'); if(cl)cl.textContent=color;
      track('select_color',{product:p.name,color:color});
    });
  });
  $$('[data-size]').forEach(function(b){
    b.addEventListener('click',function(){
      $$('[data-size]').forEach(function(x){x.setAttribute('aria-pressed','false')});
      b.setAttribute('aria-pressed','true'); size=b.getAttribute('data-size');
      var er=$('#serr'); if(er)er.textContent='';
      track('select_size',{product:p.name,size:size});
    });
  });
  var q=$('#qv');
  var minus=$('#qm'),plus=$('#qp');
  if(minus)minus.addEventListener('click',function(){if(qty>1){qty--;q.textContent=qty}});
  if(plus)plus.addEventListener('click',function(){if(qty<9){qty++;q.textContent=qty}});
  var add=$('#addbtn');
  if(add)add.addEventListener('click',function(){
    if(!size){
      var er=$('#serr'); if(er)er.textContent='サイズを選択してください';
      track('add_to_cart_error',{product:p.name,reason:'size_not_selected'});
      return;
    }
    addToCart(p.id,size,color,qty,'product_page');
    var ok=$('#okbox'); if(ok)ok.style.display='block';
  });
  $$('details.acc').forEach(function(d){d.addEventListener('toggle',function(){if(d.open)track('detail_open',{section:d.getAttribute('data-k')})})});
  var sg=$('#sgl'); if(sg)sg.addEventListener('click',function(){track('size_guide_click',{product:p.name})});
}

/* ---------- cart page ---------- */
function cartPage(){
  var root=$('#cartroot'); if(!root)return;
  track('view_cart',{items:totals(load()).n});
  function render(){
    var c=load(),t=totals(c);
    if(!c.length){
      root.innerHTML='<div class="empty"><h2 style="margin:0;font-size:22px">カートは空です</h2><span class="muted">気になるアイテムを探してみましょう。</span><a class="btn" href="products.html">商品一覧へ</a></div>';
      header();return;
    }
    var lines=c.map(function(l,i){
      var p=byId(l.id); if(!p)return '';
      var ci=0; p.colors.forEach(function(x,k){if(x.n===l.color)ci=k});
      return '<div class="line"><a href="product-'+p.id+'.html"><img src="assets/p-'+p.id+'-c'+(ci+1)+'.svg" alt="'+p.name+'"></a>'+
      '<div><h3><a href="product-'+p.id+'.html">'+p.name+'</a></h3><div class="meta">カラー: '+l.color+' / サイズ: '+l.size+'</div>'+
      '<button class="rm" type="button" data-rm="'+i+'">削除する</button></div>'+
      '<div class="r"><span class="qty"><button type="button" data-dec="'+i+'" aria-label="減らす">−</button><span>'+l.qty+'</span><button type="button" data-inc="'+i+'" aria-label="増やす">+</button></span>'+
      '<b>'+yen(p.price*l.qty)+'</b></div></div>';
    }).join('');
    var need=Math.max(0,11000-t.after), pct=Math.min(100,Math.round(t.after/11000*100));
    var cp=coupon();
    root.innerHTML='<div class="two" style="padding:0"><div>'+lines+
      '<div style="padding-top:24px"><a href="products.html" style="text-decoration:underline;font-size:14px" data-vwo="continue-shopping">← 買い物を続ける</a></div></div>'+
      '<aside class="sum"><b style="font-size:16px">ご注文内容</b>'+
      '<div class="r2"><span>小計</span><span>'+yen(t.sub)+'</span></div>'+
      (t.disc?'<div class="r2" style="color:#B3261E"><span>クーポン(WINTER10)</span><span>−'+yen(t.disc)+'</span></div>':'')+
      '<div class="r2"><span>送料</span><span>'+(t.ship?yen(t.ship):'無料')+'</span></div>'+
      (need>0?'<div style="font-size:12px;color:#5E5E5A">あと'+yen(need)+'で送料無料</div><div class="bar-p"><i style="width:'+pct+'%"></i></div>':'<div style="font-size:12px;color:#2F7A3A">送料無料の対象です</div>')+
      '<div class="cpn"><input id="cpin" type="text" placeholder="クーポンコード" value="'+(cp||'')+'" aria-label="クーポンコード"><button class="btn sm ghost" id="cpbtn" type="button" data-vwo="coupon-apply">適用</button></div>'+
      '<div class="msg-err" id="cperr"></div>'+
      '<div class="r2 tot"><span>合計(税込)</span><span>'+yen(t.total)+'</span></div>'+
      '<a class="btn block" id="tocheckout" data-vwo="checkout-start" href="checkout.html">レジに進む</a>'+
      '<span class="muted">本サイトはデモです。実際の決済は行われません。</span></aside></div>';
    header();
  }
  root.addEventListener('click',function(e){
    var t=e.target,c=load();
    var rm=t.closest('[data-rm]'),inc=t.closest('[data-inc]'),dec=t.closest('[data-dec]');
    if(rm){var i=+rm.getAttribute('data-rm');var p=byId(c[i].id);track('remove_from_cart',{product:p&&p.name});c.splice(i,1);save(c);render()}
    else if(inc){var j=+inc.getAttribute('data-inc');if(c[j].qty<9){c[j].qty++;save(c);render()}}
    else if(dec){var k=+dec.getAttribute('data-dec');if(c[k].qty>1){c[k].qty--;save(c);render()}}
    else if(t.closest('#cpbtn')){
      var v=($('#cpin').value||'').trim().toUpperCase();
      var ok=(v==='WINTER10');
      track('coupon_apply',{code:v,valid:ok});
      if(ok){setCoupon(v);render()}else{setCoupon('');render();var er=$('#cperr');if(er)er.textContent='このクーポンコードは無効です'}
    }
    else if(t.closest('#tocheckout')){track('checkout_click',{total:totals(c).total})}
  });
  render();
}

/* ---------- checkout ---------- */
function checkout(){
  var form=$('#cform'); if(!form)return;
  var c=load();
  if(!c.length){location.replace('cart.html');return}
  var t=totals(c);
  track('begin_checkout',{total:t.total,items:t.n});
  var sm=$('#sumlines');
  if(sm){sm.innerHTML=c.map(function(l){var p=byId(l.id);return p?'<div class="r2"><span>'+p.name+' ('+l.size+') ×'+l.qty+'</span><span>'+yen(p.price*l.qty)+'</span></div>':''}).join('')+
    '<div class="r2"><span>送料</span><span>'+(t.ship?yen(t.ship):'無料')+'</span></div>'+
    (t.disc?'<div class="r2" style="color:#B3261E"><span>クーポン</span><span>−'+yen(t.disc)+'</span></div>':'')+
    '<div class="r2 tot"><span>合計(税込)</span><span>'+yen(t.total)+'</span></div>'}
  function cardToggle(){var r=form.elements['pay'];var v=r&&r.value;var b=$('#cardbox');if(b)b.style.display=(v==='card')?'block':'none'}
  $$('input[name=pay]').forEach(function(r){r.addEventListener('change',function(){cardToggle();track('payment_selected',{method:r.value})})});
  cardToggle();
  var sb=$('#sample');
  if(sb)sb.addEventListener('click',function(){
    var d={name:'山田 太郎',email:'demo@example.com',zip:'150-0001',pref:'東京都',addr:'渋谷区神宮前1-2-3 サンプルビル101',tel:'09012345678',cnum:'4242 4242 4242 4242',cexp:'12/30',ccvc:'123'};
    Object.keys(d).forEach(function(k){var el=form.elements[k];if(el)el.value=d[k]});
    var pay=form.querySelector('input[name=pay][value=card]');if(pay){pay.checked=true;cardToggle()}
    var ag=form.elements['agree'];if(ag)ag.checked=true;
    clear();
    track('sample_fill',{});
  });
  var touched={};
  $$('#cform input[type=text],#cform input[type=email],#cform input[type=tel]').forEach(function(i){
    i.addEventListener('focus',function(){if(!touched[i.name]){touched[i.name]=1;track('checkout_field_focus',{field:i.name})}});
  });
  function bad(name,msg){var f=$('[data-f='+name+']');if(f){f.classList.add('bad');$('.e',f).textContent=msg}return name}
  function clear(){$$('.fld').forEach(function(f){f.classList.remove('bad');var e=$('.e',f);if(e)e.textContent=''})}
  form.addEventListener('submit',function(e){
    e.preventDefault(); clear();
    var errs=[],v=function(n){var el=form.elements[n];return el?(el.value||'').trim():''};
    if(!v('name'))errs.push(bad('name','お名前を入力してください'));
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('email')))errs.push(bad('email','メールアドレスの形式が正しくありません'));
    if(!/^\d{3}-?\d{4}$/.test(v('zip')))errs.push(bad('zip','郵便番号は7桁の数字で入力してください'));
    if(!v('pref'))errs.push(bad('pref','都道府県を選択してください'));
    if(!v('addr'))errs.push(bad('addr','住所を入力してください'));
    if(!/^[0-9-]{10,13}$/.test(v('tel')))errs.push(bad('tel','電話番号を入力してください'));
    if((form.elements['pay'].value||'card')==='card'){
      if(!/^\d{13,19}$/.test(v('cnum').replace(/[\s-]/g,'')))errs.push(bad('cnum','カード番号を入力してください(数字13〜19桁)'));
      if(!/^(0[1-9]|1[0-2])\/?\d{2}$/.test(v('cexp')))errs.push(bad('cexp','有効期限を「12/30」の形式で入力してください'));
      if(!/^\d{3,4}$/.test(v('ccvc')))errs.push(bad('ccvc','セキュリティコードを入力してください'));
    }
    var agree=form.elements['agree'];
    var ae=$('#aerr'); if(ae)ae.textContent='';
    if(agree&&!agree.checked){errs.push('agree');if(ae)ae.textContent='利用規約への同意が必要です'}
    if(errs.length){
      track('checkout_error',{fields:errs.join(','),count:errs.length});
      var first=$('[data-f='+errs[0]+'] input,[data-f='+errs[0]+'] select'); if(first)first.focus();
      return;
    }
    var id='TK'+Math.floor(100000+Math.random()*900000);
    var pay=(form.elements['pay'].value||'card');
    track('purchase',{order_id:id,revenue:t.total,items:t.n,payment:pay,coupon:coupon()||'none'});
    try{sessionStorage.setItem(OKEY,JSON.stringify({id:id,total:t.total,n:t.n}))}catch(x){}
    save([]);setCoupon('');
    location.href='thanks.html';
  });
}

/* ---------- thanks ---------- */
function thanks(){
  var el=$('#oid'); if(!el)return;
  var o=null; try{o=JSON.parse(sessionStorage.getItem(OKEY)||'null')}catch(e){}
  if(o){el.textContent=o.id;var tt=$('#otot');if(tt)tt.textContent=yen(o.total);track('order_complete_view',{order_id:o.id,revenue:o.total})}
  else{el.textContent='TK000000';track('order_complete_view',{order_id:'unknown'})}
  header();
}

/* ---------- lookbook ---------- */
function lookbook(){
  $$('.look a').forEach(function(a){a.addEventListener('click',function(){track('lookbook_item_click',{item:a.textContent.trim(),look:(a.closest('.look')||{}).id||''})})});
}

/* ---------- newsletter (home) ---------- */
function newsletter(){
  var b=$('#sub'); if(!b)return;
  b.addEventListener('click',function(){
    var v=($('#mail').value||'');
    var ok=/@/.test(v);
    track('newsletter_submit',{valid:ok});
    var nl=$('#nl'); if(nl)nl.innerHTML='<b style="font-size:16px">ご登録ありがとうございます(デモのため送信はされません)</b>';
  });
}

function init(){
  common();
  var pg=page();
  if(['home','list','sale'].indexOf(pg)>=0){quickAdd()}
  if(pg==='list'||pg==='sale')search();
  if(pg==='product')product();
  if(pg==='cart')cartPage();
  if(pg==='checkout')checkout();
  if(pg==='thanks')thanks();
  if(pg==='lookbook')lookbook();
  if(pg==='home')newsletter();
  if(pg==='list'||pg==='home'||pg==='sale'){track('view_'+(pg==='sale'?'sale':'product_list'))}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
