import express from "express"
import {ENV} from "./lib/env.js"
const app = express()

app.get("/" , (req , res)=> {
    res.json({msg:"sucess from server" ,})
})

app.listen(ENV.PORT, ()=> console.log("server started at ", ENV.PORT))