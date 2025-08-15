const express = require('express');
const app = express();

const userRouter=require("./router/user.router")
app.use(express.json())
app.use("/api/v1/user",userRouter)

app.get('/', (req, res) => {
  res.send('Server is serving ');
})

module.exports = app;