import React, { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Container,
  Paper,
  Link,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
// import axios from "axios";
import { toast } from "sonner";
import Api from "../Api/Api";
import { useNavigate } from "react-router-dom";

const schema = yup.object().shape({
  name: yup
    .string()
    .required("Name is required")
    .min(3, "At least 3 characters"),
  email: yup
    .string()
    .required("Email is required")
    .email("Enter a valid email"),
  password: yup
    .string()
    .required("Password is required")
    .min(6, "Minimum 6 characters"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password"), null], "Passwords must match")
    .required("Confirm Password is required"),
});

const Signup = () => {
  const navigate = useNavigate();
  const [userList, setUserList] = useState([]);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    const fetchdata = async () => {
      try {
        const response = await Api.get(`/users`);
        setUserList(response.data);
        // console.log(response);
      } catch (error) {
        console.log(error);
      }
    };

    fetchdata();
  }, []);

  console.log("userlist", userList);

  const uniqueEmail = userList.map((value) => {
    return value.email;
  });

  console.log(uniqueEmail);

  const onSubmit = async (data) => {
    // console.log("Form Data:", data);
    // alert("Signup Successful!");

    try {
      if (uniqueEmail.includes(data.email)) {
        toast("Email already Exsited!");
      } else {
        await Api.post(`/users`, data);
        toast("Signup Sucessfully!!");
        setTimeout(() => {
          reset();
          navigate("/");
        }, 2000);
      }

      // console.log("Post data: " + response);
    } catch (e) {
      //  console.log(e);
      toast(e.message);
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ padding: 4, mt: 8, borderRadius: 3 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Create Account
        </Typography>

        <Box
          component="form"
          noValidate
          autoComplete="off"
          onSubmit={handleSubmit(onSubmit)}
          sx={{ mt: 2 }}
        >
          <TextField
            label="Name"
            fullWidth
            sx={{ mb: 2 }}
            {...register("name")}
            error={!!errors.name}
            helperText={errors.name?.message}
          />

          <TextField
            label="Email"
            type="email"
            fullWidth
            sx={{ mb: 2 }}
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            sx={{ mb: 2 }}
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
          />

          <TextField
            label="Confirm Password"
            type="password"
            fullWidth
            {...register("confirmPassword")}
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword?.message}
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 3, py: 1.2 }}
          >
            Submit
          </Button>

          <Typography variant="body2" align="center" sx={{ mt: 2 }}>
            Already have an account?{" "}
            <Link href="/" underline="hover">
              <Link component="button" onClick={() => navigate("/")}></Link>
              Log in
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default Signup;
