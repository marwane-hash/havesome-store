const test=require('node:test');
const assert=require('node:assert/strict');
const {parse}=require('./catalog-preview.js');
test('catalog imports preserve names and variants for preview',()=>{
  const products=parse(JSON.stringify([{title:' Tee ',imageUrl:'https://example.com/tee.png',variants:['S','M']}]));
  assert.equal(products[0].title,'Tee');
  assert.equal(products[0].variants[1].title,'M');
  assert.equal(products[0].images[0].src,'https://example.com/tee.png');
});
test('invalid catalog files are rejected',()=>{
  assert.throws(()=>parse('[]'));
  assert.throws(()=>parse('[{"title":"Tee","variants":[]}]'));
  assert.throws(()=>parse('[{"title":"Tee","variants":["S"],"imageUrl":"file:///tee.png"}]'));
});
test('saved catalog contains display images and enabled variants',()=>{
  const products=require('./catalog-snapshot.js');
  assert.ok(products.length>0);
  for(const product of products){
    assert.ok(product.id&&product.title&&product.images[0].src);
    assert.ok(product.variants.every(variant=>variant.is_enabled&&variant.id&&variant.title));
  }
});
