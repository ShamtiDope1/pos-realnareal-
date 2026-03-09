const tablebtn = document.getElementById("table-btn")
const ttord = document.getElementById("ttord")
const tr = document.getElementById("tr")
const bestsell = document.getElementById("bestsell")
const sales = document.getElementById("sales")


function showdefault(){
tablebtn.style.display = "block";
ttord.style.display = "none";
tr.style.display = "none";
bestsell.style.display = "none";
sales.style.display ="none"
    
}


showdefault()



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


   


    
