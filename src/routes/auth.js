const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const tokenFor = user => jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1d' });
router.post('/register', async (req,res,next) => {
  try {
    const { name, email, password } = req.body;
    if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100) return res.status(400).json({error:'Name must be 2-100 characters'});
    if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({error:'Valid email required'});
    if (typeof password !== 'string' || password.length < 10 || password.length > 72) return res.status(400).json({error:'Password must be 10-72 characters'});
    const normalized = email.trim().toLowerCase();
    if (await User.findOne({where:{email:normalized}})) return res.status(409).json({error:'Email already registered'});
    const user = await User.create({name:name.trim(), email:normalized, passwordHash:await bcrypt.hash(password,12)});
    res.status(201).json({message:'Account created',user:{id:user.id,name:user.name,email:user.email},token:tokenFor(user)});
  } catch(e) { next(e); }
});
router.post('/login', async (req,res,next) => {
  try {
    const {email,password} = req.body;
    if (typeof email !== 'string' || typeof password !== 'string') return res.status(400).json({error:'Email and password required'});
    const user = await User.findOne({where:{email:email.trim().toLowerCase()}});
    if (!user || !(await bcrypt.compare(password,user.passwordHash))) return res.status(401).json({error:'Invalid email or password'});
    res.json({message:'Login successful',user:{id:user.id,name:user.name,email:user.email},token:tokenFor(user)});
  } catch(e) { next(e); }
});
module.exports = router;
