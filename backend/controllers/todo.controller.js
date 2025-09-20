import Todo from "../model/todo.model.js";

export const createTodo = async (req, res) => {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });

  const todo = new Todo({
    text: req.body.text,
    completed: req.body.completed,
    user: req.user._id,
  });

  try {
    const newTodo = await todo.save();
    res.status(201).json({ message: "Todo Created Successfully", newTodo });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Error creating todo", error: error.message });
  }
};

export const getTodos = async (req, res) => {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });

  try {
    const todos = await Todo.find({ user: req.user._id });
    res.status(200).json({ message: "Todos fetched successfully", todos });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Error fetching todos", error: error.message });
  }
};

export const updateTodos = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ message: "Todo not found" });

    // ✅ ownership check
    if (todo.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    todo.text = req.body.text ?? todo.text;
    todo.completed = req.body.completed ?? todo.completed;

    const updatedTodo = await todo.save();
    res.status(200).json({ message: "Todo updated successfully", updatedTodo });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Error updating todos", error: error.message });
  }
};

export const deleteTodos = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ message: "Todo not found" });

    // ✅ ownership check
    if (todo.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await todo.deleteOne();
    res.status(200).json({ message: "Todo deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Error deleting todos", error: error.message });
  }
};
