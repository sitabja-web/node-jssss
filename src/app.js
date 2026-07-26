const express = require("express");
const multer = require("multer");
const uploadFile = require("./service/storage.service");
const postModel = require("./models/post.model");

const app = express();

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

    const posts = await postModel.find();

    res.status(200).json({
        message: "Posts fetched successfully",
        posts
    });

});

module.exports = app;

module.exports = app;

