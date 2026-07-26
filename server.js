require("dotenv").config();
const app = require("./src/app")
const connectDB  = require("./src/db/db");

connectDB().catch((err) => {
    console.error("Failed to connect to database:", err);
    process.exit(1);
})

app.listen(3000 , ()=>{
       console.log("server is running on port 3000");
})
