"use client";
import React from "react";
import TaskItem from "./TaskItem";
import useTodoStore from "@/stores/useTodoStore";

const TaskList = () => {
  const { tasks } = useTodoStore();
  if (tasks.length === 0) {
    return <p>There is no task.</p>;
  }
  return (
    <div>
      <ul className="mb-4 font-mono text-gray-700">
        {tasks.map((el) => (
          <TaskItem key={el.id} task={el} />
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
