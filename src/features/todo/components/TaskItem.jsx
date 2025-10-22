import useTodoStore from "@/stores/useTodoStore";
import { Circle, CircleCheckBig, Trash } from "lucide-react";
import React from "react";
import toast from "react-hot-toast";

const TaskItem = ({ task: { id, name, isDone } }) => {
  const { removeTask, doneTask } = useTodoStore();
  const handleRemove = () => {
    if (confirm("Are you sure to delete?")) {
      removeTask(id);
      toast.success("Successfully deleted.");
    }
  };

  const handleCheck = () => {
    doneTask(id);
  };
  return (
    <li className={`flex items-center gap-1 ${isDone && "line-through"}`}>
      {isDone ? (
        <CircleCheckBig
          onClick={handleCheck}
          className="cursor-pointer active:scale-95 duration-150"
          size={16}
        />
      ) : (
        <Circle
          onClick={handleCheck}
          className="cursor-pointer active:scale-95 duration-150"
          size={16}
        />
      )}
      <p className={`${isDone && "opacity-50"}`}>{name}</p>
      <Trash
        onClick={handleRemove}
        className="cursor-pointer active:scale-95 duration-150 text-red-500"
        size={16}
      />
    </li>
  );
};

export default TaskItem;
