const cart = document.getElementById("cart");
const con = document.querySelectorAll(".con");
const exp = document.getElementById("exp");
const itms = document.getElementById("itms");
const cat = document.querySelectorAll(".cat");
const sbmt = document.getElementById("submit")
let cartItems = JSON.parse(localStorage.getItem("item1")) || [];


let selectedcat=[]



cat.forEach(p =>{
    p.addEventListener("click", () => {
            selectedcat = p.getAttribute("value");
            con.forEach(a =>{

            const matchcat1 = selectedcat === "All"
            const matchcat = selectedcat.length === 0 || selectedcat.includes(a.dataset.set)
            a.style.display = matchcat !== matchcat1? "flex" : "none";
                })
            })
        })


function hidecart() { 
    cart.style.display = "none"; 
}

function showcart() { 
    cart.style.display = "block";
}

document.addEventListener("DOMContentLoaded", () => {
    hidecart();
});

function updatelocal() {
    localStorage.setItem("item1", JSON.stringify(cartItems));
}

/* generate ID */
function generateID() {
    return Math.floor(Math.random() * 1000000000);
}

con.forEach(c => {

    const btn = c.querySelector('input[type="button"]');

    btn.onclick = function () {

        showcart();

        const qty = c.querySelector('input[type="number"]');
        const pname = c.querySelector("h3").textContent;
        const qtyValue = parseFloat(qty.value) || 1;

        const radio = document.querySelector('input[name="type"]:checked');
        const price = parseFloat(radio.nextElementSibling.textContent);


       
        const cartItem = {
            id: generateID(),
            Product: pname,
            Type: radio.value,
            Price: price * qtyValue,
            Qty: qtyValue,
        };


         if(radio === null){
           alert("Please Type of Coffee")
         }
        cartItems.push(cartItem);

        updatelocal();
        rendercart();
    };
});

  
function rendercart() {

    itms.innerHTML = ""; 

    cartItems.forEach(item => {
        const li = document.createElement("li");
        li.innerHTML = `${item.Product} |<span> ${item.Type} | ${item.Price.toFixed(2)} | Qty: ${item.Qty} 
        </span><button class = "delete-btn" onclick= "removecart(${item.id})">x</button>`;
        itms.appendChild(li);
    });

    exp.innerHTML = cartItems
        .reduce((sum, item) => sum + item.Price, 0)
        .toFixed(2);
        
        if(cartItems.length === 0){
    hidecart();
}  

}

function removecart(id){
    cartItems = cartItems.filter((cartItem) => cartItem.id !== id)
    updatelocal();
    rendercart()


     if(cartItems.length === 0){
        hidecart();
     }
    }

sbmt.addEventListener("click", () =>{
    window.location.href = "index1.html"
})