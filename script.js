var EVENTS = [
  {m:"Dec", d:"2",  title:"Be the Light", body:"Join us for an inspiring evening as we celebrate the Christmas season together. Enjoy Christmas music and a sing along as we discover meaningful ways to Light the World, support the Giving Machines, and share the Light of Christ this Christmas season. All are invited.", time:"Wednesday, 7:00 PM", audience:"public", where:"Lake St. Louis Stake Center, 1401 S. Henke Road, Lake St. Louis, MO 63367", img:"images/be-the-light-flyer.jpg", imgAlt:"Flyer for Be the Light, December 2 at 7:00 PM", portrait:true},
  {m:"Dec", d:"6", title:"First Presidency\u2019s Christmas Devotional", body:"The First Presidency invites General Authorities and General Officers to speak in this prerecorded devotional focused on the birth of Jesus Christ at the start of the Christmas season.", time:"Sunday, 7:00 PM (6:00 PM Mountain Time)", audience:"public", where:"Watch online", link:"https://newsroom.churchofjesuschrist.org/event/first-presidencys-christmas-devotional-2026", linkText:"Event Details and How to Watch", img:"images/first-presidency-christmas-devotional.jpg", imgAlt:"Mary and Joseph traveling to Bethlehem. Image courtesy of The Church of Jesus Christ of Latter-day Saints."},
  {m:"Dec", d:"10", end:"Jan 1", title:"St. Louis Light the World Giving Machines", img:"images/giving-machine.jpg", imgAlt:"A Light the World Giving Machine decorated for Christmas, with people smiling beside it", body:"Choose an item, change a life. Giving Machines look like vending machines, but each item you pick is a donation to local and global charities. Stop by and give, or invite a friend to come with you.", time:"December 10 to January 1", audience:"public", where:"West County Center, 80 West County Center Dr, Des Peres, MO 63131", link:"https://www.churchofjesuschrist.org/welcome/christmas/light-the-world/giving-machines?lang=eng", linkText:"About the Giving Machines"},
  {m:"Dec", d:"12", title:"Stake Conference: Adult Session", body:"The adult session of our Lake St. Louis Stake Conference.", time:"7:00 PM", audience:"adults", where:"Lake St. Louis Stake Center, 1401 S. Henke Road, Lake St. Louis, MO 63367"},
  {m:"Dec", d:"13", title:"Stake Conference: Session for All", body:"Everyone is welcome. This session is broadcast to your regular meetinghouse and is also in person at the Warrenton building.", time:"10:00 AM to 12:00 PM", audience:"public", where:"Your regular meetinghouse (broadcast) or the Warrenton building (in person)"}
];

function badge(a){ if(a==="adults") return '<span class="badge">For adults</span>'; return a==="signup" ? '<span class="badge members">Sign-up required</span>' : '<span class="badge">Open to everyone</span>'; }
function card(e){
  var extra = '';
  var pic = e.img ? '<img class="ev-pic'+(e.portrait?' portrait':'')+'" src="'+e.img+'" alt="'+e.imgAlt+'">' : '';
  var lnk = e.link ? '<p><a class="more" href="'+e.link+'" target="_blank" rel="noopener">'+e.linkText+'</a></p>' : '';
  var thumb = '';
  return '<article class="event"><div class="date'+(e.end?' range':'')+'">'+(e.end?'<div class="rl"><span>'+e.m+'</span> <b>'+e.d+'</b></div><div class="rl"><span>to '+e.end.split(' ')[0]+'</span> <b>'+e.end.split(' ')[1]+'</b></div>':'<span>'+e.m+'</span><b>'+e.d+'</b>')+'</div><div><h3>'+e.title+'</h3><p><b>'+e.time+'</b></p><p>'+e.body+'</p><p>'+e.where+'</p><div class="badges">'+badge(e.audience)+extra+'</div>'+lnk+pic+thumb+'</div></article>';
}
function renderAll(filter){
  var list = EVENTS.filter(function(e){ return filter==="all" || e.audience===filter; });
  document.getElementById("all-events").innerHTML = list.map(card).join("");
}
document.getElementById("home-events").innerHTML = EVENTS.slice(0,5).map(card).join("");
renderAll("all");
document.querySelectorAll(".chip").forEach(function(b){
  b.addEventListener("click", function(){
    document.querySelectorAll(".chip").forEach(function(x){ x.setAttribute("aria-pressed","false"); });
    b.setAttribute("aria-pressed","true");
    renderAll(b.getAttribute("data-filter"));
  });
});


var MISSIONARIES = [
  ["Sister Elizabeth Quinney","Arizona Gilbert Mission","2028-04"],
  ["Elder Owen Scanlon","California Riverside Mission","2028-10"],
  ["Sister Brooklynn Allen","California Sacramento Mission","2027-11"],
  ["Elder Ronald and Sister Anita Dayton","New Jersey Morristown Mission","2028-07"],
  ["Elder Alexander Hinchcliff","Germany Hamburg Mission","2027-11"],
  ["Elder Ethan Barker","California Ventura Mission","2028-03"],
  ["Elder Ross Barker","Canada Edmonton Mission","2028-06"],
  ["Elder Ethan Hunt","Arizona Gilbert Mission","2027-03"],
  ["Elder Tristan Kelder","Arizona Flagstaff Mission","2028-07"],
  ["Elder Ethan Haarbrink","Ecuador Guayaquil West Mission","2027-09"],
  ["Sister Aspen Hale","Arizona Flagstaff Mission","2027-09"],
  ["Elder Jake Johnson","Brazil Fortaleza East Mission","2027-08"],
  ["Elder Casey McClaine","California Fresno Mission","2028-03"],
  ["Elder Carter Steinagel","Washington DC South Mission","2027-07"],
  ["Elder Jack Tilton","Chile Santiago North Mission","2028-05"],
  ["Elder Jacob Mayer","Utah Orem Mission","2027-10"],
  ["Elder Braden Palmer","Brazil Teresina Mission","2027-10"],
  ["Sister Rebekah Vail","South Carolina Columbia Mission","2027-01"],
  ["Elder Hazen Quist","M\u00e9xico Xalapa Mission","2028-06"],
  ["Elder Braxton Skinner","Washington DC North Mission","2028-03"],
  ["Elder Christopher Thompson","Brazil Curitiba South Mission","2027-07"],
  ["Elder Oliver King","Nevada Las Vegas West Mission","2027-07"],
  ["Sister Ashley Hunter","California Roseville Mission",""],
  ["Elder Evan Elmore","Brazil Ribeir\u00e3o Preto Mission",""],
  ["Elder Carter Drysdale","M\u00e9xico M\u00e9xico City North Mission",""],
  ["Elder Simon Furniss","Arizona Phoenix East Mission",""],
  ["Elder Bradley Nelson","Montana Billings Mission",""],
  ["Elder Maxwell Hunt","Germany Frankfurt Mission",""],
  ["Elder Cooper Jackson","California Fresno Mission",""],
  ["Elder Benjamin Rhoades","Greece Athens Mission",""],
  ["Sister Christi Dyer","California Anaheim Mission",""],
  ["Elder Joseph Spencer","Virginia Norfolk Mission",""],
  ["Elder Isaac Patton","Belgium/Netherlands Mission",""]
];
var MONTHS=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function fmtRet(r){ if(!r) return "Return date to come"; var a=r.split("-"); return "Return date: "+MONTHS[+a[1]-1]+" "+a[0]; }
MISSIONARIES.sort(function(a,b){ if(!a[2]&&!b[2]) return a[0].split(" ").pop().localeCompare(b[0].split(" ").pop()); if(!a[2]) return 1; if(!b[2]) return -1; return a[2]<b[2]?-1:a[2]>b[2]?1:0; });
function plain(t){ return t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z]/g,""); }
function mInfo(full){
  var m=full.match(/^(Elder|Sister)\s+(.+?)\s+and\s+(Elder|Sister)\s+(.+?)\s+(\S+)$/);
  if(m){ return {cap:m[1]+" and "+m[3]+" "+m[5], ini:m[2][0]+m[4][0], emails:[m[2]+" "+m[5], m[4]+" "+m[5]]}; }
  var p=full.split(" "), title=p[0], last=p[p.length-1], first=p.slice(1,-1).join(" ");
  return {cap:title+" "+last, ini:first[0]+last[0], emails:[first+" "+last]};
}
document.getElementById("missionary-list").innerHTML = MISSIONARIES.map(function(m){
  var i=mInfo(m[0]);
  var mail=i.emails.map(function(n){ var a=n.split(" "); var e=plain(a.slice(0,-1).join(""))+"."+plain(a[a.length-1])+"@missionary.org"; return '<a href="mailto:'+e+'">'+e+'</a>'; }).join("<br>");
  var photo=m[3]?'<img src="'+m[3]+'" alt="'+i.cap+'">':'<span class="ini">'+i.ini+'</span>';
  return '<figure class="mtile"><div class="mphoto" tabindex="0">'+photo+'<div class="mdetail"><div><b>Mission</b>'+m[1]+'</div><div><b>Return Date</b>'+fmtRet(m[2]).replace("Return date: ","").replace("Return date to come","To come")+'</div><div><b>Email</b>'+mail+'</div></div></div><figcaption>'+i.cap+'</figcaption></figure>';
}).join("");

var PAGES = ["home","about","events","get-involved","youth","children","ysa","missionaries","contact"];
function route(){
  var h = (location.hash||"#home").slice(1);
  if(PAGES.indexOf(h)<0) h = "home";
  PAGES.forEach(function(p){
    document.getElementById("page-"+p).classList.toggle("active", p===h);
    var a = document.querySelector('[data-nav="'+p+'"]');
    if(p===h){ a.setAttribute("aria-current","page"); } else { a.removeAttribute("aria-current"); }
  });
  var sub = document.querySelector(".has-sub");
  if(sub) sub.classList.toggle("on", ["get-involved","youth","children","ysa"].indexOf(h)>-1);
  window.scrollTo(0,0);
}

(function(){
  var hs=document.querySelector(".has-sub"); if(!hs) return;
  var link=hs.querySelector("a"), sub=hs.querySelector(".sub"), t=null;
  function open(){ clearTimeout(t); hs.classList.add("open"); }
  function later(){ clearTimeout(t); t=setTimeout(function(){ hs.classList.remove("open"); },350); }
  [link,sub].forEach(function(el){ el.addEventListener("mouseenter",open); el.addEventListener("mouseleave",later); });
  link.addEventListener("click",open);
  sub.querySelectorAll("a").forEach(function(a){ a.addEventListener("click",function(){ clearTimeout(t); hs.classList.remove("open"); }); });
  document.addEventListener("click",function(e){ if(!hs.contains(e.target)){ clearTimeout(t); hs.classList.remove("open"); } });
})();
window.addEventListener("hashchange", route);
route();
