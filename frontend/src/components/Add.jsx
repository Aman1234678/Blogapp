import { Box, Button, TextField } from "@mui/material";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Add = () => {
  const navigate = useNavigate();

  const [inputs, setInputs] = useState({
    title: "",
    content: "",
    img_url: "",
  });

  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  // 🔥 Check if editing
  useEffect(() => {
    const editData = JSON.parse(localStorage.getItem("editBlog"));

    if (editData) {
      setInputs({
        title: editData.title,
        content: editData.content,
        img_url: editData.img_url,
      });
      setIsEdit(true);
      setEditId(editData._id);
    }
  }, []);

  const inputHandler = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const addData = async () => {
    if (!inputs.title || !inputs.content || !inputs.img_url) {
      alert("Please fill all fields");
      return;
    }

    try {
      if (isEdit) {
        // ✅ UPDATE
        await axios.put(
          `http://localhost:3001/update/${editId}`,
          inputs
        );
        alert("Data updated successfully");
        localStorage.removeItem("editBlog");
      } else {
        // ✅ ADD
        const res = await axios.post(
          "http://localhost:3001/add",
          inputs
        );
        alert(res.data.message);
      }

      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "90vh",
      }}
    >
      <Box
        sx={{
          width: "500px",
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <TextField
          placeholder="Title"
          name="title"
          value={inputs.title}
          onChange={inputHandler}
        />

        <TextField
          placeholder="Content"
          name="content"
          multiline
          rows={4}
          value={inputs.content}
          onChange={inputHandler}
        />

        <TextField
          placeholder="Image URL"
          name="img_url"
          value={inputs.img_url}
          onChange={inputHandler}
        />

        <Button
          variant="contained"
          color="secondary"
          onClick={addData}
        >
          {isEdit ? "Update Blog" : "Submit"}
        </Button>
      </Box>
    </Box>
  );
};

export default Add;
