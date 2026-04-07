const express  = require('express');

const app = express();
const PORT = 8000

const DIARY = {};
const EMAILS = new Set() // to store unique values
app.use(express.json());

app.post("/signup", (req, res)=>{
    const {name, email, password} = req.body;
    if(EMAILS.has(email)) {
        return res.status(400).json({error:'Email is already exist'})
    }
    const token = `${Date.now()}` 
    DIARY[token] = {name, email, password}; // Add Entry in DIARY
    EMAILS.add(email);
    return res.json({status:'Email Added successfully', token})
})

app.get('/me', (req, res) => {
    const {token} = req.body;
    if(!token) {
        return res.status(400).json({error:'Missing Token'});
    }
    if(!(token in DIARY)) {
        return res.status(400).json({error:'Invalid Token'});
    }
    const entry = DIARY[token];
    return res.json({data:entry})
})

app.get('/private-access', (req, res) => {
    const {token} = req.body;
    if(!token) {
        return res.status(400).json({error:'Missing Token'});
    }
    if(!(token in DIARY)) {
        return res.status(400).json({error:'Invalid Token'});
    }
    // const entry = DIARY[token];
    return res.json({data:{privateData:'Access Granted'}})
})


app.listen(PORT, ()=>{
    console.log(`App is started on ${PORT}`)
})