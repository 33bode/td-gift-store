document.querySelectorAll('.hero-badge').forEach(badge=>badge.remove());

const cartDrawer=document.querySelector('#cartDrawer');
const overlay=document.querySelector('#overlay');
const cartItems=document.querySelector('#cartItems');
const cartCount=document.querySelector('.cart-count');
const cartTotal=document.querySelector('#cartTotal');
const toast=document.querySelector('#toast');
const cartButton=document.querySelector('.cart-btn');
const closeCartButton=document.querySelector('#closeCart');
const searchButton=document.querySelector('.search-btn');
let cart=[];

function openCart(){
  if(cartDrawer)cartDrawer.classList.add('open');
  if(cartDrawer)cartDrawer.setAttribute('aria-hidden','false');
  if(overlay)overlay.classList.add('show');
}

function closeCart(){
  if(cartDrawer)cartDrawer.classList.remove('open');
  if(cartDrawer)cartDrawer.setAttribute('aria-hidden','true');
  if(overlay)overlay.classList.remove('show');
}

if(cartButton)cartButton.addEventListener('click',openCart);
if(closeCartButton)closeCartButton.addEventListener('click',closeCart);
if(overlay)overlay.addEventListener('click',closeCart);

function renderCart(){
  if(cartCount)cartCount.textContent=cart.reduce((sum,item)=>sum+item.qty,0);
  const total=cart.reduce((sum,item)=>sum+item.price*item.qty,0);
  if(cartTotal)cartTotal.textContent=`${total} ر.س`;
  if(!cart.length){
    if(cartItems)cartItems.innerHTML='<p class="empty-cart">سلتك فارغة حاليًا</p>';
    return;
  }
  if(cartItems){
    cartItems.innerHTML=cart.map((item,index)=>`<div class="cart-item"><img src="${item.image}" alt="${item.name}"><div><h4>${item.name}</h4><small>${item.price} ر.س × ${item.qty}</small></div><button class="remove-item" data-index="${index}" aria-label="حذف">×</button></div>`).join('');
  }
  document.querySelectorAll('.remove-item').forEach(btn=>btn.addEventListener('click',()=>{cart.splice(Number(btn.dataset.index),1);renderCart()}));
}

document.querySelectorAll('.add-btn').forEach(button=>button.addEventListener('click',()=>{
  const card=button.closest('.product-card');
  const name=card.dataset.name,price=Number(card.dataset.price),image=card.dataset.image;
  const existing=cart.find(item=>item.name===name);
  existing?existing.qty++:cart.push({name,price,image,qty:1});
  renderCart();
  if(toast){
    toast.classList.add('show');
    setTimeout(()=>toast.classList.remove('show'),1800);
  }
  openCart();
}));

document.querySelectorAll('.wish').forEach(button=>button.addEventListener('click',()=>{
  button.classList.toggle('active');
  button.textContent=button.classList.contains('active')?'♥':'♡';
}));

const newsletterForm=document.querySelector('#newsletterForm');
if(newsletterForm&&toast){
  newsletterForm.addEventListener('submit',event=>{
    event.preventDefault();
    toast.textContent='تم الاشتراك بنجاح';
    toast.classList.add('show');
    event.target.reset();
    setTimeout(()=>{toast.classList.remove('show');toast.textContent='تمت الإضافة إلى السلة'},1800);
  });
}

const nextProduct=document.querySelector('#nextProduct');
const prevProduct=document.querySelector('#prevProduct');
const productGrid=document.querySelector('#productGrid');
if(nextProduct&&productGrid)nextProduct.addEventListener('click',()=>productGrid.scrollBy({left:-260,behavior:'smooth'}));
if(prevProduct&&productGrid)prevProduct.addEventListener('click',()=>productGrid.scrollBy({left:260,behavior:'smooth'}));

if(searchButton){
  searchButton.addEventListener('click',()=>{
    const shop=document.querySelector('#shop');
    if(shop)shop.scrollIntoView({behavior:'smooth'});
    else window.location.href='shop.html';
  });
}

const logoPreviewTrigger=document.querySelector('.header .brand');
const logoSource=document.querySelector('.header .exact-logo');
if(logoPreviewTrigger&&logoSource){
  const logoPreview=document.createElement('dialog');
  logoPreview.className='logo-preview';
  logoPreview.setAttribute('aria-label','معاينة شعار TD');

  const closeLogoPreview=document.createElement('button');
  closeLogoPreview.className='logo-preview-close';
  closeLogoPreview.type='button';
  closeLogoPreview.setAttribute('aria-label','إغلاق معاينة الشعار');
  closeLogoPreview.textContent='×';

  const previewImage=new Image();
  previewImage.src=logoSource.src;
  previewImage.alt='شعار TD';
  logoPreview.append(closeLogoPreview,previewImage);
  document.body.append(logoPreview);

  logoPreviewTrigger.setAttribute('role','button');
  logoPreviewTrigger.setAttribute('aria-label','عرض شعار TD');
  logoPreviewTrigger.addEventListener('keydown',event=>{
    if(event.key===' '){
      event.preventDefault();
      logoPreviewTrigger.click();
    }
  });
  logoPreviewTrigger.addEventListener('click',event=>{
    event.preventDefault();
    if(typeof logoPreview.showModal==='function')logoPreview.showModal();
    else window.open(previewImage.src,'_blank','noopener');
  });
  closeLogoPreview.addEventListener('click',()=>logoPreview.close());
  logoPreview.addEventListener('click',event=>{
    if(event.target===logoPreview)logoPreview.close();
  });
  logoPreview.addEventListener('keydown',event=>{
    if(event.key==='Escape'){
      event.preventDefault();
      logoPreview.close();
    }
  });
}

const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('a[href]').forEach(link=>{
  link.addEventListener('click',event=>{
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.target==='_blank')return;
    const url=new URL(link.href,window.location.href);
    if(url.origin!==window.location.origin||url.hash||url.pathname===window.location.pathname)return;
    if(!/\.(html?$)|\/$/.test(url.pathname)&&!url.pathname.endsWith('index.html'))return;
    event.preventDefault();
    if(reduceMotion){window.location.href=url.href;return}
    window.location.href=url.href;
  });
});
