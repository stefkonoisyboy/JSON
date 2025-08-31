// JSON (JavaScript Object Notation) is a lightweight data interchange format that is easy for humans to read and write and easy for machines to parse and generate.)
// JSON example:
// {
//   "todos": [
//     { "id": 1, "text": "Learn JavaScript", "completed": false },
//     { "id": 2, "text": "Practice coding", "completed": true }
//   ],
//   "otherData": "value"
// }

let todos = [];

const addTodo = (todo) => {
  const sortedTodos = todos.slice().sort((a, b) => a.id - b.id);

  const newId =
    sortedTodos.length > 0 ? sortedTodos[sortedTodos.length - 1].id + 1 : 1;

  todos.push({ ...todo, id: newId });
};

const saveTodos = () => {
  localStorage.setItem("todos", JSON.stringify(todos));
};

const loadTodos = () => {
  const todosJSONString = localStorage.getItem("todos");

  if (todosJSONString) {
    const todosParsed = JSON.parse(todosJSONString);
    todos = todosParsed;
  }
};

loadTodos();
addTodo({ text: "Learn Didi", completed: true });
saveTodos();
