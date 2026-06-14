import { useEffect, useState } from "react";

export const Todo = () => {
  const [dateTime, setDateTime] = useState(null);
  const [userInput, setUserInput] = useState("");
  const [todo, setTodo] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const dateData = new Date();
      const currDate = dateData.toLocaleDateString();
      const currTime = dateData.toLocaleTimeString();

      setDateTime(`${currDate} • ${currTime}`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleAddTodo = () => {
  const trimmedTodo = userInput.trim();

  // Empty validation
  if (!trimmedTodo) {
    alert("Please enter a todo.");
    return;
  }

  // Duplicate validation (case-insensitive)
  const isDuplicate = todo.some(
    (item) => item.toLowerCase() === trimmedTodo.toLowerCase()
  );

  if (isDuplicate) {
    alert("This todo already exists.");
    setUserInput("");
    return;
  }

  setTodo((prev) => [...prev, trimmedTodo]);
  setUserInput("");
};

  return (
    <section className="todo-wrapper">
      <div className="todo-card">

        <header className="todo-header">
          <h1>TodoForAll</h1>
          <p>Stay organized. Stay productive.</p>
        </header>

        <div className="datetime">
          {dateTime}
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search todo..."
          />
        </div>

        <div className="todo-input-container">
          <input
            type="text"
            placeholder="Enter your task..."
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
          />

          <button onClick={handleAddTodo}>
            Add
          </button>
        </div>

        <ul className="todo-list">
          {todo.map((currElem, index) => (
            <li key={index} className="todo-item">

              <span>{currElem}</span>

              <div className="actions">
                <button className="edit-btn">
                  Edit
                </button>

                <button className="delete-btn">
                  Delete
                </button>
              </div>

            </li>
          ))}
           <button className="delete-btn">Clear-All</button>
        </ul>

      </div>
    </section>
  );
};