import React, { useState, useEffect } from "react";
import { TextField, Button, Typography, Paper, Box } from '@mui/material';
import { styles } from './styles';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { createPost, updatePost } from '../../features/postsSlice';

const Form = ({ currentId, setCurrentId }) => {
  const [postData, setPostData] = useState({
    creator: '',
    title: '',
    message: '',
    tags: '',
    selectedFile: ''
  });
  const dispatch = useDispatch();

  const post = useSelector((state) => (currentId ? state.posts.find((p) => p._id === currentId) : null));

    useEffect(() => {
      if (post) setPostData(post);
    }, [post]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (currentId) {
      dispatch(updatePost({ id: currentId, updatedPost: postData }));
    } else {
      dispatch(createPost(postData));
    }
    clear();
  };

  const clear = () => {
    setCurrentId(null);
    setPostData({
    creator: '',
    title: '',
    message: '',
    tags: '',
    selectedFile: ''
  })
  };

  return (
    <Paper sx={styles.paper}>
      <Box component="form" autoComplete="off" noValidate sx={{ ...styles.root, ...styles.form }} onSubmit={handleSubmit}>
        <Typography variant="h6">{ currentId ? 'Editing' : 'Creating' } a Memory</Typography>

        <TextField
          name="creator"
          variant="outlined"
          label="Creator"
          fullWidth
          value={postData.creator}
          onChange={(e) => setPostData({ ...postData, creator: e.target.value })}
        />
        <TextField
          name="title"
          variant="outlined"
          label="Title"
          fullWidth
          value={postData.title}
          onChange={(e) => setPostData({ ...postData, title: e.target.value })}
        />
        <TextField
          name="message"
          variant="outlined"
          label="Message"
          fullWidth
          value={postData.message}
          onChange={(e) => setPostData({ ...postData, message: e.target.value })}
        />
        <TextField
          name="tags"
          variant="outlined"
          label="Tags (comma separated)"
          fullWidth
          value={postData.tags}
          onChange={(e) => setPostData({ ...postData, tags: e.target.value.split(',') })}
        />

        {/* ✅ Modern File Upload Button */}
        <Button
          variant="contained"
          component="label"
          fullWidth
          sx={styles.fileInput}
        >
          Upload Image
          <input
            type="file"
            hidden
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files[0];
              const reader = new FileReader();
              reader.onloadend = () => {
                setPostData({ ...postData, selectedFile: reader.result });
              };
              reader.readAsDataURL(file);
            }}
          />
        </Button>

        <Button sx={styles.buttonSubmit} variant="contained" color="primary" size="large" type="submit" fullWidth>
          Submit
        </Button>
        <Button variant="contained" color="secondary" size="small" onClick={clear} fullWidth>
          Clear
        </Button>
      </Box>
    </Paper>
  );
};

export default Form;
