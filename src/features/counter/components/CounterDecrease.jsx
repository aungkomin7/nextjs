"use client";
import useCounterStore from "@/stores/useCounterStore";
import React from "react";

const CounterDecrease = () => {
  const {count, decrease } = useCounterStore();
  const handleDecrease = () => {
    if (count > 0) {
      decrease();
    }
  };
  return (
    <button
      onClick={handleDecrease}
      className="px-6 py-2 bg-red-500 hover:bg-red-600 rounded-lg transition"
    >
      Decrease
    </button>
  );
};

export default CounterDecrease;
