import * as React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';



 const Clients = () => {
  return (
    <>
    <h4 style={{marginTop:160,marginLeft:600,fontSize:30,fontFamily: "AppleGothic"}}>Our Clients</h4>

    <div className='d-flex gap-5' style={{marginLeft:160,marginTop:30}}>   

    <Card sx={{ maxWidth:300,height:300,backgroundColor:'#7c246c',borderRadius:40,boxShadow:10 }}>
      <CardMedia
        sx={{ height:50,width:'22%',marginLeft:14,marginTop:2,borderRadius:15}}
        image="/public/images/user.jpg"/>
    <CardContent>
        <Typography gutterBottom variant="body2" 
         component="div" color='#fff' marginLeft={'100px'} marginTop={'10px'} fontWeight={'bold'}>
          Mr.Tomson 
        </Typography>
        <Typography variant="body2" color='#fff' marginLeft={'30px'} marginTop={'10px'} fontWeight={'bold'}>
          Car's are a widespread group of squamate reptiles, with over 6,000
          species Antarctica.Car's are a widespread group of squamate reptiles, with over 6,000
          species.
        </Typography>
      </CardContent>
     </Card>

    <Card sx={{ maxWidth:300,height:300,backgroundColor:'#7c246c',borderRadius:40,boxShadow:10 }}>
    <CardMedia
      sx={{ height:50,width:'22%',marginLeft:14,marginTop:2,borderRadius:15}}
      image="/public/images/user.jpg"/>
  <CardContent>
      <Typography gutterBottom variant="body2" 
       component="div" color='#fff' marginLeft={'100px'} marginTop={'10px'} fontWeight={'bold'}>
        Mr.John
      </Typography>
      <Typography variant="body2" color='#fff' marginLeft={'30px'} marginTop={'10px'} fontWeight={'bold'}>
        Car's are a widespread group of squamate reptiles, with over 6,000
        species Antarctica.Car's are a widespread group of squamate reptiles, with over 6,000
        species.
      </Typography>
    </CardContent>
     </Card>

    <Card sx={{ maxWidth:300,height:300,backgroundColor:'#7c246c',borderRadius:40,boxShadow:10 }}>
    <CardMedia
    sx={{ height:50,width:'22%',marginLeft:14,marginTop:2,borderRadius:15}}
    image="/public/images/user.jpg"/>
    <CardContent>
    <Typography gutterBottom variant="body2" 
     component="div" color='#fff' marginLeft={'100px'} marginTop={'10px'} fontWeight={'bold'}>
      Mr.Jesson 
    </Typography>
    <Typography variant="body2" color='#fff' marginLeft={'30px'} marginTop={'10px'} fontWeight={'bold'}>
      Car's are a widespread group of squamate reptiles, with over 6,000
      species Antarctica.Car's are a widespread group of squamate reptiles, with over 6,000
      species.
    </Typography>
     </CardContent>
     </Card>

    </div>






  </>
  );
}


export default Clients;