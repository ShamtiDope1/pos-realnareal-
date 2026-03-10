const tablebtn = document.getElementById("table-btn")
const ttord = document.getElementById("ttord")
const tr = document.getElementById("tr")
const bestsell = document.getElementById("bestsell")
const sales = document.getElementById("sales")
const dashboard = document.getElementById("dashboard-btn")
const header = document.getElementById("header")
const orders3 = document.getElementById("orderstbl")
const products = document.getElementById("products")
const productsbtn = document.getElementById("products-btn")
const suppliersec = document.getElementById("suppliersec")
const suppliersbtn = document.getElementById("suppliers-btn")

function showdefault(){
ttord.style.display = "none";
tr.style.display = "none";
bestsell.style.display = "none";
sales.style.display ="none";
products.style.display ="none";
suppliersec.style.display ="none"; 
}


showdefault()


tablebtn.addEventListener("click", (a) => {
header.style.display="block";
orders3.style.display = "block"
ttord.style.display = "none";
tr.style.display = "none";
bestsell.style.display = "none";
sales.style.display ="none";
products.style.display ="none";
suppliersec.style.display ="none"; 
})




dashboard.addEventListener("click", (e) =>  {
e.preventDefault()
ttord.style.display = "block";
tr.style.display = "block";
bestsell.style.display = "block";
sales.style.display ="block"
orders3.style.display = "none"
header.style.display = "none";
products.style.display ="none";
suppliersec.style.display ="none"; 
})

productsbtn.addEventListener("click", (b) => {
b.preventDefault()
products.style.display = "block";
ttord.style.display = "none";
tr.style.display = "none";
bestsell.style.display = "none";
sales.style.display ="none"
orders3.style.display = "none"
header.style.display = "none";
suppliersec.style.display ="none"; 

})


suppliersbtn.addEventListener("click", (c) => {
c.preventDefault()
suppliersec.style.display = "block"; 
products.style.display = "none";
ttord.style.display = "none";
tr.style.display = "none";
bestsell.style.display = "none";
sales.style.display ="none"
orders3.style.display = "none"
header.style.display = "none";
ttord.style.display = "none";
tr.style.display = "none";
bestsell.style.display = "none";
sales.style.display ="none"
orders3.style.display = "none"
header.style.display = "none";


})

async function data(){

    try{
            const res = await fetch("http://localhost:3001/admin")
            if(!res.ok){
                throw new Error("Failed to load" + res.status)
            }

            const orders = await res.json();
            const table = document.getElementById("list")
        if(!table) throw new Error ("Table not found");

            table.innerHTML = "";

            orders.forEach(a => {

                    const order1 = a.order_data.map(items => `${items.order}`)
                    const quantity = a.order_data.map(items => `${items.qty}`)

                table.innerHTML += `<tr> 
                <td>${a.order_id}</td>
                <td>${order1}</td>
                <td>${quantity}</td>
                <td>${a.total_amount}</td>
                <td>${a.received_amount}</td>
                <td>${a.created_at}</td>
                <td><button onclick="deletebtn(${a.order_id}, this)">Delete</button></td>
                </tr>`
                
            });
    }
catch(err){
console.error("Admin page cant load: ", err);


}
}





data()

async function deletebtn(id, button) {
try{


    const res = await fetch(`http://localhost:3001/admin/${id}`,{
        method: "DELETE"
    }) 
       if(!res.ok)throw new Error ("Failed to delete from the table")

             button.closest("tr").remove()
       }
        catch(err){
        console.error("cannot Delete from the table", err);


    }
    }


   


    
