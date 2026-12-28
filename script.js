var WHATSAPP="234XXXXXXXXXX";
var heroVideos=[
"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"];
var popupVideos=[
"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"];
var scrollVideos=[
{title:"🎒 Bags For Everyone",text:"Men, women, boys and girls bags",src:heroVideos[1]},
{title:"💻 Laptop & Office Bags",text:"Strong bags for work and school",src:heroVideos[2]},
{title:"✨ New Designer Bags",text:"See our latest collection",src:heroVideos[0]}];
var products=[
{name:"Pink Leather Handbag",price:25000,old:35000,cat:"women handbag",key:"pink lady fashion women",desc:"Elegant handbag for women.",img:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700"},
{name:"Luxury Shoulder Bag",price:32000,old:45000,cat:"women handbag designer",key:"luxury shoulder designer women",desc:"Premium designer shoulder bag.",img:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=700"},
{name:"Black Office Tote Bag",price:28000,old:40000,cat:"women tote office laptop",key:"black work laptop women",desc:"Spacious tote for office and laptop.",img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700"},
{name:"Brown Tote Bag",price:23000,old:32000,cat:"women tote office",key:"brown big shopping women",desc:"Strong tote for shopping and office.",img:"https://images.unsplash.com/photo-1591561954557-26941169b49e?w=700"},
{name:"Mini Crossbody Bag",price:15000,old:22000,cat:"women girls mini handbag",key:"small crossbody party girls",desc:"Cute mini bag.",img:"https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=700"},
{name:"Men Laptop Backpack",price:35000,old:48000,cat:"men laptop office school",key:"man male backpack computer",desc:"Strong laptop backpack for men, office and school.",img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700"},
{name:"Laptop Bag",price:30000,old:42000,cat:"men women laptop office",key:"computer laptop briefcase",desc:"Padded laptop bag for work and travel.",img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700"},
{name:"Boys School Backpack",price:18000,old:25000,cat:"boys school",key:"boy children school backpack",desc:"Strong school bag for boys.",img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700"},
{name:"Girls School Backpack",price:18000,old:25000,cat:"girls school",key:"girl children school backpack",desc:"Beautiful school bag for girls.",img:"https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=700"}];
var bagSections=[
{id:"men",title:"👨 Men Bags"},{id:"women",title:"👩 Women Bags"},
{id:"laptop",title:"💻 Laptop Bags"},{id:"school",title:"🎒 School Bags"},
{id:"handbag",title:"👜 Handbags"},{id:"designer",title:"✨ Designer Products"}];
var currentCat="all",selectedBag=0,heroIndex=0,popupIndex=0;
var supportTimer=null,xTimer=null,cart=[];
try{cart=JSON.parse(localStorage.getItem("zikkymoreCart")||"[]")}catch(e){cart=[]}
function el(id){return document.getElementById(id)}
function money(n){return "₦"+Number(n).toLocaleString()}
function closeModal(id){el(id).style.display="none"}
function secureVideo(v){
 if(!v)return;v.controls=false;v.removeAttribute("controls");
 v.setAttribute("controlsList","nodownload nofullscreen noremoteplayback");
 v.setAttribute("disablePictureInPicture","");v.disablePictureInPicture=true;
 v.oncontextmenu=function(){return false};
}
function secureAllVideos(){document.querySelectorAll("video").forEach(secureVideo)}
document.addEventListener("contextmenu",function(e){if(e.target.tagName==="VIDEO")e.preventDefault()});
function cardHTML(p){
 var i=products.indexOf(p);
 return '<div class="card"><img src="'+p.img+'"><div class="info">'
 +'<span class="badge">Available</span><h3 style="margin-top:10px">'+p.name+'</h3>'
 +'<p class="price">'+money(p.price)+' <span class="old">'+money(p.old)+'</span></p>'
 +'<button class="view" onclick="openBag('+i+')">View Bag</button>'
 +'<button class="add" onclick="addToCart('+i+',\'As shown in picture\',1)">Add to Cart</button></div></div>';
}
function videoHTML(v){
 return '<div class="videoSection"><div class="videoBanner">'
 +'<video class="scrollVideo" src="'+v.src+'" autoplay muted loop playsinline preload="auto"></video>'
 +'<div class="videoText"><h2>'+v.title+'</h2><p>'+v.text+'</p></div></div></div>';
}
function playAllVideos(){
 secureAllVideos();
 document.querySelectorAll("video").forEach(function(v){
  if(v.id==="supportVideo")return;
  v.muted=true;v.loop=true;v.setAttribute("playsinline","");
  v.play().catch(function(){});
 });
}
function watchVideos(){playAllVideos()}
function showBags(){
 el("helpPage").style.display="none";el("shop").style.display="block";
 var q=el("searchInput").value.toLowerCase().trim();
 var isHome=(currentCat==="all"&&q==="");
 el("heroSection").style.display=isHome?"flex":"none";
 el("featuresSection").style.display=isHome?"grid":"none";
 var filtered=products.filter(function(p){
  return p.name.toLowerCase().indexOf(q)>-1||p.key.indexOf(q)>-1||p.cat.indexOf(q)>-1;});
 if(el("sortSelect").value==="low")filtered.sort(function(a,b){return a.price-b.price});
 if(el("sortSelect").value==="high")filtered.sort(function(a,b){return b.price-a.price});
 if(q!==""||currentCat!=="all"){
  var list=filtered.filter(function(p){return currentCat==="all"||p.cat.split(" ").indexOf(currentCat)>-1});
  el("shop").innerHTML='<section><div class="sectionTitle"><h2>'+(q?"Search Results":"Selected Bags")
  +'</h2><span>'+list.length+' bag(s)</span></div><div class="grid">'
  +(list.length?list.map(cardHTML).join(""):"<p>No bag found.</p>")
  +'</div></section>'+videoHTML(scrollVideos[0]);
  playAllVideos();return;
 }
 var html="",videoCount=0;
 bagSections.forEach(function(sec,index){
  var list=filtered.filter(function(p){return p.cat.split(" ").indexOf(sec.id)>-1});
  if(!list.length)return;
  html+='<section><div class="sectionTitle"><h2>'+sec.title+'</h2><span>'+list.length+' item(s)</span></div>'
       +'<div class="grid">'+list.map(cardHTML).join("")+'</div></section>';
  if((index+1)%2===0&&videoCount<scrollVideos.length){html+=videoHTML(scrollVideos[videoCount]);videoCount++;}
 });
 if(videoCount<scrollVideos.length)html+=videoHTML(scrollVideos[videoCount]);
 el("shop").innerHTML=html;playAllVideos();
}
function setCat(c,btn){
 currentCat=c;
 document.querySelectorAll(".cat").forEach(function(b){b.classList.remove("active")});
 if(btn)btn.classList.add("active");
 showBags();window.scrollTo({top:0,behavior:"smooth"});
}
function goHome(){el("searchInput").value="";setCat("all",el("homeBtn"))}
function openHelp(){
 el("helpPage").style.display="block";el("shop").style.display="none";
 el("heroSection").style.display="none";el("featuresSection").style.display="none";
 window.scrollTo({top:0,behavior:"smooth"});
}
function chatHelp(){window.open("https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent("Hello ZikkyMore, I need help"))}
function playHero(){
 secureVideo(el("heroVideo"));el("heroVideo").muted=true;el("heroVideo").loop=true;
 el("heroVideo").src=heroVideos[heroIndex];
 el("heroVideo").play().catch(function(){});
}
el("heroVideo").addEventListener("ended",function(){
 heroIndex=(heroIndex+1)%heroVideos.length;playHero();playAllVideos();
});
function showSupport(){
 el("supportModal").style.display="block";
 el("closeSupportBtn").style.display="none";
 document.body.style.overflow="hidden";
 var v=el("supportVideo");secureVideo(v);v.muted=true;v.loop=false;
 v.src=popupVideos[popupIndex];popupIndex=(popupIndex+1)%popupVideos.length;
 v.load();v.currentTime=0;
 var p=v.play();
 if(p)p.catch(function(){setTimeout(function(){v.play().catch(function(){})},500)});
 clearTimeout(xTimer);
 xTimer=setTimeout(function(){el("closeSupportBtn").style.display="block"},5000);
}
function scheduleSupport(seconds){clearTimeout(supportTimer);supportTimer=setTimeout(showSupport,seconds*1000)}
function closeSupport(){
 clearTimeout(xTimer);el("supportVideo").pause();
 el("supportModal").style.display="none";document.body.style.overflow="auto";
 scheduleSupport(30*60);playAllVideos();
}
function supportNow(){
 closeSupport();
 window.open("https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent("Hello ZikkyMore, I want to support your shop"));
}
function openBag(i){
 selectedBag=i;el("mImg").src=products[i].img;el("mName").textContent=products[i].name;
 el("mPrice").textContent=money(products[i].price);el("mDesc").textContent=products[i].desc;
 el("viewModal").style.display="block";
}
function addFromView(){
 addToCart(selectedBag,el("colorSelect").value,Number(el("qtyInput").value)||1);
 closeModal("viewModal");
}
function addToCart(i,colour,quantity){
 var p=products[i],found=null;
 cart.forEach(function(x){if(x.name===p.name&&x.colour===colour)found=x});
 if(found)found.qty+=quantity;
 else cart.push({name:p.name,price:p.price,img:p.img,colour:colour,qty:quantity});
 saveCart();alert(p.name+" added to cart 🛒");
}
function saveCart(){
 try{localStorage.setItem("zikkymoreCart",JSON.stringify(cart))}catch(e){}
 var totalQty=0;cart.forEach(function(x){totalQty+=x.qty});
 el("cartCount").textContent=totalQty;
}
function openCart(){el("cartModal").style.display="block";showCart()}
function showCart(){
 el("cartItems").innerHTML=!cart.length?"<p>Your cart is empty.</p>":
 cart.map(function(x,i){
  return '<div class="cartItem"><img src="'+x.img+'"><div style="flex:1"><b>'+x.name+'</b><br>'
  +'<small>Colour: '+x.colour+'</small><br><b>'+money(x.price*x.qty)+'</b><br>'
  +'<button class="remove" onclick="removeItem('+i+')">Remove</button></div>'
  +'<div><button class="qtyBtn" onclick="changeQty('+i+',-1)">-</button> <b>'+x.qty+'</b> '
  +'<button class="qtyBtn" onclick="changeQty('+i+',1)">+</button></div></div>';
 }).join("");
 var total=0;cart.forEach(function(x){total+=x.price*x.qty});
 el("cartTotal").textContent=money(total);saveCart();
}
function changeQty(i,n){cart[i].qty+=n;if(cart[i].qty<1)cart.splice(i,1);showCart()}
function removeItem(i){cart.splice(i,1);showCart()}
function openCheckout(){
 if(!cart.length){alert("Your cart is empty.");return}
 closeModal("cartModal");el("checkoutModal").style.display="block";
 var total=0;cart.forEach(function(x){total+=x.price*x.qty});
 el("checkoutTotal").textContent=money(total);
}
function backToCart(){closeModal("checkoutModal");openCart()}
function sendToWhatsApp(){
 var name=el("custName").value,phone=el("custPhone").value;
 var state=el("custState").value,area=el("custArea").value;
 var address=el("custAddress").value,note=el("custNote").value;
 if(!name||!phone||!state||!area||!address){alert("Fill full name, phone, state, area and address");return}
 var total=0;cart.forEach(function(x){total+=x.price*x.qty});
 var items=cart.map(function(x,i){
  return (i+1)+". "+x.name+"\nColour: "+x.colour+"\nQuantity: "+x.qty+"\nAmount: "+money(x.price*x.qty);
 }).join("\n\n");
 var msg="Hello ZikkyMore, I want to order:\n\n"+items+"\n\nTOTAL: "+money(total)
 +"\n\nFull Name: "+name+"\nPhone: "+phone+"\nState: "+state+"\nArea: "+area
 +"\nDelivery Address: "+address+"\nNote: "+(note||"None");
 window.open("https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(msg));
}
showBags();secureAllVideos();saveCart();playHero();playAllVideos();scheduleSupport(10);