const express = require("express");
const app = express();

const port = 8080;

const path = require("path");
app.use(express.urlencoded({extended: true}));

const { v4 : uuidv4 } = require('uuid');

var methodOverride = require('method-override')

app.use(methodOverride('_method'))

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));

let posts=[
    {
        id : uuidv4(),
        username : "VASHU",
        content : "I LOVE CODING! "
    },
        {
        id : uuidv4(),
        username : "Rahul",
        content : "I got selected for my 1st internship "
    },
        {
        id : uuidv4(),
        username : "Moni",
        content : "I LOVE to teach student!"
    }
]

app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
})

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
})

app.get("/posts/:id",(req,res)=>{
    let {id} = req.params;
    let post = posts.find((p)=>(id === p.id));
    res.render("show.ejs",{post});
})

app.get("/posts/:id/edit",(req,res)=>{
    let {id} = req.params;
    let post = posts.find((p)=>(id === p.id));
    res.render("edit.ejs",{post});
})

app.patch("/posts/:id",(req,res)=>{
    let {id} = req.params;
    let newcontent = req.body.content;
    let post = posts.find((p)=>(id === p.id));
    post.content = newcontent;
    res.redirect("/posts");
})

app.post("/posts",(req,res)=>{
    let{username,content} = req.body;
    const id = uuidv4();
    posts.push({id,username,content});
    res.redirect("/posts");
})

app.delete("/posts/:id",(req,res)=>{
    let {id} = req.params;
    posts = posts.filter((p)=>(id !== p.id));
    res.redirect("/posts");
})

app.listen(port,()=>{
    console.log(`Listening at ${port}`);
});