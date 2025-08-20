import express from "express"

import { deleteUser, editUser, getSingleUser, getUsers, loginUser, userSave } from "../controller/userController.js"

const app = express()



app.post("/user/login",loginUser)
app.post("/user/signup",userSave)
app.get("/user/all",getUsers)
app.get("/user/:userId",getSingleUser)
app.delete("/user/:userId",deleteUser) 
app.put("/user/:userId",editUser)

export default app