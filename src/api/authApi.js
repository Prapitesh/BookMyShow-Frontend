import axiosInstance from "../utils/axiosConfig";

export const registerUser = (data) => {
  return axiosInstance.post("/api/v1/user/register", data);
};

export const loginUser = (email, password) => {
  return axiosInstance.post("/user/login", {
    email,
    password,
  });
};
