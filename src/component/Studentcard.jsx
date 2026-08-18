import React from 'react'
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

function Studentcard (props){
  return (
    <div>
      <card sx={{width:300,margin:"10px"}}>
        <cardmedia component="img" height="200px"image={props.image} alt={props.name}></cardmedia>
        <cardcontent>
            <Typography variant='h6'>Name:{props.name}</Typography>
            <Typography>Department:{props.department}</Typography>
            <Typography>CGPA:{props.cgpa}</Typography>

            <Button variant="contained" sx={{mt:2}}>view profile</Button>
        </cardcontent>
      </card>
    </div>
  )
}

export default Studentcard
