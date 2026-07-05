
const express = require('express');
const app = express();

app.use(express.json());

app.post('/api/core', (req,res)=>{
  res.json({status:"CORE_CONNECTED", data:req.body});
});

app.listen(4000, ()=> console.log("PROD SERVER RUNNING"));
