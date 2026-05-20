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
const shift = document.getElementById("shiftsched")
const shiftbtn = document.getElementById("shift-btn")
const prdaddbtn = document.getElementById("prdaddbtn")
const fg = document.getElementById("fg")
const fgsbmt = document.getElementById("sbmt")
const shiftbtn1 = document.getElementById("shiftbtn1")
const fshift = document.getElementById("fshift")
const sbmtshift = document.getElementById("sbmtshift")
const sbmt1 = document.getElementById("sbmt1")
const supplierform = document.getElementById("supplierform")
const sbmtsupp = document.getElementById("sbmtsupp")
const pr = document.getElementById("pr")
const pn = document.getElementById("pn")
const ln = document.getElementById("ln")
const cat = document.getElementById("cat")
const fn = document.getElementById("fn")
const timein1 = document.getElementById("timein1")
const timeout = document.getElementById("timeout")
const close = document.querySelectorAll(".close")
const supname = document.getElementById("supname")
const ownerfn  = document.getElementById("ownerfn")
const ownerln = document.getElementById("ownerln")
const phone1 = document.getElementById("phone1")
const add1 = document.getElementById("add1")
const suppprod = document.getElementById("suppprod")

function showdefault(){
ttord.style.display = "none";
tr.style.display = "none";
bestsell.style.display = "none";
sales.style.display ="none";
products.style.display ="none";
suppliersec.style.display ="none"; 
}

showdefault()

shiftbtn.addEventListener("click", (f) =>{
f.preventDefault()
shift.style.display = "block";
 ttord.style.display = "none";
tr.style.display = "none";
bestsell.style.display = "none";
sales.style.display ="none"
orders3.style.display = "none"
header.style.display = "none";
products.style.display ="none";
suppliersec.style.display ="none"; 
})


tablebtn.addEventListener("click", (a) => {
header.style.display="block";
orders3.style.display = "block"
ttord.style.display = "none";
tr.style.display = "none";
bestsell.style.display = "none";
sales.style.display ="none";
products.style.display ="none";
suppliersec.style.display ="none"; 
 shift.style.display = "none";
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
 shift.style.display = "none";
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
shift.style.display = "none";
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

 shift.style.display = "none";


})



/* closing */
close.forEach((btn)=>{
 btn.addEventListener("click", (l) =>{
l.preventDefault()

btn.closest("div").style.display = "none";})



})
/* adding new items section */
prdaddbtn.addEventListener("click", (a1)  => {

a1.preventDefault()
fg.style.display = "block";


fgsbmt.addEventListener("click", () =>{



    
const data1 = 
{
prod_uct : pn.value,
price : pr.value,
cat : cat.value

}


if(data1.prod_uct.length === 0 || data1.price.length=== 0){

alert("Wrong credentials")

}

else{


    proddata(data1)
    alert("Successfully Added")

}
})

})

shiftbtn1.addEventListener("click", () => {
    fshift.style.display = "block";
});

sbmtshift.addEventListener("click", () => {
    const data2 = {
        first_name: fn.value,
        last_name: ln.value,
        time_in: timein1.value,
        time_out: timeout.value
    };

    console.log("Sending:", data2); // ✅ debug

    if (
        !data2.first_name ||
        !data2.last_name ||
        !data2.time_in ||
        !data2.time_out
    ) {
        alert("Wrong Credentials");
    } else {
        shiftdata1(data2);
        alert("Successfully Added");
    }
});shiftbtn1.addEventListener("click", () => {
    fshift.style.display = "block";
});

sbmtshift.addEventListener("click", async () => {
    const data2 = {
        first_name: fn.value,
        last_name: ln.value,
        time_in: timein1.value,
        time_out: timeout.value
    };

    console.log("Sending:", data2); // ✅ debug

    if (
        !data2.first_name ||
        !data2.last_name ||
        !data2.time_in ||
        !data2.time_out
    ) {
        alert("Wrong Credentials");
    }   try {
        const result = await shiftdata1(data2);

        if (result?.success) {
            alert("Successfully Added. ID: " + result.id);
        } else {
            alert("Failed to add shift");
        }

    } catch (err) {
        console.log("Error:", err);
        alert("Server error");
    }
});


sbmt1.addEventListener("click", (c1) =>{

  
    

    supplierform.style.display ="block";

    sbmtsupp.addEventListener("click", async () => {

const sdata = {
shop_name: supname.value,
first_name: ownerfn.value,
last_name: ownerln.value,
phone_number: phone1.value,
address: add1.value,
supplierprod: suppprod.value
}


        alert("Successfully Added")

        try{

             const result = await supplierdata(sdata);
             console.log("Backend Response:". result);

             if(result?.success){
                alert("Supplier added sucessfully")
             } 
        }
        catch(err){
            console.log("Supplier error:", err);
                alert("Server error");
        }

    })

})


data()
 
/* for server */


shiftdata3()


async function shiftdata3(){

try{
  const res = await fetch("http://localhost:3001/admin/shift")
  if(!res.ok){
    throw new Error("Failed to load" + res.status)
  }

const shifts = await res.json();
const shifttable = document.getElementById("shiftlist")
if(!shifttable) throw new Error ("Table not found");

shifttable.innerHTML = "";

shifts.forEach(c5 => {

shifttable.innerHTML+= `<tr>
<td> ${c5.first_name}</td>
<td> ${c5.last_name}</td>
<td> ${c5.time_in}</td>
<td> ${c5.time_out}</td>  `
});


}
catch(err){
console.error("Shift list can't load", err)

}


}

proddata1()
async function proddata1(){

    try{
            const res = await fetch("http://localhost:3001/admin/products")
            if(!res.ok){
                throw  new  Error ("Failted to load" + res.status)
            }

            const product1  = await res.json();
            const pt = document.getElementById("productlist");

            if(!pt) throw new Error("Table not found");

            pt.innerHTML = "";
            product1.forEach(a3 => {

                pt.innerHTML += `<tr>
                <td>${a3.product_id}</td>

                 <td>${a3.product}</td>
                <td>${a3.category}</td>
                <td>${a3.price}</td>
                <td><button onclick="deletebtn(${a3.product_id}, this)">Delete</button></td>
                </tr>`


            })
          

    }

    catch(err){
        console.error("Product list  can't load", err)

    }
}


supply()
async function  supply(){


    try{

        const res = await fetch("http://localhost:3001/admin/suppliers")
        if(!res.ok){

            throw new Error("Failed to load" + res.status)
        }
        const supplier1 = await res.json();
        const supplierlist = document.getElementById("suppliersec2")
        if(!supplierlist) throw new Error ("Table not found");

        supplierlist.innerHTML = "";

        supplier1.forEach( n => {

        supplierlist.innerHTML =`<tr> 
        <td>${n.supplier_id}</td>
        <td>${n.shop_name}</td>
        <td>${n.first_name}</td>
        <td>${n.last_name}</td>
        <td>${n.phone_number}</td>
        <td>${n.address}</td>
        <td>${n.supplierprod}</td>
            </tr>`



        })
    }
    catch(err){
        console.error("Suppliers page can't load:", err)
    }
}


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



best()
async function best() {

    try{

const res = await fetch('http://localhost:3001/admin/amount')

const sales1 = await res.json();
 console.log(sales1)
document.getElementById("rev").textContent = sales1.totalsales
    }

    catch(err){
        console.error("Error Loading sales:", err)

    }
    
}

bestsells1()
async function bestsells1(){


   try{
    const res = await fetch ("http://localhost:3001/admin/bestsells")

    const best3 = await res.json();
    console.log(best3)
document.getElementById("bestsell1").textContent = best3.best2
        

   }
   catch(err){
    console.error("Error fetching best sells:", err)
   } 
}





async function loadsales() {
    try{

        const res = await fetch('http://localhost:3001/admin/sales')

        const data = await  res.json();
       document.getElementById('ttord1').textContent = data.totalorder;
  } catch (err) {
    console.error('Error loading sales:', err);
  }
}

loadsales();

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



    async function supplierdata(sdata){
        try{

       
        const res = await fetch("http://localhost:3001/admin/supplier",{
            method: "POST", 
            headers:{"Content-type":"application/json"},
            body: JSON.stringify(sdata)
    })
      const result = await res.json();
      console.log("HTTP Status:", res.status);
        console.log("Backend Response:", result);

        return result;

 }

  

    catch(err){

            console.log("Fetch Failed", err)

    }
    }








async function shiftdata1(data2){

    try{

        const res = await fetch("http://localhost:3001/admin/shift", {
            method: "POST",
             headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data2)
        })
        const result = await res.json();
          return result; 
    } catch (err) {

                console.log("Fetch Failed", err)

    }
}




    async function proddata(data1) {

        try{
            const res = await fetch("http://localhost:3001/product",{
                method: "POST",
                headers: {"Content-type": "application/json"},
                body: JSON.stringify(data1)

            })
            const results = await res.json();

    }
    catch(err){
        console.log("Fetch Failed", err)
    }
}





