"use client";
import React from "react";
import TaskList from "./TaskList";
import TaskCreateForm from "./TaskCreateForm";
import { Toaster } from "react-hot-toast";
import TaskStatus from "./TaskStatus";

const TodoSection = () => {
  return (
    <section className="m-5">
      <h1 className="text-3xl font-bold mb-2">Things Todo</h1>
      <TaskList />
      <TaskCreateForm />
      <TaskStatus />
      <Toaster />
    </section>
  );
};

export default TodoSection;
