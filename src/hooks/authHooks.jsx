import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { addUser } from "../features/authSlice";

export const useAuthHook = () => {
  let navigate = useNavigate();

  let dispatch = useDispatch();

  const [registeredUser, setRegisteredUser] = useState(
    JSON.parse(localStorage.getItem("registeredUser")) || [],
  );

  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const handleRegisterForm = (data) => {
    let arr = [...registeredUser, data];

    setRegisteredUser(arr);
    toast.success("New User registered successfully");
    localStorage.setItem("registeredUser", JSON.stringify(arr));
    reset();
  };

  const handleLoginForm = (data) => {
    // console.log(data);

    let user = registeredUser.find(
      (val) => val.email === data.email && val.password === data.password,
    );

    if (!user) {
      toast.error("Invalid credential or user not found");
      return;
    } else {
      dispatch(addUser(user));
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      toast.success("User logged in Successfully");
    }

    reset();
  };

  return {
    navigate,
    register,
    handleSubmit,
    errors,
    handleRegisterForm,
    handleLoginForm,
  };
};
