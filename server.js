const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

const PORT = 5000;

let users = [];

app.use(cors());

app.use(express.json());

app.use(express.static(path.join(__dirname,"../frontend")));

app.get("/", function(req,res){

    res.send("Closet Chic Backend Running");

});

app.post("/register", function(req,res){

    const user = req.body;

    users.push(user);

    res.json({
        message:"Registration Successful"
    });

});


app.post("/login", function(req,res){

    const {email,password} = req.body;


    const user = users.find(function(item){

        return item.email === email && item.password === password;

    });


    if(user){

        res.json({
            message:"Login Successful",
            success:true
        });

    }
    else{

        res.json({
            message:"Invalid Email or Password",
            success:false
        });

    }

});

app.get("/products", function(req,res){
const products = [

{
id:1,
name:"Womens Summer Short Sleeve Square Neck Split Midi Dresses Smart Casual Dress",
price:999,
image:"product1.jpeg"
},

{
id:2,
name:"Black Halter Neck A-Line Dress",
price:1499,
image:"product2.webp"
},

{
id:3,
name:"Womens Wide High Waist Jeans",
price:1999,
image:"product3.jpeg"
},

{
id:4,
name:"Women Ethnic Motifs Embroidered Regular Thread Work Kurta with Palazzos & With Dupatta",
price:1999,
image:"product4.jpeg"
},

{
id:5,
name:"Chocolate Brown Asymmetrical Heel",
price:4999,
image:"product5.jpeg"
},

{
id:6,
name:"Solid Sweetheart Neck Corset Top",
price:1399,
image:"product6.jpeg"
},

{
id:7,
name:"Women White & Black Acrylic Jumper",
price:999,
image:"product7.jpeg"
},

{
id:8,
name:"Collared Button-front Top",
price:1499,
image:"product8.jpeg"
},

{
id:9,
name:"Running Shoes",
price:2999,
image:"product9.jpeg"
},

{
id:10,
name:"Women Dial & Stainless Steel Wrap Around Straps Analogue Watch Scarlet 501 Silver",
price:2499,
image:"product10.jpeg"
},

{
id:11,
name:"Checked Pullover",
price:799,
image:"product11.jpeg"
},

{
id:12,
name:"Men Geometric Thread Work Kurta",
price:899,
image:"product12.jpeg"
},

{
id:13,
name:"Leather Belt",
price:499,
image:"product13.jpeg"
},

{
id:14,
name:"Men Wide Leg Mid-Rise Light Fade Jeans",
price:1299,
image:"product14.jpeg"
},

{
id:15,
name:"Men Navy Blue Regular Fit Solid Casual Shirt",
price:799,
image:"product15.jpeg"
},

{
id:16,
name:"Colourblocked Structured Handbag",
price:1099,
image:"product16.jpeg"
},

{
id:17,
name:"Men Short Sleeve Regular Fit Solid Polo Tshirt",
price:699,
image:"product17.jpeg"
},

{
id:18,
name:"Classic Cap",
price:499,
image:"product18.jpeg"
},

{
id:19,
name:"Leather Wallet",
price:999,
image:"product19.jpeg"
},

{
id:20,
name:"Travel Backpack",
price:1799,
image:"product20.jpeg"
}

];


    res.json(products);

});

app.listen(PORT,function(){

    console.log("Server running on port 5000");

});