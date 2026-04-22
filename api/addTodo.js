let todos = [];

export default function handler(req, res) {
  if (req.method === "POST") {
    const { task } = req.body;

    const newTodo = {
      id: Date.now(),
      task,
    };

    todos.push(newTodo);

    return res.status(200).json(newTodo);
  }

  res.status(405).send("Method Not Allowed");
}