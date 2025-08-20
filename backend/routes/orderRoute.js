import express from "express"
import { newOrder } from "../controller/orderController.js"


const app = express()

app.post("/order/new",newOrder)


export default app