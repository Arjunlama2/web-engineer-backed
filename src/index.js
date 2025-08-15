const app=require("./app")
const mongoose =require("mongoose")
const dotenv=require("dotenv")
dotenv.config({quiet:true})
const PORT=process.env.PORT
mongoose.connect(process.env.MONGODB_URI)
.then(()=>{
  console.log("Database Connection Successful")
  app.listen(PORT,()=>{
console.log(`Server is listening at port ${PORT}`)
  })
})
