export default function handler(req, res) {
  global.todos = global.todos || [];
  res.status(200).json(global.todos);
}