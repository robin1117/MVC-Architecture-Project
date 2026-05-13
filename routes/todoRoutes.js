import express from "express";
import { ObjectId } from "mongodb";
import createToDo from "../Controllers/createToDo.js";
import getAllToDo from "../Controllers/getAllToDo.js";
import getOneToDo from "../Controllers/getOneToDo.js";
import updateToDo from "../Controllers/updateToDo.js";
import deleteToDo from "../Controllers/deleteToDo.js";

const router = express.Router();

router.route("/").post(createToDo).get(getAllToDo)
router.route("/:id").get(getOneToDo).put(updateToDo).delete(deleteToDo)

export default router;
