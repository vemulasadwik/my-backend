const express=require('express');
const initdb=require('./db');
const app=express();
app.use(express.json());

let db;

app.get("/",(request,response)=>{
    response.send("hello world");
});

//insert data into database
app.post("/students",async(request,response)=>{
    const {name,age}=request.body;
    const result=await db.run(`
        insert into students(name,age)
        values(?,?)
    `,[name,age]);
    response.send({id:result.lastID});
});
//retrieve data from database
app.get("/students",async(request,response)=>{
    const students=await db.all(`
        select * from students
    `);
    response.send(students);
});
//retrieve data by id from database
app.get("/students/:id",async(request,response)=>{
    const {id}=request.params;
    const student=await db.get(`
        select * from students where id=?
    `,[id]);
    if(!student){
        response.status(404).send({error:"Student not found"});
        return;
    }   
    response.send(student);
});

app.delete("/students/:id",async(request,response)=>{
    const {id}=request.params;
    const result=await db.run(`
        delete from students where id=?
    `,[id]);
    response.send({message:"Student deleted successfully"});
});

initdb().then(database=>{
    db=database;
    app.listen(3000,()=>{
        console.log("Server is running on port 3000");
    });
});