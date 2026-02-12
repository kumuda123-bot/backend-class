const express = require("express");
const app = express();
const PORT = 5070;
app.listen(PORT, () =>{
    console.log(`Server is running on PORT ${PORT}`)
});

 app.get("/",(req,res)=>{
        res.send("Kumuda Gautam")
    });

   