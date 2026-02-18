// src/api/showApi.js

import axios from "../utils/axiosConfig";

export const getShowsByMovie = async (movieId) => {
  const response = await axios.get(`/show/movie/${movieId}`);
  return response.data;
};
