const express=require("express")

const router=express.Router()


router.post("/register",(req,res)=>{
console.log(req.body)
if(req.body){
  res.status(200).send("We got your data")
}
})


module.exports=router
