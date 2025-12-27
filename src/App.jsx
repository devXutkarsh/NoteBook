import React, { useState } from "react";

export default function App() {
  const [input, setInput] = useState("");
  const [detail, setDetail] = useState("");
  const [task, settask] = useState([]);

  function handleSubmit() {
    console.log("submit");
    console.log("input:", input);
    console.log("dtail", detail);
    console.log(task);
    const copyTask = [...task, { input, detail }];

    settask(copyTask);
    setDetail("");
    setInput("");
  }
  function deleteNote(index) {
    const copyTask = [...task];
    copyTask.splice(index, 1);

    settask(copyTask);
    console.log("dlele");
  }
  return (
    <div className="h-screen bg-black text-white w-full flex items-center justify-between">
      <div className="flex flex-col h-full w-1/2 justify-center items-center border-r-2 border-white gap-10">
        <input
          type="text"
          placeholder="Enter Tittle.."
          className="p-2 px-10 w-1/3 border-2  text-center"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
          }}
        />
        <input
          type="text"
          placeholder="Summary of title"
          className="p-2 px-10 w-1/3 border-2  text-center"
          value={detail}
          onChange={(e) => {
            setDetail(e.target.value);
          }}
        />

        <button
          className="p-2 px-10 w-1/3 bg-blue-300 text-black text-center"
          onClick={handleSubmit}
        >
          add me
        </button>
      </div>
      <div className="flex flex-wrap overflow-auto gap-5 h-full p-4 ">
        {task.map((element, index) => (
          <div
            key={index}
            className="w-64 h-52 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-4 flex flex-col justify-between"
          >
            <div>
              <h2 className="text-lg font-semibold text-gray-800 truncate">
                {element.title || "Task Title"}
              </h2>
              <p className="text-sm text-gray-600 mt-2 line-clamp-3">
                {element.detail ||
                  "Task description goes here. Keep it short and clean."}
              </p>
            </div>

            <div className="flex justify-center items-center">
              <button
                className="text-sm text-white hover:text-blue-800 font-medium text-center bg-red-600 py-1 px-3"
                onClick={(index) => {
                  deleteNote(index);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
