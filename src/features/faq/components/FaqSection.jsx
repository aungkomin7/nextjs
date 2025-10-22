import React from "react";
import FaqList from "./FaqList";

const FaqSection = () => {
  return (
    <section className="m-5">
      <h3 className="text-xl font-bold mb-5">Browse help topics</h3>
      <FaqList />
    </section>
  );
};

export default FaqSection;
