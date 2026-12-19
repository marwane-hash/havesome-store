/* Browser-local catalog previews for reviewing a product list. */
(function(root){
  const key='havesome-imported-catalog-v1';
  function parse(text){
    const input=JSON.parse(text);
    if(!Array.isArray(input)||!input.length||input.length>500)throw new Error('Use a JSON array of 1 to 500 products.');
    return input.map((item,index)=>{
      if(!item||typeof item.title!=='string'||!item.title.trim()||item.title.length>160||
        !Array.isArray(item.variants)||!item.variants.length||item.variants.length>100||
        item.variants.some(v=>typeof v!=='string'||!v.trim()||v.length>100)){
        throw new Error('Each product needs a title and a list of variant names.');
      }
      let image='';
      if(item.imageUrl){
        const url=new URL(item.imageUrl);
        if(!['https:','http:'].includes(url.protocol))throw new Error('Use an HTTP or HTTPS image URL.');
        image=url.href;
      }
      return {id:'import-'+index,title:item.title.trim(),images:image?[{src:image}]:[],
        variants:item.variants.map((v,i)=>({id:'variant-'+i,title:v.trim(),is_enabled:true}))};
    });
  }
  function read(){try{return parse(localStorage.getItem(key)||'[]')}catch{return null}}
  function mount(onImport,onClear){
    const details=document.createElement('details');
    details.style.margin='14px 0';
    const summary=document.createElement('summary');summary.textContent='Catalog preview tools';
    const note=document.createElement('p');note.textContent='Import a product list for this browser only. Imported products cannot be purchased.';
    const input=document.createElement('input');input.type='file';input.accept='.json,application/json';input.setAttribute('aria-label','Import catalog JSON');
    const status=document.createElement('p');status.setAttribute('role','status');
    const template=document.createElement('button');template.type='button';template.textContent='Download example JSON';
    template.onclick=()=>{
      const blob=new Blob([JSON.stringify([{title:'Example T-shirt',imageUrl:'',variants:['Small','Medium','Large']}],null,2)],{type:'application/json'});
      const url=URL.createObjectURL(blob),link=document.createElement('a');
      link.href=url;link.download='havesome-catalog-example.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    };
    const clear=document.createElement('button');clear.type='button';clear.textContent='Remove imported preview';
    clear.onclick=()=>{if(!root.confirm('Remove the imported catalog preview from this browser?'))return;
      localStorage.removeItem(key);status.textContent='Imported preview removed.';onClear();};
    input.onchange=async()=>{
      const file=input.files[0];input.value='';if(!file)return;
      try{
        if(file.size>2000000)throw new Error('Catalog must be under 2 MB.');
        const text=await file.text(),products=parse(text);
        localStorage.setItem(key,text);status.textContent=products.length+' products imported for preview.';
        onImport(products);
      }catch(error){status.textContent=error.message||'Could not import the catalog.'}
    };
    details.append(summary,note,input,template,clear,status);
    document.getElementById('collection-empty').after(details);
  }
  const api={parse,read,mount};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.CatalogPreview=api;
})(globalThis);
