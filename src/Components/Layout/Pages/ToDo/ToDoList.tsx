import { useState } from "react";
import "./ToDoList.css";
import { FaLessThan, FaGreaterThan } from "react-icons/fa6";

type Todo = {
  id: number;
  text: string;
  due: string;
  priority: "HIGH" | "MED" | "LOW";
  complete: boolean;
  isEditing?: boolean;
};

function ToDoList() {
  const [todoList, setTodoList] = useState<Todo[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentTodos = todoList.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(todoList.length / itemsPerPage);

  const goToNext = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const goToPrevious = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const addRow = () => {
    setTodoList([
      ...todoList,
      {
        id: Date.now(),
        text: "",
        due: "",
        priority: "MED",
        complete: false,
        isEditing: true,
      },
    ]);
    setCurrentPage(Math.ceil((todoList.length + 1) / itemsPerPage));
  };

  const saveRow = (id: number) => {
    setTodoList(
      todoList.map((item) =>
        item.id === id ? { ...item, isEditing: false } : item
      )
    );
  };

  const handleChange = (
    id: number,
    field: keyof Todo,
    value: string | boolean
  ) => {
    setTodoList(
      todoList.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const toggleComplete = (id: number) => {
    setTodoList(
      todoList.map((item) =>
        item.id === id ? { ...item, complete: !item.complete } : item
      )
    );
  };

  const deleteTodo = (id: number) => {
    const updated = todoList.filter((item) => item.id !== id);
    setTodoList(updated);

    const newTotalPages = Math.ceil(updated.length / itemsPerPage);
    if (currentPage > newTotalPages) {
      setCurrentPage(newTotalPages);
    }
  };

  return (
    <div className="todo-app-container">
      <div className="todo-card">
        <div className="task-header">
          <h2 className="title task-title">Tasks</h2>
          <button type="button" className="btn btn-primary" onClick={addRow}>
            Add
          </button>
        </div>

        <div className="todo-header">
          <span>Task</span>
          <span>Due</span>
          <span>Priority</span>
          <span>Action</span>
        </div>

        {currentTodos.map((item) => (
          <div
            key={item.id}
            className={`todo-item ${item.complete ? "done" : ""}`}
          >
            {item.isEditing ? (
              <>
                <input
                  type="text"
                  className="inline-input"
                  value={item.text}
                  placeholder="Enter task..."
                  onChange={(e) =>
                    handleChange(item.id, "text", e.target.value)
                  }
                />
                <input
                  type="date"
                  className="inline-input"
                  value={item.due}
                  onChange={(e) => handleChange(item.id, "due", e.target.value)}
                />
                <select
                  className="inline-input"
                  value={item.priority}
                  onChange={(e) =>
                    handleChange(item.id, "priority", e.target.value)
                  }
                >
                  <option value="HIGH">HIGH</option>
                  <option value="MED">MED</option>
                  <option value="LOW">LOW</option>
                </select>
                <button className="save-btn" onClick={() => saveRow(item.id)}>
                  Save
                </button>
              </>
            ) : (
              <>
                <div className="todo-text">
                  <input
                    type="checkbox"
                    checked={item.complete}
                    onChange={() => toggleComplete(item.id)}
                  />
                  <span>{item.text}</span>
                </div>
                <span>{item.due}</span>
                <span className={`priority ${item.priority.toLowerCase()}`}>
                  {item.priority}
                </span>
                <button className="delete-btn" onClick={() => deleteTodo(item.id)}>
                  &times;
                </button>
              </>
            )}
          </div>
        ))}

        <div className="pagination-div">
          <button
            className="btn btn-secondary pre-btn"
            onClick={goToPrevious}
            disabled={currentPage === 1}
          >
            <FaLessThan />
          </button>
          <span className="page-indicator">
            Page {currentPage} of {totalPages || 1}
          </span>
          <button
            className="btn btn-secondary pre-btn"
            onClick={goToNext}
            disabled={currentPage === totalPages || totalPages === 0}
          >
            <FaGreaterThan />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ToDoList;
