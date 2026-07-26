const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    image: String,
    caption: String,
});

const postModel = mongoose.model("Post", postSchema);

module.exports = postModel;

//  this is model for post schema 

// post = {
//        image : string ,
//        caption : string 

// }


// now for user = {

//        name : string ,
//        email : string ,
//        password : string , 
//        post : [ post 1  , post 2 ,post 3]
// }

// this is user model or user schema 


