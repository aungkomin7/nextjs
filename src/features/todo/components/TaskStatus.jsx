"use client";
import useTodoStore from "@/stores/useTodoStore";
import React from "react";

const TaskStatus = () => {
  const { tasks } = useTodoStore();
  return (
    <div className="flex items-center gap-5">
      <h3 className="text-lg font-medium">Your Tasks</h3>
      <div>
        <span>{tasks.filter((el) => el.isDone).length}</span>
        <span>/</span>
        <span>{tasks.length}</span>
      </div>
    </div>
  );
};

export default TaskStatus;
