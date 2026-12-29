const WA="2347049901072";
let cat="All",cart=[],currentBag=0,qty=1;
const FALLBACK="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80";
const categoryImages={
Women:["photo-1584917865442-de89df76afd3","photo-1548036328-c9fa89d128fa","photo-1591561954557-26941169b49e","photo-1594223274512-ad4803739b7c","photo-1566150905458-1bf1fc113f0d","photo-1547949003-9792a18a2601","photo-1590739225287-bd31519780c3","photo-1590874103328-eac38a683ce7"],
Men:["photo-1553062407-98eeb64c6a62","photo-1547949003-9792a18a2601","photo-1590874103328-eac38a683ce7","photo-1553735558-847e83e2a77f","photo-1581605405669-fcdf81165afa","photo-1491637639811-60e2756cc1c7"],
Boys:["photo-1581605405669-fcdf81165afa","photo-1553062407-98eeb64c6a62","photo-1491637639811-60e2756cc1c7","photo-1590874103328-eac38a683ce7"],
Girls:["photo-1591561954557-26941169b49e","photo-1584917865442-de89df76afd3","photo-1548036328-c9fa89d128fa","photo-1594223274512-ad4803739b7c","photo-1566150905458-1bf1fc113f0d"],
Laptop:["photo-1553062407-98eeb64c6a62","photo-1547949003-9792a18a2601","photo-1590874103328-eac38a683ce7","photo-1491637639811-60e2756cc1c7"],
School:["photo-1581605405669-fcdf81165afa","photo-1553062407-98eeb64c6a62","photo-1491637639811-60e2756cc1c7","photo-1590874103328-eac38a683ce7"],
Travel:["photo-1553735558-847e83e2a77f","photo-1547949003-9792a18a2601","photo-1553062407-98eeb64c6a62","photo-1590874103328-eac38a683ce7"]
};
const bagTypes=[
["Luxury Ladies Handbag","Women",18500],["Elegant Shoulder Bag","Women",16500],["Women Tote Bag","Women",14500],["Designer Handbag","Women",24500],["Party Clutch Purse","Women",12500],["Women Mini Bag","Women",13500],["Women Office Tote","Women",19500],["Women Crossbody Bag","Women",15500],["Women Bucket Bag","Women",17500],["Women Chain Bag","Women",20500],
["Men Leather Backpack","Men",19500],["Men Crossbody Bag","Men",15500],["Men Office Bag","Men",22500],["Men Waist Bag","Men",9500],["Men Chest Bag","Men",12500],["Men Gym Bag","Men",18500],["Men Laptop Backpack","Men",23500],["Men Messenger Bag","Men",17500],
["Boys School Backpack","Boys",13500],["Boys Cartoon Backpack","Boys",11500],["Boys Sports Bag","Boys",14500],["Boys Laptop Backpack","Boys",17500],["Boys Mini Backpack","Boys",10500],["Boys Travel Bag","Boys",16500],
["Girls Mini Handbag","Girls",12500],["Girls Crossbody Bag","Girls",13500],["Girls School Backpack","Girls",14500],["Girls Party Purse","Girls",10500],["Girls Tote Bag","Girls",11500],["Girls Cartoon Bag","Girls",9500],
["Laptop Bag 15.6 Inch","Laptop",17500],["Office Laptop Backpack","Laptop",22500],["Anti Theft Laptop Bag","Laptop",24500],["Laptop Tote Bag","Laptop",19500],["Laptop Briefcase","Laptop",26500],["Waterproof Laptop Bag","Laptop",21500],
["School Bag Quality","School",14500],["Student Backpack","School",15500],["School Lunch Bag","School",8500],["School Trolley Bag","School",24500],["College Backpack","School",17500],
["Travel Bag Large","Travel",25500],["Weekend Travel Bag","Travel",23500],["Travel Hand Luggage","Travel",32500],["Men Travel Duffel","Travel",28500],["Travel Backpack","Travel",24500],["Foldable Travel Bag","Travel",15500],["Women Travel Tote","Travel",20500],
["Premium Handbag","Women",28500],["Classic School Bag","School",12500]];
const colours=["Black","Brown","Red","Pink","White","Blue","Gold","Green"];
let catCount={};
const bags=bagTypes.slice(0,50).map((t,i)=>{
catCount[t[1]]=(catCount[t[1]]||0)+1;
let imgs=categoryImages[t[1]];
let imgId=imgs[(catCount[t[1]]-1)%imgs.length];
return {
name:t[0]+" - "+colours[i%colours.length],cat:t[1],price:t[2],stock:80,
old:Math.round(t[2]*1.7/500)*500,
img:"https://images.unsplash.com/"+imgId+"?auto=format&fit=crop&w=600&q=80"}});
const money=n=>"₦"+n.toLocaleString();
const cartTotal=()=>cart.reduce((s,x)=>s+bags[x.i].price*x.qty,0);
function card(b){let i=bags.indexOf(b),off=Math.round((1-b.price/b.old)*100);
return `<div class="card"><span class="off">-${off}%</span>
<img loading="lazy" src="${b.img}" onerror="this.onerror=null;this.src='${FALLBACK}'" onclick="viewCart(${i})">
<div class="name">${b.name}</div><div class="price">${money(b.price)}</div>
<div class="old">${money(b.old)}</div><div class="stars">★★★★★ (120)</div>
<div class="stock">${b.stock} pieces available</div>
<div class="btns"><button class="viewcart" onclick="viewCart(${i})">View Cart</button></div></div>`}
function show(){let q=document.getElementById("q").value.toLowerCase();
let list=bags.filter(b=>(cat=="All"||b.cat==cat)&&(b.name+" "+b.cat).toLowerCase().includes(q)).slice(0,50);
grid.innerHTML=list.length?list.slice(0,25).map(card).join(""):"<p>No bag found</p>";
grid2.innerHTML=list.slice(25,50).map(card).join("")}
function filterCat(c,btn){cat=c;closeHelp();
document.querySelectorAll("#navbar button").forEach(b=>b.classList.remove("active"));
if(btn)btn.classList.add("active");show();flash.scrollIntoView()}
function openHelp(){helpSection.style.display="block";shopWrap.style.display="none";footer.style.display="none";window.scrollTo({top:0,behavior:"smooth"})}
function closeHelp(){helpSection.style.display="none";shopWrap.style.display="block";footer.style.display="block"}
function viewCart(i){currentBag=i;qty=1;let b=bags[i];
bagImg.onerror=function(){this.onerror=null;this.src=FALLBACK};
bagImg.src=b.img;bagName.innerText=b.name;
bagPrice.innerText=money(b.price);bagOld.innerText=money(b.old);
bagStock.innerText=b.stock+" pieces available";
qtyNum.value=qty;qtyNum.max=b.stock;qtyWarning.innerText="";
bagTotal.innerText=money(b.price);bagModal.style.display="flex"}
function checkQty(){let b=bags[currentBag];
if(qty>b.stock){qtyWarning.innerText="⚠️ Quantity limited. Only "+b.stock+" pieces available.";return false}
if(qty<1){qtyWarning.innerText="Please enter at least 1 piece.";return false}
qtyWarning.innerText="";bagTotal.innerText=money(b.price*qty);return true}
function changeQty(n){let b=bags[currentBag];
if(n>0&&qty>=b.stock){qty=b.stock;qtyNum.value=qty;
qtyWarning.innerText="⚠️ Quantity limited. Only "+b.stock+" pieces available.";
bagTotal.innerText=money(b.price*qty);return}
qty=Math.max(1,qty+n);qtyNum.value=qty;checkQty()}
function typeQty(){qty=Number(qtyNum.value);checkQty()}
function addFromView(){if(!checkQty())return;add(currentBag,qty);
if(qtyWarning.innerText=="")bagModal.style.display="none"}
function add(i,q){let b=bags[i],f=cart.find(x=>x.i==i),already=f?f.qty:0;
if(already+q>b.stock){
qtyWarning.innerText="⚠️ Quantity limited. Only "+b.stock+" pieces available.";
alert("⚠️ Quantity limited. Only "+b.stock+" pieces available.");return}
if(f)f.qty+=q;else cart.push({i:i,qty:q});
count.innerText=cart.reduce((s,x)=>s+x.qty,0);
alert(q+" bag added ✅")}
function openCart(){cartbox.style.display="flex";
items.innerHTML=cart.length?cart.map((x,n)=>`<p>${bags[x.i].name}<br>Quantity: <b>${x.qty}</b> <b>${money(bags[x.i].price*x.qty)}</b><button class="removeBtn" onclick="removeItem(${n})">Remove</button></p><br>`).join("")+
`<h3 class="cartTotal">Total: ${money(cartTotal())}</h3>`:"Your cart is empty."}
function removeItem(n){cart.splice(n,1);count.innerText=cart.reduce((s,x)=>s+x.qty,0);openCart()}
function openDelivery(){if(!cart.length)return alert("Add a bag first");
cartbox.style.display="none";deliveryTotal.innerText=money(cartTotal());deliveryBox.style.display="flex"}
function backToCart(){deliveryBox.style.display="none";openCart()}
function sendWhatsApp(){
let name=fullName.value.trim(),ph=phone.value.trim(),st=state.value.trim(),
ar=area.value.trim(),ad=address.value.trim(),nt=note.value.trim();
if(!name||!ph||!st||!ar||!ad)return alert("Please fill Full name, Phone, State, Area and Address");
let msg="Hello ZikkyMore, I want to order:\n\n👜 BAGS ORDERED:\n"+
cart.map(x=>"- "+bags[x.i].name+" x"+x.qty+" = "+money(bags[x.i].price*x.qty)).join("\n")+
"\n\n💰 Total: "+money(cartTotal())+"\n\n🚚 DELIVERY DETAILS:\nFull name: "+name+
"\nPhone number: "+ph+"\nState: "+st+"\nArea: "+ar+
"\nFull delivery address: "+ad+(nt?"\nNote: "+nt:"");
window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(msg))}
let adTimer=null,adIndex=0;
const ads=[["Luxury Ladies Handbag","₦18,500","₦32,000"],["Elegant Shoulder Bag","₦16,500","₦28,000"],["Women Tote Bag","₦14,500","₦25,000"],["Men Leather Backpack","₦19,500","₦33,000"]];
function showPop(){popup.style.display="block";closeBtn.style.display="none";
let imgs=document.querySelectorAll(".adImg");clearInterval(adTimer);
adTimer=setInterval(()=>{imgs[adIndex].classList.remove("on");
adIndex=(adIndex+1)%imgs.length;imgs[adIndex].classList.add("on");
adText.innerText=ads[adIndex][0];
adPrice.innerHTML=ads[adIndex][1]+" <s>"+ads[adIndex][2]+"</s>"},3000);
setTimeout(()=>{closeBtn.style.display="block"},5000)}
function closePop(){popup.style.display="none";clearInterval(adTimer);setTimeout(showPop,30*60*1000)}
setTimeout(showPop,1500);
let s=0,simgs=document.querySelectorAll(".slider img");
setInterval(()=>{simgs[s].classList.remove("on");s=(s+1)%simgs.length;simgs[s].classList.add("on")},3500);
let sec=21599;setInterval(()=>{sec--;timer.innerText=
String(Math.floor(sec/3600)).padStart(2,"0")+"h : "+
String(Math.floor(sec%3600/60)).padStart(2,"0")+"m : "+
String(sec%60).padStart(2,"0")+"s"},1000);
show();