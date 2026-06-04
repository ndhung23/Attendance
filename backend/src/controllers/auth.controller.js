const User = require('../models/User');
exports.register = async (req,res)=>{
  const {name,email,password} = req.body;
  try{
    const u = await User.create({name,email,password});
    res.status(201).json({userId:u._id});
  }catch(e){res.status(400).json({error:e.message})}
};
exports.login = async (req,res)=>{
  const {email,password} = req.body;
  const u = await User.findOne({email});
  if(!u || u.password !== password) return res.status(401).json({error:'Invalid'});
  res.json({userId:u._id});
};
