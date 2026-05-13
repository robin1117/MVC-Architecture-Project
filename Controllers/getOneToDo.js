import { ObjectId } from "mongodb";
import Todo from "../models/todoModel.js";

export default async function (req, res) {
    let id = req.params.id
    try {
        const todos = await Todo.findById(id)
        // res.redirect("/id")
        console.log(todos);
        res.render('Index', { todos: [todos] })
        // res.status(200).json(todos);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to fetch todos" });
    }
}