import express from "express";
import cors from "cors";
import router from "./router/app_router.js";
import DBConnect from "./utils/db.js";

const app = express();

app.use(express.json());
app.use(cors());

DBConnect();

app.use("/", router);
app.listen(3000, console.log("server running ...."));
