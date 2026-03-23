const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title:String,
  author:String,
  category:String,
  quantity:Number,
  available:Number
},{timestamps:true});

module.exports = mongoose.model("Book", bookSchema);