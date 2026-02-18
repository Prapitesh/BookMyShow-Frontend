import axiosInstance from "../utils/axiosConfig";

export const getAllMovies = () => {
  return axiosInstance.get("/movie/all");
};
