document.addEventListener("DOMContentLoaded", ()=>{
    const products = [
        {id:1, name: "product 1", price: 12.99},
        {id:2, name: "product 2", price: 18.99},
        {id:3, name: "product 3", price: 14.99},
    ]

    const cart=JSON.parse(localStorage.getItem("cart")) || []

    const productList = document.getElementById("product-list");
    const cartItems = document.getElementById("cart-items");
    const emptyCartMessage = document.getElementById("empty-cart");
    const cartTotalMessage = document.getElementById("cart-total");
    const totalPriceDisplay = document.getElementById("total-price");
    const checkOutBtn = document.getElementById("checkout-btn");

    products.forEach(product =>{
        const productDiv = document.createElement("div")
        productDiv.classList.add("product")
        productDiv.innerHTML = `
        <span>${product.name} - $${product.price}</span>
        <button data-id="${product.id}">Add to cart</button>`
        productList.appendChild(productDiv)
    })

    productList.addEventListener("click", (e)=>{
        if(e.target.tagName === "BUTTON"){
            // const id = e.target.dataset.id
            const productId = parseInt(e.target.getAttribute("data-id"))
            const product = products.find(p => p.id === productId)
            // console.log(product);
            addToCart(product)

        }
    })
    
    function addToCart(product){
        cart.push(product)
        localStorage.setItem("cart", JSON.stringify(cart))
        renderCart()
    }

    function renderCart(){
        cartItems.innerText=""
        let totalPrice = 0 
        if(cart.length>0){
            emptyCartMessage.classList.add("hidden")
            cartTotalMessage.classList.remove("hidden")
            cart.forEach((item, index) => {
                totalPrice += item.price
                const cartItem = document.createElement("div")
                cartItem.classList.add("items")
                cartItem.innerHTML=`
                ${item.name} - ${item.price} <button class="butt" data-id="${item.id}">Remove</button>
                `
                cartItems.appendChild(cartItem)
                totalPriceDisplay.textContent=`${totalPrice.toFixed(2)}`
            })
        }else{
            cartTotalMessage.classList.add("hidden")

        }
    }

    cartItems.addEventListener("click", (e)=>{
        if(e.target.tagName === 'BUTTON'){
            const id = parseInt(e.target.getAttribute("data-id"))
            console.log(id)
            const itemIndex = cart.findIndex(p => p.id === id)
            if(itemIndex !== -1){
                cart.splice(itemIndex, 1);
            }
            localStorage.setItem("cart", JSON.stringify(cart));
            renderCart()
            
        }
        
    })
    


    checkOutBtn.addEventListener("click", ()=>{
        cart.length=0
        alert("checkout successful")
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart()
    })

    renderCart();

})