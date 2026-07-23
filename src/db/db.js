//  in this file we write how we will connect the local server to the database server



const mongoose  = require("mongoose")

async function connectDB()  {

       await mongoose.connect("mongodb+srv://yt:Z49RnyShunbhHGzN@yt-complete-backend.xz9qhs2.mongodb.net/halley")

       //  see this uri helps to connect the server to the cluster now we need another thing to connect it to the database 


       console.log("connected to db ");
       
        

}

module.exports = connectDB
