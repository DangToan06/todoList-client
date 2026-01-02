import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

const API_URL = "https://todolist-backend-r07o.onrender.com/api/todos";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTitle, setNewTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setTodos(response.data);
    } catch (error) {
      console.error("Lỗi khi lấy dữ liệu:", error);
      alert("Không kết nối được với Server Backend!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAddTodo = async () => {
    if (!newTitle.trim()) return;
    try {
      const response = await axios.post(API_URL, {
        title: newTitle,
        completed: false,
      });
      setTodos([...todos, response.data]);
      setNewTitle("");
    } catch (error) {
      console.error("Lỗi khi thêm:", error);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Bạn chắc chắn muốn xóa chứ?")) return;

    const previousTodos = todos;

    setTodos(todos.filter((todo) => todo.id !== id));

    try {
      await axios.delete(`${API_URL}/${id}`);
    } catch (error) {
      console.error("Lỗi khi xóa:", error);
      alert("Xóa thất bại!");
      setTodos(previousTodos);
    }
  };

  const handleToggle = async (todo: Todo) => {
    const previousTodos = todos;

    const updatedTodo = { ...todo, completed: !todo.completed };

    setTodos(todos.map((t) => (t.id === todo.id ? updatedTodo : t)));

    try {
      await axios.put(`${API_URL}/${todo.id}`, updatedTodo);
    } catch (error) {
      console.error("Lỗi khi cập nhật:", error);
      alert("Cập nhật thất bại!");
      setTodos(previousTodos);
    }
  };

  return (
    <div className="container">
      <h1>🚀 Todo List (React + Java Spring Boot)</h1>

      <div className="input-group">
        <input
          type="text"
          placeholder="Nhập công việc cần làm..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddTodo()}
        />
        <button onClick={handleAddTodo}>Thêm</button>
      </div>

      {loading ? (
        <p>Đang tải dữ liệu từ server...</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className={todo.completed ? "completed" : ""}>
              <span onClick={() => handleToggle(todo)}>
                {todo.completed ? "✅" : "⬜"} {todo.title}
              </span>
              <button
                className="delete-btn"
                onClick={() => handleDelete(todo.id)}
              >
                🗑️
              </button>
            </li>
          ))}
        </ul>
      )}

      {todos.length === 0 && !loading && (
        <p>Chưa có công việc nào. Hãy thêm mới!</p>
      )}
    </div>
  );
}

export default App;
