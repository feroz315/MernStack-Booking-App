import * as React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';



const Blogs = () => {
  return (
<>

   <h4 style={{
     marginTop:150,
     marginLeft:600,
     fontSize:30,
     fontFamily: "AppleGothic",

    
    }}>Our Blogs</h4>
    
    <div className='d-flex gap-5' style={{marginLeft:120,marginTop:50}}>   

    <Card sx={{ maxWidth: 345,boxShadow:10 }}>
      <CardMedia
        sx={{ height: 140 }}
        image="/public/images/blog-img/blog-1.jpg"/>
      <CardContent>
        <Typography gutterBottom variant="body2" component="div">
          Karachi to Lahore you can travel in luxury Car's
          and enjoy your journey with family & friends.
        </Typography>
        </CardContent>
      <CardActions>
        <Button size="small" variant='contained'>Read more</Button>
          </CardActions>
     </Card>

     <Card sx={{ maxWidth: 345,boxShadow:10 }}>
     <CardMedia
       sx={{ height: 140 }}
       image="/public/images/blog-img/blog-2.jpg"/>
     <CardContent>
       <Typography gutterBottom variant="body2" component="div">
         Karachi to Lahore you can travel in luxury Car's
         and enjoy your journey with family & friends.
       </Typography>
       </CardContent>
     <CardActions>
       <Button size="small" variant='contained'>Read more</Button>
         </CardActions>
    </Card>

    <Card sx={{ maxWidth: 345,boxShadow:10 }}>
    <CardMedia
      sx={{ height: 140 }}
      image="/public/images/blog-img/blog-3.jpg"/>
    <CardContent>
      <Typography gutterBottom variant="body2" component="div">
        Karachi to Lahore you can travel in luxury Car's
        and enjoy your journey with family & friends.
      </Typography>
      </CardContent>
    <CardActions>
      <Button size="small" variant='contained'>Read more</Button>
        </CardActions>
   </Card>

     </div>


</>

  );
}


export default Blogs;