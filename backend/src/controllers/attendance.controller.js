const Attendance = require('../models/Attendance');
exports.checkIn = async (req,res)=>{
  const {userId} = req.body;
  const today = new Date(); today.setHours(0,0,0,0);
  try{
    const exists = await Attendance.findOne({userId, checkInDate: today});
    if(exists) return res.status(400).json({message:'Already checked in'});
    const a = await Attendance.create({userId, checkInDate: today});
    res.status(201).json(a);
  }catch(e){res.status(500).json({error:e.message})}
};
exports.history = async (req,res)=>{
  const {userId} = req.params;
  const items = await Attendance.find({userId}).sort({checkInDate:-1});
  res.json(items);
};
