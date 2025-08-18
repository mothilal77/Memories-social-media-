import { AppBar, Box, Container, Grid, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { getPosts } from './actions/posts';
import Form from './components/Form/Form';
import Posts from './components/Posts/Posts';
import memories from './images/memories.png';
import useStyles from './styles';
const App = () => {
    const [currentId,setCurrentId]=useState(null);
    const dispatch = useDispatch();
    const classes = useStyles();
    useEffect(() => {
        dispatch(getPosts());
      }, [currentId,dispatch]);
    return (
        <Container maxWidth="lg">
            <AppBar className={classes.appBar} position="static" color="inherit">
                <Box display="flex" alignItems="center">
                    <Typography className={classes.heading} variant="h2" align="center">
                        Memories
                    </Typography>
                    <img className={classes.image} src={memories} alt="icon" height="60" />
                </Box>
            </AppBar>
            
                <Container >
                    <Grid container columns={12} spacing={3} justifyContent="space-between" alignItems="stretch">
                    
                        <Grid sx={{ gridColumn: { xs: 'span 12', sm: 'span 7' } }}>
                            <Posts setCurrentId={setCurrentId}/>
                        </Grid>
                        <Grid sx={{ gridColumn: { xs: 'span 12', sm: 'span 4' } }}>
                            <Form currentId={currentId} setCurrentId={setCurrentId}/>
                        </Grid>
                    </Grid>
                </Container>
            
        </Container>
    );
};

export default App;
