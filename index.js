import express from "express"
import 'dotenv/config'
import cors from "cors"

const app = express()
const PROT = 5000

app.use(cors());
app.use(express.json());



app.listen(PROT,()=>{
    console.log(`prot is running at ${PROT}`);
})