import express, { json } from 'express'
import cors from 'cors'
import dotenv from 'dotenv'


dotenv.config();


const app =  express();


app.use(cors());
app.use(json());


app.get('/' , (req  , res ) => {
    res.status("Hello world !");
})

app.listen((req , res) => {
    console.log("Server is running on the Port : " + process.env.PORT)
})


