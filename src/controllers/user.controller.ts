import { Request, Response } from "express";
import User from "../models/user.model";

export const createUser = async (req: Request, res: Response) => {
    try {
        const user = await User.create(req.body);
        res.status(201).json(user);
    } catch (err) {
        res.status(400).json({ message: "Create failed", err });
    }
};

export const getUsers = async (_: Request, res: Response) => {
    const users = await User.find();
    res.json(users);
};

export const getUser = async (req: Request, res: Response) => {
    const user = await User.findById(req.params.id);
    user ? res.json(user) : res.status(404).json({ message: "Not found" });
};

export const updateUser = async (req: Request, res: Response) => {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    user ? res.json(user) : res.status(404).json({ message: "Not found" });
};

export const deleteUser = async (req: Request, res: Response) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
};
