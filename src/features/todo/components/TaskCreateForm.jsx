"use client";
import useTodoStore from "@/stores/useTodoStore";
import React, { useState } from "react";
import toast from "react-hot-toast";

const TaskCreateForm = () => {
  const { addTask } = useTodoStore();
  const [text, setText] = useState("");

  const handleChange = (e) => {
    setText(e.target.value);
  };

  const newTask = {
    id: Date.now(),
    name: text.trim(),
    isDone: false,
  };
  const handleAddBtn = () => {
    if (newTask.name === "") return toast.error("Enter your task name.");
    addTask(newTask);
    setText("");
    toast.success("Successfully added.");
  };

  const handleKeyUp = (e) => {
    if (e.key === "Enter") {
      if (newTask.name === "") return toast.error("Enter your task name.");
      addTask(newTask);
      setText("");
      toast.success("Successfully added.");
    }
  };

  return (
    <div className="flex items-center w-80">
      <input
        value={text}
        onChange={handleChange}
        onKeyUp={handleKeyUp}
        type="text"
        className="bg-gray-50 focus:outline-none border border-gray-300 text-gray-900 text-sm rounded-l-lg   block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
        placeholder="Enter Your Task"
      />
      <button
        onClick={handleAddBtn}
        type="button"
        className="text-white bg-blue-700 hover:bg-blue-800   font-medium rounded-r-lg text-sm px-5 py-2.5 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none cursor-pointer"
      >
        Add
      </button>
    </div>
  );
};

export default TaskCreateForm;
