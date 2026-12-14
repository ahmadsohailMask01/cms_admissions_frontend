import React, {useState, useEffect} from "react";
import { Box, Typography } from "@mui/material";
import stop from "assets/images/stop.png";
import BGbzu from "assets/images/bg-bzu.png";
import pcsir_logo from "assets/images/logo-pcsir.webp"
import pstc_lahore_logo from "assets/images/pstc_lahore.png"
import pstc_karachi_logo from "assets/images/pstc_karachi.png"
import pstc_daska_logo from "assets/images/cmft_daska.png"
import pstc_peshawar_logo from "assets/images/pstc_peshawer.png"
import pstc_quetta_logo from "assets/images/pstc_quetta.png"
import iiee_v1_logo from "assets/images/iiee_v1.png"

const BottomBar = ({ title, homeText, managementText }) => {
  const user = JSON.parse(sessionStorage.getItem('user'));
  const [mainLogo, setMainLogo] = useState(null);
  useEffect(() => {
      // if (user?.campus_name) {
      //   switch (user.campus_name) {
  
      //     case "PSTC Karachi":
      //       setMainLogo(pstc_karachi_logo);
      //       break;
  
      //     case "PSTC Lahore":
      //       setMainLogo(pstc_lahore_logo);
      //       break;
  
      //     case "PSTC Peshawar":
      //       setMainLogo(pstc_peshawar_logo);
      //       break;
  
      //     case "PSTC Quetta":
      //       setMainLogo(pstc_quetta_logo);
      //       break;
  
      //     case "CM&FT Daska":
      //       setMainLogo(pstc_daska_logo);
      //       break;
  
      //     case "IIEE/PSTC":
      //       setMainLogo(iiee_v1_logo);
      //       break;
  
      //     default:
      //       setMainLogo(pcsir_logo);
      //       break;
      //   }
      // } else {
        setMainLogo(pcsir_logo);
      // }
    }, []);
  return (
    <Box
      sx={{
        height: "120px",
        marginTop: "10px",
        marginBottom: "24px",
        borderRadius: "5px",
        backgroundColor: "rgba(40, 22, 111, 0.11)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      {/* Left Content: Title and Text */}
      <Box
        sx={{ display: "flex", flexDirection: "column", marginLeft: "36px" }}
      >
        <Typography
          variant="h3"
          sx={{
            fontSize: {
              xs: "1.1rem",
              sm: "1.5rem",
              md: "2rem",
              lg: "2.5rem",
            },
          }}
        >
          {title}
        </Typography>

        {/* Icon and Text Row */}
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Typography variant="body1" sx={{ marginRight: "8px" }}>
            {homeText}
          </Typography>
          <img
            src={stop}
            alt="Stop"
            style={{
              width: "5px",
              height: "5px",
              marginRight: "8px",
            }}
          />
          <Typography variant="body1"
          >{managementText}</Typography>
        </Box>
      </Box>

      {/* Right Image */}
      {mainLogo ? (<img src={mainLogo} alt="Background Image" style={{ width: `120px` }} />) : "Loading Logo..."}
    </Box>
  );
};

export default BottomBar;
