const express = require('express');
const app = express();
const port = 3000;
let { tasks } = require('./task.json');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.listen(port, (err) => {
    if (err) {
        return console.log('Something bad happened', err);
    }
    console.log(`Server is listening on ${port}`);
});

// let tasks=[{
//   "id": 1,
//   "title": "Create a new project",
//   "description": "Create a new project using Magic",
//   "completed": false
// },
// {
//   "id": 2,
//   "title": "Ride Cycle",
//   "description": "Riding cycle daily",
//   "completed": false
// },
// {
//   "id": 3,
//   "title": "Go to Gym",
//   "description": "Reminder to go to Gym",
//   "completed": true
// }
// ]

app.get("/tasks",(req,res)=>{
    res.status(200).send(tasks)
})

app.get("/tasks/:id",(req,res)=>{
    let id=req.params.id
    let task=tasks.filter((t)=>t.id==id)[0]
    if(!task){
        return res.status(404).send("No Task found with the id provided")
    }
    res.status(200).send(task)
})

app.post("/tasks",(req,res)=>{
    if(!req.body.title ||  !req.body.description ){
        return res.status(400).send("Please provide all required deatils")
    }else if(typeof  req.body.completed != "boolean"){
        return res.status(400).send("Please provide boolean for Completed field")
    }
    let task={
                id:tasks.length+1,
                title:req.body.title,
                description:req.body.description,
                completed:req.body.completed,           
    }
    tasks.push(task)
    res.status(201).send(task)
})


app.put("/tasks/:id",(req,res)=>{
    let id=req.params.id
    const index=tasks.findIndex((t)=>t.id==id)
    console.log(index)
    if(index<0){
        return res.status(404).send("Task not found")
    }
    if(typeof  req.body.completed != "boolean"){
        return res.status(400).send("Please provide boolean for Completed field")
    }
    tasks[index]={...tasks[index],...req.body}
    res.status(200).send(tasks[index])
})

app.delete("/tasks/:id",(req,res)=>{
    let id=req.params.id
    const index=tasks.findIndex((t)=>t.id==id)
    if(index<0){
        return res.status(404).send("Task not found")
    }
    tasks=tasks.filter((t)=>t.id!=id)
    console.log(tasks)
    res.status(200).send("Deleted")
})





module.exports = app;