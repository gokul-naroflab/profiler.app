const express = require('express');
const cors = require('cors');

const app = express();

//Middleware
app.use(cors());
app.use(express.json());

app.get('/api/health',(req,res)=>{
    res.json({status:'ok',message:'profiler backend up and live'});
})

//Start Server
const PORT = process.env.port || 4000;
app.listen(PORT,()=>{
    console.log(`Server up @ ${PORT}`);
})