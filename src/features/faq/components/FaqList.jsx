"use client";
import React, { useState } from "react";
import FaqItem from "./FaqItem";

const FaqList = () => {
  const faqLists = [
    {
      id: 1,
      question: "What is React?",
      answer:
        "React is a JavaScript library for building user interfaces, developed by Facebook.",
      isOpen: false,
    },
    {
      id: 2,
      question: "What is Tailwind CSS?",
      answer:
        "Tailwind CSS is a utility-first CSS framework for quickly building custom designs.",
      isOpen: false,
    },
    {
      id: 3,
      question: "What is the use of useState in React?",
      answer:
        "The useState hook allows you to add state to functional components in React.",
      isOpen: false,
    },
    {
      id: 4,
      question: "What is JSX?",
      answer:
        "JSX stands for JavaScript XML and allows you to write HTML-like syntax inside JavaScript.",
      isOpen: false,
    },
    {
      id: 5,
      question: "What is a component in React?",
      answer:
        "A component is a reusable piece of UI that can be either a function or a class.",
      isOpen: false,
    },
  ];

  const [lists, setLists] = useState(faqLists);

  return (
    <div className="border  divide-y  rounded-lg overflow-hidden">
      {lists.map((el) => (
        <FaqItem key={el.id} list={el} lists={lists} setLists={setLists} />
      ))}
    </div>
  );
};

export default FaqList;
