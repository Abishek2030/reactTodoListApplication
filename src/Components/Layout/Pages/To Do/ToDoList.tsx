import { useState } from "react";
import "./ToDoList.css";
import { Modal } from "bootstrap";
import { FaLessThan, FaGreaterThan } from "react-icons/fa6";

type Todo = {
  id: number;
  text: string;
  due: string;
  priority: "HIGH" | "MED" | "LOW";
  complete: boolean;
};

function ToDoList() {
  const [todoList, setTodoList] = useState<Todo[]>([]);
  const [text, setText] = useState("");
  const [due, setDue] = useState("");
  const [priority, setPriority] = useState<Todo["priority"]>("MED");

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

  const addTodo = () => {
    if (!text.trim() || !due || !priority) return;

    setTodoList([
      ...todoList,
      {
        id: Date.now(),
        text,
        due,
        priority,
        complete: false,
      },
    ]);

    setText("");
    setDue("");
    setPriority("MED");

    const modal = document.getElementById("exampleModal");
    if (modal) {
      const bsModal = Modal.getInstance(modal) || new Modal(modal);
      bsModal.hide();
    }

    setCurrentPage(Math.ceil((todoList.length + 1) / itemsPerPage));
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
          <button type="button"
           className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal"
          >
            Add
          </button>
        </div>

        <div
          className="modal fade"
          id="exampleModal"
          // tabIndex={-1}
          aria-labelledby="exampleModalLabel"
          aria-hidden="true"
          data-bs-backdrop="false"
          data-bs-keyboard="true"
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h1 className="modal-title fs-5" id="exampleModalLabel">
                  Add Event
                </h1>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                />
              </div>
              <div className="modal-body">
                <div>
                  <label>Event:</label>
                  <input
                    type="text"
                    className="form-control"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                  />
                </div>
                <div className="mt-2">
                  <label>Date:</label>
                  <input
                    type="date"
                    className="form-control"
                    value={due}
                    onChange={(e) => setDue(e.target.value)}
                  />
                </div>
                <div className="mt-2">
                  <label>Priority:</label>
                  <select
                    className="form-control"
                    value={priority}
                    onChange={(e) =>
                      setPriority(e.target.value as Todo["priority"])
                    }
                  >
                    <option value="HIGH">HIGH</option>
                    <option value="MED">MED</option>
                    <option value="LOW">LOW</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={addTodo}
                >
                  Add Event
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="todo-header">
          <span>Task</span>
          <span>Due</span>
          <span>Priority</span>
          <span></span>
        </div>

        {currentTodos.map((item) => (
          <div
            key={item.id}
            className={`todo-item ${item.complete ? "done" : ""}`}
          >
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
            <span>
              <button
                className="delete-btn"
                onClick={() => deleteTodo(item.id)}
              >
                &times;
              </button>
            </span>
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
