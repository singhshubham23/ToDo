import express from "express";
import { createTodo, deleteTodos, getTodos, updateTodos } from "../controllers/todo.controller.js";
import { authenticate } from "../middleware/authorize.js";

const router = express.Router();

router.post("/create", authenticate, createTodo);
router.get("/fetch", authenticate, getTodos);
router.put("/update/:id", authenticate, updateTodos);
router.delete("/delete/:id", authenticate, deleteTodos);

export default router;
