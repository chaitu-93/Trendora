import { products } from "./db/product.js";
import { createProductCard } from "./createProductCard.js";
import { findProductInCart } from "./utils/findProductInCart.js";

// console.log(products)
const productContainer = document.getElementById("products")

let cart =JSON.parse(localStorage.getItem("cart")) || []

const filterContainer = document.querySelector(".side-bar")


productContainer.addEventListener("click", (event) => {
 
  const button = event.target.closest("button[data-id]");
  if (!button) return; // Click didn't happen on an Add to Cart button

  const productId = button.dataset.id;

   const isProductInCart = findProductInCart(cart,productId)
  if(!isProductInCart){
    const productToAddToCart = products.find(({ _id }) => _id === productId);

  if (productToAddToCart) {
    cart = [...cart, productToAddToCart];
    localStorage.setItem("cart",JSON.stringify(cart))
    const cartButton = event.target
    cartButton.innerHTML = "Go To Cart <span class='material-symbols-outlined'>shopping_cart</span>"

  }

  }
  else{
    location.href="cart.html"
  }
  
});


filterContainer.addEventListener("click",(event)=>{
  const updatedProducts = products.filter(({rating})=> rating>=Number(event.target.dataset.rating))
  productContainer.innerHTML = ""
  createProductCard( updatedProducts,productContainer,findProductInCart,"products") 
})

createProductCard(products,productContainer,findProductInCart,"products")


