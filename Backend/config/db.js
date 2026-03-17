const mysql = require("mysql2");

const db = mysql.createConnection({
host:"localhost",
user:"root",
password:"Tsp@9449",
database:"ticket_booking"
});

db.connect((err)=>{
if(err){
console.log("Database connection failed");
}else{
console.log("MySQL Connected");
}
});

module.exports = db;