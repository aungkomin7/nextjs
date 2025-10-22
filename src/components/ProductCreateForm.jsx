import React from "react";
import { useForm } from "react-hook-form";
import { Tailspin } from "ldrs/react";
import "ldrs/react/Tailspin.css";
import { productsApiUrl, storeProduct } from "@/services/product";
import toast from "react-hot-toast";
import { useSWRConfig } from "swr";

const ProductCreateForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const { mutate } = useSWRConfig();

  const onSubmit = async (data) => {
    const response = await storeProduct({
      name: data.productName,
      price: data.productPrice,
    });
    try {
      if (!response.ok) {
        throw new Error("");
      }
      const result = await response.json();
      toast.success(`${result.name} created.`);
      reset();
      mutate(productsApiUrl);
    } catch (error) {
      toast.error(error.message);
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-auto w-[600px] pb-5">
      <div className="grid grid-cols-5 gap-2">
        <div className="col-span-2">
          <input
            type="text"
            {...register("productName", {
              required: "Product Name is required.",
            })}
            className={`bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 ${
              isSubmitting && "disabled opacity-50"
            }`}
            placeholder="Product Name"
          />
          {errors.productName && (
            <p className="text-red-500 absolute">
              {errors.productName.message}
            </p>
          )}
        </div>
        <div className="col-span-2">
          <input
            type="number"
            {...register("productPrice", {
              required: "Product Price is required.",
            })}
            className={`bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 ${
              isSubmitting && "disabled opacity-50"
            }`}
            placeholder="Price"
          />
          {errors.productName && (
            <p className="text-red-500 absolute">
              {errors.productPrice.message}
            </p>
          )}
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="col-span-1 h-10 cursor-pointer text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5  dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
        >
          {isSubmitting ? (
            <Tailspin size="18" stroke="2" speed="0.9" color="white" />
          ) : (
            "Add"
          )}
        </button>
      </div>
    </form>
  );
};

export default ProductCreateForm;
