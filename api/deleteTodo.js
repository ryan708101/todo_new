export default function handler(req, res) {
  global.todos = global.todos || [];

  const { id } = req.query;

  global.todos = global.todos.filter(
    (todo) => todo.id != id
  );

  res.status(200).json({ success: true });
}