const Todo = require("../modles/todo");

exports.getAllTodo = async (req, res) => {
  try {
    const userId = req.user.id; // from auth middleware

    const todos = await Todo.find({ createdBy: userId })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: todos.length,
      data: todos,
      message: "Todos fetched successfully",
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