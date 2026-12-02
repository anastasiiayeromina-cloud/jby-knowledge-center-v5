/* JBY site chrome v2 — header + mega menu, CTA band and footer,
   markup copied from jby-staging.yachtway.com (Dec 2026).
   Placeholders: <div data-v2-header>, <div data-v2-cta>, <div data-v2-footer> */
(function(){
  var BASE = "https://jby-staging.yachtway.com";
  var LOGO = "assets/jby_logo.svg";
  function u(p){ return /^https?:/.test(p) ? p : BASE + p; }
  var chevR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
  var chevL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>';
  var ICON = {
    ig:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M8.63985 3.13281H16.3198C18.9708 3.13281 21.1198 5.33895 21.1198 8.06035V15.9444C21.1198 18.6658 18.9708 20.8719 16.3198 20.8719H8.63985C5.98888 20.8719 3.83984 18.6658 3.83984 15.9444V8.06035C3.83984 5.33895 5.98888 3.13281 8.63985 3.13281ZM17.0442 8.30519C17.5743 8.30519 18.0041 7.86396 18.0041 7.31967C18.0041 6.7754 17.5743 6.33417 17.0442 6.33417C16.5139 6.33417 16.0841 6.7754 16.0841 7.31967C16.0841 7.86396 16.5139 8.30519 17.0442 8.30519ZM12.4809 7.56761C10.095 7.56761 8.16083 9.55312 8.16083 12.0024C8.16083 14.4517 10.095 16.4372 12.4809 16.4372C14.8667 16.4372 16.8009 14.4517 16.8009 12.0024C16.8034 10.8254 16.3491 9.69588 15.5384 8.86363C14.7276 8.03138 13.6274 7.56498 12.4809 7.56761ZM9.84073 12.0008C9.84073 13.4977 11.0227 14.711 12.4808 14.711C13.9387 14.711 15.1207 13.4977 15.1207 12.0008C15.1207 10.5041 13.9387 9.29069 12.4808 9.29069C11.0227 9.29069 9.84073 10.5041 9.84073 12.0008Z"/></svg>',
    fb:'<svg viewBox="0 0 24 23" fill="currentColor" aria-hidden="true"><path d="M21 4.88889V18.1111C21 19.1543 20.1543 20 19.1111 20H15.5694C15.3086 20 15.0973 19.7886 15.0973 19.5277V13.8611H17.3073C17.5317 13.8612 17.7251 13.7032 17.77 13.4833L18.11 11.7833C18.1241 11.7147 18.1068 11.6433 18.0631 11.5885C18.0192 11.5339 17.9534 11.5014 17.8833 11.5H15.0973V8.43056C15.0973 8.30016 15.203 8.19444 15.3333 8.19444H17.6944C17.9553 8.19444 18.1667 7.98303 18.1667 7.72223V6.30556C18.1667 6.04476 17.9553 5.83333 17.6944 5.83333H15.3333C13.7685 5.83333 12.5 7.10186 12.5 8.66667V11.5H11.3383C11.0775 11.5 10.8661 11.7114 10.8661 11.9723V13.3889C10.8661 13.6497 11.0775 13.8611 11.3383 13.8611H12.5V19.5277C12.5 19.7886 12.2886 20 12.0277 20H5.88889C4.84568 20 4 19.1543 4 18.1111V4.88889C4 3.84568 4.84568 3 5.88889 3H19.1111C20.1543 3 21 3.84568 21 4.88889Z"/></svg>',
    yt:'<svg viewBox="0 0 24 23" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M17.7425 4.31649L19.1361 4.45716C20.7859 4.64038 22.0248 6.02396 21.9996 7.65505V15.345C22.0248 16.9761 20.7859 18.3596 19.1361 18.5429L17.7997 18.6836C13.6301 19.1055 9.42722 19.1055 5.25749 18.6836L3.86391 18.5429C2.21405 18.3596 0.975134 16.9761 1.00038 15.345V7.65505C0.975134 6.02396 2.21405 4.64038 3.86391 4.45716L5.20022 4.31649C9.36995 3.8945 13.5728 3.8945 17.7425 4.31649ZM10.6505 14.5197L14.3635 12.0815H14.4208C14.6209 11.9534 14.7416 11.7346 14.7416 11.5C14.7416 11.2654 14.6209 11.0466 14.4208 10.9186L10.7078 8.48029C10.4885 8.3347 10.2055 8.31979 9.97165 8.44152C9.73785 8.56325 9.59145 8.80175 9.59097 9.06172V13.9383C9.60329 14.1802 9.74154 14.399 9.95686 14.5172C10.1722 14.6353 10.4343 14.6364 10.6505 14.5197Z"/></svg>',
    search:'<svg viewBox="0 0 512 512" fill="currentColor" aria-hidden="true"><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',
    close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    up:'<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M13.9842 10.6509L7.7342 16.9009C7.67613 16.9589 7.60719 17.005 7.53132 17.0364C7.45545 17.0679 7.37414 17.084 7.29201 17.084C7.20989 17.084 7.12857 17.0679 7.0527 17.0364C6.97683 17.005 6.9079 16.9589 6.84983 16.9009C6.79176 16.8428 6.74569 16.7739 6.71427 16.698C6.68284 16.6221 6.66667 16.5408 6.66667 16.4587C6.66667 16.3766 6.68284 16.2952 6.71427 16.2194C6.74569 16.1435 6.79176 16.0746 6.84983 16.0165L12.6584 10.2087L6.84983 4.40087C6.73255 4.28359 6.66667 4.12453 6.66667 3.95868C6.66667 3.79283 6.73255 3.63377 6.84983 3.51649C6.9671 3.39922 7.12616 3.33333 7.29201 3.33333C7.45787 3.33333 7.61693 3.39922 7.7342 3.51649L13.9842 9.76649C14.0423 9.82454 14.0884 9.89347 14.1199 9.96934C14.1513 10.0452 14.1675 10.1265 14.1675 10.2087C14.1675 10.2908 14.1513 10.3721 14.1199 10.448C14.0884 10.5239 14.0423 10.5928 13.9842 10.6509Z"/></svg>'
  };
  var LOCS = [["Charleston, SC","/locations/charleston"],["Kailua-Kona, HI","/locations/kona"],["Marina del Rey, CA","/locations/marina-del-rey"],["Newport Beach, CA","/locations/newport-harbor"],["San Diego, CA","/locations/san-diego"],["Sausalito, CA","/locations/sausalito"],["Seattle, WA","/locations/seattle"],["Wrightsville Beach, NC","/locations/wrightsville-beach"]];
  var SOCIAL = [["Instagram","https://www.instagram.com/jeffbrownyachts/","ig"],["Facebook","https://www.facebook.com/jbyachts/","fb"],["YouTube","https://www.youtube.com/channel/UC08s_nGx7QSXhYhPS2XIUqQ","yt"]];

  /* Mega menu: rail category -> groups of links (same as the live site) */
  var MEGA = [
    {t:"Portfolio", h:"/yachts", g:[["By Category",[["All Boats for Sale","/yachts"],["New","/yachts"],["Pre-Owned","/yachts"],["Recently Added","/yachts"]]],["By Location",LOCS]]},
    {t:"Brands", h:"/brands", g:[["Official West Coast Dealer",[["Axopar","/brands/axopar"],["BRABUS Marine","/brands/brabus"],["Sirena Yachts","/brands/sirena-yachts"],["Riva","/brands/riva"],["Wally","/brands/wally"],["Pershing","/brands/pershing"]]],["Official Mid-Atlantic Dealer",[["Axopar","/brands/axopar"],["Brabus","/brands/brabus"],["Everglades","/brands/everglades"]],"stack"]]},
    {t:"Sell Your Yacht", h:"/services/sell-your-yacht", g:[["Selling",[["Sell Your Yacht","/services/sell-your-yacht"],["Our Selling Process","/services/sell-your-yacht#process"],["Marketing & Exposure","/services/sell-your-yacht#exposure"]]],["Get Started",[["Statement of Information","/statement-of-information"],["Brokerage FAQ","/faq#selling"],["Contact a Broker","/contact"]]]]},
    {t:"Locations", h:"/locations", g:[["Our Offices",[["Charleston","/locations/charleston"],["Hawaii","/locations/kona"],["Marina del Rey","/locations/marina-del-rey"],["Newport Beach","/locations/newport-harbor"],["San Diego","/locations/san-diego"],["Sausalito","/locations/sausalito"],["Seattle","/locations/seattle"],["Wrightsville Beach","/locations/wrightsville-beach"]]]]},
    {t:"Services", h:"/services", g:[["Shared Ownership",[["Mari~Time","https://maritimeusa.com/"],["Yacht Management","/services/yacht-management"],["Service & Maintenance","/services/service-maintenance"],["Financing","https://yachtway.com/boat-loans/"],["Insurance","https://yachtway.com/boat-insurance/"]]]]},
    {t:"Events", h:"/experiences", g:[["Event Discovery",[["Upcoming Events","/experiences"],["Past Events","/experiences#past"]]]]},
    {t:"About JBY", h:"/about", g:[["Company",[["Our Story","/about"],["Our Team","/our-team"],["Locations","/locations"],["Contact Us","/contact"],["FAQ","/faq"]]]]},
    {t:"JBY Journal", h:"/journal", g:[["Insights",[["JBY Journal","/journal"]]]]}
  ];

  function links(list){ return list.map(function(l){ return '<a href="'+u(l[1])+'">'+l[0]+'</a>'; }).join(""); }

  function headerHTML(){
    return '<header class="header-v2" data-header-v2>'
      + '<div class="header-v2__bar">'
      +   '<div class="header-v2__side header-v2__side--left"><button type="button" class="header-v2__menu-toggle" id="v2MenuToggle" aria-label="Open menu" aria-expanded="false" aria-controls="v2Mega"><span class="header-v2__menu-icon--open" aria-hidden="true"><span></span><span></span><span></span></span></button></div>'
      +   '<div class="header-v2__center"><a href="'+BASE+'" class="header-v2__logo" aria-label="Jeff Brown Yachts home"><img src="'+LOGO+'" alt="Jeff Brown Yachts" /></a></div>'
      +   '<div class="header-v2__side header-v2__side--right">'
      +     '<a class="header-v2__search" href="'+u("/search")+'" aria-label="Search">'+ICON.search+'</a>'
      +     '<a href="'+u("/contact")+'" class="header-home__contact">Contact an expert</a>'
      +   '</div>'
      + '</div></header>';
  }
  function megaHTML(){
    var rail = MEGA.map(function(c,i){
      return '<div class="mega-cat'+(i===0?' active':'')+'" data-i="'+i+'"><a class="mega-cat-title" href="'+u(c.h)+'">'+c.t+'</a>'+chevR+'</div>';
    }).join("") + '<a class="mega-cat" href="'+u("/contact")+'">Contact an expert</a>';
    var panes = MEGA.map(function(c,i){
      var cols = "", open = false;
      c.g.forEach(function(g){
        var grp = '<div class="mega-group'+(g[2]==="stack"?' mega-col--stacked':'')+'"><h4>'+g[0]+'</h4>'+links(g[1])+'</div>';
        if(g[2]==="stack" && open){ cols = cols.replace(/<\/div>$/, grp + '</div>'); }
        else { cols += '<div class="mega-col">'+grp+'</div>'; open = true; }
      });
      return '<div class="mega-pane'+(i===0?' on':'')+'" data-i="'+i+'">'+cols+'</div>';
    }).join("");
    return '<div class="mega" id="v2Mega" aria-hidden="true"><div class="mega-veil"></div>'
      + '<aside class="mega-panel" role="dialog" aria-label="Menu">'
      +   '<div class="mega-top"><a class="mega-logo" href="'+BASE+'"><img src="'+LOGO+'" alt="Jeff Brown Yachts" /></a><button type="button" class="mega-close" aria-label="Close menu">'+ICON.close+'</button></div>'
      +   '<div class="mega-body"><nav class="mega-rail">'+rail+'</nav>'
      +     '<div class="mega-detail"><button type="button" class="mega-back">'+chevL+'Menu</button>'+panes+'</div></div>'
      +   '<div class="mega-foot"><div class="mf-social">'+SOCIAL.map(function(s){return '<a href="'+s[1]+'" aria-label="'+s[0]+'" target="_blank" rel="noopener">'+ICON[s[2]]+'</a>';}).join("")+'</div>'
      +     '<div class="mf-l"><a class="mf-link" href="tel:+18886938099">+1 (888) 693-8099</a><a class="mf-link" href="mailto:info@jeffbrownyachts.com">info@jeffbrownyachts.com</a></div></div>'
      + '</aside></div>';
  }
  function ctaHTML(){
    return '<section class="expert expert-photo" id="contact"><div class="bg" aria-hidden="true"><div class="bg-inner"></div></div><div class="veil" aria-hidden="true"></div>'
      + '<div class="expert-body"><h2>Still have questions?</h2><p>Our specialists are here to help, from choosing the right yacht to caring for it.</p>'
      + '<div class="cta-row"><a class="btn" href="'+u("/contact")+'">Contact an expert</a></div></div></section>';
  }
  function footerHTML(){
    var sep = '<span class="sep">/</span>';
    var pages = [["Portfolio","/yachts"],["Sell Your Yacht","/services/sell-your-yacht"],["Locations","/locations"],["Services","/services"],["Events","/experiences"],["About JBY","/about"]];
    function row(list,label){ return '<nav class="foot-row" aria-label="'+label+'">'+list.map(function(l){return '<a href="'+u(l[1])+'">'+l[0]+'</a>';}).join(sep)+'</nav>'; }
    return '<footer class="site-foot"><div class="foot-inner">'
      + '<a href="'+BASE+'" class="foot-logo" aria-label="Jeff Brown Yachts"><img src="'+LOGO+'" alt="Jeff Brown Yachts" /></a>'
      + '<div class="foot-cols"><div class="foot-lists"><h5 class="foot-h">Locations</h5>'+row(LOCS,"Locations")+'<h5 class="foot-h">Pages</h5>'+row(pages,"Pages")+'</div>'
      + '<div class="foot-contact"><h5 class="foot-h">Contact</h5><a href="mailto:info@jeffbrownyachts.com">info@jeffbrownyachts.com</a><a href="tel:+18886938099">+1 (888) 693-8099</a>'
      + '<div class="foot-social">'+SOCIAL.map(function(s){return '<a href="'+s[1]+'" aria-label="'+s[0]+'" target="_blank" rel="noopener noreferrer">'+ICON[s[2]]+'</a>';}).join("")+'</div></div></div>'
      + '<div class="foot-legal"><p>© Jeff Brown Yachts, Inc. All Rights Reserved</p><nav class="foot-legal-links" aria-label="Legal"><a href="'+u("/privacy-policy")+'">Privacy Policy</a><span class="sep">|</span><a href="'+u("/terms-and-conditions")+'">Terms and Conditions</a><span class="sep">|</span><a href="'+u("/statement-of-information")+'">Statement of Information</a></nav></div>'
      + '</div><button type="button" class="back-top" aria-label="Back to top">'+ICON.up+'</button></footer>';
  }

  document.body.classList.add("v2");
  var h = document.querySelector("[data-v2-header]"); if(h){ h.outerHTML = headerHTML() + megaHTML(); }
  var c = document.querySelector("[data-v2-cta]"); if(c){ c.outerHTML = ctaHTML(); }
  var f = document.querySelector("[data-v2-footer]"); if(f){ f.outerHTML = footerHTML(); }

  /* mega menu behaviour */
  var mega = document.getElementById("v2Mega"), tgl = document.getElementById("v2MenuToggle");
  if(mega && tgl){
    var body = mega.querySelector(".mega-body");
    function open(){ mega.classList.add("open"); mega.setAttribute("aria-hidden","false"); tgl.setAttribute("aria-expanded","true"); document.documentElement.style.overflow="hidden"; }
    function close(){ mega.classList.remove("open"); mega.setAttribute("aria-hidden","true"); tgl.setAttribute("aria-expanded","false"); document.documentElement.style.overflow=""; body.classList.remove("drill"); }
    function show(i){
      mega.querySelectorAll(".mega-cat[data-i]").forEach(function(x){ x.classList.toggle("active", x.getAttribute("data-i")===String(i)); });
      mega.querySelectorAll(".mega-pane").forEach(function(x){ x.classList.toggle("on", x.getAttribute("data-i")===String(i)); });
    }
    var narrow = window.matchMedia("(max-width:976px)");
    tgl.addEventListener("click", open);
    mega.querySelector(".mega-close").addEventListener("click", close);
    mega.querySelector(".mega-veil").addEventListener("click", close);
    mega.querySelector(".mega-back").addEventListener("click", function(){ body.classList.remove("drill"); });
    mega.querySelectorAll(".mega-cat[data-i]").forEach(function(cat){
      var i = cat.getAttribute("data-i");
      cat.addEventListener("mouseenter", function(){ if(!narrow.matches) show(i); });
      cat.addEventListener("click", function(e){
        if(narrow.matches){ e.preventDefault(); show(i); body.classList.add("drill"); }
      });
    });
    document.addEventListener("keydown", function(e){ if(e.key==="Escape" && mega.classList.contains("open")) close(); });
  }
  var bt = document.querySelector(".site-foot .back-top");
  if(bt){ bt.addEventListener("click", function(){ window.scrollTo({top:0,behavior:"smooth"}); }); }
})();
