// ApplicationFormPrint.js
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  TextField,
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Grid,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Divider,
  CircularProgress,
  Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import pcsir_logo from 'assets/images/logo-pcsir.webp'
import pstc_lahore_logo from "assets/images/pstc_lahore.png"
import pstc_karachi_logo from "assets/images/pstc_karachi.png"
import pstc_daska_logo from "assets/images/cmft_daska.png"
import pstc_peshawar_logo from "assets/images/pstc_peshawer.png"
import pstc_quetta_logo from "assets/images/pstc_quetta.png"
import iiee_v1_logo from "assets/images/iiee_v1.png"
import QRCode from "react-qr-code";
import { parseLocalDate, calculateExactAge, formatExactAge } from "utils/ageUtils";

const ApplicationFormPrint = ({ id: propId }) => {
  // allow id from prop or from URL params
  const params = useParams();
  const id = propId || params.id;

  const BASE_URL = process.env.REACT_APP_BASE_URL;
  const token = sessionStorage.getItem("token");
  const user = JSON.parse(sessionStorage.getItem('user'));

  const [applicationData, setApplicationData] = useState(null);
  const [academics, setAcademics] = useState([]);
  const [tests, setTests] = useState([]);
  const [mainLogo, setMainLogo] = useState(null);
  const [programData, setProgramData] = useState([]);
  const [vouchers, setVouchers] = useState([]);
  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(true);

  // dialogs for images
  const [open, setOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");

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

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        if (!id) return;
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
        setPublications(data.publications || []);
        setAcademics(data.academics || []);
        setProgramData(data.program_data || []);
        setVouchers(data.vouchers || []);
        setTests(data.tests || []);
      } catch (error) {
        console.error("Error fetching application data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [BASE_URL, token, id]);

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

  const renderCharacterBoxes = (value = "", count = 25) => {
    const chars = value.toUpperCase().split("");
    return (
      <Box sx={{ display: "flex", gap: 0.5, flexWrap: "wrap" }}>
        {Array.from({ length: count }).map((_, index) => (
          <Box
            key={index}
            sx={{
              width: 32,
              height: 32,
              border: "1px solid #000",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              fontSize: "16px",
              backgroundColor: "#fff",
            }}
          >
            {chars[index] || ""}
          </Box>
        ))}
      </Box>
    );
  };

  // helper two-column field
  const TwoColumnField = ({ label, value, placeholder }) => (
    <Grid container spacing={1} alignItems="center" sx={{ mb: 1 }}>
      <Grid item xs={4} md={3}>
        <Typography sx={{ fontWeight: "bold", pl: 1 }}>{label}</Typography>
      </Grid>
      <Grid item xs={8} md={9}>
        <TextField
          fullWidth
          variant="outlined"
          size="small"
          value={value !== undefined && value !== null ? value : ""}
          placeholder={placeholder || ""}
          disabled
        />
      </Grid>
    </Grid>
  );

  // DOB formatting helpers
  const formatDOBParts = (dob) => {
    if (!dob) return { day: "", month: "", year: "" };
    const d = parseLocalDate(dob);
    if (d) {
      return {
        day: String(d.getDate()).padStart(2, "0"),
        month: String(d.getMonth() + 1).padStart(2, "0"),
        year: String(d.getFullYear()),
      };
    }
    const parts = String(dob).split(/\D+/).filter(Boolean);
    if (parts.length === 3) {
      return { day: parts[0], month: parts[1], year: parts[2] };
    }
    return { day: dob, month: "", year: "" };
  };

  const dobParts = formatDOBParts(applicationData?.dob);
  const exactAgeParts = calculateExactAge(applicationData?.dob);
  const exactAgeText = formatExactAge(applicationData?.dob) || applicationData?.exact_age || "";

  // small loader UI
  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
          <CircularProgress />
          <Typography sx={{ alignSelf: "center" }}>
            Loading application data...
          </Typography>
        </Box>
      </Container>
    );
  }

  if (!applicationData) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography>No application data found</Typography>
      </Container>
    );
  }

  // group programs by base name + sessions / quotas (same as previous file)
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
      programGroup?.slice(1).toLowerCase();
    let baseName = programName;
    const match = programName?.match(/\(([^)]+)\)\s*$/);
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
    (programs || []).forEach((program) => {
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

  // Print handler
  const handlePrint = () => {
    window.print();
  };

  return (
    <Container
      maxWidth={false}
      sx={{
        py: 2,
        backgroundColor: "white",
        fontFamily: "Times New Roman, serif",
        color: "#000",
        // constrain width to A4 printable size
        width: "210mm",
        "@media print": {
          width: "210mm",
          padding: 0,
          margin: 0,
        },
      }}
    >
      {/* Print styles */}
      <style>{`
        @media print {
          @page { size: A4; margin: 10mm; }
          .no-print { display: none !important; }
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
        .header-underline { border-bottom: 2px solid #000; padding-bottom: 8px; }
      `}</style>

      {/* Print button (normal react button) */}
      <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }} className="no-print">
        <Button variant="contained" onClick={handlePrint} style={{color:`white`}}>
          Print Application
        </Button>
      </Box>

      <Paper elevation={0} sx={{ p: 3 }}>
        {/* Top header with QR and logos */}
        <Box sx={{ mb: 2 }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              <tr>
                <td style={{ width: 90, textAlign: "center", verticalAlign: "top" }}>
                  {/* Replace src with your logo path if needed */}
                  {mainLogo?(<img src={mainLogo} alt="Logo" style={{ width: 70 }} />):"Loading Logo..."}
                </td>
                <td style={{ textAlign: "center", verticalAlign: "top" }}>
                  <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                    APPLICATION FORM
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontStyle: "italic" }}>
                    PAKISTAN COUNCIL OF SCIENTIFIC & INDUSTRIAL RESEARCH (PCSIR)
                  </Typography>
                  <Typography variant="subtitle2" sx={{ mt: 1 }}>
                    Admission in{" "}
                    {(applicationData.program_name && applicationData.program_name) ||
                      (programData && programData.length > 0 ? programData[0].program_name : applicationData.program) ||
                      ""}
                  </Typography>
                </td>
                <td style={{ width: 90, textAlign: "center", verticalAlign: "top" }}>
                  <QRCode value={applicationData.id ? String(applicationData.id) : "000"} size={70} level="L" />
                </td>
                <td style={{ width: 160, textAlign: "left", verticalAlign: "top", paddingLeft: 8 }}>
                  <Box sx={{ backgroundColor: "#9e9e9e", color: "#fff", px: 1, py: 0.5, borderRadius: 1, display: "inline-block", mb: 1 }}>
                    {["Undergraduate", "Undergraduate-5"].includes(applicationData.application_type)
                      ? "Undergraduate"
                      : ["Postgraduate", "Postgraduate-5"].includes(applicationData.application_type)
                      ? "MPhil"
                      : ["PH.D", "Phd-5"].includes(applicationData.application_type)
                      ? "PhD"
                      : applicationData.application_type || ""}
                  </Box>
                  <Typography><strong>Ref. #:</strong> __________</Typography>
                </td>
              </tr>
            </tbody>
          </table>
        </Box>

        {/* Form header and photo (top-right in original view) */}
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          {/* left column main data */}
          <Box sx={{ flex: 2, minWidth: 320 }}>
            <Typography variant="h6" sx={{ textAlign: "center", mb: 1 }}>
              Online Form <b>#{applicationData.id}</b>
            </Typography>

            <Box sx={{ backgroundColor: "#cfcfcf", py: 0.5, textAlign: "center", fontWeight: "bold", mb: 1 }}>
              *** Essential data ***
            </Box>

            <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 12 }}>
              <tbody>
                <tr>
                  <td style={{ fontWeight: "bold", width: "20%" }}>Name:</td>
                  <td style={{ width: "30%" }}>{applicationData.name || ""}</td>
                  <td style={{ fontWeight: "bold", width: "20%" }}>DOB:</td>
                  <td>{applicationData.dob || ""}</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: "bold" }}>Age (Years):</td>
                  <td>
                    {exactAgeParts !== null
                      ? exactAgeParts.years
                      : applicationData.age || ""}
                  </td>
                  <td style={{ fontWeight: "bold" }}>Exact Age:</td>
                  <td>{exactAgeText}</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: "bold" }}>Father Name:</td>
                  <td>{applicationData.father_name || ""}</td>
                  <td style={{ fontWeight: "bold" }}>Hafiz:</td>
                  <td>{String(applicationData.hafiz_quran) === "True" ? "Yes" : "No"}</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: "bold" }}>CNIC:</td>
                  <td>{applicationData.applicant_cnic || ""}</td>
                  <td style={{ fontWeight: "bold" }}>Gender:</td>
                  <td>{applicationData.gender || ""}</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: "bold" }}>Address:</td>
                  <td colSpan="3">{applicationData.current_address || ""}</td>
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
                  <td style={{ fontWeight: "bold" }}>Place of stay during study:</td>
                  <td>{applicationData.place_of_stay || ""}</td>
                  <td style={{ fontWeight: "bold" }}>Email:</td>
                  <td>{applicationData.email || ""}</td>
                </tr>
              </tbody>
            </table>

            <Box sx={{ backgroundColor: "#cfcfcf", py: 0.5, textAlign: "center", fontWeight: "bold", mb: 1 }}>
              *** Person to be Informed in Emergency ***
            </Box>

            <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 18 }}>
              <tbody>
                {/* <tr>
                  <td style={{ fontWeight: "bold", width: "20%" }}>Name:</td>
                  <td>{applicationData.emergency_contact_name || ""}</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: "bold" }}>Address:</td>
                  <td>{applicationData.emergency_contact_address || ""}</td>
                </tr> */}
                <tr>
                  <td style={{ fontWeight: "bold" }}>Cell:</td>
                  <td>{applicationData.emergency_contact_no || ""}</td>
                </tr>
              </tbody>
            </table>
          </Box>

          {/* right column with photo and optional remarks image */}
          <Box sx={{ flex: 1, minWidth: 260, display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
            <Box sx={{ width: 200, height: 240, border: "2px solid #000", overflow: "hidden" }}>
              {applicationData.applicant_image ? (
                <img src={applicationData.applicant_image} alt="Applicant" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <Box sx={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Typography>PHOTO OF APPLICANT</Typography>
                </Box>
              )}
            </Box>

            {/* optional remarks / attachments preview placeholders */}
            <Box sx={{ width: 200, height: 240, border: "2px solid #000", overflow: "hidden" }}>
              {/* If you have a remarks image path in data, use it here; otherwise leave blank */}
              {applicationData.remarks_image ? (
                <img src={applicationData.remarks_image} alt="Remarks" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <Box sx={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", p: 1 }}>
                  <Typography variant="caption" align="center">Remarks / Attachments</Typography>
                </Box>
              )}
            </Box>
          </Box>
        </Box>

        {/* Education Details */}
        <Box sx={{ mt: 3, pageBreakInside: "avoid" }}>
          <Box sx={{ backgroundColor: "#cfcfcf", py: 0.5, textAlign: "center", fontWeight: "bold", mb: 1 }}>
            *** EDUCATION DETAIL ***
          </Box>

          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "10pt", marginBottom: 12 }}>
            <thead>
              <tr>
                <th style={{ border: "1px solid #000", padding: 8, textAlign: "left" }}>Exam</th>
                <th style={{ border: "1px solid #000", padding: 8, textAlign: "left" }}>Year</th>
                <th style={{ border: "1px solid #000", padding: 8, textAlign: "left" }}>Roll #</th>
                <th style={{ border: "1px solid #000", padding: 8, textAlign: "left" }}>Board/Uni</th>
                <th style={{ border: "1px solid #000", padding: 8, textAlign: "left" }}>Obtain</th>
                <th style={{ border: "1px solid #000", padding: 8, textAlign: "left" }}>Total</th>
                <th style={{ border: "1px solid #000", padding: 8, textAlign: "left" }}>%age</th>
                <th style={{ border: "1px solid #000", padding: 8, textAlign: "left" }}>Subjects</th>
              </tr>
            </thead>
            <tbody>
              {academics && academics.length > 0 ? (
                academics.map((academic, idx) => (
                  <tr key={idx} style={{ backgroundColor: idx % 2 === 0 ? "#ffffff" : "#f8f8f8" }}>
                    <td style={{ border: "1px solid #000", padding: 8 }}>{academic.degree}</td>
                    <td style={{ border: "1px solid #000", padding: 8 }}>{academic.year}</td>
                    <td style={{ border: "1px solid #000", padding: 8 }}>{academic.roll_no}</td>
                    <td style={{ border: "1px solid #000", padding: 8 }}>{academic.board}</td>
                    <td style={{ border: "1px solid #000", padding: 8 }}>{academic.obtain_marks}</td>
                    <td style={{ border: "1px solid #000", padding: 8 }}>{academic.total_marks}</td>
                    <td style={{ border: "1px solid #000", padding: 8 }}>
                      {academic.percentage !== null && academic.percentage !== ""
                        ? Number(academic.percentage).toFixed(2)
                        : academic.total_marks && parseFloat(academic.total_marks) !== 0
                        ? ((parseFloat(academic.obtain_marks) / parseFloat(academic.total_marks)) * 100).toFixed(2)
                        : "0.00"}
                    </td>
                    <td style={{ border: "1px solid #000", padding: 8, whiteSpace: "pre-line" }}>
                      {[
                        academic.elective_subject_one ? `${academic.elective_subject_one} (${academic.elective_subject_one_obtain_marks}/${academic.elective_subject_one_total_marks})` : null,
                        academic.elective_subject_two ? `${academic.elective_subject_two} (${academic.elective_subject_two_obtain_marks}/${academic.elective_subject_two_total_marks})` : null,
                        academic.elective_subject_three ? `${academic.elective_subject_three} (${academic.elective_subject_three_obtain_marks}/${academic.elective_subject_three_total_marks})` : null,
                      ].filter(Boolean).join("\n") || "---"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} style={{ textAlign: "center", padding: 12 }}>No academic records found</td>
                </tr>
              )}
            </tbody>
          </table>
        </Box>

        {/* Test Detail */}
        <Box sx={{ mt: 2, pageBreakInside: "avoid" }}>
          <Box sx={{ backgroundColor: "#cfcfcf", py: 0.5, textAlign: "center", fontWeight: "bold", mb: 1 }}>
            *** TEST DETAIL ***
          </Box>

          {tests && tests.length > 0 ? (
            <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 12 }}>
              <thead>
                <tr>
                  <th style={{ border: "1px solid #000", padding: 8 }}>#</th>
                  <th style={{ border: "1px solid #000", padding: 8 }}>Test</th>
                  <th style={{ border: "1px solid #000", padding: 8 }}>Test Date</th>
                  <th style={{ border: "1px solid #000", padding: 8 }}>Roll #</th>
                  <th style={{ border: "1px solid #000", padding: 8 }}>Marks</th>
                </tr>
              </thead>
              <tbody>
                {tests.map((test, idx) => {
                  if (!test.total_marks) return null;
                  return (
                    <tr key={idx} style={{ backgroundColor: idx % 2 === 0 ? "#fff" : "#f8f8f8" }}>
                      <td style={{ border: "1px solid #000", padding: 8 }}>{idx + 1}</td>
                      <td style={{ border: "1px solid #000", padding: 8 }}>{test.type}</td>
                      <td style={{ border: "1px solid #000", padding: 8 }}>{test.test_date}</td>
                      <td style={{ border: "1px solid #000", padding: 8 }}>{test.roll_no}</td>
                      <td style={{ border: "1px solid #000", padding: 8 }}>{test.obtain_marks}/{test.total_marks}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <Typography sx={{ p: 2, textAlign: "center", color: "#757575" }}>Test detail is not available</Typography>
          )}
        </Box>

        {/* Programs Preferences */}
        <Box sx={{ mt: 2, pageBreakInside: "avoid" }}>
          <Box sx={{ backgroundColor: "#cfcfcf", py: 0.5, textAlign: "center", fontWeight: "bold", mb: 1 }}>
            *** YOUR PROGRAMS PREFERENCES ***
          </Box>

          <Paper variant="outlined" sx={{ p: 1, borderRadius: 1 }}>
            {groupedPrograms && groupedPrograms.length > 0 ? (
              <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 12 }}>
                <thead>
                  <tr>
                    <th style={{ border: "1px solid #000", padding: 8 }}>#</th>
                    <th style={{ border: "1px solid #000", padding: 8 }}>Program Name</th>
                    <th style={{ border: "1px solid #000", padding: 8 }}>Department</th>
                    <th style={{ border: "1px solid #000", padding: 8 }}>Apply on Seat/Quota</th>
                  </tr>
                </thead>
                <tbody>
                  {groupedPrograms.map((group, idx) => (
                    <tr key={idx} style={{ backgroundColor: idx % 2 === 0 ? "#fff" : "#f8f8f8" }}>
                      <td style={{ border: "1px solid #000", padding: 8 }}>{idx + 1}</td>
                      <td style={{ border: "1px solid #000", padding: 8 }}>{group.baseName} ({group.sessions.join(", ")})</td>
                      <td style={{ border: "1px solid #000", padding: 8 }}>{group.department}</td>
                      <td style={{ border: "1px solid #000", padding: 8, whiteSpace: "pre-line" }}>{group.quotas.map(q => `- ${q}`).join("\n")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <Typography sx={{ p: 2, textAlign: "center" }}>No program choices available</Typography>
            )}
          </Paper>
        </Box>

        {/* Research Proposal and Publications (for PhD) */}
        {(applicationData.application_type === "PH.D" || applicationData.application_type === "Phd-5") && (
          <Box sx={{ mt: 2 }}>
            <Box sx={{ backgroundColor: "#9e9e9e", color: "#fff", py: 0.5, textAlign: "center", fontWeight: "bold", mb: 1 }}>
              Research Proposal Details
            </Box>
            <TwoColumnField label="Supervisor" value={applicationData.instructor_name || ""} />
            <TwoColumnField label="Research Proposal Title" value={applicationData.proposal_title || ""} />
            {applicationData.proposal_attachment && (
              <Box sx={{ display: "flex", justifyContent: "center", mt: 1 }}>
                <a href={applicationData.proposal_attachment} target="_blank" rel="noreferrer">Open Proposal Attachment</a>
              </Box>
            )}

            {publications && publications.length > 0 && (
              <Box sx={{ mt: 2 }}>
                <Box sx={{ backgroundColor: "#9e9e9e", color: "#fff", py: 0.5, textAlign: "center", fontWeight: "bold", mb: 1 }}>
                  Research Publications
                </Box>
                {publications.map((pub, i) => (
                  <Box key={i} sx={{ mb: 1 }}>
                    <Typography sx={{ fontWeight: "bold" }}>Publication {i + 1}</Typography>
                    <TwoColumnField label="Title" value={pub.title || ""} />
                    <TwoColumnField label="Journal Name" value={pub.name_of_journal || ""} />
                    <TwoColumnField label="Year" value={pub.year || ""} />
                    <TwoColumnField label="Volume" value={pub.volume || ""} />
                    <TwoColumnField label="Issue" value={pub.issue || ""} />
                    <TwoColumnField label="Page Numbers" value={pub.page_nos || ""} />
                    <TwoColumnField label="HEC Recognized" value={pub.hec_recognized ? "Yes" : "No"} />
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        )}

        <Divider sx={{ my: 2 }} />

        {/* Voucher Information */}
        {vouchers && vouchers.length > 0 && (
          <Box sx={{ mb: 2 }}>
            <Box sx={{ backgroundColor: "#cfcfcf", py: 0.5, textAlign: "center", fontWeight: "bold", mb: 1 }}>
              Voucher Information
            </Box>
            {vouchers.map((voucher, idx) => (
              <Box key={idx} sx={{ mb: 1 }}>
                <Typography sx={{ fontWeight: "bold", mb: 1 }}>Voucher {idx + 1}</Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <TextField label="Voucher Code" fullWidth size="small" value={voucher.voucher_code || ""} disabled sx={{ mb: 1 }} />
                    <TextField label="Amount" fullWidth size="small" value={voucher.amount ? `PKR ${voucher.amount}` : ""} disabled sx={{ mb: 1 }} />
                    <TextField label="Is Paid" fullWidth size="small" value={voucher.is_paid ? "Yes" : "No"} disabled sx={{ mb: 1 }} />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField label="Due Date" fullWidth size="small" value={voucher.due_date ? new Date(voucher.due_date).toLocaleDateString() : ""} disabled sx={{ mb: 1 }} />
                    <TextField label="Payment Date" fullWidth size="small" value={voucher.payment_date ? new Date(voucher.payment_date).toLocaleDateString() : ""} disabled sx={{ mb: 1 }} />
                    <TextField label="Payment Mode" fullWidth size="small" value={voucher.payment_mode || ""} disabled sx={{ mb: 1 }} />
                  </Grid>
                </Grid>
              </Box>
            ))}
          </Box>
        )}

        {/* Dialogs for images */}
        <Dialog open={open} onClose={handleClose} maxWidth="md" className="no-print">
          <DialogTitle>
            <IconButton edge="end" color="inherit" onClick={handleClose} aria-label="close" sx={{ position: "absolute", top: 8, color: "gray" }}>
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent>
            <img src={currentImage} alt="Expanded view" style={{ width: "100%", height: "auto", borderRadius: 8 }} />
          </DialogContent>
        </Dialog>

        <Dialog open={dialogOpen} onClose={handleClose2} maxWidth="md" fullWidth className="no-print">
          <DialogTitle>
            <IconButton edge="end" color="inherit" onClick={handleClose2} aria-label="close" sx={{ position: "absolute", top: 8, color: "gray" }}>
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent>
            <img src={selectedImage} alt="Enlarged Result" style={{ width: "100%", height: "auto", borderRadius: 12 }} />
          </DialogContent>
        </Dialog>
      </Paper>
    </Container>
  );
};

export default ApplicationFormPrint;
