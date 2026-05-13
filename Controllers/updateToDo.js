import { ObjectId } from "mongodb";
import Todo from "../models/todoModel.js";

export default async function (req, res) {
    const { id } = req.params;
    const updatedTodo = req.body;
    try {
        const result = await Todo.findOneAndUpdate({ _id: new ObjectId(id) }, { completed: true });
        if (result.modifiedCount === 0) {
            return res.status(404).json({ error: "Not updated" });
        }
        res.status(200).json({ message: "Todo updated successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to update todo" });
    }
}