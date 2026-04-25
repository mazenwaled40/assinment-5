import express from 'express';
import fs from "fs";

const app = express();
app.use(express.json());


app.post('user' , (req,res,next) =>{
const data = req.body;
next()
fs.readFile("users.json" , "utf8" , (err, fileData) =>{
     
    if (err){
        res.end()

    }
    let users = [];
    if(fileData)
        users = json.parse(fileData)
   
User.push(data)

fs.write("users.json",JSON.stringify(users),(err) =>{
console.log({data});
if(err){
    return res.write("error saving data");

};
});
res.write("user added successfully")
res.end()

});


app.listen(3000, () => {
  console.log('Server running');
});



//2- create an api that update 

import express from 'express';

const app = express();
app.use(express.json());

const users = [];

const checkEmailExsists = (req,res,next) => {
const email = req.body.email;
const existuser = user.find(u => u.email === newemail);
if (existUser) {
res.write('email is already exist');
}
}
next();



app.put('/user/:id', checkEmailExists, (req, res) => {})
 
const data = req.body;
const userId = req.params.id;

const user = user.find(u => u.id ===req.body );
user.push(...data);
console.log(data);
res.json(data);
res.write('user added successfully');
res.end();

app.listen(3000, () => {
    console.log("Server running");
});


//delete user


import express from 'express';

const app = express();
app.use(express.json());

app.delete = ('/user/:id',(req,res) =>{
const id = req.params.id;
let user = JSON.parse(data);//!! يعني ايه السطر ده
let user = json.parse(fs.readfile.sync('user.json','utf:8'))
const userExists = user.find(u => user.id===req.id);
if (userIndex === -1){
    return res.status(404).json({message:'user not found'});
}
user = user.filter(u => u.id != id);//id اللي عايزهيعني يطلع اراي جديده من غير الل 
fs.write('user.json' , JSON.stringfy(users));

 res.json({"message": "user deleted succssefully"});
}




//4-get user by thier name

import express from 'express';
import fs from 'fs';

const app = express();
app.use(express.json());

app.get('/user/getByName', (req, res) => {
    const name = req.query.name;

    if (!name) {
        return res.status(400).json({ message: "name is required" });
    }

    const users = JSON.parse(fs.readFileSync('user.json', 'utf8'));

    const user = users.find(u => u.name === name);

    if (!user) {
        return res.status(404).json({ message: "User name not found" });
    }

    return res.json(user);
});

app.listen(3000, () => {
    console.log("Server running");
});

//5- get all users
import express from 'express';
import fs from 'fs';

const app = express();
app.use(express.json());

app.get('/user', (req, res) => {
    const users = JSON.parse(fs.readFileSync('user.json', 'utf8'));
    res.json(users);
});

app.listen(3000, () => {
    console.log("Server running");
});

//6- Create an API that filters users by minimum age
import express from 'express';
import fs from 'fs'; 

const app = express();
app.use(express.json());

app.get('/user/filter', (req, res) => {

    const minAge = number(req.query.minAge);

    if(!minage)
        res.status(400).JSON({Message:'min age required'});
    const users = JSON.parse(fs.readFileSync('user.json','utf:8'));
const filterusers = users.filter(user => user.age>=minAge);

  res.json(minAge);
});

app.listen(3000, () => {
    console.log("Server running");
});


//7- Create an API that gets User by ID.
import express from 'express';
import fs from 'fs';

const app = express();
app.use(express.json());

app.get('/user/:id', (req, res) => {

  const id = parseInt(req.params.id);

  if (!id) {
    return res.status(400).json({ message: 'Invalid ID' });
  }

  const data = fs.readFileSync('user.json', 'utf8');
  const users = JSON.parse(data);

  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.json(user);
});

app.listen(3000, () => {
  console.log('Server running');
});







import express from 'express';
import mysql2 from 'mysql2/promise'
const app = express()
const connection = await mysql2.createConnection({
host:"localhost",
port:"3307",
user:"root",
password:'',
database:"mysql_mon",
})
const testconnection = async ()=>{
    
}

