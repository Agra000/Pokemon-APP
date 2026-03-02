import { Typography } from "@mui/material";

function Title({ titleName }) {
  return (
    <Typography variant="h3" component="h2" className="text-center" marginTop={3}> {/* bug tailwind di sini kak */}
      {titleName}
    </Typography>
  );
}

export default Title;
