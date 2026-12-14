const cartDrawer=document.querySelector('#cartDrawer');
const overlay=document.querySelector('#overlay');
const cartItems=document.querySelector('#cartItems');
const cartCount=document.querySelector('.cart-count');
const cartTotal=document.querySelector('#cartTotal');
const toast=document.querySelector('#toast');
let cart=[];

function openCart(){cartDrawer.classList.add('open');cartDrawer.setAttribute('aria-hidden','false');overlay.classList.add('show')}
function closeCart(){cartDrawer.classList.remove('open');cartDrawer.setAttribute('aria-hidden','true');overlay.classList.remove('show')}
document.querySelector('.cart-btn').addEventListener('click',openCart);
document.querySelector('#closeCart').addEventListener('click',closeCart);
overlay.addEventListener('click',closeCart);

function renderCart(){
  cartCount.textContent=cart.reduce((sum,item)=>sum+item.qty,0);
  const total=cart.reduce((sum,item)=>sum+item.price*item.qty,0);cartTotal.textContent=`${total} ر.س`;
  if(!cart.length){cartItems.innerHTML='<p class="empty-cart">سلتك فارغة حاليًا</p>';return}
  cartItems.innerHTML=cart.map((item,index)=>`<div class="cart-item"><img src="${item.image}" alt="${item.name}"><div><h4>${item.name}</h4><small>${item.price} ر.س × ${item.qty}</small></div><button class="remove-item" data-index="${index}" aria-label="حذف">×</button></div>`).join('');
  document.querySelectorAll('.remove-item').forEach(btn=>btn.addEventListener('click',()=>{cart.splice(Number(btn.dataset.index),1);renderCart()}));
}

document.querySelectorAll('.add-btn').forEach(button=>button.addEventListener('click',()=>{
  const card=button.closest('.product-card');const name=card.dataset.name,price=Number(card.dataset.price),image=card.dataset.image;
  const existing=cart.find(item=>item.name===name);existing?existing.qty++:cart.push({name,price,image,qty:1});renderCart();
  toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),1800);openCart();
}));

document.querySelectorAll('.wish').forEach(button=>button.addEventListener('click',()=>{button.classList.toggle('active');button.textContent=button.classList.contains('active')?'♥':'♡'}));

document.querySelector('#newsletterForm').addEventListener('submit',event=>{event.preventDefault();toast.textContent='تم الاشتراك بنجاح';toast.classList.add('show');event.target.reset();setTimeout(()=>{toast.classList.remove('show');toast.textContent='تمت الإضافة إلى السلة'},1800)});

document.querySelector('#nextProduct').addEventListener('click',()=>document.querySelector('#productGrid').scrollBy({left:-260,behavior:'smooth'}));
document.querySelector('#prevProduct').addEventListener('click',()=>document.querySelector('#productGrid').scrollBy({left:260,behavior:'smooth'}));
document.querySelector('.search-btn').addEventListener('click',()=>document.querySelector('#shop').scrollIntoView({behavior:'smooth'}));
