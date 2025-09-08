# 📋 To-Do List

Uma aplicação simples de lista de tarefas feita com **React + TypeScript + Vite**.

## 🚀 Tecnologias Utilizadas
- React
- TypeScript
- Vite
- (Opcional: Tailwind CSS para estilização)

## 📂 Estrutura de Componentes
- **App**: Componente principal que gerencia o estado global das tarefas.
- **TodoForm**: Formulário com input e botão para adicionar novas tarefas.
- **TodoList**: Exibe todas as tarefas recebidas via props.
- **TodoItem**: Representa cada tarefa individual (pode ser clicada para marcar como concluída).

## ⚡ Gerenciamento de Estado (useState)
- `todos`: armazena a lista de tarefas.
- `input`: controla o valor do campo de texto.

Exemplo:
```tsx
const [todos, setTodos] = useState<Todo[]>([]);
const [input, setInput] = useState("");
