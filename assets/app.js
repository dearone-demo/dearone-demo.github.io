window.TOKI_DATA={"products": [{"id": "01", "cat": "tops", "name": "\u30aa\u30fc\u30ac\u30cb\u30c3\u30af\u30b3\u30c3\u30c8\u30f3 \u30af\u30eb\u30fc\u30cd\u30c3\u30afT\u30b7\u30e3\u30c4", "price": 4400, "sizes": ["S", "M", "L", "XL"], "colors": [{"n": "\u30db\u30ef\u30a4\u30c8", "h": "#E9E6DE"}, {"n": "\u30d6\u30e9\u30c3\u30af", "h": "#2A2A2A"}, {"n": "\u30d6\u30eb\u30fc", "h": "#8FA3B8"}]}, {"id": "02", "cat": "tops", "name": "\u30d8\u30d3\u30fc\u30a6\u30a7\u30a4\u30c8 \u30dd\u30b1\u30c3\u30c8T\u30b7\u30e3\u30c4", "price": 4160, "sizes": ["S", "M", "L", "XL"], "colors": [{"n": "\u30c1\u30e3\u30b3\u30fc\u30eb", "h": "#3A3A3C"}, {"n": "\u30db\u30ef\u30a4\u30c8", "h": "#E9E6DE"}]}, {"id": "03", "cat": "tops", "name": "\u30aa\u30c3\u30af\u30b9\u30d5\u30a9\u30fc\u30c9 \u30dc\u30bf\u30f3\u30c0\u30a6\u30f3\u30b7\u30e3\u30c4", "price": 9800, "sizes": ["S", "M", "L", "XL"], "colors": [{"n": "\u30b5\u30c3\u30af\u30b9", "h": "#9DB4CE"}, {"n": "\u30db\u30ef\u30a4\u30c8", "h": "#FFFFFF"}, {"n": "\u30cd\u30a4\u30d3\u30fc", "h": "#2E3B55"}]}, {"id": "04", "cat": "tops", "name": "\u30a6\u30fc\u30eb\u30d6\u30ec\u30f3\u30c9 \u30af\u30eb\u30fc\u30cd\u30c3\u30af\u30cb\u30c3\u30c8", "price": 13200, "sizes": ["S", "M", "L", "XL"], "colors": [{"n": "\u30d9\u30fc\u30b8\u30e5", "h": "#C9B99C"}, {"n": "\u30c1\u30e3\u30b3\u30fc\u30eb", "h": "#3A3A3C"}, {"n": "\u30ef\u30a4\u30f3", "h": "#7A3E3E"}]}, {"id": "05", "cat": "outer", "name": "\u30d9\u30eb\u30c6\u30c3\u30c9 \u30ed\u30f3\u30b0\u30b3\u30fc\u30c8", "price": 32000, "sizes": ["S", "M", "L", "XL"], "colors": [{"n": "\u30aa\u30ea\u30fc\u30d6", "h": "#4A5238"}, {"n": "\u30d6\u30e9\u30c3\u30af", "h": "#2B2B2B"}]}, {"id": "06", "cat": "bottoms", "name": "\u30c6\u30fc\u30d1\u30fc\u30c9 \u30a6\u30fc\u30eb\u30c8\u30e9\u30a6\u30b6\u30fc", "price": 8800, "sizes": ["S", "M", "L", "XL"], "colors": [{"n": "\u30cd\u30a4\u30d3\u30fc", "h": "#1F2430"}, {"n": "\u30b0\u30ec\u30fc", "h": "#6B6B66"}]}, {"id": "07", "cat": "bottoms", "name": "\u30ef\u30a4\u30c9 \u30b3\u30c3\u30c8\u30f3\u30c1\u30ce\u30d1\u30f3\u30c4", "price": 9900, "sizes": ["S", "M", "L", "XL"], "colors": [{"n": "\u30d9\u30fc\u30b8\u30e5", "h": "#CDBB98"}, {"n": "\u30aa\u30ea\u30fc\u30d6", "h": "#4A5238"}, {"n": "\u30d6\u30e9\u30c3\u30af", "h": "#2A2A2A"}]}, {"id": "08", "cat": "bags", "name": "\u30d8\u30d3\u30fc\u30ad\u30e3\u30f3\u30d0\u30b9 \u30c8\u30fc\u30c8\u30d0\u30c3\u30b0", "price": 4900, "sizes": ["F"], "colors": [{"n": "\u30a2\u30a4\u30dc\u30ea\u30fc", "h": "#E3DED2"}, {"n": "\u30d6\u30e9\u30c3\u30af", "h": "#2A2A2A"}]}]};
(function(){
'use strict';
var D=window.TOKI_DATA||{products:[]};
var PR=D.products;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function yen(v){return '\u00a5'+Number(v).toLocaleString('ja-JP')}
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
      toast('\u30ab\u30fc\u30c8\u306b\u8ffd\u52a0\u3057\u307e\u3057\u305f(\u30b5\u30a4\u30ba: '+size+') <a href="cart.html">\u30ab\u30fc\u30c8\u3092\u898b\u308b</a>');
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
  var cnt=$('#count'); if(cnt)cnt.textContent='\u300c'+q+'\u300d\u306e\u691c\u7d22\u7d50\u679c: '+hits+'\u4ef6';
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
      var er=$('#serr'); if(er)er.textContent='\u30b5\u30a4\u30ba\u3092\u9078\u629e\u3057\u3066\u304f\u3060\u3055\u3044';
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
      root.innerHTML='<div class="empty"><h2 style="margin:0;font-size:22px">\u30ab\u30fc\u30c8\u306f\u7a7a\u3067\u3059</h2><span class="muted">\u6c17\u306b\u306a\u308b\u30a2\u30a4\u30c6\u30e0\u3092\u63a2\u3057\u3066\u307f\u307e\u3057\u3087\u3046\u3002</span><a class="btn" href="products.html">\u5546\u54c1\u4e00\u89a7\u3078</a></div>';
      header();return;
    }
    var lines=c.map(function(l,i){
      var p=byId(l.id); if(!p)return '';
      var ci=0; p.colors.forEach(function(x,k){if(x.n===l.color)ci=k});
      return '<div class="line"><a href="product-'+p.id+'.html"><img src="assets/p-'+p.id+'-c'+(ci+1)+'.svg" alt="'+p.name+'"></a>'+
      '<div><h3><a href="product-'+p.id+'.html">'+p.name+'</a></h3><div class="meta">\u30ab\u30e9\u30fc: '+l.color+' / \u30b5\u30a4\u30ba: '+l.size+'</div>'+
      '<button class="rm" type="button" data-rm="'+i+'">\u524a\u9664\u3059\u308b</button></div>'+
      '<div class="r"><span class="qty"><button type="button" data-dec="'+i+'" aria-label="\u6e1b\u3089\u3059">\u2212</button><span>'+l.qty+'</span><button type="button" data-inc="'+i+'" aria-label="\u5897\u3084\u3059">+</button></span>'+
      '<b>'+yen(p.price*l.qty)+'</b></div></div>';
    }).join('');
    var need=Math.max(0,11000-t.after), pct=Math.min(100,Math.round(t.after/11000*100));
    var cp=coupon();
    root.innerHTML='<div class="two" style="padding:0"><div>'+lines+
      '<div style="padding-top:24px"><a href="products.html" style="text-decoration:underline;font-size:14px" data-vwo="continue-shopping">\u2190 \u8cb7\u3044\u7269\u3092\u7d9a\u3051\u308b</a></div></div>'+
      '<aside class="sum"><b style="font-size:16px">\u3054\u6ce8\u6587\u5185\u5bb9</b>'+
      '<div class="r2"><span>\u5c0f\u8a08</span><span>'+yen(t.sub)+'</span></div>'+
      (t.disc?'<div class="r2" style="color:#B3261E"><span>\u30af\u30fc\u30dd\u30f3(WINTER10)</span><span>\u2212'+yen(t.disc)+'</span></div>':'')+
      '<div class="r2"><span>\u9001\u6599</span><span>'+(t.ship?yen(t.ship):'\u7121\u6599')+'</span></div>'+
      (need>0?'<div style="font-size:12px;color:#5E5E5A">\u3042\u3068'+yen(need)+'\u3067\u9001\u6599\u7121\u6599</div><div class="bar-p"><i style="width:'+pct+'%"></i></div>':'<div style="font-size:12px;color:#2F7A3A">\u9001\u6599\u7121\u6599\u306e\u5bfe\u8c61\u3067\u3059</div>')+
      '<div class="cpn"><input id="cpin" type="text" placeholder="\u30af\u30fc\u30dd\u30f3\u30b3\u30fc\u30c9" value="'+(cp||'')+'" aria-label="\u30af\u30fc\u30dd\u30f3\u30b3\u30fc\u30c9"><button class="btn sm ghost" id="cpbtn" type="button" data-vwo="coupon-apply">\u9069\u7528</button></div>'+
      '<div class="msg-err" id="cperr"></div>'+
      '<div class="r2 tot"><span>\u5408\u8a08(\u7a0e\u8fbc)</span><span>'+yen(t.total)+'</span></div>'+
      '<a class="btn block" id="tocheckout" data-vwo="checkout-start" href="checkout.html">\u30ec\u30b8\u306b\u9032\u3080</a>'+
      '<span class="muted">\u672c\u30b5\u30a4\u30c8\u306f\u30c7\u30e2\u3067\u3059\u3002\u5b9f\u969b\u306e\u6c7a\u6e08\u306f\u884c\u308f\u308c\u307e\u305b\u3093\u3002</span></aside></div>';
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
      if(ok){setCoupon(v);render()}else{setCoupon('');render();var er=$('#cperr');if(er)er.textContent='\u3053\u306e\u30af\u30fc\u30dd\u30f3\u30b3\u30fc\u30c9\u306f\u7121\u52b9\u3067\u3059'}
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
  if(sm){sm.innerHTML=c.map(function(l){var p=byId(l.id);return p?'<div class="r2"><span>'+p.name+' ('+l.size+') \u00d7'+l.qty+'</span><span>'+yen(p.price*l.qty)+'</span></div>':''}).join('')+
    '<div class="r2"><span>\u9001\u6599</span><span>'+(t.ship?yen(t.ship):'\u7121\u6599')+'</span></div>'+
    (t.disc?'<div class="r2" style="color:#B3261E"><span>\u30af\u30fc\u30dd\u30f3</span><span>\u2212'+yen(t.disc)+'</span></div>':'')+
    '<div class="r2 tot"><span>\u5408\u8a08(\u7a0e\u8fbc)</span><span>'+yen(t.total)+'</span></div>'}
  function cardToggle(){var r=form.elements['pay'];var v=r&&r.value;var b=$('#cardbox');if(b)b.style.display=(v==='card')?'block':'none'}
  $$('input[name=pay]').forEach(function(r){r.addEventListener('change',function(){cardToggle();track('payment_selected',{method:r.value})})});
  cardToggle();
  var sb=$('#sample');
  if(sb)sb.addEventListener('click',function(){
    var d={name:'\u5c71\u7530 \u592a\u90ce',email:'demo@example.com',zip:'150-0001',pref:'\u6771\u4eac\u90fd',addr:'\u6e0b\u8c37\u533a\u795e\u5bae\u524d1-2-3 \u30b5\u30f3\u30d7\u30eb\u30d3\u30eb101',tel:'09012345678',cnum:'4242 4242 4242 4242',cexp:'12/30',ccvc:'123'};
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
    if(!v('name'))errs.push(bad('name','\u304a\u540d\u524d\u3092\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044'));
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('email')))errs.push(bad('email','\u30e1\u30fc\u30eb\u30a2\u30c9\u30ec\u30b9\u306e\u5f62\u5f0f\u304c\u6b63\u3057\u304f\u3042\u308a\u307e\u305b\u3093'));
    if(!/^\d{3}-?\d{4}$/.test(v('zip')))errs.push(bad('zip','\u90f5\u4fbf\u756a\u53f7\u306f7\u6841\u306e\u6570\u5b57\u3067\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044'));
    if(!v('pref'))errs.push(bad('pref','\u90fd\u9053\u5e9c\u770c\u3092\u9078\u629e\u3057\u3066\u304f\u3060\u3055\u3044'));
    if(!v('addr'))errs.push(bad('addr','\u4f4f\u6240\u3092\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044'));
    if(!/^[0-9-]{10,13}$/.test(v('tel')))errs.push(bad('tel','\u96fb\u8a71\u756a\u53f7\u3092\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044'));
    if((form.elements['pay'].value||'card')==='card'){
      if(!/^\d{13,19}$/.test(v('cnum').replace(/[\s-]/g,'')))errs.push(bad('cnum','\u30ab\u30fc\u30c9\u756a\u53f7\u3092\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044(\u6570\u5b5713\u301c19\u6841)'));
      if(!/^(0[1-9]|1[0-2])\/?\d{2}$/.test(v('cexp')))errs.push(bad('cexp','\u6709\u52b9\u671f\u9650\u3092\u300c12/30\u300d\u306e\u5f62\u5f0f\u3067\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044'));
      if(!/^\d{3,4}$/.test(v('ccvc')))errs.push(bad('ccvc','\u30bb\u30ad\u30e5\u30ea\u30c6\u30a3\u30b3\u30fc\u30c9\u3092\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044'));
    }
    var agree=form.elements['agree'];
    var ae=$('#aerr'); if(ae)ae.textContent='';
    if(agree&&!agree.checked){errs.push('agree');if(ae)ae.textContent='\u5229\u7528\u898f\u7d04\u3078\u306e\u540c\u610f\u304c\u5fc5\u8981\u3067\u3059'}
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
    var nl=$('#nl'); if(nl)nl.innerHTML='<b style="font-size:16px">\u3054\u767b\u9332\u3042\u308a\u304c\u3068\u3046\u3054\u3056\u3044\u307e\u3059(\u30c7\u30e2\u306e\u305f\u3081\u9001\u4fe1\u306f\u3055\u308c\u307e\u305b\u3093)</b>';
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
