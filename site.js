/* One address (12/2/26, Sonia: "do as many as you can fix"): Agent 3000 also serves this site at sonianovoa.listingspy.com, and Google indexed both copies, so they compete. On that copy, point the canonical to sonianovoa.com and send the visitor there (same path and query). Google treats this as a redirect when it renders the page. */
(function(){try{var h=location.hostname.toLowerCase();if(!/(^|\.)listingspy\.com$/.test(h))return;var u='https://sonianovoa.com'+location.pathname+location.search+location.hash;var l=document.querySelector('link[rel="canonical"]');if(!l){l=document.createElement('link');l.rel='canonical';(document.head||document.documentElement).appendChild(l);}l.href='https://sonianovoa.com'+location.pathname;location.replace(u);}catch(e){}})();
/* Load order + speed wrapper (11/7/26): moves site.css after Agent 3000's own styles, and makes the page watchers run at most once per 150 ms instead of on every change. */
(function(){function snMoveCss(){var l=document.querySelector('link[href*="sonianovoa-site"][href$="site.css"]');if(l&&document.body&&document.body.lastElementChild!==l){document.body.appendChild(l);}}snMoveCss();window.addEventListener('load',function(){snMoveCss();setTimeout(snMoveCss,1500);});})();
(function(MutationObserver){
/* Sonia Novoa - sonianovoa.com site behaviors. Loaded on every page via jsDelivr. */
/* ---- part 1 ---- */
try{
(function(){function k(b){if(!b.getAttribute("data-sn")){b.setAttribute("data-sn","1");var c=b.querySelector(".property-title-click");if(c&&!c.querySelector(".sn-st")){var f=(c.textContent||"").trim(),d=f.indexOf(",");if(d>0){var e=f.slice(0,d).trim();f=f.slice(d+1).trim().replace(/,?\s+([A-Z]{2})\s+(\d{5})$/,", $1 $2");e=e.replace(/\b([A-Z]{2,})\b/g,function(a){return/^(SW|NW|NE|SE|FL|US)$/.test(a)?a:a.charAt(0)+a.slice(1).toLowerCase()});d=document.createElement("span");d.className="sn-st";d.textContent=
e;var g=document.createElement("span");g.className="sn-ct";g.textContent=f;c.textContent="";c.appendChild(d);c.appendChild(g);c=b.querySelectorAll("img.property-image");for(d=0;d<c.length;d++)c[d].alt||(c[d].alt=e+", "+f)}}if(e=b.querySelector(".requestPropInfoBtn .custom-hide-favorite"))e.textContent="Ask about this home";if(e=b.querySelector(".addToFavoriteList"))e.setAttribute("title","Save this home"),e.setAttribute("aria-label","Save this home");b.addEventListener("click",function(a){for(a=a.target;a&&
a!==b;){if(a.tagName==="A"||a.tagName==="BUTTON"||/addToFavoriteList|requestPropInfoBtn/.test(a.className||""))return;a=a.parentNode}(a=b.querySelector(".property-title-click"))&&a.click()})}}function h(){var b=document.querySelector(".grid-create")?!!document.querySelector(".grid-create.content-grid"):/currentTab=PropertyGrid/i.test(location.search);b?document.documentElement.classList.add("sn-grid"):document.documentElement.classList.remove("sn-grid");b=document.querySelectorAll(".list-data .property-list");for(var c=0;c<b.length;c++)k(b[c])}
h();(new MutationObserver(h)).observe(document.documentElement,{childList:!0,subtree:!0})})();
}catch(e){if(window.console)console.warn("sn part 1",e);} /* Cobras banner QR page (11/12/26, Sonia approved): keep /content/cobras out of the site menus. */ (function(){function h(){document.querySelectorAll('a[href$="/content/cobras"]').forEach(function(a){var li=a.closest('li');if(li&&a.closest('nav,header,.menu,#menu,.navbar,footer'))li.style.display='none';});}h();document.addEventListener('DOMContentLoaded',h);setTimeout(h,1500);setTimeout(h,4000);})();
/* Portal profiles in structured data (11/12/26, Sonia approved): adds her Zillow and Homes.com agent profiles to the sameAs list so Google and AI search tie them to her. */
/* Realtor.com profile in structured data (11/12/26, Sonia approved): adds her Realtor.com agent profile to the sameAs list next to Zillow and Homes.com. */
(function(){var u="https://www.realtor.com/realestateagents/590093d9f9c79d0011bfb49c";function run(){var ok=false;document.querySelectorAll('script[type="application/ld+json"]').forEach(function(s){try{var j=JSON.parse(s.textContent),ch=false;(function w(o){if(!o||typeof o!=="object")return;if(Array.isArray(o)){o.forEach(w);return;}var t=o["@type"];if(t==="RealEstateAgent"||(Array.isArray(t)&&t.indexOf("RealEstateAgent")>-1)){ok=true;var a=Array.isArray(o.sameAs)?o.sameAs:(o.sameAs?[o.sameAs]:[]);if(a.indexOf(u)<0){a.push(u);o.sameAs=a;ch=true;}}for(var k in o)w(o[k]);})(j);if(ch)s.textContent=JSON.stringify(j);}catch(e){}});return ok;}if(!run()){var n=0,t=setInterval(function(){if(run()||++n>40)clearInterval(t);},250);}})();
(function(){var add=["https://www.zillow.com/profile/snovoarealtor","https://www.homes.com/real-estate-agents/sonia-novoa/vmvq9jd"];function walk(o,cb){if(!o||typeof o!=="object")return;if(Array.isArray(o)){o.forEach(function(x){walk(x,cb);});return;}cb(o);Object.keys(o).forEach(function(k){if(o[k]&&typeof o[k]==="object")walk(o[k],cb);});}function run(){var found=false;[].forEach.call(document.querySelectorAll('script[type="application/ld+json"]'),function(s){try{var j=JSON.parse(s.textContent),ch=false;walk(j,function(o){if(/RealEstateAgent/.test(String(o["@type"]||""))&&Array.isArray(o.sameAs)){found=true;add.forEach(function(u){if(o.sameAs.indexOf(u)<0){o.sameAs.push(u);ch=true;}});}});if(ch)s.textContent=JSON.stringify(j);}catch(e){}});return found;}if(!run()){var n=0,t=setInterval(function(){if(run()||++n>40)clearInterval(t);},250);}})();
/* Blog hub (11/12/26, Sonia approved): the /blog page has no posts right now, so give it a heading and links to the guides already on the site until new posts are published. Hides itself automatically once real posts appear. */
(function(){
if(!/^\/blog\/?$/i.test(location.pathname))return;
var L=[["Florida Amendment 3: 2027 Homestead Exemption Explained","/content/amendment-3"],["Cooper City FL Homes for Sale and Real Estate","/content/cooper-city"],["Monterra, Cooper City","/content/monterra"],["Rock Creek, Cooper City","/content/rock-creek"],["Country Glen, Cooper City","/content/country-glen"],["Embassy Lakes, Cooper City","/content/embassy-lakes"],["Cooper Colony Estates, Cooper City","/content/cooper-colony-estates"],["Timberlake, Cooper City","/content/timberlake"],["Davie FL Homes for Sale","/content/davie"],["Pembroke Pines FL Homes for Sale","/content/pembroke-pines"],["Pembroke Falls, Pembroke Pines","/content/pembroke-falls"],["Silver Lakes, Pembroke Pines","/content/silver-lakes"],["Towngate, Pembroke Pines","/content/towngate"],["Chapel Trail, Pembroke Pines","/content/chapel-trail"],["Plantation FL Homes for Sale","/content/plantation"],["Weston FL Homes for Sale","/content/weston"],["Southwest Ranches FL Homes for Sale","/content/southwest-ranches"],["Selling Your Home","/content/selling-your-home"],["Why Use a Realtor","/content/why-use-a-realtorreg"]];
function run(){
 if(document.getElementById("sn-bloghub"))return true;
 var c=document.querySelector(".content-box .content-left");if(!c)return false;
 if(c.querySelector("a[href*='/blog/']"))return true;
 var d=document.createElement("div");d.id="sn-bloghub";
 var h="<h1>South Florida Real Estate Blog</h1><p>Guides to buying, selling and owning a home in Broward, Miami-Dade and Palm Beach, from Sonia Novoa, Broker Associate with United Realty Group. New articles are on the way. In the meantime, here are the most popular guides on the site.</p><ul>";
 for(var i=0;i<L.length;i++)h+="<li><a href=\""+L[i][1]+"\">"+L[i][0]+"</a></li>";
 d.innerHTML=h+"</ul>";c.insertBefore(d,c.firstChild);return true;
}
if(!run()){var n=0,t=setInterval(function(){if(run()||++n>40)clearInterval(t);},250);}
})();
/* Site-wide page SEO (11/12/26, Sonia approved): for every /content page not handled by "Community page SEO" (city pages, Savanna, Pembroke Falls, buyer and seller guides): heading without the "| Sonia Novoa" brand, heading ids for jump links, and structured data (page, breadcrumb, place, Sonia as the agent, FAQ). */
(function(){
var SKIP=/^(country-glen|rock-creek|monterra|embassy-lakes|cooper-colony-estates|timberlake)$/;
var K={
 "cooper-city":{n:"Cooper City",t:"City",lat:26.0573,lng:-80.2717},
 "davie":{n:"Davie",t:"City",lat:26.0629,lng:-80.2331},
 "pembroke-pines":{n:"Pembroke Pines",t:"City",lat:26.0078,lng:-80.2963},
 "plantation":{n:"Plantation",t:"City",lat:26.1276,lng:-80.2331},
 "southwest-ranches":{n:"Southwest Ranches",t:"City",lat:26.0587,lng:-80.3373},
 "weston":{n:"Weston",t:"City",lat:26.1004,lng:-80.3998},
 "savanna":{n:"Savanna",h:"Savanna Homes in Weston, FL",p:"weston",lat:26.1172,lng:-80.4149},
 "pembroke-falls":{n:"Pembroke Falls",h:"Pembroke Falls Homes in Pembroke Pines, FL",p:"pembroke-pines",lat:26.0215,lng:-80.3320}, "silver-lakes":{n:"Silver Lakes",h:"Silver Lakes Homes in Pembroke Pines, FL",p:"pembroke-pines",lat:26.0100,lng:-80.3840}, "towngate":{n:"Towngate",h:"Towngate Homes in Pembroke Pines, FL",p:"pembroke-pines",lat:26.0170,lng:-80.3520}, "chapel-trail":{n:"Chapel Trail",h:"Chapel Trail Homes in Pembroke Pines, FL",p:"pembroke-pines",lat:26.0200,lng:-80.4080}
};
var m=location.pathname.match(/^\/content\/([A-Za-z0-9-]+)\/?$/);if(!m)return;var k=m[1].toLowerCase();if(SKIP.test(k))return;
var c=K[k],url="https://sonianovoa.com/content/"+k,ag="https://sonianovoa.com/#sonia";
function txt(e){return (e.innerText||e.textContent||"").replace(/\s+/g," ").trim();}
function faq(){var out=[],hs=document.querySelectorAll("h2"),f=null;for(var i=0;i<hs.length;i++){if(/FAQ|Questions/i.test(txt(hs[i]))){f=hs[i];break;}}if(!f)return out;
 var e=f.nextElementSibling,q=null;while(e&&e.tagName!=="H2"){if(e.tagName==="H3"){q=txt(e);}else if(q&&e.tagName==="P"&&txt(e)){out.push({"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":txt(e)}});q=null;}e=e.nextElementSibling;}return out;}
function run(){
 if(document.getElementById("sn-ld2"))return true;
 var h1=document.querySelector("h1");if(!document.querySelector(".content-box")||!h1||!txt(h1))return false;
 if(c&&c.h)h1.textContent=c.h;else if(/ \| /.test(txt(h1)))h1.textContent=txt(h1).split(" | ")[0];
 [].forEach.call(document.querySelectorAll(".content-box h2"),function(x){if(!x.id)x.id=txt(x).toLowerCase().replace(/['\u2019]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");});
 var name=txt(h1),crumbs=[{"@type":"ListItem","position":1,"name":"Home","item":"https://sonianovoa.com/"}];
 if(c&&c.p)crumbs.push({"@type":"ListItem","position":2,"name":K[c.p].n,"item":"https://sonianovoa.com/content/"+c.p});
 crumbs.push({"@type":"ListItem","position":crumbs.length+1,"name":c?c.n:name,"item":url});
 var g=[{"@type":"WebPage","@id":url+"#page","url":url,"name":document.title,"inLanguage":"en-US","author":{"@id":ag},"breadcrumb":{"@id":url+"#crumbs"}},
  {"@type":"BreadcrumbList","@id":url+"#crumbs","itemListElement":crumbs},
  {"@type":"RealEstateAgent","@id":ag,"name":"Sonia Novoa, Broker Associate, United Realty Group","url":"https://sonianovoa.com/","telephone":"+1-954-737-4106","knowsLanguage":["en","es"],"address":{"@type":"PostalAddress","streetAddress":"12399 SW 53rd St, Suite 101","addressLocality":"Cooper City","addressRegion":"FL","postalCode":"33330","addressCountry":"US"},"areaServed":["Broward County, FL","Miami-Dade County, FL","Palm Beach County, FL"],"parentOrganization":{"@type":"RealEstateAgent","name":"United Realty Group"}}];
 if(c){var pl={"@type":c.t||"Place","@id":url+"#place","name":c.n+(c.p?", "+K[c.p].n:"")+", FL","address":{"@type":"PostalAddress","addressLocality":c.p?K[c.p].n:c.n,"addressRegion":"FL","addressCountry":"US"}};
  if(c.lat)pl.geo={"@type":"GeoCoordinates","latitude":c.lat,"longitude":c.lng};
  if(c.p)pl.containedInPlace={"@type":"City","name":K[c.p].n+", Florida","url":"https://sonianovoa.com/content/"+c.p};
  g.push(pl);g[0].about={"@id":url+"#place"};}
 var q=faq();if(q.length)g.push({"@type":"FAQPage","@id":url+"#faq","mainEntity":q});
 var s=document.createElement("script");s.type="application/ld+json";s.id="sn-ld2";s.textContent=JSON.stringify({"@context":"https://schema.org","@graph":g});document.head.appendChild(s);return true;
}
if(!run()){var n=0,t=setInterval(function(){if(run()||++n>40)clearInterval(t);},250);}
})();
/* Community page SEO (11/12/26, Sonia approved "high SEO on all pages"): cleaner H1 without the "| Sonia Novoa" brand, plus structured data Google and AI search engines read (breadcrumb, the neighborhood as a place, Sonia as the local agent, and the page's FAQ). Add a new community by adding one line to C. */
(function(){
var C={
 "country-glen":{n:"Country Glen",h:"Country Glen Homes in Cooper City, FL",lat:26.0548,lng:-80.3225,d:"2026-11-11"},
 "rock-creek":{n:"Rock Creek",h:"Rock Creek Homes in Cooper City, FL",lat:26.0369,lng:-80.3048,d:"2026-11-11"},
 "monterra":{n:"Monterra",h:"Monterra Homes in Cooper City, FL",lat:26.0381,lng:-80.2567,d:"2026-11-08"},
 "embassy-lakes":{n:"Embassy Lakes",h:"Embassy Lakes Homes in Cooper City, FL",lat:26.0371,lng:-80.2887,d:"2026-11-12"},
 "cooper-colony-estates":{n:"Cooper Colony Estates",h:"Cooper Colony Estates Homes in Cooper City, FL",lat:26.0579,lng:-80.2701,d:"2026-11-12"},"timberlake":{n:"Timberlake",h:"Timberlake Homes in Cooper City, FL",lat:26.0585,lng:-80.2625,d:"2026-11-12"}
};
var m=location.pathname.match(/^\/content\/([a-z0-9-]+)\/?$/i);if(!m)return;var k=m[1].toLowerCase(),c=C[k];if(!c)return;
var url="https://sonianovoa.com/content/"+k,city="https://sonianovoa.com/content/cooper-city";
function txt(e){return (e.innerText||e.textContent||"").replace(/\s+/g," ").trim();}
function faq(){var out=[],hs=document.querySelectorAll("h2"),f=null;for(var i=0;i<hs.length;i++){if(/FAQ/i.test(txt(hs[i]))){f=hs[i];break;}}if(!f)return out;
 var e=f.nextElementSibling,q=null;while(e&&e.tagName!=="H2"){if(e.tagName==="H3"){q=txt(e);}else if(q&&e.tagName==="P"&&txt(e)){out.push({"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":txt(e)}});q=null;}e=e.nextElementSibling;}return out;}
function run(){
 if(document.getElementById("sn-ld"))return true;
 var box=document.querySelector(".content-box");if(!box||!document.querySelector("h2"))return false;
 var h1=document.querySelector("h1");if(h1&&/\|/.test(txt(h1)))h1.textContent=c.h;
 [].forEach.call(document.querySelectorAll(".content-box h2"),function(x){if(!x.id)x.id=txt(x).toLowerCase().replace(/['\u2019]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");});
 var place={"@type":"Place","@id":url+"#place","name":c.n+", Cooper City, FL","address":{"@type":"PostalAddress","addressLocality":"Cooper City","addressRegion":"FL","addressCountry":"US"},"containedInPlace":{"@type":"City","name":"Cooper City, Florida","url":city}};
 if(c.lat)place.geo={"@type":"GeoCoordinates","latitude":c.lat,"longitude":c.lng};
 var g=[
  {"@type":"WebPage","@id":url+"#page","url":url,"name":document.title,"dateModified":c.d,"inLanguage":"en-US","about":{"@id":url+"#place"},"author":{"@id":"https://sonianovoa.com/#sonia"},"breadcrumb":{"@id":url+"#crumbs"}},
  {"@type":"BreadcrumbList","@id":url+"#crumbs","itemListElement":[
   {"@type":"ListItem","position":1,"name":"Home","item":"https://sonianovoa.com/"},
   {"@type":"ListItem","position":2,"name":"Cooper City","item":city},
   {"@type":"ListItem","position":3,"name":c.n,"item":url}]},
  place,
  {"@type":"RealEstateAgent","@id":"https://sonianovoa.com/#sonia","name":"Sonia Novoa, Broker Associate, United Realty Group","url":"https://sonianovoa.com/","telephone":"+1-954-737-4106","knowsLanguage":["en","es"],"address":{"@type":"PostalAddress","streetAddress":"12399 SW 53rd St, Suite 101","addressLocality":"Cooper City","addressRegion":"FL","postalCode":"33330","addressCountry":"US"},"areaServed":[{"@id":url+"#place"},{"@type":"City","name":"Cooper City, Florida"}],"parentOrganization":{"@type":"RealEstateAgent","name":"United Realty Group"}}
 ];
 var q=faq();if(q.length)g.push({"@type":"FAQPage","@id":url+"#faq","mainEntity":q});
 var s=document.createElement("script");s.type="application/ld+json";s.id="sn-ld";s.textContent=JSON.stringify({"@context":"https://schema.org","@graph":g});document.head.appendChild(s);return true;
}
if(!run()){var n=0,t=setInterval(function(){if(run()||++n>40)clearInterval(t);},250);}
})();


/* ---- part 2 ---- */
try{
(function(){function k(a){a=a.toLowerCase().replace(/\s+/g," ");a=a.replace(/(^\s*|[.!?]\s+)([a-z])/g,function(b,c,d){return c+d.toUpperCase()});return a.replace(/\b(sw|nw|ne|se|hoa|fl|a\/c|ac)\b/g,function(b){return b.toUpperCase()}).replace(/\bi\b/g,"I").replace(/\s+\S*\.{3}\s*$/,"\u2026")}function g(){var a=document.querySelector(".grid-create")?(!!document.querySelector(".grid-create.content-list")&&!((document.getElementById("gmap_container")||{}).offsetWidth>0)):/currentTab=PropertyList/i.test(location.search);a?document.documentElement.classList.add("sn-list"):document.documentElement.classList.remove("sn-list");
a=document.querySelectorAll("a.map-item-wrapper:not([data-sn])");for(var b=0;b<a.length;b++){var c=(a[b].className.match(/map_item_(\S+)/)||[])[1];if(c&&(c=document.querySelector('.property-title-click[data-mlsid\x3d"'+c+'"]'))){var d=c.querySelector(".sn-st"),e=c.querySelector(".sn-ct");if(d)c=d.textContent,e=e?e.textContent:"";else{e=(c.textContent||"").trim();d=e.indexOf(",");if(d<1)continue;c=e.slice(0,d).trim();e=e.slice(d+1).trim().replace(/,?\s+([A-Z]{2})\s+(\d{5})$/,", $1 $2");c=c.replace(/\b([A-Z]{2,})\b/g,
function(f){return/^(SW|NW|NE|SE|FL|US)$/.test(f)?f:f.charAt(0)+f.slice(1).toLowerCase()})}d=a[b].querySelector("h1");var h=a[b].querySelector("h2");d&&(d.textContent=c);h&&(h.textContent=e);a[b].setAttribute("data-sn","1");(d=a[b].querySelector("img"))&&!d.alt&&(d.alt=c+", "+e)}}a=document.querySelectorAll(".list-data .property-list-description:not([data-sn])");for(b=0;b<a.length;b++)a[b].setAttribute("data-sn","1"),a[b].textContent=k(a[b].textContent||"")}g();(new MutationObserver(g)).observe(document.documentElement,
{childList:!0,subtree:!0})})();
}catch(e){if(window.console)console.warn("sn part 2",e);}

/* ---- part 3 ---- */
try{
(function(){function k(c){(c=c.target&&c.target.closest?c.target.closest('[class*\x3d"mlsid_"]'):null)&&(c=(c.className.match(/mlsid_(\S+)/)||[])[1])&&(e=c)}function n(){for(var c=document.querySelectorAll(".infoBox"),a=null,b=c.length-1;b>=0;b--)if(c[b].style.visibility!=="hidden"){a=c[b];break}if(a&&(c=a.querySelector("a.map-item-wrapper"))&&e&&c.getAttribute("data-snpin")!==e&&(a=document.querySelector('.property-title-click[data-mlsid\x3d"'+e+'"]'))){b=document.querySelector(".map_item_"+e+" h3");
var d=c.querySelector("h3");if(b&&d&&b.textContent.trim()===d.textContent.trim()){d=a.querySelector(".sn-st");b=a.querySelector(".sn-ct");if(d)a=d.textContent,b=b?b.textContent:"";else{b=(a.textContent||"").trim();d=b.indexOf(",");if(d<1)return;a=b.slice(0,d).trim();b=b.slice(d+1).trim().replace(/,?\s+([A-Z]{2})\s+(\d{5})$/,", $1 $2")}d=c.querySelector("h1");var h=c.querySelector("h2");d&&(d.textContent=a);h&&(h.textContent=b);if(d=c.querySelector("img"))d.alt=a+", "+b;c.setAttribute("data-snpin",
e)}}}var e="";document.addEventListener("mouseover",k,!0);document.addEventListener("click",k,!0);document.addEventListener("touchstart",k,!0);(new MutationObserver(n)).observe(document.documentElement,{childList:!0,subtree:!0})})();
(function(){function k(e,c){e=e.querySelectorAll("li");for(var a=0;a<e.length;a++){var b=e[a].querySelector("strong");if(b&&b.textContent.indexOf(c)===0)return(e[a].textContent||"").replace(b.textContent,"").trim()}return""}function n(){for(var e=document.querySelectorAll(".featured-properties-slider a.flLinks"),c=0;c<e.length;c++){var a=e[c];if(!a.getAttribute("data-sn")){var b=a.querySelectorAll("li");if(b.length){a.setAttribute("data-sn","1");b=k(a,"Price");var d=k(a,"Beds/Baths").split("/");var h=
k(a,"Sq. Feet");var g=a.querySelector("em");g=g?g.textContent.trim():"";g=g.replace(/,\s*(\d{5})$/,", FL $1");var l=document.createElement("div");l.className="sn-fp";var f=document.createElement("div");f.className="sn-fp-price";f.textContent=b;l.appendChild(f);f=document.createElement("div");f.className="sn-fp-stats";var m=[];d[0]&&d[0].trim()&&m.push([d[0].trim()," bd"]);d[1]&&d[1].trim()&&m.push([d[1].trim()," ba"]);h&&m.push([h," sq ft"]);for(d=0;d<m.length;d++)d&&(h=document.createElement("i"),
h.textContent="\u00b7",f.appendChild(h)),h=document.createElement("b"),h.textContent=m[d][0],f.appendChild(h),f.appendChild(document.createTextNode(m[d][1]));l.appendChild(f);f=document.createElement("div");f.className="sn-fp-city";f.textContent=g;l.appendChild(f);f=document.createElement("div");f.className="sn-fp-cta";f.textContent="View this home \u2192";l.appendChild(f);a.appendChild(l);(a=a.querySelector("img"))&&!a.alt&&(a.alt=(g?"Home for sale in "+g:"Home for sale")+(b?", "+b:""))}}}e=document.querySelectorAll(".content-box \x3e h3");
for(c=0;c<e.length;c++)if(a=e[c],!a.getAttribute("data-sn"))if(b=(a.textContent||"").trim(),b==="Featured Office Listings")a.textContent="Featured United Realty Group Listings",a.setAttribute("data-sn","1");else if(b=b.match(/^Featured (.+) Listings$/))a.textContent=b[1]+" Homes for Sale",g=document.createElement("a"),g.className="sn-fp-all",g.href="/property-search?currentTab\x3dPropertyGrid\x26advsearch\x3d1\x26city%5B%5D\x3d"+encodeURIComponent(b[1]).replace(/%20/g,"+")+"\x26propertyType%5B%5D\x3dResidential\x26status%5B%5D\x3dActive\x26sort\x3dNewest",
g.textContent="See all \u2192",a.appendChild(g),a.setAttribute("data-sn","1");e=document.querySelectorAll('a[href^\x3d"tel:"]');for(c=0;c<e.length;c++)a=(e[c].textContent||"").trim(),/^\d{10}$/.test(a)&&(e[c].textContent=a.slice(0,3)+"-"+a.slice(3,6)+"-"+a.slice(6))}n();(new MutationObserver(n)).observe(document.documentElement,{childList:!0,subtree:!0})})();
}catch(e){if(window.console)console.warn("sn part 3",e);}

/* ---- part 4 ---- */
try{
(function(){var b=location.pathname||"/";if((b==="/"||/^\/index/i.test(b))&&!document.getElementById("sn-schema")){var g={"@context":"https://schema.org","@type":"RealEstateAgent","@id":"https://sonianovoa.com/#agent",name:"Sonia Novoa",alternateName:"Sonia Novoa, Realtor - United Realty Group",jobTitle:"Realtor and Broker Associate",url:"https://sonianovoa.com/",image:"https://files.constantcontact.com/5ea35e6b701/239a7bf5-cfa6-4aa8-8ed6-ad32ef7d3fd2.jpg",logo:"https://files.constantcontact.com/5ea35e6b701/2b6229ae-0afe-4b8b-acc1-22095273673f.png",
telephone:"+1-954-737-4106",priceRange:"$$",address:{"@type":"PostalAddress",streetAddress:"12399 SW 53rd St, Suite 101",addressLocality:"Cooper City",addressRegion:"FL",postalCode:"33330",addressCountry:"US"},geo:{"@type":"GeoCoordinates",latitude:26.0518746,longitude:-80.3124081},hasMap:"https://www.google.com/maps?cid\x3d3549102729649684404",areaServed:[{"@type":"AdministrativeArea",name:"Broward County, FL"},{"@type":"AdministrativeArea",name:"Miami-Dade County, FL"},{"@type":"AdministrativeArea",
name:"Palm Beach County, FL"}],knowsLanguage:["English","Spanish"],parentOrganization:{"@type":"RealEstateOrganization",name:"United Realty Group"},sameAs:"https://www.google.com/maps?cid\x3d3549102729649684404 https://www.facebook.com/SoniaNovoa.Realtor/ https://www.instagram.com/sonianovoa.realtor/ https://www.linkedin.com/in/sonianovoa/ https://www.youtube.com/@sonianovoa.realtor https://www.tiktok.com/@sonianovoa.realtor https://pinterest.com/snovoarealtor/ https://twitter.com/snovoarealtor".split(" ")},
c=document.createElement("script");c.type="application/ld+json";c.id="sn-schema";c.text=JSON.stringify(g);document.head.appendChild(c)}if(/^\/property-search/i.test(b)){var e="Search South Florida Homes for Sale | Sonia Novoa, Realtor",f="Search every home for sale in Broward, Miami-Dade and Palm Beach with Sonia Novoa, Realtor with United Realty Group. Save a search to get new listings by email. Call 954-737-4106.";(function(){try{var q=new URLSearchParams(location.search),g=function(k){return(q.getAll(k).concat(q.getAll(k+"[]"))).join(" ")},st=g("propertySubType"),ty=/condo/i.test(st)?"Condos":/single/i.test(st)?"Single Family Homes":/town/i.test(st)?"Townhomes":"Homes",ad=(/yes/i.test(g("waterFront"))?"Waterfront ":"")+(/yes/i.test(g("golfCourse"))?"Golf Course ":""),k=function(v){v=+v;return v>=1e6?"$"+(v/1e6).toFixed(v%1e6?1:0)+"M":"$"+Math.round(v/1e3)+"K"},mx=g("maximumPrice"),mn=g("minimumPrice"),pr=mx&&+mx?" Under "+k(mx):mn&&+mn?" Over "+k(mn):"",cs=q.getAll("city[]").concat(q.getAll("city")),pl=cs.length==1?cs[0].replace(/\+/g," ")+", FL":"South Florida";if(ty=="Homes"&&!ad&&!pr&&cs.length!=1)return;e=ad+ty+" for Sale"+pr+" in "+pl+" | Sonia Novoa";f="Browse "+(ad+ty).toLowerCase().replace("homes","homes")+" for sale"+pr.toLowerCase().replace("k","K").replace("m","M")+" in "+pl+" with Sonia Novoa, Realtor with United Realty Group. Save the search to get new listings by email. Call 954-737-4106."}catch(x){}})();b=function(){document.title!==e&&(document.title=e);var a=document.querySelector('meta[name\x3d"description"]');
a||(a=document.createElement("meta"),a.setAttribute("name","description"),document.head.appendChild(a));a.getAttribute("content")!==f&&a.setAttribute("content",f);if((a=document.querySelector(".save-search"))&&!document.querySelector(".sn-save-note")){var d=document.createElement("span");d.className="sn-save-note";d.textContent="Get new listings by email the day they hit the market";a.parentNode.insertBefore(d,a.nextSibling)}};b();(new MutationObserver(b)).observe(document.documentElement,{childList:!0,
subtree:!0})}})();
}catch(e){if(window.console)console.warn("sn part 4",e);}

/* ---- part 5 ---- */
try{
(function(){function p(){for(var d={},a=document.querySelectorAll(".property-details ul li"),c=0;c<a.length;c++){var e=a[c].querySelector("strong");if(e){var b=e.textContent.replace(/[:\u00a0]/g," ").trim();b==="Property Subype"&&(e.textContent="Property Subtype: ",b="Property Subtype");e=a[c].textContent.replace(e.textContent,"").replace(/\u00a0/g," ").trim();d[b]=e}}return d}function m(d,a,c){d=document.createElement(d);a&&(d.className=a);c!=null&&(d.textContent=c);return d}function t(){var d=document.querySelector(".content-box\x3e.container\x3eh1");
if(!d||document.querySelector(".sn-ld-facts"))return!!document.querySelector(".sn-ld-facts");var a=p();if(!a.Bedrooms&&!a["Square Feet"])return!1;var c=d.textContent.trim(),e=a["MLS #"]||location.pathname.split("/")[2]||"",b=document.querySelector(".property-status em");if(b){var f=b.textContent.replace(/Property Status:\s*/i,"").trim();b.textContent=f}b=(b=document.querySelector(".property-status strong"))?b.textContent.trim():"";f=parseInt(a["Full Baths"],10)||0;var h=parseInt(a["Half Baths"],10)||
0;h=h?(f+h*.5).toString():String(f);f=m("div","sn-ld-facts");h=[[a.Bedrooms,"bd"],[a["Full Baths"]?h:"","ba"],[a["Square Feet"],"sq ft"],[a["Year built"]?"Built "+a["Year built"]:"",""],[a["HOA Fees"]&&a["HOA Fees"]!=="$0"?a["HOA Fees"]+(a["HOA Fees Freq."]?"/"+a["HOA Fees Freq."].toLowerCase().replace("monthly","mo").replace("quarterly","qtr").replace("annually","yr"):""):"","HOA"],[a["Days On Market"]?a["Days On Market"]:"","days on market"]];for(var l=0;l<h.length;l++)if(h[l][0]){var n=m("span");
h[l][1]?(n.appendChild(m("b",null,h[l][0])),n.appendChild(document.createTextNode(h[l][1]))):n.appendChild(m("b",null,h[l][0]));f.appendChild(n)}d.parentNode.insertBefore(f,d.nextSibling);d=m("div","sn-ld-cta");h=m("a","sn-p","Schedule a showing");h.href="#requestForm";h.addEventListener("click",function(q){var r=document.getElementById("requestForm");r&&(q.preventDefault(),r.scrollIntoView({behavior:"smooth",block:"start"}),(q=r.querySelector("textarea"))&&!q.value&&(q.value="I would like to see "+
c+" (MLS# "+e+"). Please let me know available times."))});l=window.matchMedia&&window.matchMedia("(max-width:767px)").matches;n=m("a","sn-s",l?"Text Sonia about this home":"Call or text 954-737-4106");n.href=l?"sms:+1"+g+"?\x26body\x3d"+encodeURIComponent("Hi Sonia, I have a question about "+c+" (MLS# "+e+")."):"tel:+1"+g;d.appendChild(h);d.appendChild(n);f.parentNode.insertBefore(d,f.nextSibling);document.getElementById("sn-ld-schema")||(d=document.querySelector('meta[property\x3d"og:image"]'),
f=parseInt((a["Square Feet"]||"").replace(/,/g,""),10),a={"@context":"https://schema.org","@type":"RealEstateListing",name:c,url:location.origin+location.pathname,image:d?d.content:void 0,offers:{"@type":"Offer",price:b.replace(/[^0-9.]/g,""),priceCurrency:"USD",availability:"https://schema.org/InStock"},about:{"@type":"Residence",name:c,numberOfBedrooms:parseInt(a.Bedrooms,10)||void 0,numberOfBathroomsTotal:parseInt(a["Full Baths"],10)||void 0,floorSize:f?{"@type":"QuantitativeValue",value:f,unitCode:"FTK"}:
void 0,yearBuilt:parseInt(a["Year built"],10)||void 0},provider:{"@type":"RealEstateAgent","@id":"https://sonianovoa.com/#agent",name:"Sonia Novoa",telephone:"+1-954-737-4106"}},b=document.createElement("script"),b.type="application/ld+json",b.id="sn-ld-schema",b.text=JSON.stringify(a),document.head.appendChild(b));return!0}function u(){var d=document.getElementById("slider");if(d&&!d.querySelector(".sn-ld-count")&&window.jQuery){var a=d.querySelectorAll(".owl-item:not(.cloned)").length;if(!(a<2)){var c=
m("div","sn-ld-count","1 / "+a);d.appendChild(c);window.jQuery(d).on("changed.owl.carousel",function(e){var b=e.item?e.item.index:0;e=e.item?e.item.count:a;var f=d.querySelectorAll(".owl-item.cloned").length/2;b=((b-f)%e+e)%e;c.textContent=b+1+" / "+e})}}}if(/^\/listing\//i.test(location.pathname)){document.documentElement.className+=" sn-ld";var g="9547374106",k=0;(function a(){var c=t();u();if(window.matchMedia&&window.matchMedia("(max-width:767px)").matches){var e=document.getElementById("slider"),
b=document.querySelector(".property-status");e&&b&&!e.classList.contains("sn-ld-top")&&(b.parentNode.insertBefore(e,b),e.classList.add("sn-ld-top"))}c&&document.querySelector(".sn-ld-count")||!(k++<40)||setTimeout(a,250)})()}})();
(function(){function p(g,k){return(g=g.querySelector(".map-item-details-list em."+k))?g.textContent.replace(/\u00a0/g," ").trim():""}function m(g,k,d){g=document.createElement(g);k&&(g.className=k);d!=null&&(g.textContent=d);return g}function t(){var g=document.querySelector(".map-item-details.active-map-details-item");if(g){var k=g.querySelector(".map-item-details-header");if(k){var d=p(g,"MLSID");if(d&&k.getAttribute("data-sn")!==d){for(var a=k.querySelectorAll(".sn-qv-price,.sn-qv-facts,.sn-qv-cta"),
c=0;c<a.length;c++)a[c].parentNode.removeChild(a[c]);var e=p(g,"Price");c=p(g,"Bedrooms");var b=parseInt(p(g,"FullBaths"),10)||0,f=parseInt(p(g,"HalfBaths"),10)||0,h="";a=g.querySelectorAll(".map-item-details-list li");for(var l=0;l<a.length;l++){var n=a[l].querySelector("strong"),q=a[l].querySelector("em");n&&q&&/^(Sq\.? ?Ft|Square Feet|Living Area|SqFt)/i.test(n.textContent.trim())&&!h&&(h=q.textContent.trim())}a=(k.querySelector(".FullAddress")||{}).textContent||"";a=a.trim();e=m("div","sn-qv-price",
e);l=m("div","sn-qv-facts");c=[[c,"bd"],[b?f?String(b+f*.5):String(b):"","ba"],[h,"sq ft"]];for(b=0;b<c.length;b++)c[b][0]&&c[b][0]!=="-"&&(f=m("span"),f.appendChild(m("b",null,c[b][0])),f.appendChild(document.createTextNode(c[b][1])),l.appendChild(f));k.insertBefore(l,k.firstChild);k.insertBefore(e,k.firstChild);c=m("div","sn-qv-cta");b=m("a","sn-p","Schedule a showing");b.href="#";b.addEventListener("click",function(v){v.preventDefault();(v=g.querySelector(".schedulePropInfoBtn"))&&v.click()});
f=window.matchMedia&&window.matchMedia("(max-width:767px)").matches;h=m("a","sn-s",f?"Text Sonia":"Call or text 954-737-4106");h.href=f?"sms:+1"+u+"?\x26body\x3d"+encodeURIComponent("Hi Sonia, I have a question about "+a+" (MLS# "+d+")."):"tel:+1"+u;c.appendChild(b);c.appendChild(h);(a=k.querySelector(".VirtualTour"))?k.insertBefore(c,a):k.appendChild(c);a={favrtTag:"Save",requestPropInfoBtn:"Ask",schedulePropInfoBtn:"Tour","single-map-view":"Map","street-map-view":"Street view","back-to-map":"Close"};
c=g.querySelectorAll(".map-item-details-icons\x3ea");for(b=0;b<c.length;b++)for(var r in a)c[b].classList.contains(r)&&(f=c[b].querySelector("span"))&&(c[b].setAttribute("aria-label",f.textContent),c[b].setAttribute("title",f.textContent),f.textContent=a[r]);k.setAttribute("data-sn",d)}}}}var u="9547374106";t();(new MutationObserver(function(){t()})).observe(document.documentElement,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class"]})})();
}catch(e){if(window.console)console.warn("sn part 5",e);}

/* ---- part 6 ---- */
try{
(function(){var b=location.pathname||"/";if(!document.querySelector('link[rel\x3d"canonical"]')){var d=b.toLowerCase().replace(/\/+$/,"")||"/",f=document.createElement("link");f.rel="canonical";f.href="https://sonianovoa.com"+(d==="/"?"/":d);document.head.appendChild(f)}/^\/content\//i.test(b)&&(d=function(){var a=document.querySelector(".content-box");if(!a)return!1;var c=a.querySelector("h1");a=(a.textContent||"").replace(/\s+/g," ").trim();c=c?c.textContent.trim():"";if(!c||a.length<80)document.querySelector('meta[name\x3d"robots"][content*\x3d"noindex"]')||
(c=document.createElement("meta"),c.name="robots",c.content="noindex,follow",document.head.appendChild(c)),document.title="Page not found | Sonia Novoa";return!0},d()||document.addEventListener("DOMContentLoaded",d));d={"/home-valuation":["What Is My Home Worth? Free South Florida Home Valuation | Sonia Novoa","Get a free, no-obligation home valuation for your Broward, Miami-Dade or Palm Beach home from Sonia Novoa, Broker Associate with United Realty Group. Call 954-737-4106."],"/instant-home-valuation":["Instant Home Value Estimate, South Florida | Sonia Novoa, Realtor",
"See an instant estimate of what your South Florida home could sell for, then get a precise valuation from Sonia Novoa, United Realty Group."],"/contact":["Contact Sonia Novoa, Realtor in Cooper City, FL | United Realty Group","Call or text Sonia Novoa at 954-737-4106, or send a message. Serving Broward, Miami-Dade and Palm Beach in English and Espa\u00f1ol."],"/testimonials":["Client Reviews for Sonia Novoa, South Florida Realtor | 4.9 on Google","Read what buyers, sellers and landlords say about working with Sonia Novoa, United Realty Group. 33 Google reviews, 4.9 stars."],
"/terms":["Terms of Use | Sonia Novoa, Realtor, United Realty Group","Terms of use for sonianovoa.com, the website of Sonia Novoa, Broker Associate with United Realty Group in Cooper City, FL."],"/privacy":["Privacy Policy | Sonia Novoa, Realtor, United Realty Group","How sonianovoa.com collects and uses your information when you search homes or contact Sonia Novoa, United Realty Group."],"/content/meeting-your-needs":["How I Work With Buyers and Sellers in South Florida | Sonia Novoa","How Sonia Novoa works with buyers, sellers and landlords in Broward, Miami-Dade and Palm Beach: clear steps, honest advice, English and Espa\u00f1ol."],"/content/pricing-your-home":["How to Price Your Home to Sell in South Florida | Sonia Novoa","How to set the right list price for your South Florida home using recent sales, condition and market pace, from Sonia Novoa, Broker Associate."],"/content/making-a-great-first-impression":["Curb Appeal Tips to Sell Your Home Faster | Sonia Novoa","Simple curb appeal and staging steps that help a South Florida home sell faster and for more, from Sonia Novoa, United Realty Group."],"/content/blog":["Real Estate Guides for South Florida Buyers and Sellers | Sonia Novoa","Guides to buying, selling and owning a home in Broward, Miami-Dade and Palm Beach from Sonia Novoa, Broker Associate with United Realty Group."],"/blog":["South Florida Real Estate Blog | Sonia Novoa, United Realty Group","Market updates, neighborhood guides and buying and selling tips for Broward, Miami-Dade and Palm Beach from Sonia Novoa, Realtor."]};b=b.toLowerCase().replace(/\/+$/,"");if(d[b]){var e=d[b];b=function(){document.title!==e[0]&&(document.title=e[0]);var a=document.querySelector('meta[name\x3d"description"]');a||(a=document.createElement("meta"),a.name="description",document.head.appendChild(a));a.getAttribute("content")!==
e[1]&&a.setAttribute("content",e[1])};b();document.addEventListener("DOMContentLoaded",b);setTimeout(b,1500)}b=function(){for(var a=document.querySelectorAll('a[href\x3d"/content/blog"],a[href$\x3d"/content/blog"]'),c=0;c<a.length;c++){var g=a[c].closest("li")||a[c];g.style.display="none"}};b();document.addEventListener("DOMContentLoaded",b);setTimeout(b,1500)})();
}catch(e){if(window.console)console.warn("sn part 6",e);}

})(function(cb){var N=window.MutationObserver,t=0;return new N(function(){if(t)return;t=setTimeout(function(){t=0;try{cb([])}catch(e){}},150);});});

/* City page maps (11/7/26): start loading the map and listings map 1.2 s after the page finishes, so they are ready when a visitor scrolls down. */
(function(){if(!/^\/content\//i.test(location.pathname))return;var done=[];function warm(){var l=document.querySelectorAll('iframe[loading="lazy"]');for(var i=0;i<l.length;i++){var f=l[i],s=f.getAttribute('src')||'';if(f.getAttribute('data-snwarm')||!/idx2\/property-search|google\.com\/maps|maps\.google/i.test(s))continue;f.setAttribute('data-snwarm','1');f.setAttribute('loading','eager');}}if(document.readyState==='complete'){setTimeout(warm,1200);}else{window.addEventListener('load',function(){setTimeout(warm,1200);});}})();

/* Amendment 3 page (11/8/26, Sonia approved): sticky "Estimate My Savings" button on phones, "Get My Personalized Estimate" button label, assessed-value note, result call to action, and GA4 events for each step. */
(function(){if(!/^\/content\/amendment-3/i.test(location.pathname))return;
function ga(n,p){try{if(window.gtag)gtag('event',n,p||{});}catch(e){}}
function relabel(r){var a=(r||document).querySelectorAll('a');for(var i=0;i<a.length;i++){if(/^\s*get my exact numbers\s*$/i.test(a[i].textContent))a[i].textContent='GET MY PERSONALIZED ESTIMATE';}}
function outFix(){var o=document.getElementById('a3Out');if(!o)return;var p=o.querySelectorAll('p');for(var i=0;i<p.length;i++){if(/Want your exact numbers based on your address/i.test(p[i].textContent))p[i].textContent='Want this checked against your real tax bill?';}relabel(o);}
function note(){var av=document.getElementById('a3AV');if(!av||document.getElementById('snA3Note'))return;var d=document.createElement('div');d.id='snA3Note';d.style.cssText='margin:10px 0 4px;padding:10px 14px;background:#F3EEEA;border-left:3px solid #C9A96E;font-size:15px;line-height:1.5;color:#4A4A4A;';d.innerHTML='<strong>Use your assessed value, not market value or what you paid.</strong> It&rsquo;s usually much lower. Find it on your TRIM notice or your county property appraiser&rsquo;s website.';av.parentNode.insertBefore(d,av);}
function sticky(){var c=document.getElementById('calculator');if(!c||document.getElementById('snA3Sticky'))return;var b=document.createElement('a');b.id='snA3Sticky';b.href='#calculator';b.textContent='ESTIMATE MY SAVINGS';b.style.cssText='display:none;position:fixed;left:16px;right:16px;z-index:9990;text-align:center;background:#4A4A4A;color:#FFFFFF;padding:14px 16px;font:600 14px/1 Montserrat,Roboto,Arial,sans-serif;letter-spacing:.1em;text-decoration:none;border-radius:2px;box-shadow:0 4px 14px rgba(0,0,0,.2);';document.body.appendChild(b);
b.addEventListener('click',function(e){e.preventDefault();ga('amendment3_sticky_click');var hd=0,hs=document.querySelectorAll('.da-header-fixed,header,#header');for(var j=0;j<hs.length;j++){var hr=hs[j].getBoundingClientRect(),hp=getComputedStyle(hs[j]).position;if((hp==='fixed'||hp==='sticky')&&hr.top<=0&&hr.bottom>hd)hd=hr.bottom;}window.scrollTo({top:c.getBoundingClientRect().top+window.scrollY-hd-12,behavior:'smooth'});});
var inView=false;function place(){var off=12,f=document.querySelectorAll('body > *, body > * > *');for(var i=0;i<f.length&&i<400;i++){var el=f[i];if(el===b)continue;var s=getComputedStyle(el);if(s.position==='fixed'&&s.display!=='none'&&s.visibility!=='hidden'){var r=el.getBoundingClientRect();if(r.height>0&&r.height<160&&r.width>window.innerWidth*0.6&&Math.abs(r.bottom-window.innerHeight)<4){off=Math.max(off,r.height+10);}}}b.style.bottom='calc('+off+'px + env(safe-area-inset-bottom))';b.style.display=(window.innerWidth<768&&!inView&&window.scrollY>300)?'block':'none';}
if('IntersectionObserver' in window){new IntersectionObserver(function(e){inView=e[0].isIntersecting;place();}).observe(c);}
window.addEventListener('scroll',function(){b.style.display=(window.innerWidth<768&&!inView&&window.scrollY>300)?'block':'none';},{passive:true});window.addEventListener('resize',place);setTimeout(place,1500);place();}
var started=false;function start(e){if(started)return;var c=document.getElementById('calculator');if(c&&c.contains(e.target)){started=true;ga('amendment3_calculator_start');}}
document.addEventListener('click',start,true);document.addEventListener('focusin',start,true);
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';if(/propertyupdates\.info\/104439/.test(h)){ga('amendment3_estimate_request_click',{cta_location:a.closest('#a3Out')?'result':'page'});}else if(/^tel:/i.test(h)){ga('phone_click',{page:'amendment-3'});}else if(/^sms:/i.test(h)){ga('text_click',{page:'amendment-3'});}else if(/^mailto:/i.test(h)){ga('email_click',{page:'amendment-3'});}},true);
function go(){relabel();note();sticky();var o=document.getElementById('a3Out');if(o&&!o.getAttribute('data-snobs')){o.setAttribute('data-snobs','1');new MutationObserver(outFix).observe(o,{childList:true,subtree:true});}}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',go);}else{go();}setTimeout(go,1500);})();


/* Lead tracking (11/10/26, fixed 11/11/26): watches the site's own form requests directly (the jQuery hook missed them) and sends GA4 "generate_lead" when the contact, home valuation or listing alerts form is submitted successfully. */
(function(){if(window.__snLead)return;window.__snLead=1;var map={contactpageemail:'contact_form',homevaluerequest:'home_valuation',listingalertsregistration:'listing_alerts'};
function lead(u,t){try{var m=/contactPageEmail|homeValueRequest|listingAlertsRegistration/i.exec(String(u||''));if(!m)return;if(/not valid|invalid|required|error|failed/i.test(String(t||'')))return;if(window.gtag)gtag('event','generate_lead',{lead_type:map[m[0].toLowerCase()],page_path:location.pathname,send_to:'G-VF4G6WMRJ6'});}catch(x){}}
var X=window.XMLHttpRequest&&XMLHttpRequest.prototype;if(X){var o=X.open;X.open=function(m,u){var x=this;try{if(/contactPageEmail|homeValueRequest|listingAlertsRegistration/i.test(String(u))){x.addEventListener('load',function(){if(x.status>=200&&x.status<300)lead(u,x.responseText);});}}catch(e){}return o.apply(this,arguments);};}
if(window.fetch){var f=window.fetch;window.fetch=function(r){var u=(r&&r.url)||r;var p=f.apply(this,arguments);try{if(/contactPageEmail|homeValueRequest|listingAlertsRegistration/i.test(String(u))){p.then(function(res){if(res&&res.ok)res.clone().text().then(function(t){lead(u,t);});}).catch(function(){});}}catch(e){}return p;};}})();

/* Call, text and email taps (11/11/26, Sonia approved): GA4 events on every page except Amendment 3, which tracks its own. */
(function(){if(/^\/content\/amendment-3/i.test(location.pathname))return;document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'',n=/^tel:/i.test(h)?'phone_click':/^sms:/i.test(h)?'text_click':/^mailto:/i.test(h)?'email_click':'';if(n&&window.gtag)gtag('event',n,{page_path:location.pathname,send_to:'G-VF4G6WMRJ6'});},true);})();

/* Neighborhoods menu: Davie, Plantation, Southwest Ranches (11/11/26, Sonia approved). The pages exist in Agent 3000 but were not in the menu, so Google and visitors could not find them. Remove this once they are added in Agent 3000. */
(function(){function mk(ref,href,txt){var a0=ref.querySelector(':scope > a');var li=document.createElement('li');li.className=ref.className;var a=document.createElement('a');a.href=href;a.textContent=txt;if(a0&&a0.className)a.className=a0.className;li.appendChild(a);return li;}
function run(){var ws=document.querySelectorAll('ul.submenu > li > a[href$="/content/weston"]');for(var i=0;i<ws.length;i++){var wl=ws[i].parentElement,ul=wl.parentElement;if(ul.getAttribute('data-sncity'))continue;ul.setAttribute('data-sncity','1');var f=function(p){var x=ul.querySelector(':scope > li > a[href$="'+p+'"]');return x?x.parentElement:null};
if(!f('/content/davie')){var c=f('/content/cooper-city');var n=mk(wl,'/content/davie','Davie');c?ul.insertBefore(n,c.nextSibling):ul.insertBefore(n,wl);}
if(!f('/content/plantation')){var p=f('/content/pembroke-pines');var n2=mk(wl,'/content/plantation','Plantation');p?ul.insertBefore(n2,p.nextSibling):ul.insertBefore(n2,wl);}
if(!f('/content/southwest-ranches')){ul.insertBefore(mk(wl,'/content/southwest-ranches','Southwest Ranches'),wl);}}}
try{run();}catch(e){}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){try{run();}catch(e){}});setTimeout(function(){try{run();}catch(e){}},1500);})();
/* Mobile menu: Agent 3000 caps .menu-top at 426px, hiding the last Neighborhoods links. Let it use the screen height and scroll if needed (11/11/26). */
(function(){try{var s=document.createElement('style');s.id='sn-mobile-menu-fix';s.textContent='@media (max-width:1025px){.menu-top{max-height:calc(100vh - 120px) !important;overflow-y:auto !important;-webkit-overflow-scrolling:touch;}}';(document.head||document.documentElement).appendChild(s);}catch(e){}})();
/* City page disclaimer (11/11/26, Sonia approved): "information should be verified" note right above the Equal Housing footer line on the city pages. Add more paths to P as pages are added. */
(function(){var P=/^\/content\/(cooper-city|davie|pembroke-pines|plantation|southwest-ranches|weston)\/?$/i;if(!P.test(location.pathname))return;
var T="The information on this page comes from Broward County public records, the MLS and Florida REALTORS® / MIAMI REALTORS® market reports, and is believed to be reliable but is not guaranteed. Prices, HOA fees, taxes, insurance, flood zones and school boundaries can change, so please verify everything with the county, the association and your own inspector, insurance agent and attorney before buying or selling.";
function run(){if(document.getElementById('sn-disclaimer'))return true;var ps=document.querySelectorAll('.content-box p'),f=null;for(var i=0;i<ps.length;i++)if(/Equal Housing Opportunity/i.test(ps[i].textContent))f=ps[i];if(!f)return false;var p=document.createElement('p');p.id='sn-disclaimer';if(f.className)p.className=f.className;var st=f.getAttribute('style');if(st)p.setAttribute('style',st);p.style.fontSize=p.style.fontSize||'0.85em';p.style.opacity='0.85';p.textContent=T;f.parentNode.insertBefore(p,f);return true;}
try{if(!run()){document.addEventListener('DOMContentLoaded',function(){try{run();}catch(e){}});setTimeout(function(){try{run();}catch(e){}},1500);}}catch(e){}})();(function(){try{if(/amendment-3/i.test(location.pathname))return;document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a'):null;if(!a)return;var h=a.getAttribute('href')||'';var n=/^tel:/i.test(h)?'phone_click':(/^sms:/i.test(h)?'text_click':(/^mailto:/i.test(h)?'email_click':''));if(n&&typeof gtag==='function'){gtag('event',n,{page_path:location.pathname});}},true);}catch(e){}})();


/* Mobile search: place the Filter / List view / Save search bar right under the header (12/1/26). Works with the matching rule in site.css. */
(function(){
  function snTopBar(){
    var b=document.getElementById('mobile-button-container');
    if(!b||!document.body)return;
    var h=document.querySelector('.header-top-left');
    var t=h?Math.max(0,Math.round(h.getBoundingClientRect().bottom)-1):44;
    document.documentElement.style.setProperty('--sn-hdr',t+'px');
    document.body.classList.add('sn-topbar');
  }
  if(document.readyState!=='loading')snTopBar();else document.addEventListener('DOMContentLoaded',snTopBar);
  window.addEventListener('load',snTopBar);
  window.addEventListener('resize',snTopBar);
  setTimeout(snTopBar,1500);
})();


/* Market Update page (/content/market-update), 12/1/26: numbers load from the Google Sheet
   "Website Market Update - Data" in Brain 2, so monthly updates need no website login.
   The sign-up box submits through the site's Property Alerts form (laForm). */
(function(){
  var SHEET='1Lg5gDIRnGOZk_PxKkNJ9iJuiyjdLrI7gu_HO3dSNgQg';
  function run(){
    var box=document.getElementById('sn-market');
    if(!box||box.getAttribute('data-done'))return;
    box.setAttribute('data-done','1');
    box.innerHTML='<p style="color:#777">Loading the latest numbers...</p>';
    fetch('https://docs.google.com/spreadsheets/d/'+SHEET+'/gviz/tq?tqx=out:csv&sheet=Sheet1',{cache:'no-store'})
      .then(function(r){return r.text()})
      .then(function(t){render(box,parse(t))})
      .catch(function(){box.innerHTML='<p>The latest numbers are loading slowly. Call or text me at <a href="tel:9547374106">954.737.4106</a> and I will send them to you.</p>'});
  }
  function parse(t){
    var rows=[],row=[],f='',q=false;
    for(var i=0;i<t.length;i++){var c=t[i];
      if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}
      else if(c=='"')q=true;else if(c==','){row.push(f);f=''}
      else if(c=='\n'){row.push(f);rows.push(row);row=[];f=''}else if(c!='\r')f+=c}
    if(f||row.length){row.push(f);rows.push(row)}
    var h=rows.shift(),meta={},data=[];
    rows.forEach(function(r){var o={};h.forEach(function(k,j){o[k]=r[j]||''});
      if(o.county=='_meta')meta[o.type]=o.median;else if(o.county)data.push(o)});
    return {meta:meta,data:data};
  }
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function render(box,d){
    var by={},order=[];
    d.data.forEach(function(r){if(!by[r.county]){by[r.county]=[];order.push(r.county)}by[r.county].push(r)});
    var h='<div class="snm-head"><span class="snm-badge">Updated with '+esc(d.meta.month||'')+' data</span></div>';
    order.forEach(function(c){
      var take='';
      h+='<div class="snm-card"><h2 class="snm-county">'+esc(c)+' County</h2><div class="snm-grid">';
      by[c].forEach(function(r){
        if(r.takeaway)take=r.takeaway;
        h+='<div class="snm-cell"><div class="snm-type">'+esc(r.type)+'</div>'+
          '<div class="snm-price">'+esc(r.median)+'</div>'+
          '<div class="snm-sub">Median price, '+esc(r.change)+' from last year</div>'+
          '<div class="snm-line"><b>'+esc(r.days)+' days</b> to go under contract (was '+esc(r.days_prior)+')</div>'+
          '<div class="snm-line"><b>'+esc(r.inventory)+' months</b> of inventory, a '+esc(r.market)+'</div></div>';
      });
      h+='</div>'+(take?'<p class="snm-take">'+esc(take)+'</p>':'')+'</div>';
    });
    h+='<div class="snm-signup" id="snm-signup"><h2>Get this market update every month</h2>'+
      '<p>Plus the numbers for your own neighborhood, sent by me personally. No spam, unsubscribe anytime.</p>'+
      '<div class="snm-form"><input id="snm-name" type="text" placeholder="Your name" autocomplete="name">'+
      '<input id="snm-email" type="email" placeholder="Your email" autocomplete="email">'+
      '<input id="snm-area" type="text" placeholder="Your city or neighborhood (optional)">'+
      '<button type="button" id="snm-btn">Send me the monthly update</button></div><p id="snm-msg" class="snm-msg"></p></div>'+
      '<p class="snm-src">Source: MIAMI REALTORS&reg; '+esc(d.meta.month||'')+' reports'+(d.meta.released?', released '+esc(d.meta.released):'')+
      '. Under 5 months of inventory favors sellers, over 9 favors buyers. Information deemed reliable but not guaranteed; please verify.</p>';
    box.innerHTML=h;
    document.getElementById('snm-btn').addEventListener('click',signup);
  }
  function signup(){
    var n=document.getElementById('snm-name').value.trim(),e=document.getElementById('snm-email').value.trim(),a=document.getElementById('snm-area').value.trim(),m=document.getElementById('snm-msg');
    if(!n||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){m.textContent='Please enter your name and a valid email.';return}
    var ln=document.getElementById('laName'),le=document.getElementById('laEmail'),ld=document.getElementById('laDesc'),lb=document.getElementById('laBtn');
    if(!ln||!le||!ld||!lb){location.href='/contact';return}
    ln.value=n;le.value=e;ld.value='Monthly market update sign-up (Market Update page).'+(a?' Area: '+a+'.':'');
    lb.click();
    try{if(window.gtag)gtag('event','generate_lead',{form:'market_update_signup'})}catch(x){}
    m.textContent='Thank you, '+n.split(' ')[0]+'! You are on the list for the monthly market update.';
    document.getElementById('snm-btn').disabled=true;
  }
  if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run);
  window.addEventListener('load',run);
})();

/* 12/2/26 (Sonia approved): /index.php is the same page as the home page, so point its canonical at "/"; give images with no alt an empty alt (decorative). */
(function(){try{function c(){if(/^\/index\.php$/i.test(location.pathname)){var l=document.querySelector('link[rel="canonical"]');if(!l){l=document.createElement('link');l.rel='canonical';document.head.appendChild(l);}l.href='https://sonianovoa.com/';}}function a(){var im=document.querySelectorAll('img:not([alt])');for(var i=0;i<im.length;i++)im[i].setAttribute('alt','');}c();a();document.addEventListener('DOMContentLoaded',function(){c();a();});window.addEventListener('load',function(){c();a();});}catch(e){}})();

/* Home page address search (12/3/26, Sonia approved): the seller hero hid Agent 3000's "Address, City, Zip, Community or MLS Number" box, and visitors (and Sonia) use it to look up a specific home. Put it back inside the hero, right under the two buttons, with its own autocomplete; the extra "Advanced Customizable Search" link is left out because SEARCH HOMES already goes there. */
(function(){try{if(!/^\/(index\.php)?$/i.test(location.pathname))return;var n=0;function f(){var s=document.getElementById('daSearch'),box=document.querySelector('.snh'),b=box&&box.querySelector('.b');if(!s||!b){if(++n<40)setTimeout(f,250);return;}if(s.parentNode!==box||s.previousElementSibling!==b){b.parentNode.insertBefore(s,b.nextSibling);}s.style.display='';var a=s.querySelector('#advSearch');if(a)a.style.display='none';var i=s.querySelector('#locationSearch');if(i){i.setAttribute('aria-label','Search by address, city, ZIP, community or MLS number');}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f();window.addEventListener('load',function(){n=0;f();});}catch(e){}})();

/* 12/3/26 (Sonia approved, Bing): Agent 3000 prints a second <title> on every page; keep only the first. */
(function(){try{function t(){var l=document.querySelectorAll("title");for(var i=1;i<l.length;i++)l[i].parentNode.removeChild(l[i]);}t();document.addEventListener("DOMContentLoaded",t);}catch(e){}})();
