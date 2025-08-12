const express = require("express");
const userRouter = require("./router/user.router");
const app = express();
app.use("api/v1",userRouter)
// app.use("api/v1",ProductRouter)
// app.use("api/v1",OrderRouter)
// app.use("api/v1",CartRouter)
// app.use("api/v1",WishlistRouter)

module.exports = app;
