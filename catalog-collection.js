/* HaveSome hoodie previews from the six Printify product listings. */
(function(root){
  const rows=[
    ['Mind Broadcast Hoodie','6b2712871678c1a4a60b6624','mind-broadcast-hoodie','123843','1797723929282','Black','64.99','A surreal television, watchful eyes and optical waves on the front, with a small mark on the back.','front'],
    ['Signal Division Hoodie','6b2713bc0eae3a99290921c3','signal-division-hoodie','123843','1797723938404','Black','79.99','Technical chevrons across the back, matching sleeve graphics and a chest mark.','back'],
    ['Cathedral Static Hoodie','6b2714b6cfbddc76f30758d6','cathedral-static-hoodie','123843','1797723944462','Black','64.99','A distressed arch frames symmetrical botanical ornament on the back.','back'],
    ['Ziggy Hoodie','6b27154f07fc515f860c7773','ziggy-hoodie','123847','1797723953150','Charcoal Heather','64.99','Retro record and sound-wave artwork with a small star chest mark.','back'],
    ['Atlas 212 Hoodie','6b2715a5f6cb67007303b1ee','atlas-212-hoodie','123857','1797723960129','Sandstone','64.99','Atlas-inspired mountain artwork and geometric borders with a small diamond mark.','back'],
    ['Medina After Hours Hoodie','6b271612ad2a8b4efe0b5c56','medina-after-hours-hoodie','123847','1797723968168','Charcoal Heather','64.99','A night-inspired city arch on the back with a matching chest mark.','back']
  ];
  root.HaveSomeHoodies=rows.map(([title,id,slug,colorId,time,color,price,summary,primary])=>{
    const image=(side,area,offset)=>({src:'https://images.printify.com/mockup/'+id+'/'+colorId+'/'+area+'/'+slug+'.jpg?camera_label='+side+'&t='+(Number(time)+offset)+'&s=400'});
    const front=image('front','111658',0),back=image('back','111673',1);
    const images=primary==='front'?[front,back]:[back,front];
    if(slug==='signal-division-hoodie')images.push(image('left-sleeve','144571',1));
    const sizes=color==='Charcoal Heather'?['S','M','L','XL','2XL','3XL']:['XS','S','M','L','XL','2XL','3XL'];
    return {id,title,summary,price,previewOnly:true,images,
      variants:sizes.map(size=>({id:size,title:color+' / '+size,is_enabled:true}))};
  });
  if(typeof module!=='undefined'&&module.exports)module.exports=root.HaveSomeHoodies;
})(globalThis);
