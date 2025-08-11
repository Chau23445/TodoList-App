import React from "react";
import "./index.css";

export default function App() {
  const [selected, setSelected] = React.useState("all");
  const [todos, setTodos] = React.useState([]);
  const [inputValue, setInputValue] = React.useState("");

  const handleClick = (value) => {
    setSelected(value);
  };

  const handleAddTodo = () => {
    if (!inputValue.trim()) return;
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setInputValue("");
  };

  const handleDeleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((todo) => {
    if (selected === "all") return true;
    if (selected === "finish") return todo.completed;
    if (selected === "unfinished") return !todo.completed;
    return true;
  });

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="w-[400px] h-[600px] bg-rose-500">
        <div>
          <h1 className="text-xl font-bold text-white mt-4 flex items-center justify-center">
            Todo List App 📝
          </h1>

          {/* Ô nhập và nút thêm */}
          <div className="mt-4 ml-8 mr-2">
            <input
              type="text"
              placeholder="Nhập nội dung ..."
              className="border border-gray-300 rounded-md w-[250px] p-2"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button
              onClick={handleAddTodo}
              className="bg-white text-orange-400 rounded-md px-4 py-2 mt-2 ml-2"
            >
              Thêm
            </button>
          </div>

          {/* Bộ lọc */}
          <div className="flex justify-end mr-8 mt-2 flex gap-1">
            <div className="inline-flex items-center border border-gray-300 px-2 rounded-md text-xs text-white">
              <input
                type="radio"
                id="all"
                name="filter"
                value="all"
                checked={selected === "all"}
                onClick={() => handleClick("all")}
                readOnly
              />
              <label htmlFor="all">All</label>
            </div>

            <div className="inline-flex items-center border border-gray-300 px-2 rounded-md text-xs text-white">
              <input
                type="radio"
                id="finish"
                name="filter"
                value="finish"
                checked={selected === "finish"}
                onClick={() => handleClick("finish")}
                readOnly
              />
              <label htmlFor="finish">Hoàn thành</label>
            </div>

            <div className="inline-flex items-center border border-gray-300 px-2 rounded-md text-xs text-white">
              <input
                type="radio"
                id="unfinished"
                name="filter"
                value="unfinished"
                checked={selected === "unfinished"}
                onClick={() => handleClick("unfinished")}
                readOnly
              />
              <label htmlFor="unfinished">Chưa hoàn thành</label>
            </div>
          </div>

          {/* Danh sách nhiệm vụ */}
          <div>
            <ul className="mt-6 space-y-2">
              {filteredTodos.map((todo) => (
                <li
                  key={todo.id}
                  className="flex items-center justify-between gap-2 border-b border-gray-300 py-2 text-white bg-white/40 hover:bg-white/60 cursor-pointer transition-colors"
                >
                  {/* Checkbox + text */}
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() =>
                        setTodos(
                          todos.map((t) =>
                            t.id === todo.id
                              ? { ...t, completed: !t.completed }
                              : t
                          )
                        )
                      }
                      className="ml-2 mt-1"
                    />
                    <span
                      className={
                        todo.completed ? "line-through text-white" : ""
                      }
                    >
                      {todo.text}
                    </span>
                  </div>

                  {/* Nút Xóa */}
                  <button
                    onClick={() => handleDeleteTodo(todo.id)}
                    className="text-red-500 hover:text-red-700 font-bold mr-2"
                  >
                    ✖
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
