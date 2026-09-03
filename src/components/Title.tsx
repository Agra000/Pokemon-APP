import { Typography } from "@mui/material";

function Title({ titleName }: { titleName?: string }) {
  return (
    <Typography
      variant="h3"
      component="h2"
      className="text-center"
      marginTop={3}
    >
      {titleName}
    </Typography>
  );
}

export default Title;
