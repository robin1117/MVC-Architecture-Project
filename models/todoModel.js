import { model, Schema } from "mongoose";

let todoSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    completed: {
        type: Boolean,
        default: false,
    },

})

let Todo = model('todo', todoSchema)

export default Todo