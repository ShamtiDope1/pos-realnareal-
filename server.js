const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const db = require('./connection');

/*  middleware*/

app.use(express.static('public'))
app.use(express.json())
app.use(bodyParser.json()) 
app.use(bodyParser.urlencoded({extended:true}))



/* routes */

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

    res.json({sucess: true,
      delete: deleteorder.rowCount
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