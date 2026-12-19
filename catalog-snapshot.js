/* Customer-facing catalog snapshot, captured from the store's existing product feed. */
globalThis.HaveSomeCatalogSnapshot=[{
  id:'6b0f3ede0c872360a800e445',
  title:"Ziggy isn't a hoodie its a vibe.",
  summary:'Unisex midweight fleece hoodie with a front pouch pocket and lined hood.',
  images:[
    {src:'https://d123s6f1z9g2wk.cloudfront.net/files/2026/12/20261201214314-1f1edd03-62fe-64ea-8980-02c8328a03dc.jpg'},
    {src:'https://d123s6f1z9g2wk.cloudfront.net/files/2026/12/20261201214314-1f1edd03-66a6-6e44-9181-863fb865218c.jpg'},
    {src:'https://d123s6f1z9g2wk.cloudfront.net/files/2026/12/20261201214319-1f1edd03-9852-62d6-9b9b-463f12f57681.jpg'}
  ],
  variants:[
    [32910,'White / S'],[32911,'White / M'],[32912,'White / L'],[32913,'White / XL'],
    [32914,'White / 2XL'],[32915,'White / 3XL'],[32916,'White / 4XL'],[32917,'White / 5XL'],
    [32918,'Black / S'],[32919,'Black / M'],[32920,'Black / L'],[32921,'Black / XL'],
    [32922,'Black / 2XL'],[32923,'Black / 3XL'],[32924,'Black / 4XL'],[32925,'Black / 5XL']
  ].map(([id,title])=>({id,title,is_enabled:true}))
}];
if(typeof module!=='undefined'&&module.exports)module.exports=globalThis.HaveSomeCatalogSnapshot;
