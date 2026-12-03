import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "./ui/button";

function FormComponent() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  function onSubmit(data) {
    console.log("Registration successful:", data);
  }

  return (
    <div className="bg-purple-200 dark:bg-gray-800 px-6 py-6 ring shadow-xl ring-gray-900/5">
      <h1><strong>Student Registeration</strong> </h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label>Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          {...register("name", {
            required: "Name is required",
            minLength: {
              value: 3,
              message: "Name must contain at least 3 characters",
            },
          })}
        />
        {errors.name && <p>{errors.name.message}</p>}
        <br />
        <label>Age</label>
        <input
        placeholder="Enter your age"
          {...register("age", {
            required: "Age is required",
            valueAsNumber: true,
            min: {
              value: 1,
              message: "Age must be a positive number",
            },
          })}
        />
        {errors.age && <p role="alert">{errors.age.message}</p>}
        <br />
        <label>Email</label>
        <input
        placeholder="Enter your Email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email",
            },
          })}
        />
        {errors.email && <p>{errors.email.message}</p>}
        <br/>
        <label>Password</label>
        <input 
        placeholder="Enter your password"
         {...register("password", {
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Password must contain at least 8 characters",
            },
          })}
        />
        {errors.password && <p>{errors.password.message}</p>}
        <br/>
        <Button type="submit">Submit</Button>
      </form>
    </div>
  );
}

export default FormComponent;
