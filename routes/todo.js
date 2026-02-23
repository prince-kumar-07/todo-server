const express = require("express");
const router = express.Router();

const {createTodo} = require("../controllers/creteTodo");
const {login, signup} = require("../controllers/authController");
const {updateTodo} = require("../controllers/updateTodo");
const {deleteTodo} = require("../controllers/deleteTodo");
const {getAllTodo} = require("../controllers/getAllTodo")

const { auth } = require("../middleware/auth");

router.post("/createTodo", auth, createTodo);
router.post("/login", login);
router.post("/signup", signup);
router.put("/updateTodo", auth, updateTodo);
router.delete("/deleteTodo", auth, deleteTodo);
router.post("/getAllTodos", auth, getAllTodo);

module.exports = router;