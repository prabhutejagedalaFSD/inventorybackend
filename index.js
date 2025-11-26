const express = require('express');
const mongoose = require('mongoose');
const app = express();
const Product = require('./productmodel');

console.log(Product);
app.use(express.json());

main().catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb+srv://shop:shop@cluster0.em7vpxg.mongodb.net/');
}

app.post('/addproduct', async (req, res) => {

let { productname, brand, price, category, rating, countInStock } = req.body;
   
let product = new Product({ productname, brand, price, category, rating, countInStock });
await product.save();
res.send(product);
  
});

app.get('/products', async (req, res) => {
    let products =  await Product.find();
    res.send(products);
});

app.get('/products/:brand', async (req, res) => {
    let product =  await Product.findOne({brand:req.params.brand});
    res.send(product);
});

app.delete("/delete/:name",async(req,res)=>{
    let deletedProduct=await Product.findOneAndDelete({productname:req.params.name}
        
    );
    res.send(deletedProduct);
});

app.patch("/updatepricebyname/:name",async(req,res)=>{
    let updatedProduct=await Product.updateOne({productname:req.params.name},{price:req.body.price});
    res.send(updatedProduct);
}); 

app.listen(8123, () => {
    console.log('Inventory backend server is running on port 8123');
})


