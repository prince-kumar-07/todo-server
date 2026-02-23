const Todo = require("../modles/todo");   // fix typo
const User = require("../modles/user");

exports.deleteTodo = async (req, res) => {
   const userId = req.user.id; 
    const id = req.body.id
    // console.log("delete controller " +userId, id)
  try {

    // Find Todo
    const todo = await Todo.findById(id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    // Check ownership (security)
    if (todo.createdBy.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this todo",
      });
    }

    await Todo.findByIdAndDelete(id);

    await User.findByIdAndUpdate(userId, {
      $pull: { todos: id },
    });

    res.status(200).json({
      success: true,
      message: `Todo deleted successfully`,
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