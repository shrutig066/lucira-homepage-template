// Static sample catalogue based on products and prices shown on Lucira's public homepage.
// Connect these product records and button handlers to your authorized catalogue/cart API.
const bestsellers=[
 {name:"Zenith Chevron Diamond Chain Necklace",category:"Necklaces",price:19577,old:21575,delivery:false,badge:"Trending"},
 {name:"Elara Marquise Solitaire and Round Diamond Ring",category:"Rings",price:29346,old:34236,delivery:true,badge:"Trending"},
 {name:"Lumina Marquise-Link Diamond Chain Bracelet",category:"Bracelets",price:33028,old:36490,delivery:true,badge:"Trending"},
 {name:"Modern Square Link Diamond Ring",category:"Rings",price:47525,old:53304,delivery:true,badge:"Trending"},
 {name:"Linked Circles Diamond Stud Earrings",category:"Earrings",price:28806,old:32857,delivery:true,badge:"Trending"},
 {name:"0.309 cts Pear Solitaire Classic Diamond Ring",category:"Rings",price:32064,old:36801,delivery:true,badge:""},
 {name:"Trinity Bezel Chain Bracelet",category:"Bracelets",price:15232,old:18811,delivery:true,badge:""},
 {name:"Round Solitaire Stud Earrings",category:"Earrings",price:42426,old:56552,delivery:false,badge:""},
 {name:"0.30ct Men’s Two-Tone Solitaire Engagement Band",category:"Rings",price:57845,old:64056,delivery:false,badge:""},
 {name:"Open Circle Diamond Studs",category:"Earrings",price:34412,old:39119,delivery:true,badge:"Trending"},
 {name:"Gilded Vision Sunburst Diamond Pendant",category:"Necklaces",price:10573,old:13665,delivery:true,badge:"Trending"},
 {name:"Imperial Princess Cut Solitaire Men's Stud",category:"Earrings",price:22590,old:30701,delivery:true,badge:""},
 {name:"Nakshatra Floral Cluster Diamond Stud Earrings",category:"Earrings",price:28201,old:35056,delivery:true,badge:"New Arrival"},
 {name:"Heritage Oval Diamond Dangle Earrings",category:"Earrings",price:33252,old:41307,delivery:true,badge:""},
 {name:"Nakshatra Floral Cluster Diamond Ring",category:"Rings",price:25360,old:28921,delivery:true,badge:"New Arrival"},
 {name:"The Classic Bezel Stud Earrings",category:"Earrings",price:21968,old:30080,delivery:true,badge:""}
];
const gemstones=[
 {name:"Halo Aura Emerald Gemstone Stud Earrings",category:"Earrings",price:71461,old:80935,delivery:true,badge:"Trending"},
 {name:"Spiral Gemstone Diamond Earrings",category:"Earrings",price:56899,old:64511,delivery:true,badge:"Trending"},
 {name:"Verdant Twirl Diamond Ring",category:"Rings",price:36767,old:41820,delivery:true,badge:"New Arrival"},
 {name:"Blue Teardrop Halo Diamond Bracelet",category:"Bracelets",price:23045,old:26035,delivery:true,badge:"Trending"},
 {name:"Blue Gemstone with Oval Diamond Ring",category:"Rings",price:44659,old:51861,delivery:true,badge:"New Arrival"},
 {name:"Circle of Protection Charms Necklace",category:"Necklaces",price:32660,old:35166,delivery:false,badge:""},
 {name:"Oval Gem Round Diamond Chain Bracelet",category:"Bracelets",price:34143,old:42514,delivery:true,badge:""},
 {name:"Gemstone & Diamond Wide Band Ring",category:"Rings",price:82218,old:94571,delivery:true,badge:"Trending"}
];
const gold=[
 {name:"Trinity Bezel Chain Bracelet",category:"Bracelets",price:15232,old:18811,delivery:true,badge:""},
 {name:"The Scatter Bezel Set Diamond Gap Ring",category:"Rings",price:30660,old:33562,delivery:false,badge:"Trending"},
 {name:"The Classic Bezel Stud Earrings",category:"Earrings",price:21968,old:30080,delivery:true,badge:""},
 {name:"Round Diamond Studs Earrings with Bows",category:"Earrings",price:23439,old:28676,delivery:true,badge:""}
];
const money=n=>"₹"+n.toLocaleString("en-IN");
function cards(items,root){document.querySelector(root).innerHTML=items.map((p,i)=>`<article class="product"><div class="product-image" role="img" aria-label="Jewellery image placeholder for ${p.name}">${p.badge?`<span class="badge">${p.badge}</span>`:""}<button class="heart" aria-label="Save ${p.name}" aria-pressed="false">♡</button></div><div class="pinfo"><h3 class="pname">${p.name}</h3><div class="price">${money(p.price)} <del>${money(p.old)}</del></div><span class="discount">25% OFF on Diamonds</span>${p.delivery?'<span class="delivery">Faster Delivery</span>':""}<button class="add" data-name="${p.name}">Add to cart</button></div></article>`).join("")}
cards(bestsellers,"#shop");cards(gemstones,"#gem-products");cards(gold,"#gold-products");
let filter="All";let count=0;let timer;
function refresh(){const query=document.querySelector("#search").value.trim().toLowerCase();const found=bestsellers.filter(p=>(filter==="All"||p.category===filter)&&p.name.toLowerCase().includes(query));document.querySelector("#shop").innerHTML=found.length?found.map(p=>`<article class="product"><div class="product-image" role="img" aria-label="Jewellery image placeholder for ${p.name}">${p.badge?`<span class="badge">${p.badge}</span>`:""}<button class="heart" aria-label="Save ${p.name}" aria-pressed="false">♡</button></div><div class="pinfo"><h3 class="pname">${p.name}</h3><div class="price">${money(p.price)} <del>${money(p.old)}</del></div><span class="discount">25% OFF on Diamonds</span>${p.delivery?'<span class="delivery">Faster Delivery</span>':""}<button class="add" data-name="${p.name}">Add to cart</button></div></article>`).join(""):'<p class="empty">No jewellery found.</p>'}
document.querySelectorAll(".tabs:not(.gold-tabs) button").forEach(b=>b.addEventListener("click",()=>{document.querySelector(".tabs:not(.gold-tabs) .active")?.classList.remove("active");b.classList.add("active");filter=b.dataset.filter;refresh()}));
document.querySelector("#search").addEventListener("input",refresh);
document.body.addEventListener("click",e=>{const add=e.target.closest(".add");if(add){count++;document.querySelector("#cart-count").textContent=count;const toast=document.querySelector("#toast");toast.textContent=`${add.dataset.name} added to your cart`;toast.classList.add("show");clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove("show"),2000)}const heart=e.target.closest(".heart");if(heart){heart.classList.toggle("on");heart.textContent=heart.classList.contains("on")?"♥":"♡";heart.setAttribute("aria-pressed",String(heart.classList.contains("on")))}});\ndocument.querySelector(".menu").addEventListener("click",e=>{const nav=document.querySelector(".nav");const open=nav.classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",String(open))});