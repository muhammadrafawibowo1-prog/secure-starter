echo const express = require('express');> src\routes\auth.js
echo const bcrypt = require('bcrypt');>> src\routes\auth.js
echo const { body, validationResult } = require('express-validator');>> src\routes\auth.js
echo const db = require('../db');>> src\routes\auth.js
echo const router = express.Router();>> src\routes\auth.js
echo router.get('/login',(req,res)=>res.render('login',{csrfToken:req.csrfToken()}));>> src\routes\auth.js
echo router.get('/register',(req,res)=>res.render('register',{csrfToken:req.csrfToken()}));>> src\routes\auth.js
echo router.post('/register',body('username').trim().isLength({min:3,max:32}).escape(),body('password').isLength({min:8}),async(req,res)=>{const errors=validationResult(req);if(!errors.isEmpty()){return res.render('register',{csrfToken:req.csrfToken(),errors:errors.array()});}try{const hash=await bcrypt.hash(req.body.password,12);await db.query('INSERT INTO users(username,password_hash) VALUES($1,$2)',[req.body.username,hash]);res.redirect('/login');}catch(e){console.error(e);res.status(500).send('Server error');}});>> src\routes\auth.js
echo module.exports = router;>> src\routes\auth.js
