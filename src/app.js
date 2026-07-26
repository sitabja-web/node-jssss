const express = require("express");
const multer = require("multer");
const uploadFile = require("./service/storage.service");
const postModel = require("./models/post.model");
const cors = require ("cors");

const app = express();
app.use(cors());
// we use cors because we are using two different ports for backend and frontend so we need to allow cross origin requests . it is a middleware that allows us to do that . it is a security feature of the browser that prevents us from making requests to a different origin than the one that served the web page . so we need to allow cross origin requests from our frontend to our backend .
app.use(express.json());

// Store file temporarily in memory
const upload = multer({
    storage: multer.memoryStorage(),
});
//   becaue we are seding image or file so this is not in jsno format we are using raw data format 

app.post("/create-post", upload.single("image"), async (req, res) => {
    try {
        console.log(req.body);
        console.log(req.file);

        // Upload image
        const result = await uploadFile(req.file.buffer);

        // Save in database
        const post = await postModel.create({
            image: result.url,
            caption: req.body.caption,
        });

        console.log(result);

        return res.status(201).json({
            message: "Post created successfully",
            post,
        });
    } catch (err) {
        console.error(err);

        return res.status(500).json({
            message: "Something went wrong",
            error: err.message,
        });
    }
});



app.get("/posts", async (req, res) => {
    try {
        const posts = await postModel.find();

        res.status(200).json({
            message: "Posts fetched successfully",
            posts
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Error fetching posts",
            error: err.message,
        });
    }
});

module.exports = app;

