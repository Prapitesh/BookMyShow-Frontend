import axiosInstance from "../path/to/axiosInstance"; // adjust path as needed

export const getSeatStatus = (showId) => {
  return axiosInstance.get(`/api/v1/show/show-seat-status/${showId}`);
};

export const bookSeat = (userId, showId, data) => {
  return axiosInstance.post(`/api/v1/show/book-seat/${userId}/${showId}`, data);
};
