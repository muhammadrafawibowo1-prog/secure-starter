echo module.exports = { ensureAuthenticated:(req,res,next)=>{ if(req.session&&req.session.userId) return next(); return res.redirect('/login'); } };> src\middleware\auth.js
