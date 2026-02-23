const Todo = require("../modles/todo");
const User = require("../modles/user");

exports.createTodo = async (req, res) => {
  try {
    const { title, description } = req.body;

    const userId = req.user.id;

    const todo = await Todo.create({
      title,
      description,
      createdBy: userId,
    });

    await User.findByIdAndUpdate(userId, {
      $push: { todos: todo._id },
    });

    res.status(201).json({
      success: true,
      data: todo,
      message: "Todo created successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};