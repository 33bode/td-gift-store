document.querySelectorAll('.hero-badge').forEach(badge=>badge.remove());

const toast=document.querySelector('#toast');
const searchButton=document.querySelector('.search-btn');

document.querySelectorAll('.product-card .order-whatsapp').forEach(link=>{
  const card=link.closest('.product-card');
  if(card){
    const message=`مرحبًا، أود طلب ${card.dataset.name} بسعر ${card.dataset.price} ر.س`;
    link.href=`https://wa.me/966559151497?text=${encodeURIComponent(message)}`;
  }
});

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
    setTimeout(()=>toast.classList.remove('show'),1800);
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
