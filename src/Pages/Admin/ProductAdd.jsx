// import React, { useState } from "react";
// import Wrapper from "../Components/Wrapper";
// import {
//   TextField,
//   Button,
//   Typography,
//   Box
// } from "@mui/material";

// const ProductAdd = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     price: "",
//     description: "",
//     category: "",
//   });

//   const [errors, setErrors] = useState({});

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));

//     setErrors((prev) => ({
//       ...prev,
//       [name]: "",
//     }));
//   };

//   const validate = () => {
//     let newErrors = {};

//     // ---- NAME ---- //
//     if (!formData.name.trim()) {
//       newErrors.name = "Product name is required";
//     } else if (!/^[A-Za-z0-9\s]+$/.test(formData.name)) {
//       newErrors.name = "Only letters, numbers & spaces allowed";
//     }

//     // ---- PRICE ---- //
//     if (!formData.price.trim()) {
//       newErrors.price = "Price is required";
//     } else if (isNaN(formData.price) || Number(formData.price) <= 0) {
//       newErrors.price = "Enter a valid price";
//     }

//     // ----- DESCRIPTION ----- //
//     if (!formData.description.trim()) {
//       newErrors.description = "Description is required";
//     } else if (formData.description.length < 10) {
//       newErrors.description = "Description should be at least 10 characters";
//     }

//     // ----- CATEGORY ---- //
//     if (!formData.category.trim()) {
//       newErrors.category = "Category is required";
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (validate()) {
//       console.log("Form Data Submitted:", formData);
//       alert("Product added successfully!");

//       setFormData({
//         name: "",
//         price: "",
//         description: "",
//         category: "",
//       });
//     }
//   };

//   return (
//     <Wrapper>
//       <Typography variant="h5" gutterBottom>
//         Add Product
//       </Typography>

//       <Box
//         component="form"
//         onSubmit={handleSubmit}
//         sx={{
//           display: "flex",
//           flexDirection: "column",
//           gap: 2,
//           maxWidth: 400,
//         }}
//       >
//         <TextField
//           label="Product Name"
//           name="name"
//           value={formData.name}
//           onChange={handleChange}
//           error={!!errors.name}
//           helperText={errors.name}
//           variant="outlined"
//           fullWidth
//         />

//         <TextField
//           label="Price"
//           name="price"
//           value={formData.price}
//           onChange={handleChange}
//           error={!!errors.price}
//           helperText={errors.price}
//           variant="outlined"
//           fullWidth
//         />

//         <TextField
//           label="Description"
//           name="description"
//           value={formData.description}
//           onChange={handleChange}
//           error={!!errors.description}
//           helperText={errors.description}
//           variant="outlined"
//           multiline
//           rows={3}
//           fullWidth
//         />

//         <TextField
//           label="Category"
//           name="category"
//           value={formData.category}
//           onChange={handleChange}
//           error={!!errors.category}
//           helperText={errors.category}
//           variant="outlined"
//           fullWidth
//         />

//         <Button type="submit" variant="contained" color="primary">
//           Add
//         </Button>
//       </Box>
//     </Wrapper>
//   );
// };

// export default ProductAdd;

import { TextField, Button, Typography, Box, MenuItem } from "@mui/material";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "sonner";
import Api from "../../Api/Api";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const schema = yup.object().shape({
  name: yup
    .string()
    .required("Product name is required")
    .matches(/^[A-Za-z0-9\s]+$/, "Only letters, numbers & spaces allowed"),
  price: yup
    .number()
    .typeError("Price must be a number")
    .positive("Price must be greater than 0")
    .required("Price is required"),
  description: yup
    .string()
    .required("Description is required")
    .min(10, "Description should be at least 10 characters"),
  category: yup.string().required("Category is required"),
});

const ProductAdd = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  console.log("id", id);
  const [productDeatils, setProductDetails] = useState({});

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      description: "",
      category: "",
      price: ""
    }
  });

  const categories = [
    { value: "electronics", label: "Electronics" },
    { value: "fashion", label: "Fashion" },
    { value: "home", label: "Home & Kitchen" },
    { value: "sports", label: "Sports" },
  ];

  useEffect(() => {
    if (id) {
      try {
       Api.get(`/product/${id}`)
       .then((res)=>{
        console.log("productdetais", res?.data);     
        reset(res?.data);
        setValue("category", res.data.category)
        // console.log("category", res.data.category);
       })
       .catch((error)=>{
        console.log(error);  
       })
      } catch (error) {
        console.log(error);
      }
    }
  }, [id, setValue, reset]);
  const onSubmit = async (data) => {
    try {
      if (id) {
           await Api.put(`/product/${id}`, data);
        toast.success(" Product update successfully!");
        reset();
        setTimeout(() => {
          navigate("/admin/productlist");
        }, 1000);
      } else {
        await Api.post("/product", data);
        toast.success(" Product added successfully!");
        reset();
        setTimeout(() => {
          navigate("/admin/productlist");
        }, 1000);
      }
    } catch (error) {
      console.error("Error", error);
      toast.error("Failed to add product");
    }
  };
  // console.log("Form Data Submitted:", data);

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      <Box
        sx={{
          p: 3,
          bgcolor: "white",
          borderRadius: 2,
          boxShadow: 3,
          width: "100%",
          maxWidth: 400,
        }}
      >
        <Typography variant="h5" gutterBottom textAlign="center">
          {id ? "Edit" : "Add"} Product
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <TextField
            label="Product Name"
            {...register("name")}
            error={!!errors.name}
            helperText={errors.name?.message}
            fullWidth
          />

          <TextField
            label="Price"
            {...register("price")}
            error={!!errors.price}
            helperText={errors.price?.message}
            fullWidth
          />

          <TextField
            label="Description"
            {...register("description")}
            error={!!errors.description}
            helperText={errors.description?.message}
            multiline
            rows={3}
            fullWidth
          />

          <TextField
            select
            label="Category"
            fullWidth
            variant="outlined"
            size="medium"
            error={errors.category}
            helperText={errors.category?.message}
            defaultValue=""
            {...register("category")}
          >
            {categories.map((cat) => (
              <MenuItem key={cat.value} value={cat.value}>
                {cat.label}
              </MenuItem>
            ))}
          </TextField>

          <Button type="submit" variant="contained" color="primary">
            {id ? "Update" : "Add"}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default ProductAdd;
