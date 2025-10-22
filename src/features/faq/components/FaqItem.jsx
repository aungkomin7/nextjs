import { ChevronDown, ChevronUp } from "lucide-react";
import React from "react";

const FaqItem = ({
  list: { id, question, answer, isOpen },
  lists,
  setLists,
}) => {
  const handleClick = () => {
    setLists(
      lists.map((el) =>
        el.id == id ? { ...el, isOpen: !el.isOpen } : { ...el, isOpen: false }
      )
    );
  };
  return (
    <div>
      <div
        onClick={handleClick}
        className="flex items-center justify-between p-5 hover:bg-gray-200/50 duration-150 "
      >
        <p className="">{question}</p>
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </div>

      <div className={`p-5 bg-blue-100 ${isOpen ? "block" : "hidden"}`}>
        <p>{answer}</p>
      </div>
    </div>
  );
};

export default FaqItem;
