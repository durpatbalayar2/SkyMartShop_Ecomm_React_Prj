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
