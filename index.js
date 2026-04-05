const fs = require("node:fs")
const express = require('express');
const { error } = require("node:console");
const app = express();
const port = 3000;
const userFile = "./users.json";
app.use(express.json());

// 1
// app.post('/user', (req, res)=>{
//    try {
//      const {name, age, email} = req.body;
//     const users = JSON.parse(fs.readFileSync(userFile, "utf-8"));
//     const emailExists = users.some((u) => u.email === email)
//     if (emailExists) {
//         return res.status(409).json({error: "Email already exists"})
//     }
//     const newUser = {
//         id: users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1,
//         name,
//         age,
//         email
//     };
//     users.push(newUser);
//     fs.writeFileSync(userFile, JSON.stringify(users, null, 2))
//     res.status(201).json({message:"User created"});

//    } catch (error) {
//     return res.json({error: error});
//    }
// });

// // 2
// app.patch('/user/:id', (req, res)=>{
//     try {
//     const id = parseInt(req.params.id);
//     const {name, age, email} = req.body;
//     const users = JSON.parse(fs.readFileSync(userFile, "utf-8"));
//     const userIndex = users.findIndex((u) => u.id === id)

//     if (userIndex === -1) {
//         return res.status(404).json({error: "User Not found!"})
//     }

//     if(email){
//         const emailExists = users.some((u) => u.email === email);
//         if (emailExists) {
//             return res.status(409).json({error: "Email already exists"})
//         }
//     }

//     if(name){
//         users[userIndex].name = name;
//     }
//     if(age){
//         users[userIndex].age = age;
//     }
//     if(email){
//         users[userIndex].email = email;
//     }    

//     fs.writeFileSync(userFile, JSON.stringify(users, null, 2))
//     res.status(200).send({message: "User Updated"})

//     } catch (error) {
//         res.status(500).json({error: error});
//     }
// })

// // 3
// app.delete('/user{/:id}', (req, res)=>{
//     try {
//     const id = parseInt(req.params.id);
//     const users = JSON.parse(fs.readFileSync(userFile, "utf-8"));
//     const userIndex = users.findIndex((u)=> u.id === id);

//     if (userIndex === -1) {
//         return res.status(404).json({error: "User Not Found!"})
//     }

//     users.splice(userIndex, 1)[0]
//     fs.writeFileSync(userFile, JSON.stringify(users, null, 2))
//     res.status(200).json({message: "User Deleted"})

//     } catch (error) {
//         res.status(500).json({error: error})
//     }
// })

// // 4, 5
// app.get("/user", (req, res)=>{
//     try {
//         const name = req.query.name;        
//         const users = JSON.parse(fs.readFileSync(userFile, "utf-8"))
//         if(name){
//             const userFound = users.filter((u)=>{
//                 return u.name.includes(name);
//             })
            
//             if(userFound.length === 0){
//                 return res.status(404).json({error: "user not found"})
//             }
//             return res.status(200).json({message : userFound})
//         }
//         return res.status(200).json({users})
//     } catch (error) {
//         res.status(500).json({error: error.message})
//     }
// })

// 6
// app.get("/user/filter", (req, res)=>{
//     const minAge = req.query.minAge;
//     const minAgeNum = parseInt(minAge);    

//     if(isNaN(minAgeNum)){
//         return res.status(400).json({error: "Age must be a valid number"});
//     }

//     const users = JSON.parse(fs.readFileSync(userFile, 'utf-8'))
//     const filterAge = users.filter((u)=> u.age >= minAgeNum).sort((a, b)=> b.age - a.age);
    
//     if(filterAge.length === 0){
//         return res.status(404).json({error: "no user found"})
//     }
    
//     return res.status(200).json({users: filterAge})
// })

// 7
// app.get("/user/:id", (req, res)=>{

//     const id = parseInt(req.params.id);

//     const users = JSON.parse(fs.readFileSync(userFile, "utf-8"));
//     const userIndex = users.findIndex((u)=> u.id === id);

//     if(userIndex === -1){
//         return res.status(404).json({error: "user not found"})
//     }
    
//     return res.status(200).json({user: users[userIndex]});
// })

// app.listen(port, ()=>{
//     console.log(`Running at https://localhost:${port}`);
// })