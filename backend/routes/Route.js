import express from "express"

import { SaveData,getData,deleteData, editData, getSingleProduct } from "../controller/productController.js"

const app = express()

app.post("/data/save",SaveData)
app.get("/data/get",getData)
app.get("/data/get/:id",getSingleProduct)
app.delete("/data/:id",deleteData)
app.put("/data/:id",editData)

export default app