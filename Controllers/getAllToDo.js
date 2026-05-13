
import Todo from '../models/todoModel.js'


export default async function (req, res) {
    try {
        const todos = await Todo.find()
        console.log(todos);
        res.render('Index', { todos })
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch todos" });
    }
}