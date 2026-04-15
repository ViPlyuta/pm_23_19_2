const express = require('express');
const fs = require('fs');  
const path = require('path');
const bcrypt = require('bcrypt');

const app = express();
app.use(express.json());
const port = 8080;  
const filePath = path.join(__dirname, 'data.json');
const cors = require('cors');
const { userInfo } = require('os');

const allowedOrigins = ['http://localhost:4200'];

const corsOptions = {
  origin: function (origin, callback) {
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true); 
    } else {
      callback(new Error('Not allowed by CORS')); 
    }
  },
};

app.use(cors(corsOptions));

app.get('/getUserInfo', (req, res) => {
  
  
  fs.readFile(filePath, 'utf8', (err, dataJson) => {
    if (err) {
      res.status(500).send('File parsing error');
      return;
    }
    
    let data = JSON.parse(dataJson);
    let userInfo = {}
    if(data.userInfo){
        userInfo = data.userInfo;
    }
    res.json(userInfo);
  });
});

app.get('/getJobExpirience', (req, res) => {
  
  
  fs.readFile(filePath, 'utf8', (err, dataJson) => {
    if (err) {
      res.status(500).send('File parsing error');
      return;
    }
    
    let data = JSON.parse(dataJson);
    let jobExperienceItems = {}
    if(data.jobExperienceItems){
        jobExperienceItems = data.jobExperienceItems;
    }
    res.json(jobExperienceItems);
  });
});


app.get('/getSkills', (req, res) => {
  
  
  fs.readFile(filePath, 'utf8', (err, dataJson) => {
    if (err) {
      res.status(500).send('File parsing error');
      return;
    }
    
    let data = JSON.parse(dataJson);
    let jobExperienceItems = {}
    if(data.jobExperienceItems){
        jobExperienceItems = data.skillsItems;
    }
    res.json(jobExperienceItems);
  });
});

app.post('/createUser',(req,res)=>{
    const {firstName,lastName,position,phone,email,address} = req.body;
    let user = {firstName:firstName,lastName:lastName,position:position,phone:phone,email:email,address:address}
    fs.readFile(filePath, 'utf8', (err, dataJson) => {
    if (err) {
      res.status(500).send('File parsing error');
      return;
    } 
    let data = JSON.parse(dataJson);
    data.userInfo = user;
    fs.writeFile(filePath, JSON.stringify(data, null, 2), (writeErr) => {
            if (writeErr) {
                return res.status(500).send('Error');
            }

    res.status(201).json(user);
  });
    });
  });
app.post('/register', async (req,res)=>{
    const {login,password} = req.body;
    const hashPassword = await bcrypt.hash(password,10);
    let user = {login:login,password:hashPassword}
    fs.readFile(filePath, 'utf8', (err, dataJson) => {
    if (err) {
      res.status(500).send('File parsing error');
      return;
    } 
    let data = JSON.parse(dataJson);
    data.users.push(user);
    fs.writeFile(filePath, JSON.stringify(data, null, 2), (writeErr) => {
            if (writeErr) {
                return res.status(500).send('Error');
            }

    res.status(201).json(user);
  });


 


});
});

app.listen(port, () => {
  console.log(`Сервер працює на http://localhost:${port}`);
});