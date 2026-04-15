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

// inserting to postgresql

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

const sql =  `INSERT INTO shift (first_name, last_name, time_in, time_out)VALUES ($1, $2, $3, $4)
      RETURNING id`


const values  = [first_name, last_name, time_in, time_out]

const result =   await db  (sql, values);

if(result.length > 0){

  res.json({ success: true, id: result[0].id})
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
    res.json({sucess: true,
      delete: deleteorder.rowCount,
      deleted: productord.rowCount

    })
}
catch(err){
  res.status(500).json({error: "Failed to removed data"})

}

});


const port = 3001;

app.listen(port, () => {

    console.log("The Port is running")
})