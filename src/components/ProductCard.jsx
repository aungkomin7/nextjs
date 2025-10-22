import { productsApiUrl, removeProduct } from "@/services/product";
import { Trash } from "lucide-react";
import React from "react";
import toast from "react-hot-toast";
import { useSWRConfig } from "swr";

const ProductCard = ({ product: { id, name, price } }) => {
  const { mutate } = useSWRConfig();
  const handleRemove = async () => {
    const response = await removeProduct(id);
    try {
      if (!response.ok) {
        throw new Error("");
      }
      const result = await response.json();
      console.log(result)
      toast.success(`successfully deleted.`);
      mutate(productsApiUrl);
    } catch (error) {
      toast.error(error.message);
    }
  };
  return (
    <div>
      <div className="flex items-center gap-1">
        <p>
          <span>{name}</span>
          <span> - </span>
          <span>{price}</span>
        </p>
        <Trash onClick={handleRemove} size={18} />
      </div>
    </div>
  );
};

export default ProductCard;
