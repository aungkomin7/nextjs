"use client";
import React from "react";
import CounterDecrease from "./CounterDecrease";
import CounterReset from "./CounterReset";
import CounterIncrease from "./CounterIncrease";
import useCounterStore from "@/stores/useCounterStore";

const CounterSection = () => {
  const { count } = useCounterStore();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-xl text-center">
        <h1 className="text-2xl font-bold mb-4">Counter App</h1>
        <p className="text-5xl font-semibold mb-6">{count}</p>
        <div className="flex gap-4">
          <CounterDecrease />
          <CounterReset />
          <CounterIncrease />
        </div>
      </div>
    </div>
  );
};

export default CounterSection;
