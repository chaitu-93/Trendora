import { createProductCard } from "./createProductCard.js";
import { createHorizontalProductCard } from "./createHorizontalProductCard.js";
import { findProductInCart } from "./utils/findProductInCart.js";
let cartContainer = document.getElementById("cart")

let cart = JSON.parse(localStorage.getItem("cart")) ||[]
console.log(cart)


cartContainer.addEventListener("click",(event)=>{
    cart = cart.filter(({_id})=> _id!=event.target.dataset.id)
    cartContainer.innerHTML = "";
    // createProductCard(cart,cartContainer,findProductInCart,"cart")
    createHorizontalProductCard(cart,cartContainer,findProductInCart,"cart")

    localStorage.setItem("cart",JSON.stringify(cart))
})





const cartLength = document.querySelector(".item-count")
cartLength.innerText = JSON.parse(localStorage.getItem("cart")).length

const productPrice = document.querySelector(".product-price")
const priceAfterDiscount = JSON.parse(localStorage.getItem("cart")).reduce((acc,cur)=> acc+cur.newPrice,0)
productPrice.innerText = priceAfterDiscount

const totalDiscount = document.querySelectorAll(".discount-amount")
const priceBeforeDiscount = JSON.parse(localStorage.getItem("cart")).reduce((acc,cur)=>acc+cur.oldPrice,0)
const discountedAmount =  priceBeforeDiscount-priceAfterDiscount
for(let ele of totalDiscount)
ele.innerText = discountedAmount

const totalAmount = document.querySelector(".total-amount")
totalAmount.innerText = priceAfterDiscount+100

// createProductCard(cart,cartContainer,findProductInCart,"cart")
createHorizontalProductCard(cart,cartContainer,findProductInCart,"cart")