const express = require('express');
const dotenv = require('dotenv');
const bodyparser = require('body-parser');
const cors = require('cors');
dotenv.config();

const PORT = process.env.PORT


const app = express();
app.use(bodyparser.json());
app.use(cors());

app.listen(PORT,()=>{
    console.log("Server is Running in the PORT : " + PORT);
})