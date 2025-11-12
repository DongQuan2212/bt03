import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db";
import userRoutes from "./routes/user.routes";

import expressLayouts from "express-ejs-layouts";
import methodOverride from "method-override";
import path from "path";

dotenv.config();
connectDB();

const app = express();

// ⚙️ Middleware cơ bản
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true })); // để form EJS gửi được
app.use(bodyParser.json());
app.use(methodOverride("_method")); // hỗ trợ PUT/DELETE từ form HTML
app.use(expressLayouts);

// ⚙️ Cấu hình view engine EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.set("layout", "layout");

// Biến toàn cục cho title
app.use((req, res, next) => {
    res.locals.title = "User Management";
    next();
});

// ✅ Route chính
app.use("/api/users", userRoutes);

// Trang chủ
app.get("/", (req, res) => {
    res.render("index", { title: "Trang chủ" });
});

// ✅ Khởi động server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
