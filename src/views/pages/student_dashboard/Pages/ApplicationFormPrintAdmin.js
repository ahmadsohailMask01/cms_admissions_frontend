"use client";

import { useEffect, useState, useRef } from "react";
import {
  Card,
  CardContent,
  Grid,
  Typography,
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Paper,
  Button,
  Divider,
  Container,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import PrintIcon from "@mui/icons-material/Print";
import logo from "../../../../assets/images/BZU-logo.png";
import pcsir_logo from "assets/images/logo-pcsir.webp"
import pstc_lahore_logo from "assets/images/pstc_lahore.png"
import pstc_karachi_logo from "assets/images/pstc_karachi.png"
import pstc_daska_logo from "assets/images/cmft_daska.png"
import pstc_peshawar_logo from "assets/images/pstc_peshawer.png"
import pstc_quetta_logo from "assets/images/pstc_quetta.png"
import iiee_v1_logo from "assets/images/iiee_v1.png"
import qrcode from "../../../../assets/images/qr.png";
import signpic from "../../../../assets/images/sign_two.png";
import biyan from "../../../../assets/images/biyan_sign.png";
import remarks from "../../../../assets/images/remarks.jpg";
import draft from "../../../../assets/images/draft_pic_new.webp";
import { useReactToPrint } from "react-to-print";
import QRCode from "react-qr-code";
import { calculateExactAge, formatExactAge } from "utils/ageUtils";
const ApplicationFormPrintAdmin = ({ id }) => {
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const BASE_URL = process.env.REACT_APP_BASE_URL;
  const token = sessionStorage.getItem("token");
  const user = JSON.parse(sessionStorage.getItem('user'));
  const [applicationData, setApplicationData] = useState(null);
  const [mainLogo, setMainLogo] = useState(null);
  const [academics, setAcademics] = useState([]);
  const [tests, setTests] = useState([]);
  const [programData, setProgramData] = useState([]);
  const [open, setOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [isSelecteSelfFinanced, setIsSelecteSelfFinanced] = useState(false);

  useEffect(() => {
      if (user?.campus_name) {
        switch (user.campus_name) {
  
          case "PSTC Karachi":
            setMainLogo(pstc_karachi_logo);
            break;
  
          case "PSTC Lahore":
            setMainLogo(pstc_lahore_logo);
            break;
  
          case "PSTC Peshawar":
            setMainLogo(pstc_peshawar_logo);
            break;
  
          case "PSTC Quetta":
            setMainLogo(pstc_quetta_logo);
            break;
  
          case "CM&FT Daska":
            setMainLogo(pstc_daska_logo);
            break;
  
          case "IIEE/PSTC":
            setMainLogo(iiee_v1_logo);
            break;
  
          default:
            setMainLogo(pcsir_logo);
            break;
        }
      } else {
        setMainLogo(pcsir_logo);
      }
    }, []);

  const extractProgramDetails = (programName, programGroup, department) => {
    const sessionPatterns = [
      "Morning",
      "Evening",
      "Weekend",
      "Afternoon",
      "Day",
      "Weekend",
    ];
    let session =
      programGroup?.charAt(0).toUpperCase() +
      programGroup?.slice(1).toLowerCase(); // fallback session from group
    let baseName = programName;

    const match = programName.match(/\(([^)]+)\)\s*$/);

    if (match) {
      const extractedSession = match[1].trim();
      if (sessionPatterns.includes(extractedSession)) {
        session = extractedSession;
        baseName = programName.slice(0, match.index).trim();
      }
    }

    return { baseName, session, department };
  };

  const groupProgramsByName = (programs) => {
    const grouped = {};

    programs.forEach((program) => {
      const { baseName, session, department } = extractProgramDetails(
        program.program_name,
        program.program_group,
        program.department_name
      );
      const quota = program.quota_name || "Open Merit";

      if (!grouped[baseName]) {
        grouped[baseName] = {
          baseName,
          sessions: new Set(),
          quotas: new Set(),
          department,
        };
      }

      grouped[baseName].sessions.add(session);
      grouped[baseName].quotas.add(quota);
    });

    return Object.values(grouped).map((entry) => ({
      baseName: entry.baseName,
      sessions: Array.from(entry.sessions),
      quotas: Array.from(entry.quotas),
      department: entry.department,
    }));
  };
  const groupedPrograms = groupProgramsByName(programData);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `${BASE_URL}/submit_application/get_application_admin/${id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch application data");
        }

        const data = await response.json();
        setApplicationData(data.application);
        setAcademics(data.academics);
        setProgramData(data.programs || []);
        const hasSelfFinance = (data.program_data || []).some(
          (program) => program.quota_name === "Self Finance"
        );
        
        setIsSelecteSelfFinanced(hasSelfFinance);
        setTests(data.tests);
      } catch (error) {
        console.error("Error fetching application data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchData();
    }
  }, [token, id, BASE_URL]);

  if (!applicationData) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="100vh"
      >
        <Typography variant="h6" color="primary">
          Loading application data...
        </Typography>
      </Box>
    );
  }

  const handleOpen = (image) => {
    setCurrentImage(image);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setCurrentImage("");
  };

  const handleImageClick = (imageUrl) => {
    setSelectedImage(imageUrl);
    setDialogOpen(true);
  };

  const handleClose2 = () => {
    setDialogOpen(false);
    setSelectedImage("");
  };

  return (
    <Container
      maxWidth={false}
      sx={{
        py: 2,
        backgroundColor: "white",
        fontFamily: "Times New Roman, serif !important",
        "& *": {
          fontFamily: "Times New Roman, serif !important",
        },
        "@media print": {
          margin: 0,
          padding: 0,
          width: "100%",
          minHeight: "210mm",
          fontSize: "11pt",
          fontFamily: "Times New Roman, serif !important",
          "& *": {
            fontFamily: "Times New Roman, serif !important",
          },
        },
      }}
    >
      <style>
        {`
      @media print {
        @page {
          size: A4;
          margin: 0mm;
        }
        *, *::before, *::after {
          font-family: "Times New Roman", serif !important;
        }
        body {
          margin: 0;
          padding: 0;
          font-family: "Times New Roman", serif !important;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        table, td, th {
          font-family: "Times New Roman", serif !important;
        }
        .print-section {
          font-family: "Times New Roman", serif !important;
        }
        .print-container * {
          font-family: "Times New Roman", serif !important;
        }
      }
    `}
      </style>

      {/* Print Button */}
      <Box display="flex" justifyContent="center" mb={2} className="no-print">
        <Button
          variant="contained"
          color="primary"
          startIcon={<PrintIcon />}
          onClick={handlePrint}
          size="large"
          sx={{
            px: 4,
            py: 1.5,
            borderRadius: 2,
            backgroundColor: "#9e9e9e",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            "&:hover": {
              backgroundColor: "#1565c0",
            },
          }}
        >
          Print Application Form
        </Button>
      </Box>

      <div ref={componentRef}>
        <Card
          elevation={0}
          sx={{
            border: "none",
            "@media print": {
              padding: 0,
              margin: 0,
              display: "flex",
              flexDirection: "column",
            },
          }}
        >
          <CardContent
            sx={{
              p: { xs: 1, md: 2 },
              "&:last-child": { pb: 2 },
              "@media print": {
                display: "flex",
                flexDirection: "column",
                gap: 2,
              },
            }}
          >
            <Box
              className="print-section"
              sx={{
                backgroundColor: "white",
                py: 1,
                borderRadius: 1,
                "@media print": {
                  py: 0.5,
                  mb: 1,
                  width: "100%",
                },
              }}
            >
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <tbody>
                  <tr>
                    {/* Column 1: Logo */}
                    <td
                      style={{
                        width: "80px",
                        textAlign: "center",
                        verticalAlign: "top",
                      }}
                    >
                      {mainLogo?(<img
                        src={mainLogo}
                        alt="University Logo"
                        style={{ width: "70px" }}
                      />):"Loading Logo..."}
                    </td>

                    {/* Column 2: Title */}
                    <td style={{ textAlign: "center", verticalAlign: "top" }}>
                      <Typography
                        variant="h5"
                        fontWeight="bold"
                        sx={{ color: "#362678", lineHeight: 1.2 }}
                      >
                        PCSIR
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        fontWeight="bold"
                        sx={{ color: "#362678" }}
                      >
                        ONLINE ADMISSION FORM (
                        {applicationData.batch_name || ""})
                      </Typography>
                    </td>

                    {/* Column 3: QR Code */}
                    <td
                      style={{
                        width: "80px",
                        textAlign: "center",
                        verticalAlign: "top",
                      }}
                    >
                      <QRCode
                        value={
                          applicationData.id
                            ? String(applicationData.id)
                            : "000"
                        }
                        size={60}
                        level="L"
                      />
                    </td>

                    {/* Column 4: Badge and Ref # */}
                    <td
                      style={{
                        width: "160px",
                        textAlign: "left",
                        verticalAlign: "top",
                        paddingLeft: "8px",
                      }}
                    >
                      <Box
                        sx={{
                          backgroundColor: "#9e9e9e",
                          color: "white",
                          fontWeight: "bold",
                          px: 2,
                          py: 0.5,
                          borderRadius: 1,
                          fontSize: "0.85rem",
                          display: "inline-block",
                          mb: 1,
                        }}
                        style={{
                          color: "white",
                        }}
                      >
                       {
                        ["Undergraduate", "Undergraduate-5"].includes(applicationData.application_type)
                          ? "Undergraduate"
                          : ["Postgraduate", "Postgraduate-5"].includes(applicationData.application_type)
                          ? "MPhil"
                          : ["PH.D", "Phd-5"].includes(applicationData.application_type)
                          ? "PhD"
                          : applicationData.application_type
                      }
                      </Box>
                      <Typography variant="body2">
                        <strong>Ref. #:</strong> __________
                      </Typography>
                    </td>
                  </tr>
                </tbody>
              </table>
            </Box>
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                flexWrap: "wrap",
                gap: "1rem",
                fontFamily: "Arial, sans-serif",
                fontSize: "14px",
              }}
            >
              {/* Left Column */}
              <div style={{ flex: 2, minWidth: "300px", width: "100%" }}>
                <h3 style={{ textAlign: "center", marginBottom: 0 }}>
                  Online Form <b>#{applicationData.id}</b>
                </h3>

                <div
                  style={{
                    backgroundColor: "#cfcfcf",
                    padding: "6px",
                    fontWeight: "bold",
                    textAlign: "center",
                  }}
                >
                  *** Essential data ***
                </div>

                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    marginBottom: "20px",
                  }}
                >
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: "bold", width: "20%" }}>
                        Name:
                      </td>
                      <td style={{ width: "30%" }}>
                        {applicationData.name || ""}
                      </td>
                      <td style={{ fontWeight: "bold", width: "20%" }}>DOB:</td>
                      <td>{applicationData.dob || ""}</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: "bold" }}>Age (Years):</td>
                      <td>
                        {(() => {
                          const exact = calculateExactAge(applicationData.dob);
                          return exact !== null
                            ? exact.years
                            : applicationData.age || "";
                        })()}
                      </td>
                      <td style={{ fontWeight: "bold" }}>Exact Age:</td>
                      <td>
                        {formatExactAge(applicationData.dob) ||
                          applicationData.exact_age ||
                          ""}
                      </td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: "bold" }}>Father Name:</td>
                      <td>{applicationData.father_name || ""}</td>
                      <td style={{ fontWeight: "bold" }}>Hafiz:</td>
                      <td>
                        {applicationData.hafiz_quran == "True" ? "Yes" : "No"}
                      </td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: "bold" }}>CNIC:</td>
                      <td>{applicationData.applicant_cnic || ""}</td>
                      <td style={{ fontWeight: "bold" }}>Gender:</td>
                      <td>{applicationData.gender || ""}</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: "bold" }}>Address:</td>
                      <td colSpan="3">
                        {applicationData.current_address || ""}
                      </td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: "bold" }}>Tel No. (Res):</td>
                      <td>{applicationData.tel_no || ""}</td>
                      <td style={{ fontWeight: "bold" }}>Guardian:</td>
                      <td>{applicationData.father_phone || ""}</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: "bold" }}>Cell No.(App):</td>
                      <td>{applicationData.applicant_phone || ""}</td>
                      <td style={{ fontWeight: "bold" }}>Religion:</td>
                      <td>{applicationData.religion || ""}</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: "bold" }}>
                        Place of stay during study:
                      </td>
                      <td>{applicationData.place_of_stay || ""}</td>
                      <td style={{ fontWeight: "bold" }}>Email:</td>
                      <td>{applicationData.email || ""}</td>
                    </tr>
                  </tbody>
                </table>

                <div
                  style={{
                    backgroundColor: "#cfcfcf",
                    padding: "6px",
                    fontWeight: "bold",
                    textAlign: "center",
                  }}
                >
                  *** Person to be Informed in Emergency ***
                </div>

                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    marginBottom: "20px",
                  }}
                >
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: "bold", width: "20%" }}>
                        Name:
                      </td>
                      <td>{applicationData.emergency_contact_name || ""}</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: "bold" }}>Address:</td>
                      <td>{applicationData.emergency_contact_address || ""}</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: "bold" }}>Cell:</td>
                      <td>{applicationData.emergency_contact_no || ""}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Right Column */}
              <div
                style={{
                  flex: 1,
                  minWidth: "300px",
                  marginTop: "5px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <img
                  src={
                    applicationData.applicant_image || "/mnt/data/personal.png"
                  }
                  alt="Applicant"
                  style={{
                    width: "200px",
                    height: "240px",
                    border: "2px solid black",
                    objectFit: "cover",
                    borderRadius: "4px",
                  }}
                />
                <img
                  src={remarks}
                  alt="Remarks"
                  style={{
                    width: "200px",
                    height: "240px",
                    border: "2px solid black",
                    objectFit: "cover",
                    borderRadius: "4px",
                  }}
                />
              </div>
            </div>

            {/* Education Detail Table */}
            <Box
              className="print-section"
              // my={2}
              sx={{
                "@media print": {
                  width: "100%",
                  pageBreakInside: "avoid",
                },
              }}
            >
              <Box
                sx={{
                  backgroundColor: "#cfcfcf",
                  py: 0.5,
                  px: 2,
                  mb: 1,
                }}
              >
                <Typography
                  fontWeight="bold"
                  textAlign="center"
                  variant="h6"
                  color="white"
                >
                  *** EDUCATION DETAIL ***
                </Typography>
              </Box>
              <Box sx={{ overflowX: "visible" }}>
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    fontSize: "10pt",
                  }}
                >
                  <thead>
                    <tr style={{ backgroundColor: "#ffffff" }}>
                      <th
                        style={{
                          border: "1px solid #000000",
                          padding: "10px",
                          textAlign: "left",
                          color: "#000000",
                        }}
                      >
                        Exam
                      </th>
                      <th
                        style={{
                          border: "1px solid #000000",
                          padding: "10px",
                          textAlign: "left",
                          color: "#000000",
                        }}
                      >
                        Year
                      </th>
                      <th
                        style={{
                          border: "1px solid #000000",
                          padding: "10px",
                          textAlign: "left",
                          color: "#000000",
                        }}
                      >
                        Roll #
                      </th>
                      <th
                        style={{
                          border: "1px solid #000000",
                          padding: "10px",
                          textAlign: "left",
                          color: "#000000",
                        }}
                      >
                        Board/Uni
                      </th>
                      <th
                        style={{
                          border: "1px solid #000000",
                          padding: "10px",
                          textAlign: "left",
                          color: "#000000",
                        }}
                      >
                        Obtain
                      </th>
                      <th
                        style={{
                          border: "1px solid #000000",
                          padding: "10px",
                          textAlign: "left",
                          color: "#000000",
                        }}
                      >
                        Total
                      </th>
                      <th
                        style={{
                          border: "1px solid #000000",
                          padding: "10px",
                          textAlign: "left",
                          color: "#000000",
                        }}
                      >
                        %age
                      </th>
                      <th
                        style={{
                          border: "1px solid #000000",
                          padding: "10px",
                          textAlign: "left",
                          color: "#000000",
                        }}
                      >
                        Subjects
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {academics && academics.length > 0 ? (
                      academics.map((academic, index) => (
                        <tr
                          key={index}
                          style={{
                            backgroundColor:
                              index % 2 === 0 ? "#ffffff" : "#f8f8f8",
                          }}
                        >
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "10px",
                            }}
                          >
                            {academic.degree}
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "10px",
                            }}
                          >
                            {academic.year}
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "10px",
                            }}
                          >
                            {academic.roll_no}
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "10px",
                            }}
                          >
                            {academic.board}
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "10px",
                            }}
                          >
                            {academic.obtain_marks}
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "10px",
                            }}
                          >
                            {academic.total_marks}
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "10px",
                            }}
                          >
                            {academic.percentage !== null && academic.percentage !== ""
                              ? Number(academic.percentage).toFixed(2)
                              : academic.total_marks && parseFloat(academic.total_marks) !== 0
                              ? (
                                  (parseFloat(academic.obtain_marks) /
                                    parseFloat(academic.total_marks)) *
                                  100
                                ).toFixed(2)
                              : "0.00"}
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "10px",
                              whiteSpace: "pre-line",
                            }}
                          >
                            {[
                              academic.elective_subject_one
                                ? `${academic.elective_subject_one} (${academic.elective_subject_one_obtain_marks}/${academic.elective_subject_one_total_marks})`
                                : null,
                              academic.elective_subject_two
                                ? `${academic.elective_subject_two} (${academic.elective_subject_two_obtain_marks}/${academic.elective_subject_two_total_marks})`
                                : null,
                              academic.elective_subject_three
                                ? `${academic.elective_subject_three} (${academic.elective_subject_three_obtain_marks}/${academic.elective_subject_three_total_marks})`
                                : null,
                            ]
                              .filter(Boolean)
                              .join("\n") || "---"}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <></>
                    )}
                  </tbody>
                </table>
              </Box>
            </Box>

            {applicationData.proposal_title && (
              <Box mb={4} mt={4}>
                <Box
                  sx={{
                    backgroundColor: "#9e9e9e",
                    py: 0.8,
                    px: 2,
                    mb: 2,
                    borderRadius: "4px 4px 0 0",
                  }}
                >
                  <Typography
                    fontWeight="bold"
                    textAlign="center"
                    variant="h6"
                    color="white"
                  >
                    PhD Research Proposal Details
                  </Typography>
                </Box>
                <Grid container spacing={2}>
                  <Grid item xs={3}>
                    <Typography fontWeight="bold" color="textSecondary">
                      Supervisor Name:
                    </Typography>
                  </Grid>
                  <Grid item xs={3}>
                    <Typography>{applicationData.instructor_name}</Typography>
                  </Grid>
                  <Grid item xs={3}>
                    <Typography fontWeight="bold" color="textSecondary">
                      Proposal Title:
                    </Typography>
                  </Grid>
                  <Grid item xs={3}>
                    <Typography>{applicationData.proposal_title}</Typography>
                  </Grid>
                </Grid>
              </Box>
            )}
            <div>
              <img
                src={biyan}
                alt="Biyan"
                style={{
                  width: "100%",
                  height: "auto",
                  objectFit: "cover",
                  borderRadius: "6px",
                  display: "block",
                  margin: "0 auto",
                  backgroundColor: "#ffffff", // ensures image container is also white
                }}
              />
            </div>
<Box
              className="print-section"
              sx={{
                backgroundColor: "white",
                py: 1,
                borderRadius: 1,
                "@media print": {
                  py: 0.5,
                  mb: 1,
                  width: "100%",
                },
              }}
              style={{ marginTop: "10px"}}
            >
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <tbody>
                  <tr>
                    {/* Column 1: Logo */}
                    <td
                      style={{
                        width: "80px",
                        textAlign: "center",
                        verticalAlign: "top",
                      }}
                    >
                      {mainLogo?(<img
                        src={mainLogo}
                        alt="University Logo"
                        style={{ width: "70px" }}
                      />):"Loading Logo..."}
                    </td>

                    {/* Column 2: Title */}
                    <td style={{ textAlign: "center", verticalAlign: "top" }}>
                      <Typography
                        variant="h5"
                        fontWeight="bold"
                        sx={{ color: "#362678", lineHeight: 1.2 }}
                      >
                        PCSIR
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        fontWeight="bold"
                        sx={{ color: "#362678" }}
                      >
                        ONLINE ADMISSION FORM (
                        {applicationData.batch_name || ""})
                      </Typography>
                    </td>

                    {/* Column 3: QR Code */}
                    <td
                      style={{
                        width: "80px",
                        textAlign: "center",
                        verticalAlign: "top",
                      }}
                    >
                      <QRCode
                        value={
                          applicationData.id
                            ? String(applicationData.id)
                            : "000"
                        }
                        size={60}
                        level="L"
                      />
                    </td>

                    {/* Column 4: Badge and Ref # */}
                    <td
                      style={{
                        width: "160px",
                        textAlign: "left",
                        verticalAlign: "top",
                        paddingLeft: "8px",
                      }}
                    >
                      <Box
                        sx={{
                          backgroundColor: "#9e9e9e",
                          color: "white",
                          fontWeight: "bold",
                          px: 2,
                          py: 0.5,
                          borderRadius: 1,
                          fontSize: "0.85rem",
                          display: "inline-block",
                          mb: 1,
                        }}
                        style={{
                          color: "white",
                        }}
                      >
                        {
                        ["Undergraduate", "Undergraduate-5"].includes(applicationData.application_type)
                          ? "Undergraduate"
                          : ["Postgraduate", "Postgraduate-5"].includes(applicationData.application_type)
                          ? "MPhil"
                          : ["PH.D", "Phd-5"].includes(applicationData.application_type)
                          ? "PhD"
                          : applicationData.application_type
                      }
                      </Box>
                      <Typography variant="body2">
                        <strong>Ref. #:</strong> __________
                      </Typography>
                    </td>
                  </tr>
                </tbody>
              </table>
            </Box>
            {/* Test Detail */}
            <Box
              className="print-section"
              my={2}
              sx={{
                "@media print": {
                  width: "100%",
                  pageBreakInside: "avoid",
                },
              }}
            >
              <Box
                sx={{
                  backgroundColor: "#cfcfcf",
                  py: 0.8,
                  px: 2,
                  mb: 2,
                  borderRadius: "4px 4px 0 0",
                }}
              >
                <Typography
                  fontWeight="bold"
                  textAlign="center"
                  variant="h6"
                  color="white"
                >
                  *** TEST DETAIL ***
                </Typography>
              </Box>

              <div>
                {tests && tests.length > 0 ? (
                  <Box sx={{ overflowX: "auto" }}>
                    <table
                      style={{ width: "100%", borderCollapse: "collapse" }}
                    >
                      <thead>
                        <tr style={{ backgroundColor: "#ffffff" }}>
                          <th
                            style={{
                              border: "1px solid #000000",
                              padding: "10px",
                              textAlign: "left",
                              color: "#000000",
                            }}
                          >
                            #
                          </th>
                          <th
                            style={{
                              border: "1px solid #000000",
                              padding: "10px",
                              textAlign: "left",
                              color: "#000000",
                            }}
                          >
                            Test
                          </th>
                          <th
                            style={{
                              border: "1px solid #000000",
                              padding: "10px",
                              textAlign: "left",
                              color: "#000000",
                            }}
                          >
                            Test Date
                          </th>
                          <th
                            style={{
                              border: "1px solid #000000",
                              padding: "10px",
                              textAlign: "left",
                              color: "#000000",
                            }}
                          >
                            Roll #
                          </th>
                          <th
                            style={{
                              border: "1px solid #000000",
                              padding: "10px",
                              textAlign: "left",
                              color: "#000000",
                            }}
                          >
                            Marks
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {tests.map((test, index) => {
                          if (!test.total_marks) return null;

                          return (
                            <tr
                              key={index}
                              style={{
                                backgroundColor:
                                  index % 2 === 0 ? "#ffffff" : "#f8f8f8",
                              }}
                            >
                              <td
                                style={{
                                  border: "1px solid #000000",
                                  padding: "10px",
                                }}
                              >
                                {index + 1}
                              </td>
                              <td
                                style={{
                                  border: "1px solid #000000",
                                  padding: "10px",
                                }}
                              >
                                {test.type}
                              </td>
                              <td
                                style={{
                                  border: "1px solid #000000",
                                  padding: "10px",
                                }}
                              >
                                {test.test_date}
                              </td>
                              <td
                                style={{
                                  border: "1px solid #000000",
                                  padding: "10px",
                                }}
                              >
                                {test.roll_no}
                              </td>
                              <td
                                style={{
                                  border: "1px solid #000000",
                                  padding: "10px",
                                }}
                              >
                                {test.obtain_marks}/{test.total_marks}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </Box>
                ) : (
                  <Typography
                    sx={{ p: 2, textAlign: "center", color: "#757575" }}
                  >
                    Test detail is not available
                  </Typography>
                )}
              </div>
            </Box>

            {/* Programs Preferences */}
            <Box
              className="print-section"
              my={2}
              sx={{
                "@media print": {
                  width: "100%",
                  pageBreakInside: "avoid",
                },
              }}
            >
              <Box
                sx={{
                  backgroundColor: "#cfcfcf",
                  py: 0.8,
                  px: 2,
                  mb: 2,
                  borderRadius: "4px 4px 0 0",
                }}
              >
                <Typography
                  fontWeight="bold"
                  textAlign="center"
                  variant="h6"
                  color="white"
                >
                  *** YOUR PROGRAMS PREFERENCES ***
                </Typography>
              </Box>

              <Paper
                variant="outlined"
                sx={{
                  p: 3,
                  borderRadius: "0 0 4px 4px",
                  border: "1px solid #e0e0e0",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
                }}
              >
                {programData && programData.length > 0 ? (
                  <Box sx={{ overflowX: "auto" }}>
                    <table
                      style={{ width: "100%", borderCollapse: "collapse" }}
                    >
                      <thead>
                        <tr style={{ backgroundColor: "#ffffff" }}>
                          <th
                            style={{
                              border: "1px solid #000000",
                              padding: "10px",
                              textAlign: "left",
                              color: "#000000",
                            }}
                          >
                            #
                          </th>
                          <th
                            style={{
                              border: "1px solid #000000",
                              padding: "10px",
                              textAlign: "left",
                              color: "#000000",
                            }}
                          >
                            Program Name
                          </th>
                          <th
                            style={{
                              border: "1px solid #000000",
                              padding: "10px",
                              textAlign: "left",
                              color: "#000000",
                            }}
                          >
                            Department
                          </th>
                          <th
                            style={{
                              border: "1px solid #000000",
                              padding: "10px",
                              textAlign: "left",
                              color: "#000000",
                            }}
                          >
                            Apply on Seat/Quota
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {groupedPrograms.map((group, index) => (
                          <tr
                            key={index}
                            style={{
                              backgroundColor:
                                index % 2 === 0 ? "#ffffff" : "#f8f8f8",
                            }}
                          >
                            <td
                              style={{
                                border: "1px solid #000000",
                                padding: "10px",
                              }}
                            >
                              {index + 1}
                            </td>
                            <td
                              style={{
                                border: "1px solid #000000",
                                padding: "10px",
                              }}
                            >
                              {group.baseName} ({group.sessions.join(", ")})
                            </td>
                            <td
                              style={{
                                border: "1px solid #000000",
                                padding: "10px",
                              }}
                            >
                              {group.department}
                            </td>
                            <td
                              style={{
                                border: "1px solid #000000",
                                padding: "10px",
                                whiteSpace: "pre-line",
                              }}
                            >
                              {group.quotas.map((q) => `- ${q}`).join("\n")}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </Box>
                ) : (
                  <></>
                )}
              </Paper>
            </Box>

            {/* Signature Section */}
            <Box
              className="print-section"
              mt={2}
              sx={{
                "@media print": {
                  mt: 1,
                  pageBreakInside: "avoid",
                  width: "100%",
                },
              }}
            >
              <Paper
                elevation={0}
                sx={{
                  backgroundColor: "#ffffff",
                  p: 2,
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                }}
              >
                <img
                  src={signpic}
                  alt="Signature"
                  style={{
                    width: "100%",
                    height: "auto",
                    objectFit: "cover",
                    borderRadius: "6px",
                    display: "block",
                    margin: "0 auto",
                    backgroundColor: "#ffffff", // ensures image container is also white
                  }}
                />
              </Paper>
            </Box>
                        {/* Signature Section */}
                        <Box
              className="print-section"
              mt={2}
              sx={{
                "@media print": {
                  mt: 1,
                  pageBreakInside: "avoid",
                  width: "100%",
                },
              }}
            >
              <Paper
                elevation={0}
                sx={{
                  backgroundColor: "#ffffff",
                  p: 2,
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                }}
              >
                {isSelecteSelfFinanced && (
                <img
                  src={draft}
                  alt="Draft"
                  style={{
                    width: "100%",
                    height: "auto",
                    objectFit: "cover",
                    borderRadius: "6px",
                    display: "block",
                    margin: "0 auto",
                    backgroundColor: "#ffffff", // ensures image container is also white
                  }}
                />                           
              )}
              </Paper>
            </Box>
          </CardContent>
        </Card>
      </div>

      {/* Dialogs */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        PaperProps={{
          sx: {
            borderRadius: 2,
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          },
        }}
      >
        <DialogTitle>
          <IconButton
            edge="end"
            color="inherit"
            onClick={handleClose}
            aria-label="close"
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
              color: "gray",
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <img
            src={currentImage || "/placeholder.svg"}
            alt="Expanded view"
            style={{
              width: "100%",
              height: "auto",
              borderRadius: 8,
            }}
          />
        </DialogContent>
      </Dialog>

      <Dialog
        open={dialogOpen}
        onClose={handleClose2}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 2,
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          },
        }}
      >
        <DialogTitle>
          <IconButton
            edge="end"
            color="inherit"
            onClick={handleClose2}
            aria-label="close"
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
              color: "gray",
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <img
            src={selectedImage || "/placeholder.svg"}
            alt="Enlarged Result"
            style={{
              width: "100%",
              height: "auto",
              borderRadius: "12px",
              objectFit: "contain",
            }}
          />
        </DialogContent>
      </Dialog>
    </Container>
  );
};

export default ApplicationFormPrintAdmin;
