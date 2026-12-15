import React from 'react'
const fetchProducts=async()=>{
    const resp=await fetch("https://dummyjson.com/products")
    if(!resp.ok) throw new Error("unable to fetch products");
    const data=await resp.json();
    console.log(data);
};
const productlist = () => {
  return (
    <div>productlist</div>
  )
}

export default productlist