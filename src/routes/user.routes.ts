import express from "express";
import {
    createUser,
    getUsers,
    getUser,
    updateUser,
    deleteUser,
} from "../controllers/user.controller";

const router = express.Router();

// ==========================
// 🔹 REST API CRUD
// ==========================
router.post("/", createUser);
router.get("/", getUsers);
router.get("/:id", getUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

// ==========================
// 🔹 VIEW ROUTES (EJS)
// ==========================

// Danh sách người dùng
router.get("/view/all", async (_, res) => {
    const User = (await import("../models/user.model")).default;
    const users = await User.find();
    res.render("users/list", { users, title: "Danh sách người dùng" });
});

// Trang thêm mới
router.get("/view/new", (_, res) => {
    res.render("users/create", { title: "Thêm người dùng" });
});

// Xử lý thêm mới
router.post("/view/new", async (req, res) => {
    const User = (await import("../models/user.model")).default;
    await User.create(req.body);
    res.redirect("/api/users/view/all");
});

// Trang chỉnh sửa
router.get("/view/edit/:id", async (req, res) => {
    const User = (await import("../models/user.model")).default;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).send("User not found");
    res.render("users/edit", { user, title: "Chỉnh sửa người dùng" });
});

// Xử lý cập nhật
router.post("/view/edit/:id", async (req, res) => {
    const User = (await import("../models/user.model")).default;
    await User.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/api/users/view/all");
});

// Xử lý xóa
router.post("/view/delete/:id", async (req, res) => {
    const User = (await import("../models/user.model")).default;
    await User.findByIdAndDelete(req.params.id);
    res.redirect("/api/users/view/all");
});

export default router;
