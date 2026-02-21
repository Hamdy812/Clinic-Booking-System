const express=require("express")
const db=require("mongoose")
const database=()=>{

db.connect(process.env.URI).then((con)=>{
    console.log(`connected to db : ${con.connection.host}`)
    
}).catch((err)=>{
    console.log(`DB error ${err}`)
    process.exit(1);
})

}

module.exports=database;
