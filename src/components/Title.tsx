import { Typography } from '@mui/material'

function Title({titleName}) {
  return (
    <Typography variant="h3" component="h2" textAlign={"center"} marginTop={2}>
        {titleName}
    </Typography>
  )
}

export default Title
