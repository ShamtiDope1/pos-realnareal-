
const item = JSON.parse(localStorage.getItem("item1")) || []

const itms = document.getElementById("prod");

const exp = document.getElementById("exp")

const payment = document.querySelector('input[type="button"]')
const change = document.getElementById("changes")
const pay = document.getElementById("pay")
function renderitem(){


item.forEach( a => {

    const product = `${a.Product}`;
    const type = `${a.Type}`
    const total = `${a.Price}`
    const qty = `${a.Qty}`

    const prod = document.createElement("div");
    prod.innerHTML = `${product}, ${type}, ${total}, ${qty}`;
     itms.appendChild(prod);
    
    
});
}

function total(){
return item.map(a => a.Price).reduce((sum, price) => sum + price, 0)


}



const totalcost = total();
exp.innerHTML = `The Total Cost: ${totalcost}`




document.addEventListener('DOMContentLoaded', () => {
    renderitem();
    total();
});
 

payment.addEventListener("click", async () => {
const total1 = total();
const pay1 = Number(pay.value)

 

if(total1> pay1){
    alert("Incorrect Values")
      return;
}
 else{

 const change1 =  pay1 - total1 

 change.innerHTML = `Your Change is ${change1}`
 await allitems(total1, pay1, change1      )
 }

 
})


async function allitems(total1, pay1, changeamt){
    
const data = {
   item:  item.map ( a => ({

    order: a.Product,
    qty: a.Qty
})),

total: total1,
received: pay1,
change : changeamt
}

try{
    const res = await fetch("http://localhost:3001/order", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)

    })

const result = await res.json();
console.log("Server response: ", result)
localStorage.removeItem("item1")
    } catch(err){

        console.log("Fetch failed:", err);

    
    }
    



}
 

