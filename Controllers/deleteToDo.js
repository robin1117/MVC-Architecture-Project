import { ObjectId } from "mongodb";
import Todo from "../models/todoModel.js";

export default async function (req, res) {
    const { id } = req.params;
    try {
        Todo.findByIdAndDelete(id)
        const result = await Todo.findByIdAndDelete(id)
        if (result.deletedCount === 0) {
            return res.status(404).json({ error: "Todo not found" });
        }
        res.status(200).json({ message: "Todo deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete todo" });
    }
}