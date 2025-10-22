import useCounterStore from "@/stores/useCounterStore";
import React from "react";

const CounterIncrease = () => {
  const { increase } = useCounterStore();
  const handleIncrease = () => {
    increase();
  };

  return (
    <button
      onClick={handleIncrease}
      className="px-6 py-2 bg-green-500 hover:bg-green-600 rounded-lg transition"
    >
      Increase
    </button>
  );
};

export default CounterIncrease;
