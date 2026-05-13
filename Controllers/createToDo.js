import Todo from "../models/todoModel.js";

export default async function (req, res) {
    const todo = req.body;
    try {
        const result = await Todo.insertOne(todo);
        res.redirect("/todos")
        // res.status(201).json(result)
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to create todo" });
    }
}