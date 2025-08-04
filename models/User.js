const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({

  name: {
    type: String,
  },

  email: {
    type: String,
  },

  password: {
    type: String,
  },

  age:{
    type:Number,
  },
  
   country:{
    type:String,
  },

  education:{
    type:String,
  },


});

module.exports = mongoose.model("User", userSchema);