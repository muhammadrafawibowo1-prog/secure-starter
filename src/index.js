echo require('dotenv').config();> src\index.js
echo const express = require('express');>> src\index.js
echo const path = require('path');>> src\index.js
echo const helmet = require('helmet');>> src\index.js
echo const cookieSession = require('cookie-session');>> src\index.js
echo const csrf = require('csurf');>> src\index.js
echo const rateLimit = require('express-rate-limit');>> src\index.js
echo const authRoutes = require('./routes/auth');>> src\index.js
echo const notesRoutes = require('./routes/notes');>> src\index.js
echo const app = express();>> src\index.js
echo const isProd = process.env.NODE_ENV === 'production';>> src\index.js
echo app.use(helmet());>> src\index.js
echo app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 300 }));>> src\index.js
echo app.set('view engine', 'ejs');>> src\index.js
echo app.set('views', path.join(__dirname, 'views'));>> src\index.js
echo app.use(express.static(path.join(__dirname, '../public')));>> src\index.js
echo app.use(express.urlencoded({ extended: false }));>> src\index.js
echo app.use(cookieSession({ name: 'session', keys: [process.env.SESSION_SECRET], maxAge: 24*60*60*1000, httpOnly: true, secure: isProd, sameSite: 'lax' }));>> src\index.js
echo app.use(csrf());>> src\index.js
echo app.use('/', authRoutes);>> src\index.js
echo app.use('/notes', notesRoutes);>> src\index.js
echo app.get('/', (req,res)=>{ if(!req.session.userId)return res.redirect('/login'); res.render('index',{csrfToken:req.csrfToken()});});>> src\index.js
echo app.use(function(err,req,res,next){ if(err.code==='EBADCSRFTOKEN'){return res.status(403).send('Form tampered with');} next(err);});>> src\index.js
echo module.exports = app;>> src\index.js
