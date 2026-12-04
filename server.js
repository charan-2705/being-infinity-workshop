const express = require("express");
const app = express();
const port = process.env.PORT || 5000;

app.use(express.static("frontend"));

var users = [
    {
        "id":1,
        "name": "John Doe",
        "image": "john.png",
        "gender": "Male"
    },
    {
        "id":2,
        "name": "Jane Doe",
        "image": "jane.png",
        "gender": "Female"
    }
]

var nextId = 3

app.get("/api/users",function(req,res){
    return res.status(200).json(users);
})

app.listen(port,function(){
    console.log("Server is running on : http://localhost:"+port);
})