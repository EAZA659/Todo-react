"use client";

import { useState } from "react";

export const Todo = (props) => {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const handleOnChange = (event) => {
    setInputValue(event.target.value);
    console.log("Input changed", event.target.value);
  };

  const addTask = () => {
    setTodos([
      ...todos,
      { inputValue: inputValue, id: Math.random(), hiigdsen: false },
    ]);
    setInputValue("");
  };

  // const ar = [1, 2, 3]
  // const a = [...ar ,4]
  // console.log(a);

  const deleteTasks = (id) => {
    const deleteTask = todos.filter((todo) => id !== todo.id);
    setTodos(deleteTask);
  };

  const [filter, setFilter] = useState("all");
  const completed = (id) => {
    const newArray = todos.map((todo) => {
      if (todo.id == id) todo.hiigdsen = !todo.hiigdsen;
      return todo;
    });
    setTodos(newArray);
  };
  const filterredArray = todos.filter((todo) => {
    if (filter == "all") {
      return true;
    } else if (filter == "active") {
      return !todo.hiigdsen;
    } else if (filter == "completed") {
      return todo.hiigdsen;
    }
  });
  return (
    <div>
      <div className=" bg-white shadow-[0_0_12px_0_rgba(0,0,0,0.16)] rounded-xl w-[377px] h-fit">
        <h1 className="text-center text-[20px] font-[600] pt-[24px]">
          To-Do list
        </h1>
        <div>
          <input
            type="text"
            placeholder="Add new task..."
            value={inputValue}
            onChange={handleOnChange}
            className="border rounded-sm text-[14px] w-[280px] h-[40px] ml-[16px] mt-[20px] p-[8px]"
          />

          <button
            onClick={addTask}
            className="bg-blue-500 rounded-sm w-[59px] h-[40px] ml-[6px] text-center text-white"
          >
            Add
          </button>
        </div>
        <div className="mt-[20px]">
          <div className=" flex items-center ml-[11px]">
            <button
              className={`bg-blue-500 rounded-sm w-[59px] h-[40px] ${
                filter === "all"
                  ? "bg-blue-500 active:via-orange-300"
                  : "bg-gray-300 text-black"
              } ml-[6px] text-center text-white`}
              onClick={() => setFilter("all")}
            >
              All
            </button>
            <button
              className={`bg-blue-500 rounded-sm w-[59px] h-[40px] ${
                filter === "active" ? "bg-blue-500" : "bg-gray-300 text-black"
              } ml-[6px] text-center text-white`}
              onClick={() => setFilter("active")}
            >
              Active
            </button>
            <button
              className={`bg-blue-500 rounded-sm w-[100px] h-[40px] ${
                filter === "completed"
                  ? "bg-blue-500"
                  : "bg-gray-300 text-black"
              } ml-[6px] text-center text-white`}
              onClick={() => setFilter("completed")}
            >
              Completed
            </button>
          </div>
          {filterredArray.map((todo) => {
            return (
              <p
                key={todo.id}
                className="ml-9 mt-2 flex items-center w-[310px] justify-between relative"
              >
                <input
                  type="checkbox"
                  className="absolute left-3"
                  checked={todo.hiigdsen}
                  onChange={() => {
                    completed(todo.id);
                  }}
                />
                <span className="pl-9">{todo.inputValue}</span>
                <button
                  onClick={() => deleteTasks(todo.id)}
                  className="bg-red-500 w-[50px] mt-2 h-[32px] ml-[16px] text-center text-[14px] rounded-sm text-white"
                >
                  delete
                </button>
              </p>
            );
          })}
          {todos.length === 0 && (
            <p className="text-gray-400 text-[14px] text-center mt-[32px]">
              No tasks yet. Add one above!
            </p>
          )}
          <div className="flex gap-[4px] justify-center mt-[32px]">
            <p className="text-gray-400 text-[12px] ">Powered by</p>
            <p className="text-blue-500 text-[12px] ">Pinecone academy</p>
          </div>
          <div className="h-[24px] w-20"></div>
        </div>
      </div>
    </div>
  );
};
