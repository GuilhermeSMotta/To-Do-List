import { Todo } from "../types/todo";

interface TodoItemProps {
  todo: Todo;
  toggleTodo: (id: number) => void;
}

export default function TodoItem({ todo, toggleTodo }: TodoItemProps) {
  return (
    <li
      onClick={() => toggleTodo(todo.id)}
      className={todo.completed ? "completed" : ""}
    >
      {todo.text}
    </li>
  );
}
