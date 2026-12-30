// ใส่ Supabase Project URL และ anon/public key เพื่อเปิดระบบสมาชิก
const SUPABASE_URL="PASTE_SUPABASE_URL";
const SUPABASE_ANON_KEY="PASTE_SUPABASE_ANON_KEY";
const supabaseReady=window.supabase&&SUPABASE_URL.startsWith("https://")&&!SUPABASE_URL.includes("PASTE_")&&!SUPABASE_ANON_KEY.includes("PASTE_");
const sb=supabaseReady?window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY):null;
const products=[
{id:1,name:"LOSTSOUL Signature Tee",cat:"fashion",price:490,code:"LS / 001",art:"LS",tag:"NEW"},
{id:2,name:"Essential Black Cap",cat:"accessory",price:350,code:"AC / 002",art:"✳",tag:""},
{id:3,name:"Digital Wallpaper Pack",cat:"digital",price:129,code:"DG / 003",art:"01",tag:"HOT"},
{id:4,name:"Oversized Logo Hoodie",cat:"fashion",price:890,code:"LS / 004",art:"LOST",tag:"NEW"},
{id:5,name:"Minimal Silver Chain",cat:"accessory",price:290,code:"AC / 005",art:"∞",tag:""},
{id:6,name:"Creator Preset Pack",cat:"digital",price:199,code:"DG / 006",art:"✦",tag:""},
{id:7,name:"Monochrome Graphic Tee",cat:"fashion",price:550,code:"LS / 007",art:"SOUL",tag:""},
{id:8,name:"Everyday Tote Bag",cat:"accessory",price:220,code:"AC / 008",art:"◈",tag:""}
];
let cart=JSON.parse(localStorage.getItem("lostsoul_cart_v2")||"[]"),filter="all",query="";
const $=id=>document.getElementById(id),baht=n=>"฿"+n.toLocaleString("th-TH");
function renderProducts(){
 let list=products.filter(p=>(filter==="all"||p.cat===filter)&&p.name.toLowerCase().includes(query.toLowerCase()));
 const sort=$("sortSelect").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
 $("resultCount").textContent=`พบสินค้า ${list.length} รายการ`;
 $("productGrid").innerHTML=list.map(p=>`<article class="product-card"><div class="product-visual">${p.tag?`<span class="product-tag">${p.tag}</span>`:""}<span>${p.art}</span></div><div class="product-info"><small>${p.code}</small><h3>${p.name}</h3><div class="product-price-row"><b>${baht(p.price)}</b><button class="add" data-add="${p.id}" aria-label="เพิ่มลงตะกร้า">＋</button></div></div></article>`).join("")||"<p>ไม่พบสินค้าที่ค้นหา</p>";
}
function renderCart(){let count=cart.reduce((a,b)=>a+b.qty,0),total=cart.reduce((a,b)=>a+b.price*b.qty,0);$("cartCount").textContent=count;$("cartTotal").textContent=baht(total);$("cartItems").innerHTML=cart.length?cart.map(p=>`<div class="cart-row"><div>${p.name}<small>${baht(p.price)} / ชิ้น</small></div><div class="qty"><button data-qty="${p.id}" data-d="-1">−</button>${p.qty}<button data-qty="${p.id}" data-d="1">＋</button></div></div>`).join(""):'<p class="sub">ยังไม่มีสินค้าในตะกร้า</p>'}
function save(){localStorage.setItem("lostsoul_cart_v2",JSON.stringify(cart));renderCart()}
function toast(s){$("toast").textContent=s;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2200)}
document.addEventListener("click",e=>{let a=e.target.closest("[data-add]");if(a){let p=products.find(x=>x.id===+a.dataset.add),i=cart.find(x=>x.id===p.id);i?i.qty++:cart.push({...p,qty:1});save();toast("เพิ่มสินค้าในตะกร้าแล้ว")}let q=e.target.closest("[data-qty]");if(q){let i=cart.find(x=>x.id===+q.dataset.qty);i.qty+=+q.dataset.d;if(i.qty<1)cart=cart.filter(x=>x.id!==i.id);save()}});
document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");filter=b.dataset.filter;renderProducts()});
document.querySelectorAll("[data-category]").forEach(b=>b.onclick=()=>{filter=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter===filter));renderProducts();$("products").scrollIntoView()});
$("sortSelect").onchange=renderProducts;$("searchToggle").onclick=()=>$("searchBar").classList.toggle("show");$("searchGo").onclick=()=>{query=$("searchInput").value;renderProducts();$("products").scrollIntoView()};$("searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")$("searchGo").click()});
$("mobileMenu").onclick=()=> $("nav").classList.toggle("open");
function auth(mode){$("authModal").classList.add("show");setMode(mode)}function setMode(mode){document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.mode===mode));$("nameWrap").classList.toggle("hide",mode!=="signup");$("authTitle").textContent=mode==="signup"?"สมัครสมาชิก":"เข้าสู่ระบบ";$("authSub").textContent=mode==="signup"?"สร้างบัญชี LOSTSOUL ของคุณ":"เข้าสู่ระบบเพื่อใช้งานบัญชีสมาชิก";$("authSubmit").textContent=mode==="signup"?"สมัครสมาชิก →":"เข้าสู่ระบบ →";$("authMsg").textContent=""}
$("accountBtn").onclick=()=>auth("login");document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>setMode(b.dataset.mode));document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>$("authModal").classList.remove("show"));$("authModal").onclick=e=>{if(e.target===$("authModal"))$("authModal").classList.remove("show")};
$("cartBtn").onclick=()=>{$("drawerBg").classList.add("show");$("cartDrawer").classList.add("show")};function closeCart(){$("drawerBg").classList.remove("show");$("cartDrawer").classList.remove("show")}$("closeCart").onclick=closeCart;$("drawerBg").onclick=closeCart;
$("checkout").onclick=()=>toast("ระบบชำระเงินจริงยังไม่เปิด กรุณาติดต่อร้านเพื่อยืนยันรายการ");
$("authForm").onsubmit=async e=>{e.preventDefault();if(!sb){$("authMsg").textContent="กรุณาเชื่อม Supabase ก่อน ตามคู่มือ SETUP.txt";return}let email=$("email").value,password=$("password").value;try{let r;if(document.querySelector(".tab.active").dataset.mode==="signup")r=await sb.auth.signUp({email,password,options:{data:{display_name:$("displayName").value}}});else r=await sb.auth.signInWithPassword({email,password});if(r.error)throw r.error;$("authMsg").textContent=document.querySelector(".tab.active").dataset.mode==="signup"?"สมัครแล้ว กรุณาตรวจอีเมลเพื่อยืนยัน (หากเปิดใช้งาน)":"เข้าสู่ระบบสำเร็จ";}catch(err){$("authMsg").textContent=err.message||"เกิดข้อผิดพลาด"}};
renderProducts();renderCart();
