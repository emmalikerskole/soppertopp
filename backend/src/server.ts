import express from "express";
import fileUpload from "express-fileupload";
import cors from "cors";

const app = express();
app.use(cors());
app.use("/img", express.static("./public/images"));
app.use("/obs", express.static("./public/observationImages"));
app.use("/icons", express.static("./public/icons"));

app.use(fileUpload());
app.post("/upload", function (req, res) {
    if (!req.files || Object.keys(req.files).length === 0) {
        return res.status(400).send("No files were recieved.");
    }

    const imgFile = req.files.obsImg as fileUpload.UploadedFile;

    imgFile.mv("./public/observationImages/" + imgFile.name, function (err) {
        if (err) return res.status(500).send(err);

        res.status(200).send("File uploaded!");
    });
});

app.listen(4040, () => {
    console.log("Server Started, http://localhost:4040");
});
