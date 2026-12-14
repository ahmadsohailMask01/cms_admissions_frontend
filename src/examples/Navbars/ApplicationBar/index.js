import React, { useEffect, useState } from "react";
import { Box, Typography, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/system";
import stop from "assets/images/stop.png";
import BGbzu from "assets/images/bg-bzu.png";
import pcsir_logo from "assets/images/logo-pcsir.webp"
import pstc_lahore_logo from "assets/images/pstc_lahore.png"
import pstc_karachi_logo from "assets/images/pstc_karachi.png"
import pstc_daska_logo from "assets/images/cmft_daska.png"
import pstc_peshawar_logo from "assets/images/pstc_peshawer.png"
import pstc_quetta_logo from "assets/images/pstc_quetta.png"
import iiee_v1_logo from "assets/images/iiee_v1.png"
import { SupportButton } from "modules/support";

const ApplicationBar = ({ title }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const user = JSON.parse(sessionStorage.getItem('user'))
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
        height: isMobile ? "80px" : "120px",
        marginTop: "10px",
        marginBottom: "24px",
        borderRadius: "5px",
        backgroundColor: "rgba(40, 22, 111, 0.11)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: isMobile ? "10px" : "20px",
      }}
    >
      {/* Left Content: Title */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          marginLeft: isMobile ? "16px" : "36px",
        }}
      >
        <Typography
          variant={isMobile ? "h5" : "h3"}
          sx={{ fontSize: isMobile ? "1.2rem" : "2rem" }}
        >
          {title}
        </Typography>
      </Box>

      {/* Right Content: Support Button & Image */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <SupportButton sourceApplication="lms" variant={isMobile ? "icon" : "button"} />
        {mainLogo ? (
          <Box
            component="img"
            src={mainLogo}
            alt="Logo"
            sx={{
              width: isMobile ? "70px" : "100px",
              height: "auto",
              marginRight: isMobile ? "10px" : "20px",
            }}
          />
        ) : (
          "Loading Logo..."
        )}
      </Box>
    </Box>
  );
};

export default ApplicationBar;
