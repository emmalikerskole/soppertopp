import express from "express";

let app = express();
app.use("/img", express.static("./public/images"));
app.use("/obs", express.static("./public/observationImages"));
app.use("/icons", express.static("./public/icons"));

app.listen(4040, () => {
    console.log("Server Started, http://localhost:4040");
});
