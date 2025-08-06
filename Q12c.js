const electronicProducts = products.filter(product =>
  product.tags.includes("electronic") || product.category === "Electronics"
);
console.log(electronicProducts);
