const mongoose = require(`mongoose`);

const categoryschema = new mongoose.Schema({
  name:{
    type:String,
    required:[true,"category required"],
    unique:[true,"category must be unique"],
    minlength:[3,"too Short category name"],
    maxlength:[32,"too long category name"],
    
  },
  slug:{
    type:String,
    lowercase:true

  },
  image:String,

},{timestamps : true});


const categoryModel = mongoose.model("category",categoryschema );



module.exports = categoryModel;