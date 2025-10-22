export const productsApiUrl = `${process.env.NEXT_PUBLIC_API_URL}/products`;

export const fetcher = (...args) => fetch(...args).then((res) => res.json());

// export const getProducts = () => {
//   return fetch(productsApiUrl);
// };

export const storeProduct = (data) => {
  return fetch(productsApiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
};

export const removeProduct = (id) => {
  return fetch(`${productsApiUrl}/${id}`, {
    method: "DELETE",
  });
};
