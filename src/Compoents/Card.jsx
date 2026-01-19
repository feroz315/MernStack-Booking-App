import React from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';



const Cards = ({image,title,desc,Modal,price}) => {
  return (

  <Card sx={{ maxWidth: 250,boxShadow:15,borderRadius:10}} className='Cards'>
    <CardMedia
      sx={{ height: 120, width:'100%', marginTop:3, }}
      image={image}
      title="green iguana"
    />
    <CardContent>
      <Typography gutterBottom variant="h5" component="div">
        {title}
      </Typography>
      <Typography gutterBottom variant="h5" component="div">
       {Modal}
      </Typography>
    
      <Typography variant="body2" color="text.secondary">
        {desc}
      </Typography>
      
     <Typography variant="body2" color="text.secondary">
        {price}
      </Typography>
      
    </CardContent>
    <CardActions>
      <Button size="small" variant="contained">Add to Book</Button>
    </CardActions>
     </Card>
   
  )
}



export default Cards;