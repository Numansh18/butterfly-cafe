const D=[
["Beverages","","Tea, Coffee~15|Tea (Lemon, Ginger)~20|Green Tea~25|Honey Lemon Tea~30|Hot Chocolate or Badam~50|Black Tea or Coffee~20|Lime~25|Ice Lime~30|Lime Soda~30|Rooh Afza Slush~50|Jaljeera Soda~40|Masala Soda~40|Kokum Soda~40|Fruit Soda (Orange, Mosambi, Pineapple, Watermelon, Grapes)~50|Pomegranate or Mixed Fruit~60|Mango Shake~70|Fruit Shakes (Strawberry, Apple, Banana, Chikku, Papaya, Muskmelon, Custard Apple)~60"],
["Shakes","All milk shakes use ice cream","Cold Coffee~60|Cold Chocolate~60|Vanilla~60|Oreo~70|Cafe Chocolate~60|Strawberry~60|Gulkand~60|Butterscotch~60|Hershey’s Caramel or Chocolate~70|Milo or Bournvita~70|Dark Chocolate~70|Swiss Coffee~70|Peanut Butter~70|Chocolate Nut Butter~70|Nutella~80"],
["Mocktails & Lassi","","Watermelon Mojito~80|Virgin Mojito~80|Blue Lake~80|Piña Colada~80|Rosary Temple~80|Plain Lassi~40|Rooh Afza Lassi~50"],
["Breakfast","All egg items use 2 eggs","Cut Fruits~50|Idli~30|Vada~35|Idli Vada~35|Mangalore Buns~35|Poori (Bhaji or Kurma)~40|Chapati Kurma~50|Parota Kurma~50|Pav Bhaji / Cheese Pav Bhaji~60 / 75|Bread Omelette, Masala or Bulls Eye Toast~60 / 70|Cheese Omelette~75|Ultimate Veg Omelette~75|Scrambled Eggs~80|French Toast~80|Spinach or Cheese Scrambled Eggs~90|Spicy Bombay Toast~80|Bread Butter Toast or Jam~40|Nutella Toast~80|Peanut Butter Toast~80|Chili Cheese Toast~70|Cheese Garlic Toast~70|Boiled Eggs (2)~35"],
["Dosa","7:30 AM to 12 PM, 3 PM to 7 PM","Plain Dosa~30|Masala Dosa~40|Mysore Masala Dosa~50|Onion Uttapam Dosa~50|Set Dosa~50|Tomato Omelette~50|Ghee Roast Masala~60|Rava Masala~60|Schezwan Masala Dosa~50|Ghee Masala~60|Mushroom Dosa~60|Paneer Dosa~60|Corn and Cheese Uttapam~60|Tadka Dosa~60|Cheese Masala~60"],
["Maggi & Pancakes","Pancakes 7 AM to 12 PM, 3 PM to 7 PM","Plain Maggi~40|Butter or Veg Maggi~50|Spicy Masala Maggi~50|Egg Maggi~60|Ultimate Veg Maggi~70|Veg Cheese Maggi~70|Egg Cheese Maggi~70|Chocolate Pancakes~110|Honey Banana Pancakes~130|Nutella Pancakes~130"],
["Snacks","Evening snacks, parathas from 10 AM","Vada Pav~25|Puri Chole~80 / 100|Cutlet~60|Pakoda~50|Aloo Paratha~50|Gobi Paratha~50|Mix Paratha~60|Paneer Paratha~60|Egg Paratha~60"],
["Sandwiches & Burgers","","Veg Mumbai or Aloo Masala~80|Chutney Cheese~70|Cheese Grilled~70|Egg Cheese~80|Paneer Tikka~90|Mushroom Paneer~90|Cheesy Potato~80|Veg Burger~80|Paneer Tikka Burger~90|Egg Cheese Burger~80|American Cheese Burger~90"],
["Around the World","From 11:30 AM","French Fries~80|Chilli Cheese Fries~90|Cheese Jalapeno Fries~100|Crispy Veggies or Crispy Corn~120|Chipotle Cheese Fries~100|Nachos~100|Paneer Kurkure~130|Honey Chili Potato~120"],
["Starters & Oven","Indian Oven from 10 AM","Egg Chili or Egg Roast~120|Paneer Ghee Roast~140|Mushroom Ghee Roast~140|Paneer 65~120|Paneer Pepper Dry~120|Mushroom Ginger Dry~120|Paneer Butter Garlic~120|Paneer Tikka~150|Malai Paneer Tikka~150|Pahadi Paneer Tikka~150|Mushroom Tikka~150|Stuffed Mushroom~150"],
["Chinese","Manchurian served dry or gravy","Gobi Manchurian~90|Paneer Manchurian~120|Mushroom Manchurian~120|Baby Corn Manchurian~120|American Chop Suey~130|Chinese Chop Suey~130|Penne Pasta~130|Veg Fried Rice~90|Egg Fried Rice~90|Paneer Fried Rice~110|Mushroom Fried Rice~110|Veg Singapore~120|Veg Malaysian~120|Tomato Soup~80|Manchow Soup~80|Sweet Corn Soup~80|Cream of Mushroom Soup~90"],
["Indian Mains","","Paneer Tikka Masala~130|Paneer Butter Masala~140|Shahi Paneer~130|Palak Paneer~130|Veg Kolhapuri~120|Daal Fry~100|Daal Tadka~100|Egg Bhurji~80|Veg Biryani~100|Paneer Biryani~120|Egg Biryani~100|Plain Roti~25|Butter Roti~30|Plain Naan~40|Butter Naan~45|Garlic Naan~60|Kulcha~40"],
["Combos","","Indian Meals (2 Chapatis, Rice, Dal, Dry Veg, Raitha)~60|Roti Combo Meals, lunch only~80|Paneer Bhurji Paratha~120|Egg Bhurji Paratha~110|Rajma Chawal~110|Dal Makhani Chawal~110|Ghee Rice Veg Korma~110|Dal Khichdi~100"],
["Sweet Tooth","","Single Scoop (Any Flavour)~40|Chocolate Sundae~60|Gudbad~110|Jello Blaze~110|Choco Brown~110|American Beauty~110|Choco Moco~110|Caramel Gold~110"]
].map(([n,note,s])=>({n,note,items:s.split("|").map(x=>x.split("~"))}));
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const MAP="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent("Butterfly Cafe NIH Campus Madhav Nagar Manipal");
$("#dir").href=MAP;$("#dir2").href=MAP;
function show(){const v=["home","about","menu"].includes(location.hash.slice(1))?location.hash.slice(1):"home";
$$(".view").forEach(e=>e.classList.toggle("on",e.id===v));$$("nav a").forEach(a=>a.classList.toggle("on",a.dataset.v===v));scrollTo(0,0)}
addEventListener("hashchange",show);show();
let cat="All";
function render(){const q=$("#q").value.trim().toLowerCase();let out="",n=0;
D.forEach(c=>{if(cat!=="All"&&cat!==c.n)return;const it=c.items.filter(i=>!q||i[0].toLowerCase().includes(q)||c.n.toLowerCase().includes(q));if(!it.length)return;n+=it.length;
out+=`<div class="cat"><h3>${c.n}${c.note?`<small>${c.note}</small>`:""}</h3><div class="items">${it.map(i=>`<div class="row"><span>${i[0]}</span><i></i><span class="p">₹${i[1]}</span></div>`).join("")}</div></div>`});
$("#list").innerHTML=out;$("#empty").style.display=n?"none":"block"}
$("#tabs").innerHTML=["All",...D.map(c=>c.n)].map(n=>`<button class="${n==="All"?"on":""}">${n}</button>`).join("");
$("#tabs").onclick=e=>{if(e.target.tagName!=="BUTTON")return;cat=e.target.textContent;$$("#tabs button").forEach(b=>b.classList.toggle("on",b===e.target));render()};
$("#q").oninput=render;render();
function hours(){const t=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Kolkata"})),m=t.getHours()*60+t.getMinutes(),o=m>=450&&m<1350;
$("#dot").className="dot"+(o?" open":"");$("#status").textContent=o?"Open now, until 10:30 PM":"Closed, opens 7:30 AM"}
hours();setInterval(hours,60000);
addEventListener("scroll",()=>$("#top").classList.toggle("show",scrollY>500));
$("#top").onclick=()=>scrollTo({top:0,behavior:"smooth"});

$("#fav").innerHTML=[["Masala Dosa","Crisp and filled",40],["Chocolate Shake","Cold and thick",60],["Lime Soda","Sharp and fizzy",30],["Cheese Jalapeno Fries","Hot and shared",100],["Vada Pav","Evening classic",25],["Mysore Masala Dosa","Spiced chutney",50]].map(a=>`<div class="row"><span>${a[0]}<small>${a[1]}</small></span><i></i><span class="p">₹${a[2]}</span></div>`).join("");
