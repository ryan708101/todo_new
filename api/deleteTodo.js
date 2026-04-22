export default function handler(req, res) {
  const { id } = req.query;

  todos = todos.filter(todo => todo.id != id);

  res.status(200).json({ success: true });
}