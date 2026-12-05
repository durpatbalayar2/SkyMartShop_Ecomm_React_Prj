import { axiosInstance } from "../config/axiosInstance";

export const getProductDataAPI = async () => {
  try {
    console.log("api call is running")
    let res = await axiosInstance.get("/products");
    return res.data.products
  } catch (error) {
    console.log("Error fetching product api", error);
    
  }
};


// Fetch a single product using its ID
export const getProductByIdAPI = async (id) => {
  const res = await axiosInstance.get(`/products/${id}`);
  return res.data;
};