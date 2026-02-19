import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Card,
  Grid,
  CardMedia,
  CardContent,
  Button,
  Box,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  const fetchBlogs = async () => {
    try {
      const res = await axios.get("http://localhost:3001/get");
      setBlogs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/delete/${id}`);
      fetchBlogs();
    } catch (err) {
      console.log(err);
    }
  };

  const handleUpdate = (blog) => {
    localStorage.setItem("editBlog", JSON.stringify(blog));
    navigate("/add");
  };

  return (
    <Box sx={{ mt: 10, p: 2 }}>
      <Grid container spacing={2}>
        {blogs.map((blog) => (
          <Grid item xs={12} sm={6} md={4} key={blog._id}>
            <Card>
              <CardMedia
                component="img"
                height="140"
                image={blog.img_url}
                alt={blog.title}
              />
              <CardContent>
                <Typography fontWeight="bold">
                  {blog.title}
                </Typography>
                <Typography mt={1}>
                  {blog.content}
                </Typography>
              </CardContent>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  p: 1,
                }}
              >
                <Button
                  variant="contained"
                  color="secondary"
                  size="small"
                  onClick={() => handleDelete(blog._id)}
                >
                  Delete
                </Button>

                <Button
                  variant="contained"
                  color="primary"
                  size="small"
                  onClick={() => handleUpdate(blog)}
                >
                  Update
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Home;
