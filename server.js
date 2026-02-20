const express = require ("express");
const dotenv = require ("dotenv");
const path = require ("path");
const { error } = require("console");

dotenv.config();

const app = express();
const PORT = process.env.port || 3000;


//Middleware to parse JSON
app.use(express.json())    


// Bonus: Custom request logger middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);   
    next()
})


//serve static HTML at / 
app.use(express.static(path.join(__dirname, "public")));



//GET
app.get("/api", (req, res) => {
    res.send("My week 2 API")
})

//POST/USER
app.post("/user", (req, res) => {
const { name, email} = req.body;

if (!name || !email) {
    return res.status(400).json({error: "Name and Email are required"});
}

res.json({message : `Hello , ${name}!`});

});


//GET USER ID
app.get("/user/:id", (req, res) =>{
    const {id} = req.params;
    res.send(`User ${id} profile`) ; 
});

//START SERVER
app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`); 
});