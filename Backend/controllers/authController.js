const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req,res)=>{

const {name,email,password} = req.body;

const hashedPassword = await bcrypt.hash(password,10);

db.query(
"INSERT INTO users(name,email,password) VALUES (?,?,?)",
[name,email,hashedPassword],
(err,result)=>{
if(err) return res.status(500).send(err);
res.send("User Registered");
}
);

};

exports.login = (req,res)=>{

const {email,password} = req.body;

db.query(
"SELECT * FROM users WHERE email=?",
[email],
async (err,result)=>{

if(result.length === 0){
return res.status(404).send("User not found");
}

const user = result[0];

const validPassword = await bcrypt.compare(password,user.password);

if(!validPassword){
return res.status(401).send("Invalid password");
}

const token = jwt.sign({id:user.id},"secretkey",{expiresIn:"1h"});

res.json({token});

});

};