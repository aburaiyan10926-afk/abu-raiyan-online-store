const cfg = window.ABU_RAIYAN_CONFIG || {};
const hasSupabase = cfg.supabaseUrl && cfg.supabaseAnonKey &&
  cfg.supabaseUrl.startsWith("https://") && !cfg.supabaseUrl.includes("PASTE_") &&
  !cfg.supabaseAnonKey.includes("PASTE_");
const sb = hasSupabase && window.supabase ? window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey) : null;
let products = [
 {id:"sample-1",name:"Classic AR Polo Shirt",category:"Men",price:850,image:"https://images.unsplash.com/photo-1625910513413-5fc45e6d6b2f?auto=format&fit=crop&w=700&q=80",description:"Premium everyday polo shirt"},
 {id:"sample-2",name:"Women's Elegant Kurti",category:"Women",price:1250,image:"https://images.unsplash.com/photo-1583391733956-6c78276477e3?auto=format&fit=crop&w=700&q=80",description:"Elegant fashion collection"},
 {id:"sample-3",name:"Kids Casual Outfit",category:"Kids",price:950,image:"https://images.unsplash.com/photo-1519238263530-99a5a9c9a1c4?auto=format&fit=crop&w=700&q=80",description:"Comfortable kids wear"},
 {id:"sample-4",name:"Premium Panjabi",category:"Men",price:1650,image:"https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=700&q=80",description:"Traditional premium wear"},
 {id:"sample-5",name:"Fashion Accessories",category:"Accessories",price:550,image:"https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=700&q=80",description:"Style essentials"}
];
let cart = [];
let activeFilter = "All";
const $ = s => document.querySelector(s);
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2800)}
function money(n){return "৳"+Number(n).toLocaleString("en-BD")}
async function loadProducts(){
 if(sb){const {data,error}=await sb.from("products").select("*").eq("active",true).order("created_at",{ascending:false});if(!error&&data&&data.length)products=data;}
 renderProducts();
}
function renderProducts(){
 const q=($("#searchInput").value||"").toLowerCase();
 const list=products.filter(p=>(activeFilter==="All"||p.category===activeFilter)&&(`${p.name} ${p.category}`).toLowerCase().includes(q));
 $("#productGrid").innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-image">${p.image?`<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">`:'<div class="product-placeholder">◇</div>'}</div><div class="product-info"><h3>${esc(p.name)}</h3><div class="price">${money(p.price)}</div><button class="add-btn" data-add="${esc(p.id)}">Add to Cart</button></div></article>`).join(""):'<div class="loading">এই ক্যাটাগরিতে এখনো পণ্য যোগ করা হয়নি।</div>';
}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function updateCart(){ $("#cartCount").textContent=cart.reduce((a,b)=>a+b.qty,0); }
function showCart(){
 $("#cartItems").innerHTML=cart.length?cart.map(x=>`<div class="cart-row"><span>${esc(x.name)} × ${x.qty}</span><b>${money(x.price*x.qty)}</b><button data-remove="${esc(x.id)}">Remove</button></div>`).join(""):"আপনার কার্ট খালি।";
 $("#cartTotal").textContent="মোট: "+money(cart.reduce((a,b)=>a+b.price*b.qty,0));
 $("#cartModal").classList.add("open");
}
document.addEventListener("click",e=>{
 const add=e.target.closest("[data-add]");if(add){const p=products.find(x=>String(x.id)===add.dataset.add);if(p){const old=cart.find(x=>String(x.id)===String(p.id));old?old.qty++:cart.push({...p,qty:1});updateCart();toast("কার্টে যোগ হয়েছে");}}
 const rem=e.target.closest("[data-remove]");if(rem){cart=cart.filter(x=>String(x.id)!==rem.dataset.remove);showCart();updateCart();}
 const close=e.target.closest("[data-close]");if(close)$("#"+close.dataset.close).classList.remove("open");
});
$("#cartCount").parentElement.parentElement.addEventListener("click",e=>{e.preventDefault();showCart()});
$("#searchForm").addEventListener("submit",e=>{e.preventDefault();renderProducts();$("#products").scrollIntoView()});
$("#searchInput").addEventListener("input",renderProducts);
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeFilter=b.dataset.filter;renderProducts()}));
document.querySelectorAll(".collection").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter===activeFilter));renderProducts()}));
$("#checkoutBtn").addEventListener("click",()=>{if(!cart.length)return toast("প্রথমে পণ্য কার্টে যোগ করুন");$("#cartModal").classList.remove("open");$("#checkoutModal").classList.add("open")});
$("#checkoutForm").addEventListener("submit",async e=>{
 e.preventDefault();if(!cart.length)return;
 const f=new FormData(e.target);const order={customer_name:f.get("name"),phone:f.get("phone"),address:f.get("address"),note:f.get("note"),items:cart.map(x=>({product_id:x.id,name:x.name,price:x.price,quantity:x.qty})),total:cart.reduce((a,b)=>a+b.price*b.qty,0),payment_method:"Cash on Delivery",status:"New"};
 if(!sb){toast("ডেমো মোড: অনলাইন অর্ডার সংরক্ষণ করতে Supabase সেটআপ প্রয়োজন।");return;}
 const {error}=await sb.from("orders").insert(order);if(error){toast("অর্ডার জমা হয়নি: "+error.message);return;}
 toast("আপনার অর্ডার গ্রহণ করা হয়েছে। ধন্যবাদ!");cart=[];updateCart();e.target.reset();$("#checkoutModal").classList.remove("open");
});
$("#adminOpen").addEventListener("click",()=>$("#adminModal").classList.add("open"));
$("#adminLogin").addEventListener("submit",async e=>{
 e.preventDefault();if(!sb){toast("আগে Supabase সেটআপ করুন");return;}
 const f=new FormData(e.target);const {error}=await sb.auth.signInWithPassword({email:f.get("email"),password:f.get("password")});
 if(error){toast("Login failed: "+error.message);return;}renderAdmin();
});
async function renderAdmin(){
 const {data:{user}}=await sb.auth.getUser();if(!user)return;
 const [pr,or]=await Promise.all([sb.from("products").select("*").order("created_at",{ascending:false}),sb.from("orders").select("*").order("created_at",{ascending:false})]);
 $("#adminContent").innerHTML=`<h2>ABU RAIYAN Admin</h2><p>লগইন: ${esc(user.email)}</p><h3>নতুন পণ্য যোগ করুন</h3><form id="productForm" class="checkout-form"><label>পণ্যের নাম<input name="name" required></label><label>ক্যাটাগরি<select name="category"><option>Men</option><option>Women</option><option>Kids</option><option>Accessories</option></select></label><label>দাম (টাকা)<input name="price" type="number" min="1" required></label><label>ছবির URL<input name="image" placeholder="https://..."></label><label>বিবরণ<textarea name="description"></textarea></label><button class="gold-btn full">পণ্য যোগ করুন</button></form><h3>পণ্যসমূহ (${(pr.data||[]).length})</h3><div>${(pr.data||[]).map(p=>`<div class="admin-list">${esc(p.name)} — ${money(p.price)} <button data-delete-product="${p.id}">Delete</button></div>`).join("")}</div><h3>অর্ডারসমূহ (${(or.data||[]).length})</h3><div>${(or.data||[]).map(o=>`<div class="admin-list"><b>${esc(o.customer_name)}</b> — ${money(o.total)}<br>${esc(o.phone)} · ${esc(o.address)}<br><small>${esc(o.status)} | COD</small><br><button data-status="${o.id}">Mark Delivered</button></div>`).join("")||"এখনো অর্ডার নেই।"}</div><button id="logoutBtn" class="gold-btn">Logout</button>`;
 $("#productForm").addEventListener("submit",async ev=>{ev.preventDefault();const fd=new FormData(ev.target);const row={name:fd.get("name"),category:fd.get("category"),price:Number(fd.get("price")),image:fd.get("image"),description:fd.get("description"),active:true};const {error}=await sb.from("products").insert(row);if(error)toast(error.message);else{toast("পণ্য যোগ হয়েছে");await loadProducts();renderAdmin();}});
 $("#adminContent").querySelectorAll("[data-delete-product]").forEach(b=>b.onclick=async()=>{if(confirm("পণ্যটি মুছবেন?")){await sb.from("products").delete().eq("id",b.dataset.deleteProduct);await loadProducts();renderAdmin()}});
 $("#adminContent").querySelectorAll("[data-status]").forEach(b=>b.onclick=async()=>{await sb.from("orders").update({status:"Delivered"}).eq("id",b.dataset.status);renderAdmin()});
 $("#logoutBtn").onclick=async()=>{await sb.auth.signOut();$("#adminContent").innerHTML='<h2>Admin Login</h2><p>আবার লগইন করুন।</p>'};
}
loadProducts();
