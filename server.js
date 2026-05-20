const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const db = require('./connection');

/*  middleware*/

app.use(express.static('public'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json()) 
app.use(bodyParser.urlencoded({extended:true}))



/* routes */


app.post('/admin', async(req, res)=> {


  const { first_name, last_name, time_in, time_out} = req.body
  console.log("Received shift request:", req.body)
  try{}
  catch{}
})

/* inserting to postgresql */



app.post('/admin/supplier', async(req, res) =>
{
const{ shop_name, first_name, last_name, phone_number, address, supplierprod} = req.body 
   console.log('Received order request:', req.body);

try {
  const sql = `INSERT INTO supplier(shop_name, first_name, last_name, phone_number, address, supplierprod)
VALUES ($1, $2, $3, $4, $5, $6) RETURNING supplier_id`;
const data = [shop_name, first_name, last_name, phone_number, address, supplierprod ]
const results = await db (sql, data);

if (results.length) {
  return res.json({ success: true, supplier_id: results[0].supplier_id });
} else {

  res.json({success: false, error: "No ID returned from database"})
}
}
catch(err){
console.error("Fetching order error", err);
res.status(500).json({  

  status: false,
  error: err.message,
  code: err.code,
  detail: err.detail
})

}
})

app.post('/order', async (req, res) => {
  const { item, total, received, change } = req.body;

  console.log('Received order request:', req.body);

  try {
    const sql = `
      INSERT INTO orders (total_amount, received_amount, change_amount, order_data)
      VALUES ($1, $2, $3, $4)
      RETURNING order_id
    `;

    const values = [total, received, change, JSON.stringify(item)];

    const result = await db(sql, values);

    if (result.length > 0) {
      res.json({ success: true, order_id: result[0].id });
    } else {
      res.json({ success: false, error: 'No ID returned from database' });
    }

  } catch (err) {
    console.error('Fetching order error', err);

    res.status(500).json({
      status: false,
      error: err.message,
      code: err.code,
      detail: err.detail
    });
  }
});

app.post('/admin/shift', async(req, res) => {
const {first_name,  last_name,  time_in, time_out} = req.body;

 console.log('Received order request:', req.body);


try{

const sql =  `INSERT INTO shift (first_name, last_name, time_in, time_out)
VALUES ($1, $2, $3, $4)
      RETURNING id`;
const values  = [first_name, last_name, time_in, time_out];

const result =  await db  (sql, values);

if (result.rows && result.rows.length > 0) {

res.json({ success: true, id: result.rows[0].id })
}
else{

  res.json({ success: false, error:  'No ID returned from database' });
}


}
catch(err){
console.error('Fetching shift error', err);

res.status(500).json({

  status: false,
  error: err.message,
  code: err.code,
  detail:  err.detail
})

}
  
})






app.post('/product', async (req, res) =>{

  const{ prod_uct, price, cat} = req.body;
  console.log("Product has been added", req.body);
  try{
    const sql1 = `INSERT into product( product, price, category) VALUES ($1, $2, $3)
    returning product_id`;
    
    const valuess = [prod_uct, price, cat]

    const results = await db(sql1, valuess);

    if(results.length > 0){
      res.json({success : true, product_id: results[0].id});
    }
  }

catch(err){

  console.error("Fetching product error", err);

  res.status(500).json({
    status: false,
    error: err.message,
    code: err.code,
    detail: err.detail
  })


}

})

/* select all */
app.get('/admin/shift', async(req, res) => {

  try{

const shiftdata2 = await db("Select * from shift ORDER BY id");
res.json(shiftdata2)
  }
  catch(err){
console.error(err)
console.status(500).JSON({ error: "Failed  to load shift table" })

  }
})

app.get('/admin/suppliers', async (req, res) =>{

try{
  const suppliersdata = await db("Select * from supplier ORDER BY supplier_id");
  res.json(suppliersdata)
}
catch(err){
  console.error(err)
  console.status(500).json({error: "Failed to load data"})


}



})

app.get('/admin/products', async(req,res) =>{
 
  try{
   const productdata = await db("Select * from product ORDER BY product_id ");
   res.json(productdata)
  }
  catch(err){

    console.error(err)
     console.status(500).json({ error: "Failed to load data" })

  }
});




app.get('/admin', async(req, res) =>{
try{
  const ordersdata = await db("Select * from orders ORDER BY order_id");
  res.json(ordersdata)

  }
  catch(err){
    console.error(err)
    console.status(500).json({error: "Failed to load data"});
    
  }
});

app.delete("/admin/:id", async(req, res) =>{
try{




const {id} = req.params;

    const deleteorder = await db("Delete from orders where order_id = $1", [id]);
    const productord = await db("Delete from product where product_id = $1", [id])
    res.json({success: true,
      delete: deleteorder.rowCount,
      deleted: productord.rowCount

    })
}
catch(err){
  res.status(500).json({error: "Failed to removed data"})

}

});

/* select all as couunt */

app.get('/admin/sales', async(req, res) => {

  try{

    const sales = await db("Select count(order_id) as totalorder from orders")
    res.json({
        totalorder: sales[0].totalorder
    })
  }

  catch(err){
console.error(err)
    res.status(500).json({error: "Failed To removed data"})
  }




})

const port = 3001;

app.listen(port, () => {

    console.log("The Port is running")
})




app.get('/admin/amount', async (req, res) => {


    try{

 

const amount1 = await db("Select SUM(total_amount) as totalsales from orders")

res.json({
  totalsales: amount1[0].totalsales


})

  
}
catch(err){

  console.error(err)
  res.status(500).json({error: "Failed to fetch data"})
}

})

 
app.get('/admin/bestsells', async (req, res) => {
  try {

    const best1 = await db(`
      SELECT 
        item->>'order' AS best2,
        SUM((item->>'qty')::int) AS total_qty
      FROM orders,
      jsonb_array_elements(order_data) AS item
      GROUP BY item->>'order'
      ORDER BY total_qty DESC
      LIMIT 1
    `);

    res.json({
      best2: best1[0].best2
    });

  } catch (err) {
    console.error("DB Error:", err);
    res.status(500).json({
      error: "Failed to fetch data"
    });
  }
});