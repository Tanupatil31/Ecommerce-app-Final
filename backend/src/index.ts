import express from "express";
import { AppDataSource } from "./config/db";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes";
import path from "path";
import productRoutes from "./routes/productRoutes";
import cartrouter from "./routes/cartRoutes";
import orderrouter from "./routes/orderRoutes";
import adminrouter from "./routes/adminRoutes";
import cors from "cors";
import userrouter from "./routes/userRoutes";

const app = express();
app.use(cors({
    origin: "http://localhost:4200",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use("/auth", authRoutes);

app.use("/products", productRoutes);
app.use("/cart",cartrouter);
app.use("/orders",orderrouter);
app.use("/admin",adminrouter);
app.use("/user",userrouter);

const publicPath = path.join(__dirname, "../public");
app.use(express.static(publicPath));



// serve images
app.use("/images", express.static(path.join(__dirname, "../ProductImages")));

app.get(/.*/, (req, res) => {
  res.sendFile(path.join(publicPath, "index.html"));
});
AppDataSource.initialize().then(() => {
    console.log("Database connected");

    app.listen(3000, () => {
        console.log("Server running on port 3000 ");
    });
}).catch(err => console.log(err));