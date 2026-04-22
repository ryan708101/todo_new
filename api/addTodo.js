export default function handler(req, res) {
  global.todos = global.todos || [];

  const { task } = req.body;

  const newTodo = {
    id: Date.now(),
    task,
  };

  global.todos.push(newTodo);

  res.status(200).json(newTodo);
}