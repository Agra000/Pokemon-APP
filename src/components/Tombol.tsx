import { Button } from "@mui/material";

function Tombol({
  title,
  click,
  dis,
}: {
  title: string;
  click: () => void;
  dis: boolean;
}) {
  return (
    <Button
      sx={{
        textAlign: "center",
        color: "black",
        cursor: "pointer",
        border: "solid 1px black",
        margin: "15px 25px",
        fontSize: "medium",
        padding: "5px",
        borderRadius: "10px",
        width: "100px",
        transition: "ease-in-out .2s",

        "&:hover": {
          color: "white",
          backgroundColor: "black",
        },
      }}
      // Tailwind saya di sini error kak, gabisa dipakai
      // className="
      //   text-center
      //   text-black
      //   cursor-pointer
      //   border border-black
      //   m-[15px] mx-[25px]
      //   text-base
      //   p-[5px]
      //   rounded-[10px]
      //   w-[100px]
      //   transition ease-in-out duration-200
      //   hover:text-white hover:bg-black
      // "

      onClick={click}
      disabled={dis}
    >
      {title}
    </Button>
  );
}

export default Tombol;
