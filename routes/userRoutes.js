const express = require("express");
const app = express();
//Middleware to read JSON Body
app.use(express.json());

let users = [
{id:1,name:"Rohan"}
];

app.get("/users",(req,res)=>{
    res.status(200).json(users);
});

       //for create user
app.post("/users",(req,res)=>{
   const newUser =  req.body;
   const user = {
     id:users.length+1,
     name:newUser.name
   };
   users.push(user);
   res.status(201).json({
            message:"User Created Successfully",
            user:user
   });
});
        //for update user
app.put("/users/:id",(req,res)=>{
    const userId = parseInt(req.params.id);
    const updatedUser = req.body;

    const userIndex = users.findIndex(u => u.id === userId);
    if(userIndex === -1){
        return res.status(404).json({message: "User not found"})
    }
    users[userIndex].name = updatedUser.name;
    res.json({
        message:`User ${userId} is updated successfully`,
        updatedUser:users[userIndex]
    })
})

           //for delete user
app.delete("/users/:id",(req,res)=>{
    const deletedId = parseInt(req.params.id);
    const filteredUsers = users.filter(user =>{
        return user.id !== deletedId
    });
    if(filteredUsers.length === users.length){
        return res.status(404).json({message:"User not found"});
    }
    users = filteredUsers;
    res.json({
        message:`User ${deletedId} is deleted successfully`
    });
});
app.get("/users",(req,res)=>{
    res.status(200).json(users);
});

app.get("/users/:id",(req,res)=>{
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    if(!user){
        return res.status(404).json({message:"User not found"});
    }
    res.status(200).json(user);
});
