const mongoose = require('mongoose');
module.exports = function connectDB(){
  const uri = process.env.MONGO_URI;
  if(!uri) return console.warn('MONGO_URI not set');
  mongoose.connect(uri).then(()=>console.log('MongoDB connected')).catch(err=>console.error(err));
};
