/* Shopping bag preview. No order or payment is submitted here. */
(function(root){
  const key='havesome-preview-bag-v1';
  let bag=[];
  try{
    const saved=JSON.parse(localStorage.getItem(key)||'[]');
    if(Array.isArray(saved))bag=saved.filter(item=>item&&typeof item.title==='string'&&
      typeof item.variant==='string'&&Number.isSafeInteger(item.quantity)&&item.quantity>0&&item.quantity<=99);
  }catch{}
  const element=(tag,text)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;return node};
  function save(){try{localStorage.setItem(key,JSON.stringify(bag))}catch{}}
  const dialog=element('dialog');dialog.className='bag-dialog';
  const open=element('button','Bag (0)');open.type='button';open.className='bag-open';
  const nav=document.querySelector('header nav');nav.append(open);
  document.body.append(dialog);
  const refresh=()=>{open.textContent='Bag ('+bag.reduce((n,item)=>n+item.quantity,0)+')';save()};
  function shell(title){
    dialog.replaceChildren();
    const head=element('div');head.className='bag-heading';
    const close=element('button','Close');close.type='button';close.onclick=()=>dialog.close();
    head.append(element('h2',title),close);dialog.append(head);
  }
  function show(){if(!dialog.open)dialog.showModal()}
  function review(){
    shell('Your preview bag');
    if(!bag.length)dialog.append(element('p','Your bag is empty.'));
    bag.forEach((item,index)=>{
      const row=element('div');row.className='bag-row';
      const details=element('div');details.append(element('strong',item.title),element('p',item.variant));
      const quantity=element('input');quantity.type='number';quantity.min='1';quantity.max='99';
      quantity.value=item.quantity;quantity.setAttribute('aria-label','Quantity for '+item.title);
      quantity.onchange=()=>{const n=Number(quantity.value);if(Number.isSafeInteger(n)&&n>=1&&n<=99)item.quantity=n;else quantity.value=item.quantity;refresh()};
      const remove=element('button','Remove');remove.type='button';
      remove.onclick=()=>{bag.splice(index,1);refresh();review()};
      row.append(details,quantity,remove);dialog.append(row);
    });
    dialog.append(element('p','Preview only. No order or payment will be submitted.'));
    show();
  }
  function choose(product,previewOnly){
    shell(product.title||'Product');
    const images=Array.isArray(product.images)?product.images.filter(i=>i&&i.src).slice(0,3):[];
    if(images.length){
      let imageIndex=0;
      const image=element('img');image.className='bag-product-image';image.alt=product.title||'Product';
      const draw=()=>{image.src=images[imageIndex].src};
      draw();dialog.append(image);
      if(images.length>1){
        const gallery=element('div');gallery.className='bag-heading';
        const previous=element('button','Previous image'),next=element('button','Next image');
        previous.type=next.type='button';
        previous.onclick=()=>{imageIndex=(imageIndex+images.length-1)%images.length;draw()};
        next.onclick=()=>{imageIndex=(imageIndex+1)%images.length;draw()};
        gallery.append(previous,next);dialog.append(gallery);
      }
    }
    if(product.summary)dialog.append(element('p',product.summary));
    const variants=Array.isArray(product.variants)?product.variants.filter(v=>v.is_enabled):[];
    const options=variants.length?variants:[{id:'concept',title:'Concept'}];
    const label=element('label','Size or variant');
    const select=element('select');
    options.forEach((v,index)=>{const option=element('option',getVariantName(v));option.value=index;select.append(option)});
    label.append(select);
    const quantity=element('input');quantity.type='number';quantity.min='1';quantity.max='99';quantity.value='1';
    const qtyLabel=element('label','Quantity');qtyLabel.append(quantity);
    const add=element('button','Add to preview bag');add.type='button';
    add.onclick=()=>{
      const qty=Number(quantity.value);if(!Number.isSafeInteger(qty)||qty<1||qty>99)return;
      const variant=options[Number(select.value)];
      const identity=String(product.id)+'|'+String(variant.id)+'|'+String(previewOnly);
      const existing=bag.find(item=>item.identity===identity);
      if(existing)existing.quantity=Math.min(99,existing.quantity+qty);
      else bag.push({identity,title:product.title||'Product',variant:getVariantName(variant),quantity:qty,previewOnly});
      refresh();review();
    };
    dialog.append(label,qtyLabel,add);
    if(previewOnly)dialog.append(element('p','Illustrative or saved product. Live availability has not been confirmed.'));
    show();
  }
  open.onclick=review;
  refresh();
  root.ShoppingPreview={addCardAction(container,product,previewOnly){
    const button=element('button','Add to preview bag');button.type='button';
    button.onclick=()=>choose(product,previewOnly);container.append(button);
  }};
})(globalThis);
