const express = require('express')
const dotenv = require('dotenv');
const cors = require('cors');
const validate = require("./validator.js")
const logRequest = require("./logger.js");
const validateTodo = require('./validator.js');
const errorhandler = require("./errorHandler.js")

dotenv.config()
const app = express();
// const corsOptions = {
//   origin: 'http://example.com',//add your frontend server ip
//   optionsSuccessStatus: 200 // some legacy browsers (IE11, various SmartTVs) choke on 204
// };

app.use(express.json());
app.use(logRequest);
app.use(cors())


const PORT = process.env.PORT || 2000

let todo_List = [
    {id: 1, task: "Learning Javascript", completed: false},
    {id: 2, task:"Understanding Middleware", completed: false},
    {id: 3, task: "Building CRUD API", completed: true}
];

app.get("/todos", (req, res) => {
    res.status(200).json(todo_List)
})

app.get("/todos/:id", (req, res, next) =>{
    try {
        const id = parseInt(req.params.id)
        if (isNaN(id)){
            throw new Error("Invalid ID Request")
        }
    const listOne = todo_List.find((t) => t.id === id);
    if (!listOne)
    return res.status(401).json({message: "Todo not found"})
    res.status(200).json(listOne)
    } catch (error) {
        next(error);
    }
})

app.get("/todo/completed", (req, res, next) => {
    try {
        const outCome = todo_List.filter((t) => t.completed === true)
        if(!outCome)
            return res.status(401).json({message: "Invalid request"})
        
    res.status(200).json(outCome)
    } catch (error) {
        next(error)
    }
})

app.get("/todo/active", (req, res) =>{
    const activeTodos = todo_List.filter((t) => t.completed === false);
    res.status(200).json(activeTodos)
})

app.post("/todos", validateTodo, (req, res, next) => {
   try {
     const {task} = req.body
    if(typeof task !== "string" ){ //if(!task || task.length <= 2)
        return res.status(400).json({error: "invalid input"})
    };
    const newTodo = {id: todo_List.length +1, ...req.body}
    todo_List.push(newTodo);
    res.status(201).json(newTodo)
   } catch (error) {
    next(error)
   }
})

app.patch("/todos/:id", (req, res, next) => {
   try {
     const id = parseInt(req.params.id);
     const newT = todo_List.find((t) => t.id === id)
    if (!newT) 
        return res.status(400).json({message: "User not found"});
    Object.assign(newT, req.body)
    
    res.status(200).json(newT)
   } catch (error) {
    next(error);
   }
})

app.delete("/todos/:id", (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
    const newList = todo_List.length
    todo_List = todo_List.filter((t) => t.id !== id);
    if(todo_List.length === newList) return res.status(404).json({message: "Not found"})
        res.status(200).send("User deleted successfully");
        
    } catch (error) {
        next(error)
    }
})

app.use(errorhandler)

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
})