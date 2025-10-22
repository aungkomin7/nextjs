"use client";
import { fetcher, productsApiUrl} from "@/services/product";
import React from "react";
import ProductCard from "./ProductCard";
import ProductCreateForm from "./ProductCreateForm";
import useSWR from "swr";

const ProductList = () => {
  const { data, isLoading } = useSWR(productsApiUrl, fetcher);
 

  return (
    <div className="h-screen flex flex-col p-3">
      <h1 className="text-3xl font-bold mb-2">All Items</h1>
      <div>
        {isLoading ? (
          <p>...Loading</p>
        ) : (
          data.map((el) => <ProductCard key={el.id} product={el} />)
        )}
      </div>
      <ProductCreateForm />
    </div>
  );
};

export default ProductList;
