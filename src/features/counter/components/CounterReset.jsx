"use client";
import useCounterStore from "@/stores/useCounterStore";
import React from "react";

const CounterReset = () => {
  const { reset } = useCounterStore();
  const handleReset = () => {
    reset();
  };
  return (
    <button
      onClick={handleReset}
      className="px-6 py-2 bg-gray-500 hover:bg-gray-600 rounded-lg transition"
    >
      Reset
    </button>
  );
};

export default CounterReset;
