"use client";
import ErrorMessage from "@/components/error-message/ErrorMessage";
import { ISignInForm } from "@/interface";
import { Checkbox, FormControlLabel } from "@mui/material";
import Link from "next/link";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useLoginMutation } from "@/redux/api/authAction";
import { useDispatch } from "react-redux";
import { setCredentials } from "@/redux/slices/authSlice";
import { useRouter } from "next/navigation";

const SignInBasicForm = () => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [login, { isLoading }] = useLoginMutation();
  const dispatch = useDispatch();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ISignInForm>();

  const onSubmit = async (data: ISignInForm) => {
    try {
      const result = await login({ 
        email: data.name, 
        password: data.password 
      }).unwrap();
      
      dispatch(setCredentials({ 
        user: result.user, 
        token: result.token,
        role: result.role,
        permissions: result.permissions
      }));
      
      toast.success("Sign In successfully");
      router.push('/');
    } catch (error: any) {
      toast.error(error?.data?.message || "Login failed!");
    }
  };
  //password visibility handle
  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="from__input-box">
          <div className="form__input-title">
            <label htmlFor="nameEmail">Email or Username</label>
          </div>
          <div className="form__input">
            <input
              className="form-control"
              id="nameEmail"
              type="text"
              {...register("name", {
                required: "Email or Username is required",
              })}
            />
            <ErrorMessage error={errors.name} />
          </div>
        </div>
        <div className="from__input-box">
          <div className="form__input-title flex justify-between">
            <label htmlFor="passwordInput">Password</label>
            <Link href="/auth/auth-forgot-password-basic">
              <small>Forgot Password?</small>
            </Link>
          </div>
          <div className="form__input">
            <input
              className="form-control"
              type={isPasswordVisible ? "text" : "password"}
              id="passwordInput"
              {...register("password", { required: "Password is required" })}
            />
            <ErrorMessage error={errors.password} />
            <div className="pass-icon" onClick={togglePasswordVisibility}>
              <i
                className={`fa-sharp fa-light ${
                  isPasswordVisible ? "fa-eye" : "fa-eye-slash"
                }`}
              ></i>
            </div>
          </div>
        </div>
        <div className="mb-4">
          <div className="form-check">
            <FormControlLabel
              control={
                <Checkbox
                  className="custom-checkbox"
                  {...register("rememberMe")}
                />
              }
              label="Remember Me"
            />
          </div>
        </div>
        <div className="mb-4">
          <button 
            className="btn btn-primary w-full" 
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? 'Signing in...' : 'Sign in'}
          </button>
        </div>
      </form>
    </>
  );
};

export default SignInBasicForm;
