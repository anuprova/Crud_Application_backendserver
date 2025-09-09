import React, { useEffect, useState } from "react";
import { TextField, Button, Box, Typography, Paper, Link } from "@mui/material";
import { Password } from "@mui/icons-material";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import Api from "../Api/Api";


const schema = yup.object().shape({
  email: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),
  password: yup
    .string()
    .min(6, "Password should be at least 6 characters")
    .required("Password is required"),
});
const Login = () => {
  const navigate = useNavigate();
  const [userList, setUserList] = useState([]);
  const [loading, setLoading] = useState(false);
  // const [formData, setFormData] = useState({
  //   email: "",
  //   password: "",
  // });
  // const [errors, setErrors] = useState({});

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   // console.log(name, value);
  //   setFormData((prev) => ({
  //     ...prev,
  //     [name]: value,
  //   }));
  //    setErrors((prev) => ({
  //     ...prev,
  //     [name]: "",
  //   }));
  // };
  // const validate = () => {
  //   let newError = {};

  //   if (!formData.email.trim()) {
  //     newError.email = "Email is required";
  //   }else if(!(formData.email.includes("@") && formData.email.includes("."))){
  //     newError.email = "Invalid Email"
  //   }

  //    if (!formData.password.trim()) {
  //     newError.password = " Password is required";
  //    }else if (formData.password.length <= 6) {
  //     newError.password = " pasword sholud be grater then 6";
  //    }

  //   setErrors(newError);
  //   return Object.keys(newError).length === 0;
  // };

  // console.log("error", errors);

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   if (validate()) {
  //     console.log(formData);
  //     setFormData({
  //       email: "",
  //       password: ""
  //     })
  //   }
  // };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    const fetchdata = async () => {
      try {
        const response = await Api.get(`/users`);
        console.log(response.data);
        
        setUserList(response.data);
        // console.log(response);
      } catch (error) {
        console.log(error);
        //  toast.error("Failed to connect to server!");

      }
    };

    fetchdata();
  }, []);
  const onSubmit = async (data) => {
    
    try{

        if (userList.length === 0) {
        toast.error("Failed to connect server!");
        return;
      }

       const matchEmailUser = userList.find(
      (u) =>
        u.email.toLowerCase() === data.email.toLowerCase() 
    );
      setLoading(true);
          // console.log("Form Data:", data);
    // // alert("login successfull!");
    //  toast("login Sucessfull!!");
    // reset();

       setTimeout(() => {
        if (matchEmailUser) {
      if (matchEmailUser.password===data.password){
           toast.success("Login Successful!");
         localStorage.setItem("loginData", JSON.stringify(data));
            reset(); 
         setTimeout(()=>{
              navigate("/admin/productadd"); // redirect
         },2000)
      }else{
        toast.error("password is incorrect")
      }
     
    } else {
      toast.error("Invalid Email or Password!");
    }
        // console.log(matchEmailUser);
      }, 1000);
    
    
    }catch (error){
       toast.error("An error occured during login");
       console.log(error);
       setLoading(false)
       
    }finally{
         setLoading(false);
      reset();
    }
    
  };

  return (
    <>
      {/*    
      <Paper sx={{ maxWidth: 400, m: "auto", mt: 10, p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Login
      </Typography>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
     
        <TextField
          name="email"
          label="Email"
          variant="outlined"
          fullWidth
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
        />
        {errors.email &&<FormHelperText>{errors.email}</FormHelperText>}
        
        <TextField
          name="password"
          label="Password"
          type="password"
          variant="outlined"
          fullWidth
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
        />
                {errors.password &&<FormHelperText>{errors.password}</FormHelperText>}


        <Button variant="contained" color="primary" onClick={handleSubmit}>
          Login
        </Button>
      </Box>
    </Paper> */}

      <Paper sx={{ maxWidth: 400, m: "auto", mt: 10, p: 3 }}>
        <Typography variant="h6" gutterBottom align="center">
          Login
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          {/* Email Field */}
          <TextField
            label="Email"
            fullWidth
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          {/* Password Field */}
          <TextField
            label="Password"
            type="password"
            fullWidth
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
          />

          {/* Submit Button */}
          <Button variant="contained" color="primary" type="submit" disabled={loading}>
           {loading ? "Logging in..." : "Login"}
          </Button>

          {/* Signup Redirect */}
          <Typography variant="body2" align="center">
            Don’t have an account?{" "}
            <Link component="button" onClick={() => navigate("/signup")}>
              Sign Up
            </Link>
          </Typography>
        </Box>
      </Paper>
    </>
  );
};

export default Login;
