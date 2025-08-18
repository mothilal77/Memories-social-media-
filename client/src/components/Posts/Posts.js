import { CircularProgress, Grid } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import Post from './Post/Post';
import { classes } from './styles';

const Posts = ({setCurrentId}) => {
  const posts = useSelector((state) => state.posts);
  console.log(posts);

  return (
    !posts.length ? (
      <CircularProgress />
    ) : (
      <Grid className={classes.container} container spacing={3} columns={{ xs: 4, sm: 8, md: 12 }}>
        {posts.map((post) => (
          <Grid
            key={post._id}
            container
            sx={{ gridColumn: { xs: 'span 4', sm: 'span 4', md: 'span 6' } }}
          >
            <Post post={post} setCurrentId={setCurrentId}/>
          </Grid>
        ))}
      </Grid>
    )
  );
};

export default Posts;
