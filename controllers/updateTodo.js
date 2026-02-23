const Todo = require("../modles/todo");

exports.updateTodo = async (req, res) => {
  try {
    
    const { title, description, status, id } = req.body;
    const userId = req.user.id;

    const todo = await Todo.findOne({
      _id: id,
      createdBy: userId,
    });

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found or not authorized",
      });
    }

    if (title) todo.title = title;
    if (description) todo.description = description;
    if (status) todo.status = status;

    await todo.save(); 

    res.status(200).json({
      success: true,
      data: todo,
      message: "Todo updated successfully",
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