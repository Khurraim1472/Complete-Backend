const mongoose = require('mongoose');
const connectDb=async ()=>{
    try{
  const connect = await mongoose.connect(process.env.MONGO_URI);
  console.log("Connection Success!");
  
    }
    catch(error){
  console.log("Connection Error!", error);
  

    }
}
module.exports=connectDb;