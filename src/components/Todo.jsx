import { useEffect, useState } from "react";

export const Todo = () => {
  const [dateTime, setDateTime] = useState("");
  const [userInput, setUserInput] = useState("");
  const [todo, setTodo] = useState(()=>{
    const savedTodos=localStorage.getItem("todoForAll");
    return savedTodos? JSON.parse(savedTodos):[];
  });
  const [editIndex, setEditIndex] = useState(null);
  const [searchInput,setSearchInput]=useState("");

  // Date & Time
  useEffect(() => {
    const interval = setInterval(() => {
      const dateData = new Date();

      const currDate = dateData.toLocaleDateString();
      const currTime = dateData.toLocaleTimeString();

      setDateTime(`${currDate} • ${currTime}`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Add / Update Todo
  const handleAddTodo = () => {
    const trimmedTodo = userInput.trim();

    // Empty Validation
    if (!trimmedTodo) {
      alert("Please enter a todo.");
      return;
    }

    // Duplicate Validation
    const isDuplicate = todo.some(
      (item, index) =>
        item.toLowerCase() === trimmedTodo.toLowerCase() &&
        index !== editIndex
    );

    if (isDuplicate) {
      alert("This todo already exists.");
      return;
    }

    // UPDATE MODE
    if (editIndex !== null) {
      const updatedTodos = [...todo];

      updatedTodos[editIndex] = trimmedTodo;

      setTodo(updatedTodos);
      setEditIndex(null);
      setUserInput("");

      return;
    }

    // ADD MODE
    setTodo((prev) => [...prev, trimmedTodo]);
    setUserInput("");
  };

  // Edit Todo
  const handleUpdateTask = (id) => {
    setUserInput(todo[id]);
    setEditIndex(id);
  };

  // Delete Todo
  const handleDeleteTask = (id) => {
    const filteredTask = todo.filter((_, index) => index !== id);

    setTodo(filteredTask);

    // Reset edit mode if editing task is deleted
    if (editIndex === id) {
      setEditIndex(null);
      setUserInput("");
    }
  };

  // Clear All
  const handleClearAll = () => {
    setTodo([]);
    setUserInput("");
    setEditIndex(null);
  };

  //Search Functionality
  const searchFilter=todo.filter((currElem)=>{
    return currElem.toLowerCase().includes(searchInput.toLowerCase());
  })

  //Local Storage concept
  useEffect(()=>{
localStorage.setItem("todoForAll",JSON.stringify(todo));
  },[todo]);

  return (
    <section className="todo-wrapper">
      <div className="todo-card">
        {/* Header */}
        <header className="todo-header">
          <h1>TodoForAll</h1>
          <p>Stay organized. Stay productive.</p>
        </header>

        {/* Date Time */}
        <div className="datetime">
          {dateTime}
        </div>

        {/* Search Box */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Search todo..."
            value={searchInput}
            onChange={(e)=>setSearchInput(e.target.value)}
          />
        </div>

        {/* Input */}
        <div className="todo-input-container">
          <input
            type="text"
            placeholder="Enter your task..."
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
          />

          <button onClick={handleAddTodo}>
            {editIndex !== null ? "Update" : "Add"}
          </button>
        </div>

        {/* Todo List */}
        <ul className="todo-list">
          {searchFilter.map((currElem, index) => (
            <li key={index} className="todo-item">
              <span>{currElem}</span>

              <div className="actions">
                <button
                  className="edit-btn"
                  onClick={() => handleUpdateTask(index)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDeleteTask(index)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

        {/* Clear All */}
        {todo.length > 0 && (
          <button
            className="delete-btn"
            onClick={handleClearAll}
          >
            Clear All
          </button>
        )}
      </div>
    </section>
  );
};