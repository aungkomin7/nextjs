import ProductList from "@/components/ProductList";
import CounterSection from "@/features/counter/components/CounterSection";
import FaqSection from "@/features/faq/components/FaqSection";
import TodoSection from "@/features/todo/components/TodoSection";
import { Toaster } from "react-hot-toast";
export default function Home() {
  return (
    <>
      {/* <Todo /> */}
      {/* <ThingsTodo /> */}
      {/* <TodoSection /> */}
      {/* <FaqSection /> */}
      {/* <CounterSection /> */}
      <ProductList />
      <Toaster />
    </>
  );
}
