

/* ===== EDIT THESE ===== */

const AGENCY="Revola Media";          // agency name, shown in the header, footer and tab title

const EMAIL="arp.digitalmarketer01@gmail.com";

const WA="919110802339"; // WhatsApp number with country code, digits only.

const LINKEDIN="";  // full LinkedIn URL. Link stays hidden until set.

/* ===================== */

const IMG={"salesMonth":"assets/53b51cb3bc1fd0c3d9b3.jpg","salesWeek":"assets/ecbfd0b7d7987f15c4aa.jpg","salesRolling":"assets/f296e26a511e198de0ba.jpg","socialMonth":"assets/5b02ba6e4863c8be51b8.jpg","socialMonthDetail":"assets/4517f662073512805d33.jpg","socialWeek":"assets/3493017310f287bb6918.jpg","jewelHoops":"assets/c0a4d54fd3f06c1221d1.webp","jewelModel":"assets/075dcd805b0b76b59ee9.webp","jewelBangles":"assets/0d351ba75398468a6da0.webp","aug24":"assets/087a4d0a1fa270207f35.webp","sep24":"assets/21a84bd203e25b24f151.webp","oct24":"assets/7c26a0afc8493f6f8250.webp","nov24":"assets/0f27a6422e61a86534f2.webp","dec24":"assets/9dcb37c3778901cd740b.webp","jan25":"assets/8385b0dd9ca548456f0c.webp","feb25":"assets/cc989588fb16e39cfe0f.webp","mar25":"assets/0d65ce196de3ea7027ed.webp","apr25":"assets/129d115d1c87e83c6015.webp","jun24":"assets/2e0f7ae1898035fd3a5a.webp","jul24":"assets/6d03682d95bf70a1ded4.webp","ads25":"assets/597366f726679f7a0721.webp","hc1":"assets/d2b507e9e2742019304e.webp","hc2":"assets/a7e77a7f7f61ae558d9f.webp","hc3":"assets/13efd3bbeaeebb832b14.webp","kw1":"assets/04906f785f825e4c70bd.webp","jw1":"assets/4c17f6f84ae8f2e07223.webp","hc4":"assets/0f94801f65261247884f.webp","kw0":"assets/1c22478f1e6569fc26ba.webp","lg1":"assets/083b9ff753338e568173.webp","lg2":"assets/f14f5668327f8c5e7d94.webp","lg3":"assets/5dc027e4d8a5a87998bc.webp","lg4":"assets/06d88def8fa69f27d3d5.webp"};

const D=[

 {k:'jun24',m:'Jun',full:'June 2024',cmp:'May 2–31, 2024',s:237828.01,sp:95,o:162,op:60},

 {k:'jul24',m:'Jul',full:'July 2024',cmp:'May 31–Jun 30, 2024',s:443550.30,sp:83,o:446,op:167},

 {k:'aug24',m:'Aug',full:'August 2024',cmp:'Jul 1–31, 2024',s:3682692,sp:730,o:3650,op:718},

 {k:'sep24',m:'Sep',full:'September 2024',cmp:'Aug 2–31, 2024',s:3141940.30,sp:-15,o:2951,op:-19},

 {k:'oct24',m:'Oct',full:'October 2024',cmp:'Aug 31–Sep 30, 2024',s:5349696.36,sp:67,o:5305,op:77},

 {k:'nov24',m:'Nov',full:'November 2024',cmp:'Oct 2–31, 2024',s:10974064.49,sp:109,o:11321,op:118},

 {k:'dec24',m:'Dec',full:'December 2024',cmp:'Oct 31–Nov 30, 2024',s:20613000.18,sp:84,o:19500,op:70},

 {k:'jan25',m:'Jan',full:'January 2025',cmp:'Dec 1–31, 2024',s:37190270.83,sp:80,o:33510,op:72},

 {k:'feb25',m:'Feb',full:'February 2025',cmp:'Jan 4–31, 2025',s:44315502.95,sp:32,o:42140,op:42},

 {k:'mar25',m:'Mar',full:'March 2025',cmp:'Jan 29–Feb 28, 2025',s:70496364,sp:48,o:75617,op:68},

 {k:'apr25',m:'Apr',full:'April 2025',cmp:'Mar 2–31, 2025',s:86704877.08,sp:27,o:67490,op:-8}

];

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;

$$('[data-agency]').forEach(e=>e.textContent=AGENCY);document.title=AGENCY+' | Performance Marketing Agency';

/* counters + reveal */

function count(el){const n=+el.dataset.n,d=+el.dataset.d||0,p=el.dataset.p||'',s=el.dataset.s||'';if(rm)return;const t0=performance.now();

  (function f(t){const k=Math.min((t-t0)/1400,1),v=n*(1-Math.pow(1-k,3));el.textContent=p+v.toFixed(d)+s;if(k<1)requestAnimationFrame(f)})(t0)}

const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');if(e.target.dataset.n)count(e.target);io.unobserve(e.target)}),{threshold:.12});

$$('.rv,[data-n]').forEach(el=>io.observe(el));

/* menu */

const mb=$('#mb'),menu=$('#menu');

const setMenu=o=>{menu.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'✕ Close':'☰ Menu'};

mb.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));

const menuHeader = mb.closest('header');

document.addEventListener('pointerdown', event => {

  if (menu.classList.contains('open') && !menuHeader.contains(event.target)) setMenu(false);

});

menuHeader.addEventListener('focusout', event => {

  if (menu.classList.contains('open') && event.relatedTarget && !menuHeader.contains(event.relatedTarget)) setMenu(false);

});

matchMedia('(min-width:960px)').addEventListener('change', () => setMenu(false));

addEventListener('keydown', event => {

  if (event.key !== 'Escape') return;

  if (menu.classList.contains('open')) { setMenu(false); mb.focus(); }

  if ($('#lb').open) $('#lb').close();

});

/* reliable in-page navigation */

function go(id,push){const t=document.getElementById(id);if(!t)return;

  $$('.rv').forEach(e=>{if(t.contains(e)||e.contains(t)||(e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING))e.classList.add('in')});

  requestAnimationFrame(()=>{scrollTo({top:Math.max(0,t.getBoundingClientRect().top+scrollY-55),behavior:rm?'auto':'smooth'});if(push)history.replaceState(null,'','#'+id)})}

document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href').slice(1);if(!id||!document.getElementById(id))return;e.preventDefault();setMenu(false);go(id,true)});

addEventListener('load',()=>{if(location.hash)go(location.hash.slice(1),false)});

/* prefill form from CTAs */



/* skincare chart + report viewer */

let mode='s',sel=6;

const M=v=>v>=1e7?'₹'+(v/1e6).toFixed(1)+'M':v>=1e6?'₹'+(v/1e6).toFixed(2)+'M':'₹'+Math.round(v/1e3)+'K';

const N=v=>Math.round(v).toLocaleString('en-US');

const dl=p=>`<em class="${p<0?'dn':'up'}">${p<0?'▼':'▲'} ${Math.abs(p)}%</em>`;

$('#cb').innerHTML=D.map((d,i)=>`<button class="cb" data-i="${i}"><span class="val"></span><span class="bw"><i></i></span><span class="mo">${d.m}</span></button>`).join('');

function upd(){const key=mode,max=Math.max(...D.map(d=>d[key]));$('#ct').textContent=key==='s'?'Monthly total sales':'Monthly orders';

  $$('.cb').forEach((b,i)=>{const d=D[i];b.classList.toggle('on',i===sel);b.setAttribute('aria-pressed',i===sel);b.querySelector('.val').textContent=key==='s'?M(d.s):N(d.o);

    b.querySelector('i').style.setProperty('--h',Math.max(d[key]/max*100,2.5)+'%');b.setAttribute('aria-label',d.full+': '+(key==='s'?M(d.s)+' total sales':N(d.o)+' orders'))});

  const d=D[sel];$('#rm').textContent=d.full;$('#rc').textContent='Compared by Shopify with '+d.cmp;

  $('#rk').innerHTML=[['Total sales',M(d.s),d.sp],['Orders',N(d.o),d.op]].map(([l,v,p])=>`<div class="kc"><span>${l}</span><b>${v}</b>${dl(p)}</div>`).join('');

  const im=$('#rimg');im.src=IMG[d.k];im.alt='Shopify report for '+d.full+', highlighting total sales and orders';

  $('#pv').disabled=sel===0;$('#nx').disabled=sel===D.length-1;$('#pv').textContent=sel?'← '+D[sel-1].m:'← Prev';$('#nx').textContent=sel<D.length-1?D[sel+1].m+' →':'Next →'}

$('#cb').addEventListener('click',e=>{const b=e.target.closest('.cb');if(b){sel=+b.dataset.i;upd()}});

$$('.seg button').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.m;$$('.seg button').forEach(x=>x.classList.toggle('on',x===b));upd()}));

$('#pv').addEventListener('click',()=>{if(sel>0){sel--;upd()}});$('#nx').addEventListener('click',()=>{if(sel<D.length-1){sel++;upd()}});

const ADS={src:IMG.ads25,cap:'Meta Ads Manager · Aug 1–29, 2025: ₹12.7L spend, ₹35.3L purchase value, 2.78x average ROAS'};

const SK=D.map(d=>({src:IMG[d.k],cap:d.full+' · Shopify report, total sales '+M(d.s)})).concat([ADS]);

$('#gals').innerHTML=[['June – December 2024',0,7],['January – April 2025',7,11]].map(([t,a,b])=>`<h5 class="gg">${t}<small>${b-a} reports</small></h5><div class="gal">`+D.slice(a,b).map((d,i)=>`<button data-i="${a+i}"><img src="${IMG[d.k]}" alt="Shopify report for ${d.full}" loading="lazy"><span>${d.full} · ${M(d.s)}</span></button>`).join('')+'</div>').join('')+`<h5 class="gg">Ad results · Meta Ads Manager<small>1 report</small></h5><div class="gal"><button data-i="${D.length}"><img src="${ADS.src}" alt="${ADS.cap}" loading="lazy"><span>${ADS.cap}</span></button></div>`;

/* lightbox with previous / next */

let LB={l:[],i:0};

function lbShow(){setZoom(false);const x=LB.l[LB.i];$('#lbi').src=x.src;$('#lbi').alt=x.cap;$('#lbc').textContent=x.cap+' ('+(LB.i+1)+' of '+LB.l.length+')';$('#lbp').hidden=$('#lbn').hidden=LB.l.length<2;$('#lbp').disabled=LB.i===0;$('#lbn').disabled=LB.i===LB.l.length-1}

function lbOpen(l,i){LB={l,i};lbShow();$('#lb').showModal();$('#lbx').focus()}

function setZoom(on){$('#lb').classList.toggle('zoomed',on);$('#lbzoom').textContent=on?'Fit image':'Zoom in';$('#lbzoom').setAttribute('aria-pressed',String(on));$('#lb .st').scrollTo(0,0)}

$('#lbzoom').onclick=()=>setZoom(!$('#lb').classList.contains('zoomed'));

$('#lb').addEventListener('click',e=>{const id=e.target.id;if(id==='lbp'){if(LB.i>0){LB.i--;lbShow()}}else if(id==='lbn'){if(LB.i<LB.l.length-1){LB.i++;lbShow()}}else if(id==='lbx'||e.target===$('#lb')) $('#lb').close()});

addEventListener('keydown',e=>{if(!$('#lb').open)return;if(e.key==='ArrowLeft'&&LB.i>0){LB.i--;lbShow()}if(e.key==='ArrowRight'&&LB.i<LB.l.length-1){LB.i++;lbShow()}});

const sw=$('#sw'),open=()=>lbOpen(SK,sel);

sw.addEventListener('click',open);sw.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});

/* brands: add a new brand by adding an object here (shots use keys from the IMG map) */

const GP={petFoodSales:'Website purchases · Meta Ads Manager',petFoodSocial:'Instagram follows and engagement · Meta Ads Manager',store:'Store results · Shopify',ads:'Ad results · Meta Ads Manager',leads:'Lead campaigns · Meta Ads Manager',mix:'Messages and reach · Meta Ads Manager'};

const BR=[{

  "id": "pet-food",

  "name": "Pet food",

  "sub": "E-commerce & awareness",

  "cat": "ecom aware",

  "tag": "Pet food · India launch · November 2026",

  "title": "355 website purchases during a pet food brand’s India launch",

  "intro": "From 1–21 November 2026, Meta attributed 355 website purchases to ads for a Japanese pet food brand launching in India. Its campaigns also recorded 117 new Instagram follows.",

  "kpi": [

    [

      "355",

      "Website purchases · 1–21 Nov"

    ],

    [

      "63.82x",

      "Meta purchase ROAS · 1–21 Nov"

    ],

    [

      "117",

      "New Instagram follows · 1–21 Nov"

    ]

  ],

  "summary": [

    {

      "title": "Website sales campaign",

      "columns": [

        "Metric",

        "1–21 Nov 2026"

      ],

      "rows": [

        [

          "Website purchases",

          "355"

        ],

        [

          "Purchase conversion value",

          "₹7,38,703.00"

        ],

        [

          "Ad spend",

          "₹11,575.09"

        ],

        [

          "Cost per purchase",

          "₹32.61"

        ],

        [

          "Average purchase value",

          "₹2,080.85"

        ],

        [

          "Purchase ROAS",

          "63.82x"

        ],

        [

          "CTR (all)",

          "1.28%"

        ]

      ],

      "note": "Month to date. Purchase value and return on ad spend use Meta’s attribution. The two weekly sales screenshots below cover overlapping dates."

    },

    {

      "title": "Instagram follows and campaign engagement",

      "columns": [

        "Metric",

        "1–21 Nov",

        "15–21 Nov"

      ],

      "rows": [

        [

          "New Instagram follows",

          "117",

          "89"

        ],

        [

          "Instagram profile visits",

          "Not reported",

          "Not reported"

        ],

        [

          "Views",

          "4,170,021",

          "1,323,015"

        ],

        [

          "Post engagements",

          "365,343",

          "104,529"

        ],

        [

          "Post saves",

          "152",

          "40"

        ],

        [

          "Post reactions",

          "28,463",

          "4,636"

        ],

        [

          "Facebook likes",

          "25",

          "7"

        ]

      ],

      "note": "The 89 weekly follows are included in the 117 month-to-date follows. Views and post interactions are campaign totals across the placements in the report."

    }

  ],

  "go": [

    "petFoodSales",

    "petFoodSocial"

  ],

  "shots": [

    {

      "k": "salesMonth",

      "g": "petFoodSales",

      "cap": "1–21 Nov · 355 website purchases. Meta attributed ₹7,38,703 in purchase value to ₹11,575.09 in spend."

    },

    {

      "k": "salesWeek",

      "g": "petFoodSales",

      "cap": "8–14 Nov · 186 website purchases at ₹29.78 each. Purchase value was ₹4,24,979 on ₹5,539.92 in spend, with 76.71x ROAS."

    },

    {

      "k": "salesRolling",

      "g": "petFoodSales",

      "cap": "10–16 Nov · 180 website purchases at ₹31.27 each. Purchase value was ₹3,78,882 on ₹5,629.07 in spend, with 67.31x ROAS."

    },

    {

      "k": "socialMonth",

      "g": "petFoodSocial",

      "cap": "1–21 Nov · 117 Instagram follows, 365,343 post engagements, 152 saves and 28,463 reactions."

    },

    {

      "k": "socialMonthDetail",

      "g": "petFoodSocial",

      "cap": "1–21 Nov · Alternate view of the same totals for Instagram follows, views and post engagements."

    },

    {

      "k": "socialWeek",

      "g": "petFoodSocial",

      "cap": "15–21 Nov · 89 Instagram follows, 104,529 post engagements, 40 saves and 4,636 reactions."

    }

  ],

  "src": "Meta Ads Manager, November 2026"

},

 {id:'skin',name:'Skincare',sub:'E-commerce',cat:'ecom',n:D.length+1},

 {id:'home',name:'Home care',sub:'E-commerce',cat:'ecom',tag:'Home care · Meta Ads',title:'Scaling a stain-protection brand in a crowded niche',

  kpi:[['4x','ROAS on Meta'],['480','Website purchases · 1–27 Jul'],['+500%','Net sales · 1–29 Jul vs 1–29 Jun']],

  ch:'Low brand awareness, a product that needs visual education, and a niche in a crowded market.',

  did:'Educational videos and before-and-after creatives (Reels, testimonials, explainers), then structured creative testing across creative formats. Shopify recorded ₹3.32M in total sales for 1–29 July 2025.',

  src:'Shopify and Meta Ads Manager, July 2025',

  shots:[{k:'hc1',g:'store',cap:'Shopify · 1–29 July 2025 total sales ₹3.32M (+500% vs 1–29 June)'},{k:'hc3',g:'store',cap:'Shopify · total sales breakdown, net sales ₹3.25M (+500%)'},{k:'hc4',g:'ads',cap:'Meta Ads Manager · 480 website purchases on ₹140,911 spend (Jul 1–27)'},{k:'hc2',g:'ads',cap:'Meta Ads Manager · ₹1.85M purchase value at 4.03x average ROAS'}]},

 {id:'kids',name:'Kidswear',sub:'E-commerce',cat:'ecom',tag:'Kidswear · Meta Ads',title:'874 kidswear orders from September through December',

  kpi:[['₹17.68L','Shopify sales · Sep–Dec 2024'],['874','Store orders · Sep–Dec 2024'],['8.46x','Meta purchase ROAS · 24 Dec 2024']],

  ch:'Finding high-converting catalogues, holding ROAS while keeping sales consistent, and structuring campaigns for performance.',

  did:'Moved from CBO to ABO for budget control, doubled down on winning catalogues and creatives, and built ad sets to land a purchase daily. On 24 December 2024 the highest ad-set purchase ROAS was 12.73x, on one purchase.',

  src:'Shopify (Sep 1 to Dec 31, 2024) and Meta Ads Manager (Dec 24, 2024)',

  shots:[{k:'kw1',g:'store',cap:'Shopify · Sep 1–Dec 31, 2024: total sales ₹1.77M (+718%), 874 orders (+605%)'},{k:'kw0',g:'ads',cap:'Meta Ads Manager · ad sets on Dec 24, 2024: top ad set 12.73x ROAS, 8.46x average'}]},

 {id:'jewel',name:'Jewellery',sub:'E-commerce',cat:'ecom',tag:'Jewellery · Meta Ads',title:'Doubling December sales for a sustainable jewellery brand',

  kpi:[['₹1.82M','December sales'],['+103%','vs November'],['4.11x','ROAS']],

  ch:'Scale holiday sales in a fiercely competitive market while protecting profitability and brand identity.',

  did:'Validated a hero product, scaled with Cost Caps and Advantage+ Shopping, ran A/B creative tests, widened audiences and extended the winning product line.',

  src:'Shopify, December 2024',

  shots:[{k:'jw1',g:'store',cap:'Shopify · December 2024 total sales ₹1.82M (+103% vs November)'}]},

 {id:'lead',name:'Online courses',sub:'Lead generation',cat:'leads',tag:'Online courses · Lead generation · Meta Ads',title:'377 form leads in October at ₹18.75 per lead',go:['leads','mix'],

  kpi:[['377','Leads in October'],['₹18.75','Cost per lead, October'],['₹13.06','Lowest cost per lead, last 30 days']],

  src:'Meta Ads Manager, October to November 2026',

  shots:[{g:'spot',k:'lg3',tag:'Testing phase',title:'Instagram profile visits cost ₹0.22 each',

    text:'During the testing phase we cut what cost too much and kept what worked. Meta’s own benchmark now shows this campaign’s cost per result below the typical range for similar businesses.',

    pts:['Instagram profile visit cost: ₹0.22, flagged “Below typical cost” (typical range ₹0.64 to ₹2.70)','CPC (all) and CPC (link click): below peers. CTR (all): above peers','Lead campaigns: one campaign’s cost per lead fell 30%, to ₹14.00 (see the 30-day report)'],

    cap:'Meta Ads Manager · benchmark view: cost per result ₹0.22, below typical cost'},

   {k:'lg1',g:'leads',cap:'Meta Ads Manager · Last 30 days (Oct 18–Nov 16, 2026): lead-form results from ₹13.06 per lead, ₹14,611.89 spent'},

   {k:'lg2',g:'leads',cap:'Meta Ads Manager · October 2026: 377 leads at ₹18.75 per lead on ₹7,068.69'},

   {k:'lg4',g:'mix',cap:'Meta Ads Manager · Last 30 days: messaging conversations at ₹13.94 and ₹15.76, reach at ₹2.51 and ₹2.56 per 1,000 people (below peers)'}]}

];

function orderStudies(items, ids) {

  const position = id => ids.includes(id) ? ids.indexOf(id) : ids.length;

  items.sort((a,b)=>position(a.id)-position(b.id));

}

orderStudies(BR,['skin','kids','lead','home','jewel','pet-food']);

BR.forEach(b=>{if(b.shots){b.spot=b.shots.find(x=>x.g==='spot');b.groups=(b.go||['store','ads']).map(g=>({g,l:b.shots.filter(x=>x.g===g)})).filter(x=>x.l.length);b.flat=(b.spot?[b.spot]:[]).concat(b.groups.flatMap(x=>x.l));b.n=b.flat.length}});

const pl=n=>n+(n>1?' reports':' report');

$('#tiles').innerHTML=BR.map(b=>`<button class="pl2" data-b="${b.id}" data-cat="${b.cat}" aria-controls="detail" aria-expanded="false"><span class="pt"><b>${b.name}</b><small>${b.sub} · ${pl(b.n)}</small></span><span class="ar" aria-hidden="true"></span></button>`).join('');

function performanceTable(report) {

  const headers = report.columns.map(label => `<th scope="col">${label}</th>`).join('');

  const rows = report.rows.map(([metric, ...values]) =>

    `<tr><th scope="row">${metric}</th>${values.map(value => `<td>${value}</td>`).join('')}</tr>`

  ).join('');

  return `<div class="performance-table"><table><caption>${report.title}</caption><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table><p class="cap">${report.note}</p></div>`;

}

$('#bpx').innerHTML=BR.filter(b=>b.id!=='skin').map(b=>{let i=b.spot?1:0;return `<article class="card feat" data-brand="${b.id}" hidden><span class="tag">${b.tag}</span><h3>${b.title}</h3>${b.intro?`<p>${b.intro}</p>`:''}<div class="kp">${b.kpi.map(([v,l])=>`<div><b class="gt">${v}</b><span>${l}</span></div>`).join('')}</div>${b.summary?`<div class="performance-tables">${b.summary.map(performanceTable).join('')}</div>`:''}${b.ch?`<div class="nar"><div><h4>Challenge</h4><p>${b.ch}</p></div><div><h4>What we did</h4><p>${b.did}</p></div></div>`:''}${b.spot?`<div class="spot"><div class="spt"><span class="tag">${b.spot.tag}</span><h4>${b.spot.title}</h4><p>${b.spot.text}</p><ul>${b.spot.pts.map(p=>`<li>${p}</li>`).join('')}</ul></div><button class="sps" data-b="${b.id}" data-i="0"><img src="${IMG[b.spot.k]}" alt="${b.spot.cap}" loading="lazy"></button></div>`:''}<h4 class="gh">Reports from the account</h4>${b.groups.map(x=>`<h5 class="gg">${GP[x.g]}<small>${pl(x.l.length)}</small></h5><div class="gal">${x.l.map(z=>`<button data-b="${b.id}" data-i="${i++}"><img src="${IMG[z.k]}" alt="${z.cap}" loading="lazy"><span>${z.cap}</span></button>`).join('')}</div>`).join('')}<p class="cap">Source: ${b.src}. Tap a report to enlarge.</p><a class="btn pr result-cta" href="#contact" data-i="Free Account Audit">Request a free audit</a></article>`}).join('');

document.addEventListener('click',e=>{const g=e.target.closest('.gal button,.sps');if(!g)return;

  if(g.closest('#skin'))lbOpen(SK,+g.dataset.i);else{const b=BR.find(x=>x.id===g.dataset.b);lbOpen(b.flat.map(x=>({src:IMG[x.k],cap:x.cap})),+g.dataset.i)}});

/* goal filter + tap-to-open brand results */

const EM={leads:['Lead generation results are on the way','We run lead-generation campaigns too. Request an audit and we will share relevant examples.'],aware:['Awareness results are on the way','We run awareness and Instagram visit campaigns too. Request an audit and we will share relevant examples.']};

const animIn=el=>{el.classList.remove('in');requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('in')))};

let cur=null;

function closeDetail(){cur=null;$('#detail').hidden=true;$$('[data-brand]').forEach(x=>x.hidden=true);$$('#tiles .pl2').forEach(t=>{t.classList.remove('on');t.setAttribute('aria-expanded','false')})}

// Insert the full-width detail panel immediately after the selected grid row.

function positionPanel(grid, panel, active) {

  const tiles = Array.from(grid.children).filter(el => el.matches('button.pl2') && !el.hidden);

  if (!active || !tiles.includes(active)) return;

  const columns = Math.max(1, getComputedStyle(grid).gridTemplateColumns.trim().split(/\s+/).length);

  const rowEnd = Math.min(tiles.length, (Math.floor(tiles.indexOf(active) / columns) + 1) * columns);

  const last = tiles[rowEnd - 1];

  if (last.nextElementSibling !== panel) last.after(panel);

}

function browsePanel(grid, panel, active, label, choose, close) {

  positionPanel(grid, panel, active);

  let bar = panel.querySelector(':scope > .browse-bar');

  if (!bar) {

    bar = document.createElement('div');

    bar.className = 'browse-bar';

    bar.innerHTML = '<label></label><button type="button" class="browse-close">Close</button>';

    panel.prepend(bar);

  }

  const field = bar.querySelector('label');

  field.textContent = label;

  const select = document.createElement('select');

  const tiles = Array.from(grid.children).filter(el => el.matches('button.pl2') && !el.hidden);

  tiles.forEach(tile => select.add(new Option(tile.querySelector('b').textContent, tile.dataset.b || tile.dataset.c, false, tile === active)));

  field.append(select);

  select.onchange = () => {

    const pinned = panel.getBoundingClientRect().top < 56;

    choose(select.value);

    if (pinned) panel.scrollIntoView({block:'start',behavior:'instant'});

    panel.querySelector('.browse-bar select').focus({preventScroll:true});

  };

  bar.querySelector('button').onclick = () => {

    close();

    active.focus({preventScroll:true});

    const rect=active.getBoundingClientRect();

    if (rect.top < 56 || rect.bottom > innerHeight) active.scrollIntoView({block:'center',behavior:'instant'});

  };

}

function openBrand(id) {

  const panel=$('#detail'), grid=$('#tiles'), active=grid.querySelector('button[data-b="'+id+'"]');

  cur=id;

  $$('[data-brand]').forEach(el => el.hidden=el.dataset.brand!==id);

  grid.querySelectorAll(':scope > button').forEach(t => {t.classList.toggle('on',t===active);t.setAttribute('aria-expanded',String(t===active))});

  panel.hidden=false;

  browsePanel(grid,panel,active,'View result',openBrand,closeDetail);

  if(id==='skin') animIn($('#skin'));

}



$('#tiles').addEventListener('click',e=>{const t=e.target.closest('.pl2');if(!t)return;t.dataset.b===cur?closeDetail():openBrand(t.dataset.b)});

function setGoal(c){$$('.tab').forEach(x=>x.classList.toggle('on',x.dataset.c===c));

  const vis=$$('#tiles .pl2').filter(p=>{const ok=c==='all'||p.dataset.cat.split(' ').includes(c);p.hidden=!ok;return ok});const e=$('#empty');

  if(!vis.length){closeDetail();$('#tiles').hidden=true;$('#hint').hidden=true;e.hidden=false;$('#et').textContent=EM[c][0];$('#ep').textContent=EM[c][1]}

  else{e.hidden=true;$('#tiles').hidden=false;$('#hint').hidden=false;if(cur){if(vis.some(p=>p.dataset.b===cur))openBrand(cur);else closeDetail()}}}

$$('.tab').forEach(t=>t.addEventListener('click',()=>setGoal(t.dataset.c)));

$$('[data-tab]').forEach(a=>a.addEventListener('click',()=>setGoal(a.dataset.tab)));

closeDetail();

upd();

/* case studies: add a new case by adding an object to CS */

const CS=[{

 id:'nutri',pill:'Natural nutrition',tag:'Natural nutrition · D2C brand',

 title:'Scaling a natural nutrition D2C brand',sub:'Creative testing, bundles, demographic scaling and disciplined spend.',

 chips:['Paid acquisition','Creative strategy','CRO','Retention','Revenue growth'],

 kpi:[['2.64x','Peak ROAS','28 Apr–07 May'],['₹3.02L','Peak revenue','08–21 May'],['₹623','Peak AOV','08–14 Aug'],['₹6.35L','May gross sales','+69% vs April']],

 rt:'ROAS by period',roas:[['Feb',0.97],['Mar 1',1.49],['Mar 2',2.05],['Apr–May',2.64],['May',2.29],['Jun',1.86],['Jul 1',1.50],['Jul 2',1.42]],rcap:'Peak 2.64x, 28 Apr–07 May.',

 

 ins:[['◆','Bundles lifted order value','Bundle and combination offers raised revenue per customer. Peak AOV reached ₹623.'],['◎','Reaching more buyers in responsive groups','Demographic analysis found the strongest age and gender groups, and budget followed them.'],['✦','Creative that fits the market','We tested Hindi-language ads and ads that highlighted ingredients.'],['↯','Spend with discipline','Spend was throttled at times to fix funnel leakage while protecting demand.']],

 fun:{h:'How the funnel worked',st:[['TOF','Reach new customers'],['MOF','Build consideration'],['BOF','Capture intent'],['Retention','Increase customer value']],loop:['Creative','Click','LPV','ATC','Checkout','Purchase','Repeat']},

 close:['Acquisition → Creative → CRO → Retention → Revenue','A repeatable growth system built around measurable decisions, not isolated campaign wins.'],

 more:[['The challenge','ol',['Scale paid acquisition while maintaining purchase efficiency','Identify creative patterns that could be repeated, localised and scaled','Reduce leakage between click, landing page, cart and purchase','Use product economics such as AOV and CPP to guide decisions','Build a repeatable testing rhythm instead of relying on isolated winners']],

  ['Strategy','pil',[['Acquisition',['Broad acquisition plus retargeting and lookalike audience layers','Bundle and combination positioning used to lift AOV and revenue per customer']],['Creative',['Demographic analysis identified stronger age and gender cohorts for scaling','Hindi and ingredient-led creative variants expanded creative-market fit']],['Funnel and channels',['Amazon Ads added as an additional revenue channel']],['Retention and scale',['Spend was deliberately throttled at times to fix leakage while protecting demand']]]],

  ['Creative angles','crt',['Everyday wellness hero offer','Ingredient-led Hindi Reels','Bone-strength and wellness bundles','Problem–solution creative angles','Morning-routine transformation messaging']],

  ['Optimisation','bl',['Refresh creative before fatigue becomes a revenue problem','Shift spend toward high-efficiency products, audiences and formats','Test offer × creative × audience combinations rather than creative alone','Use AOV and CPP to judge whether scaling is economically healthy','Pause weak variants quickly and recycle the winning concept into new executions']],

  ['','rl',[['Decision rule','Scale winners','Keep evidence visible'],['Testing rule','Isolate variables','Creative, audience, offer'],['Business rule','Revenue first','ROAS + AOV + volume']]],

  ['What we did','dg',[['Paid media','Plan, launch, monitor and optimise Meta and Google acquisition'],['Creative strategy','Turn performance signals into creative briefs, hooks, offers and iterations'],['CRO','Identify post-click leakage and prioritise website and funnel improvements'],['Retention','Use WhatsApp, cross-sell and repeat-customer opportunities where applicable'],['Reporting','Translate raw performance into clear business decisions'],['Growth','Align media, creative, product economics and revenue goals']]],

  ['Impact','bl',['May gross sales reached ₹6.35L, up 69% from April','The growth system expanded beyond Meta with Google, Amazon and demographic-led optimisation']]]

},{

 id:'home',pill:'Home care',tag:'Home care · D2C brand',

 title:'Scaling a waterproofing brand with Meta Ads',sub:'Video education, before-and-after proof and creative testing.',

 chips:['Meta Ads','Creative testing','Reels','Testimonials','Explainers'],

 kpi:[['4x','ROAS on Meta','4.03 average'],['480','Website purchases','Meta · 1–27 Jul'],['+500%','Net sales','1–29 Jul vs 1–29 Jun 2025'],['₹3.32M','Total sales','1–29 Jul 2025']],

 rt:'ROAS by campaign',roas:[['C1',5.07],['C2',2.02],['C3',6.22],['C4',7.05],['C5',2.83],['C6',3.25],['C7',2.82]],rcap:'Average 4.03x across ₹4.59L of Meta spend. Best campaign 7.05x.',

 hb:{t:'Meta spend vs purchase value',rows:[['Ad spend',4.59,'₹4.59L'],['Purchase value',18.48,'₹18.5L']],n:'₹4.59L of spend returned ₹18.5L in purchase value.'},

 hb2:{t:'Shopify growth, 1–29 July vs 1–29 June 2025',rows:[['Gross sales',490,'+490%'],['Net sales',500,'+500%'],['Orders fulfilled',353,'+353%']],n:'Store sales reached ₹3.32M from 1–29 July.'},

 ins:[['◆','Visual education first','The product needs to be seen working, so video explained it before any hard sell.'],['◎','Before-and-after proof','Transformation creatives showed the result instead of describing it.'],['✦','Creative testing','Reels, testimonials and explainers were tested to find winners.'],['↯','Purchase value and spend','The campaign report shows ₹18,48,437.84 in purchase value on ₹4,58,602.63 in spend, or 4.03x ROAS.']],



 proof:'home',

 close:['Educate → Prove → Test → Scale','Shopify net sales rose 500% for 1–29 July versus 1–29 June. The Meta campaign report shows 4.03x purchase ROAS.'],

 more:[['The challenge','ol',['Low brand awareness','A product that needs visual education','A niche category in a cluttered market']],

  ['Our game plan','crt',['Educate through video','Show before-and-after transformations','Performance-driven Meta ads with creative testing']],

  ['How we executed it','bl',['Ad creative types: Reels, testimonials and explainers','Targeting strategy, offer testing and budget breakdown']],

  ['Outcome on Meta','rl',[['ROAS','4x',''],['Purchases','480','1–27 July'],['Purchase ROAS','6.41x','1–27 July report']]],

  ['Outcome on Shopify','rl',[['Gross sales','+490%',''],['Net sales','+500%',''],['Orders fulfilled','988','1–29 July']]],

  ['What came next','bl',['A plan for retargeting','Scaling the winning creatives','A focus on the new product line','Preparing for a festive sale campaign']]]

},

{

  "id": "jewel",

  "pill": "Sustainable jewellery",

  "tag": "Jewellery · D2C brand",

  "title": "How a recycled jewellery brand doubled December sales",

  "sub": "For the holiday season, we tested which pieces shoppers wanted most, then built Meta campaigns around the strongest seller.",

  "chips": [

    "Meta Ads",

    "Product testing",

    "Cost caps",

    "Advantage+ Shopping"

  ],

  "kpi": [

    [

      "₹18.2L",

      "Total store sales",

      "Shopify · December 2024"

    ],

    [

      "+103%",

      "Monthly sales growth",

      "December vs November 2024"

    ],

    [

      "4.11x",

      "Return on ad spend",

      "Reported campaign ROAS"

    ]

  ],

  "collection": [

    [

      "jewelHoops",

      "Sculptural hoops"

    ],

    [

      "jewelModel",

      "Jewellery worn together"

    ],

    [

      "jewelBangles",

      "Textured bangles"

    ]

  ],

  "ins": [

    [

      "◆",

      "Find the product to scale",

      "Initial campaigns tested which piece shoppers responded to. Once a clear favourite emerged, it became the focus of the next round of ads."

    ],

    [

      "◎",

      "Reach new buyers",

      "We introduced the winning piece to new interest groups and tested fresh copy and images to see what resonated with each audience."

    ],

    [

      "↯",

      "Keep acquisition costs in view",

      "We paired cost caps with Advantage+ Shopping campaigns to guide bidding as Meta automated delivery."

    ],

    [

      "✦",

      "Build a collection around demand",

      "The brand introduced related designs so shoppers who liked the original piece had complementary items to consider."

    ]

  ],

  "proof": "jewel",

  "close": [

    "Planning for a seasonal sales peak?",

    "Start with your strongest products, your ad budget, and the sales target you want to reach."

  ],

  "more": [

    [

      "The challenge",

      "bl",

      [

        "The brand makes jewellery from 100% recycled materials. It wanted to reach new shoppers during a competitive holiday season while preserving its design identity and protecting margins."

      ]

    ],

    [

      "How the team tested and scaled",

      "ol",

      [

        "Use early campaign results to choose a lead product.",

        "Test variations in copy and photography across interest groups.",

        "Scale the winning product with cost caps and Advantage+ Shopping.",

        "Extend the collection with related designs that customers could wear together."

      ]

    ],

    [

      "Reading the results",

      "bl",

      [

        "Shopify recorded ₹18,23,709.61 in total store sales in December 2024, up 103% from November.",

        "The campaign case study reports 4.11x ROAS. The Shopify report shows sales across the store."

      ]

    ]

  ]

},

{

  "id": "acquisition",

  "pill": "Acquisition turnaround",

  "tag": "Acquisition turnaround · D2C brand",

  "title": "Rebuilding a paid acquisition account after sub-1x returns",

  "sub": "A new ad account and pixel gave the team a fresh start. Weekly reporting showed when a stronger offer translated into purchases.",

  "chips": [

    "Meta Ads",

    "Offer testing",

    "Purchase tracking"

  ],

  "kpi": [

    [

      "10.83x",

      "Peak weekly ROAS",

      "20–26 Jun"

    ],

    [

      "₹2.34L",

      "Peak weekly gross revenue",

      "27 Mar–2 Apr"

    ],

    [

      "₹7,533",

      "Peak average order value",

      "27 Mar–2 Apr"

    ],

    [

      "₹412",

      "Lowest cost per purchase",

      "19–24 Apr"

    ]

  ],

  "ins": [

    [

      "◆",

      "Reset tracking",

      "We set up a new ad account, Facebook page and pixel so the team could follow visitors from click to purchase."

    ],

    [

      "◎",

      "Make the offer visible",

      "New images, videos and copy gave the 50% discount a more prominent place in the ads."

    ],

    [

      "✦",

      "Test where the budget sits",

      "We compared budgets set at campaign level with budgets set for individual ad sets while testing broad, interest and lookalike audiences."

    ]

  ],

  "more": [

    [

      "The challenge",

      "bl",

      [

        "Some reporting periods returned less than ₹1 in revenue for every ₹1 spent on ads. The team needed to understand which combinations of offer and audience could sustain acquisition."

      ]

    ],

    [

      "Reading the results",

      "bl",

      [

        "The highest order value and weekly gross revenue occurred together in late March. The lowest purchase cost came in April, and the highest ROAS came in June."

      ]

    ]

  ],

  "close": [

    "Where is your acquisition funnel losing buyers?",

    "An account review can trace the journey from the first ad click to the completed order."

  ],

  "rt": "Weekly ROAS in selected periods",

  "roas": [

    [

      "Mar",

      2.55

    ],

    [

      "Mar",

      0.6

    ],

    [

      "Apr",

      7.12

    ],

    [

      "May",

      3.12

    ],

    [

      "May",

      7.0

    ],

    [

      "Jun",

      4.24

    ],

    [

      "Jun",

      10.83

    ],

    [

      "Jul",

      4.25

    ]

  ],

  "rcap": "Each bar represents a reported week. ROAS reached 10.83x on 20–26 June."

},

{

  "id": "skin-weekly",

  "pill": "Skincare",

  "tag": "Skincare acquisition · D2C brand",

  "title": "Using weekly purchase data to choose skincare ads",

  "sub": "Order value and conversion rate varied from week to week. The team followed shoppers from ad click to cart to decide which products to feature again.",

  "chips": [

    "Product catalogues",

    "Retargeting",

    "Conversion analysis"

  ],

  "kpi": [

    [

      "₹7.6L",

      "Latest reported revenue",

      "Also the highest reported"

    ],

    [

      "2.58x",

      "Best reported ROAS",

      "Weekly performance reporting"

    ],

    [

      "₹132",

      "Reported cost per purchase",

      "Account KPI summary"

    ],

    [

      "₹655",

      "Reported average order value",

      "Account KPI summary"

    ]

  ],

  "ins": [

    [

      "◆",

      "Follow shoppers after the click",

      "We reviewed link clicks, landing-page views and add-to-cart activity by weekly cohort to locate drop-off."

    ],

    [

      "◎",

      "Retarget with products",

      "Catalogue ads put individual products back in front of shoppers who had already shown interest."

    ],

    [

      "✦",

      "Read cost and order value together",

      "Weekly reviews compared purchase cost, average order value and conversion rate before allocating more budget."

    ]

  ],

  "more": [

    [

      "The challenge",

      "bl",

      [

        "An ad could attract clicks while producing too few valuable orders. Changes in order value made click-through rate alone a poor guide to the next budget decision."

      ]

    ],

    [

      "What changed",

      "bl",

      [

        "Ads with strong purchase economics stayed in rotation. Weak campaigns and asset groups were paused, and fatigued creative was refreshed."

      ]

    ],

    [

      "Reporting context",

      "bl",

      [

        "The case study also lists 2,222 Shopify purchases. Its KPI summary gives no shared date range for the purchase count, cost per purchase and order value."

      ]

    ]

  ],

  "close": [

    "Which ads earn their next round of spend?",

    "Review your product catalogue, weekly purchase costs and checkout data together."

  ],

  "exhibits": null

},

{

  "id": "millet",

  "pill": "Millet foods",

  "tag": "Millet foods · D2C brand",

  "title": "How a millet food brand connected first orders with repeat purchases",

  "sub": "Creator videos introduced the products to new shoppers. Catalogue ads, a revised Shopify storefront and WhatsApp follow-ups supported the next purchase.",

  "chips": [

    "Meta + Google",

    "Shopify",

    "WhatsApp retention"

  ],

  "kpi": [

    [

      "₹4.08L",

      "Peak weekly paid revenue",

      "Meta and Google combined"

    ],

    [

      "7.24x",

      "Peak Google ROAS",

      "Best reported period"

    ],

    [

      "3.73x",

      "Peak Meta ROAS",

      "Best reported period"

    ],

    [

      "₹7.81L",

      "Bestselling combo sales",

      "Reported 90-day window"

    ]

  ],

  "ins": [

    [

      "◆",

      "Match the format to the shopper",

      "We used creator videos for a first introduction, then retargeted interested shoppers with static ads and product catalogues."

    ],

    [

      "◎",

      "Test the product and message",

      "A static ad for a laddoo combo achieved 5.21x ROAS. A creator video featuring ragi and coconut returned 3.54x."

    ],

    [

      "✦",

      "Improve the path to checkout",

      "We updated the Shopify theme and product pages, then reviewed where shoppers dropped out between landing and purchase."

    ],

    [

      "↯",

      "Build follow-ups around bestsellers",

      "The Siridhanya Combo accounted for ₹7.81 lakh in sales over the reported 90 days. Product sales informed WhatsApp follow-ups and cross-sell opportunities."

    ]

  ],

  "more": [

    [

      "Creative tests",

      "bl",

      [

        "A product-focused video recorded 42 purchases. A review-led video recorded a 37.06% hook rate, a measure of opening engagement.",

        "In February, a Siridhanya Flour Combo ad returned 4.03x ROAS. Regional-language creator tests provided additional variations."

      ]

    ],

    [

      "Reading the results",

      "bl",

      [

        "The ₹4.08 lakh figure covers the strongest reported week for combined paid revenue. The ₹7.81 lakh figure covers sales of one combo over 90 days. The two figures measure different things."

      ]

    ]

  ],

  "close": [

    "Which product brings your customers back?",

    "Use purchase and repeat-order data to plan the next creative test."

  ],

  "rt": "ROAS by channel and reported stage",

  "roas": [

    [

      "Meta early",

      2.67

    ],

    [

      "Google early",

      4.98

    ],

    [

      "Meta peak",

      3.73

    ],

    [

      "Google peak",

      6.49

    ],

    [

      "Google best",

      7.24

    ]

  ],

  "rcap": "Selected channel results. Google’s highest reported return was 7.24x."

},

{

  "id": "premium-home",

  "pill": "Premium home & lifestyle",

  "tag": "Premium home & lifestyle · D2C brand",

  "title": "Testing a product-feed campaign for a premium home brand",

  "sub": "The team managed Meta and Google together, watching order value as it tested how Google Performance Max presented premium products.",

  "chips": [

    "Google Performance Max",

    "Meta Ads",

    "Product feeds"

  ],

  "kpi": [

    [

      "12.52x",

      "Peak ROAS",

      "3–9 Oct"

    ],

    [

      "₹9.61L",

      "Attributed revenue",

      "Meta + Google · 3–9 Oct"

    ],

    [

      "₹12.81L",

      "Peak gross revenue",

      "21 Oct–3 Nov"

    ],

    [

      "₹9,240",

      "Peak average order value",

      "20–30 Nov"

    ]

  ],

  "ins": [

    [

      "◆",

      "Test the feed on its own",

      "In a Google Performance Max test, ROAS moved from 1.67x to 6.32x with feed-only assets."

    ],

    [

      "◎",

      "Refine audience signals",

      "The team tested search themes, past-customer signals and target bids alongside changes to asset groups."

    ],

    [

      "✦",

      "Protect order value",

      "Reviews by age group and creative informed which ads to refresh and where to move spend, with premium order values in view."

    ]

  ],

  "more": [

    [

      "The challenge",

      "bl",

      [

        "Premium purchases made order value central to the account. The team reviewed acquisition costs alongside order size when deciding whether to increase spend."

      ]

    ],

    [

      "Reading the results",

      "bl",

      [

        "Meta and Google attributed ₹9.61 lakh in revenue during 3–9 October. The ₹12.81 lakh peak is gross revenue for a separate period, 21 October–3 November."

      ]

    ]

  ],

  "close": [

    "How much does your product feed contribute?",

    "Review shopping campaign assets and order values alongside your paid social results."

  ],

  "rt": "ROAS in selected reporting periods",

  "roas": [

    [

      "Jun",

      4.6

    ],

    [

      "Jun",

      8.0

    ],

    [

      "Jun",

      7.81

    ],

    [

      "Aug",

      9.83

    ],

    [

      "Sep",

      10.46

    ],

    [

      "Oct",

      12.52

    ],

    [

      "Oct",

      8.92

    ]

  ],

  "rcap": "Each bar represents a reported period within the month shown.",

  "hb": {

    "t": "Google feed-only asset test",

    "rows": [

      [

        "Before the test",

        1.67,

        "1.67x"

      ],

      [

        "Feed-only test",

        6.32,

        "6.32x"

      ]

    ],

    "n": "ROAS for the Performance Max test."

  }

},

{

  "id": "hygiene",

  "pill": "Personal hygiene",

  "tag": "Personal hygiene · D2C brand",

  "title": "What a hygiene launch learned from its first Meta campaigns",

  "sub": "Weekly reviews tracked two questions separately: which ads held attention, and which visits led to purchases.",

  "chips": [

    "Launch campaigns",

    "Creator content",

    "Landing pages"

  ],

  "kpi": [

    [

      "35",

      "Peak weekly purchases",

      "1–7 Aug"

    ],

    [

      "32.84%",

      "Best hook rate",

      "15–20 Aug"

    ],

    [

      "1.03x",

      "Best reported ROAS",

      "31 Oct–6 Nov"

    ],

    [

      "₹574",

      "Peak average order value",

      "7–13 Nov"

    ]

  ],

  "ins": [

    [

      "◆",

      "Test the opening seconds",

      "We compared hooks and viewer retention during the first three seconds of regional, offer-led ads to guide the next round of creator briefs."

    ],

    [

      "◎",

      "Follow traffic to purchase",

      "Weekly reviews paired clicks and video engagement with checkout activity and purchase costs."

    ],

    [

      "✦",

      "Check the promise on the page",

      "We reviewed whether visitors saw the same offer on the landing page that had prompted them to click the ad."

    ]

  ],

  "more": [

    [

      "The launch question",

      "bl",

      [

        "The team needed to distinguish a weak creative opening from a post-click conversion problem before increasing spend."

      ]

    ],

    [

      "What the tests established",

      "bl",

      [

        "The strongest week for purchase volume came in early August. The best reported return came later, reaching 1.03x in the week ending 6 November.",

        "The reviews informed a plan for regional creator content and paid collaborations, with purchase efficiency as the measure for future tests."

      ]

    ]

  ],

  "close": [

    "Planning your first paid campaigns?",

    "Start by measuring how many visitors make it from the ad to checkout."

  ],

  "rt": "Weekly ROAS in selected periods",

  "roas": [

    [

      "Jul",

      0.42

    ],

    [

      "Jul",

      0.69

    ],

    [

      "Jul",

      0.47

    ],

    [

      "Aug",

      0.8

    ],

    [

      "Aug",

      0.92

    ],

    [

      "Nov",

      1.03

    ]

  ],

  "rcap": "The final bar covers 31 October–6 November. Each bar represents an individual reporting period."

}];

CS.push({"id": "kids", "pill": "Kidswear", "tag": "Kidswear · E-commerce", "title": "874 store orders in four months", "sub": "The team tested product catalogues and moved budget decisions to the ad-set level. Shopify recorded ₹17.68 lakh in sales from September through December 2024.", "chips": ["Product catalogues", "Meta Ads", "Shopify"], "kpi": [["₹17.68L", "Total store sales", "1 Sep–31 Dec 2024"], ["874", "Store orders", "1 Sep–31 Dec 2024"], ["8.46x", "Meta purchase ROAS", "24 Dec 2024 only"]], "ins": [["◆", "Choose catalogues by purchases", "The team tested product catalogues to identify which assortments converted."], ["◎", "Review individual ad sets", "On 24 December, five ad sets each recorded one purchase. Their combined purchase value was ₹15,231 on ₹1,800.15 in spend."]], "proof": "kids", "close": ["Which products should you advertise first?", "Request a review of your catalogue campaigns and cost per purchase."], "more": [["Store performance", "bl", ["Shopify recorded 75,244 sessions, 874 orders and ₹17,68,490.75 in total sales for 1 September–31 December 2024."]], ["Campaign snapshot", "bl", ["The highest ad-set ROAS was 12.73x on one purchase. The 8.46x figure covers all five reported purchases on 24 December."]]]},{"id": "lead", "pill": "Online courses", "tag": "Online courses · Lead generation", "title": "377 course enquiries at ₹18.75 per lead", "sub": "Two Meta lead-form campaigns generated 190 and 187 enquiries during October 2026. Together they spent ₹7,068.69.", "chips": ["Meta lead forms", "Campaign testing"], "kpi": [["377", "Form leads", "1–31 Oct 2026"], ["₹18.75", "Cost per form lead", "1–31 Oct 2026"], ["₹13.06", "Lowest campaign cost per lead", "18 Oct–16 Nov 2026"]], "ins": [["◆", "Compare the two October campaigns", "One delivered 190 leads at ₹18.48 each. The other delivered 187 at ₹19.02 each."], ["◎", "Review costs as delivery changes", "In the overlapping 30-day report, one campaign generated 282 leads at ₹13.06 each. Another reached ₹14.00 per lead, a 30% decline in the report."]], "proof": "lead", "close": ["What does a course enquiry cost you?", "Request a review of your lead forms, targeting and campaign spend."], "more": [["What was measured", "bl", ["Meta reports completed lead forms. The account reports measure enquiry volume and cost; enrolment revenue would require downstream sales records."]]]});

orderStudies(CS,['skin-weekly','kids','lead','home','jewel','premium-home','acquisition','millet','nutri','hygiene']);

const BK={ol:l=>`<ol class="chal">${l.map(x=>`<li>${x}</li>`).join('')}</ol>`,

 pil:l=>`<div class="pil">${l.map(([h,p])=>`<div class="card"><h5>${h}</h5><ul>${p.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>`,

 crt:l=>`<div class="crt">${l.map((x,i)=>`<div><b>0${i+1}</b>${x}</div>`).join('')}</div>`,

 bl:l=>`<ul class="bl2">${l.map(x=>`<li>${x}</li>`).join('')}</ul>`,

 dg:l=>`<div class="dg">${l.map(([h,t])=>`<div class="card"><h5>${h}</h5><p>${t}</p></div>`).join('')}</div>`,

 rl:l=>`<div class="rl3">${l.map(([a,b,d])=>`<div class="card"><small>${a}</small><b>${b}</b><span>${d}</span></div>`).join('')}</div>`};

const hbox=h=>{const mx=Math.max(...h.rows.map(r=>r[1]));return `<div class="cc"><h5>${h.t}</h5>${h.rows.map(([l,v,t])=>`<div class="hr"><span>${l}</span><div class="tr${v===mx?' hot':''}"><i style="--w:${(v/mx*100).toFixed(1)}%"></i></div><b>${t}</b></div>`).join('')}<p class="cap">${h.n}</p></div>`};

function csHTML(c){

 const mx=c.roas ? Math.max(...c.roas.map(x=>x[1])) : 0,B=c.more.map(([h,t,d])=>`<div class="mb2"${h?'':' style="margin-top:14px"'}>${h?`<h5 class="mh">${h}</h5>`:''}${BK[t](d)}</div>`).join('');

 return `<span class="tag">${c.tag}</span><h3 class="cs-t">${c.title}</h3><p class="cs-s">${c.sub}</p><div class="chips2">${c.chips.map(x=>`<span>${x}</span>`).join('')}</div>

<div class="kp k4${c.kpi.length===3?' three-metrics':''}">${c.kpi.map(([v,l,p])=>`<div><b class="gt">${v}</b><span>${l}</span><small>${p}</small></div>`).join('')}</div>

${c.roas?`<div class="chs"><div class="cc"><h5>${c.rt}</h5><div class="rb" style="--n:${c.roas.length}">${c.roas.map(([l,v])=>`<div class="${v===mx?'pk':''}"><b>${v.toFixed(2)}x</b><span class="w2"><i style="--h:${(v/mx*100).toFixed(1)}%"></i></span><span class="lb">${l}</span></div>`).join('')}</div><p class="cap">${c.rcap}</p></div>${c.hb?hbox(c.hb):''}${c.hb2?hbox(c.hb2):''}</div>`:''}

${c.exhibits?`<div class="chs">${c.exhibits.map(([key,title,caption])=>`<figure class="cc report-chart"><h5>${title}</h5><img src="${IMG[key]}" alt="${title}. ${caption}" width="450" height="162"><figcaption class="cap">${caption}</figcaption></figure>`).join('')}</div>`:''}

${c.collection?`<h4 class="cs-h2">The collection</h4><div class="crs collection">${c.collection.map(([key,label])=>`<figure><img src="${IMG[key]}" alt="${label}" loading="lazy"><figcaption>${label}</figcaption></figure>`).join('')}</div>`:''}

<h4 class="cs-h2">What moved the numbers</h4><div class="ins">${c.ins.map(([i,h,t])=>`<div class="card"><span class="ii">${i}</span><h5>${h}</h5><p>${t}</p></div>`).join('')}</div>

${c.cr?`<h4 class="cs-h2">${c.cr.h}</h4><div class="crs">${c.cr.l.map(([k,t])=>`<figure><img src="${IMG[k]}" alt="${t}" loading="lazy"><figcaption>${t}</figcaption></figure>`).join('')}</div>`:''}

${c.proof?`<h4 class="cs-h2">Proof from the account</h4><div class="gal sm">${BR.find(b=>b.id===c.proof).flat.map((z,i)=>`<button data-b="${c.proof}" data-i="${i}"><img src="${IMG[z.k]}" alt="${z.cap}" loading="lazy"></button>`).join('')}</div><p class="cap">Tap a report to enlarge.</p>`:''}

${c.fun?`<h4 class="cs-h2">${c.fun.h}</h4><div class="fstrip">${c.fun.st.map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div><div class="lp" style="margin-top:14px">${c.fun.loop.map((x,i)=>(i?'<i>→</i>':'')+`<span>${x}</span>`).join('')}</div>`:''}

<div class="band" style="margin-top:34px"><div><h3>${c.close[0]}</h3><p>${c.close[1]}</p></div><a class="btn pr" href="#contact" data-i="Free Strategy Call">Request a strategy call</a></div>

<details class="more"><summary>See the full breakdown</summary>${B}</details>`}

$('#ctiles').innerHTML=CS.map(c=>`<button class="pl2 ctile" data-c="${c.id}" aria-controls="cs" aria-expanded="false"><span class="pt"><b>${c.pill}</b><small>${c.id==='lead'?'Lead generation':'D2C'} · Case study</small></span><span class="ar" aria-hidden="true"></span></button>`).join('');

let ccur=null;

function csClose(){ccur=null;$('#cs').hidden=true;$('#cs').classList.remove('in');$$('.ctile').forEach(t=>{t.classList.remove('on');t.setAttribute('aria-expanded','false')})}

function csOpen(id) {

  const panel=$('#cs'), grid=$('#ctiles'), active=grid.querySelector('button[data-c="'+id+'"]');

  ccur=id;panel.innerHTML=csHTML(CS.find(item=>item.id===id));panel.hidden=false;

  $$('.ctile').forEach(tile=>{tile.classList.toggle('on',tile===active);tile.setAttribute('aria-expanded',String(tile===active))});

  panel.querySelectorAll('img').forEach(img=>{

    if(img.closest('button'))return;

    const button=document.createElement('button');

    button.type='button';button.className='zoom-image';button.setAttribute('aria-label','Enlarge '+img.alt);

    img.before(button);button.append(img);

    button.onclick=()=>lbOpen([{src:img.src,cap:img.alt}],0);

  });

  browsePanel(grid,panel,active,'View case study',csOpen,csClose);

  animIn(panel);

}

const layoutObserver=new ResizeObserver(()=>{

  if(cur)positionPanel($('#tiles'),$('#detail'),$('#tiles > .pl2.on'));

  if(ccur)positionPanel($('#ctiles'),$('#cs'),$('#ctiles > .ctile.on'));

});

layoutObserver.observe($('#tiles'));layoutObserver.observe($('#ctiles'));



$('#ctiles').addEventListener('click',e=>{const t=e.target.closest('.ctile');if(!t)return;t.dataset.c===ccur?csClose():csOpen(t.dataset.c)});

/* scroll highlight in menu */

const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('.links a:not(.btn)').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});

$$('main section[id]').forEach(x=>spy.observe(x));

/* sticky bar, whatsapp, linkedin */

let seen=false;new IntersectionObserver(e=>{seen=e[0].isIntersecting;tog()}).observe($('#contact'));

function tog(){$('#sb').classList.toggle('show',scrollY>500&&!seen)}addEventListener('scroll',tog,{passive:true});

if(WA){const u='https://wa.me/'+WA+'?text='+encodeURIComponent('Hi Revola Media! I would like to request a free audit or discuss a strategy call for my brand.');$('#wa').href=u;$('#wa').hidden=false}

if(LINKEDIN){['#li','#li2'].forEach(s=>{$(s).href=LINKEDIN;$(s).hidden=false})}
