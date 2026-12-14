// ViewApplicationV2.js
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  TextField,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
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
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleIcon from "@mui/icons-material/CheckCircle"; // <-- add at top with other imports
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import { parseLocalDate, calculateExactAge } from "utils/ageUtils";

const ViewApplicationV2 = () => {
  const { id } = useParams();
  const BASE_URL = process.env.REACT_APP_BASE_URL;
  const token = sessionStorage.getItem("token");

  const [applicationData, setApplicationData] = useState(null);
  const [academics, setAcademics] = useState([]);
  const [tests, setTests] = useState([]);
  const [programData, setProgramData] = useState([]);
  const [vouchers, setVouchers] = useState([]);
  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(true);

  // dialogs for images
  const [open, setOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [applicationReferences, setApplicationReferences] = useState([]);
  const [selectedImage, setSelectedImage] = useState("");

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
        setPublications(data.publications || []);
        setAcademics(data.academics || []);
        setApplicationReferences(data?.application_references ?? []);
        setProgramData(data.program_data || []);
        setVouchers(data.vouchers || []);
        setTests(data.tests || []);
      } catch (error) {
        console.error("Error fetching application data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchData();
    }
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


  // helper to display two-column read-only fields as in ApplicationForm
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

  if (loading) {
    return (
      <DashboardLayout>
        <DashboardNavbar />
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "50vh",
          }}
        >
          <CircularProgress />
          <Typography sx={{ ml: 2 }}>Loading application data...</Typography>
        </Box>
      </DashboardLayout>
    );
  }

  if (!applicationData) {
    return (
      <DashboardLayout>
        <DashboardNavbar />
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "50vh",
          }}
        >
          <Typography>No application data found</Typography>
        </Box>
      </DashboardLayout>
    );
  }

  // Helper: format DOB into day/month/year if possible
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

  const dobParts = formatDOBParts(applicationData.dob);
  const exactAgeParts = calculateExactAge(applicationData.dob);


  return (
    <DashboardLayout>
      <DashboardNavbar />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper elevation={3} sx={{ p: 4, position: "relative" }}>
          {/* Photo box top-right like ApplicationForm.tsx */}
          <Box
            sx={{
              position: "absolute",
              right: 40,
              top: 50,
              width: 120,
              height: 150,
              border: "2px solid #000",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "white",
              zIndex: 5,
              overflow: "hidden",
              p: 1,
            }}
          >
            {applicationData.applicant_image ? (
              <img
                src={applicationData.applicant_image}
                alt="PHOTO OF APPLICANT"
                style={{
                  maxWidth: "100%",
                  maxHeight: "100%",
                  objectFit: "cover",
                }}
              />
            ) : (
              <Typography variant="caption" sx={{ textAlign: "center" }}>
                PHOTO OF
                <br />
                APPLICANT
              </Typography>
            )}
          </Box>

          {/* Header */}
          <Box
            sx={{
              textAlign: "center",
              mb: 4,
              borderBottom: "2px solid #000",
              pb: 2,
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
              APPLICATION FORM
            </Typography>
            <Typography variant="h6" sx={{ fontStyle: "italic", mb: 1 }}>
              PAKISTAN COUNCIL OF SCIENTIFIC & INDUSTRIAL RESEARCH(PCSIR)
            </Typography>
            <Typography variant="subtitle1" sx={{ fontStyle: "italic" }}>
              Ministry of Science & Technology
            </Typography>
            <Typography
              variant="h6"
              sx={{ textDecoration: "underline", mt: 2 }}
            >
              Admission in {(applicationData.program_name &&
                applicationData.program_name) ||
                (programData && programData.length > 0
                  ? programData[0].program_name
                  : applicationData.program) ||
                ""}
            </Typography>
            <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 4, mr: 3 }}>
              <Typography>Form No: {applicationData.id || "N/A"}</Typography>
            </Box>
          </Box>

          {/* Program Selection (read-only) */}
          <Box sx={{ mb: 3, border: "1px solid #000", p: 2 }}>
            <FormControl component="fieldset" fullWidth>
              <FormLabel component="legend" sx={{ fontWeight: "bold" }}>
                Selected Program
              </FormLabel>
              {/* show the selected program as disabled TextField */}
              <Box sx={{ mt: 2 }}>
                <TextField
                  fullWidth
                  variant="outlined"
                  size="small"
                  label="Selected Program"
                  value={
                    (applicationData.program_name &&
                      applicationData.program_name) ||
                    (programData && programData.length > 0
                      ? programData[0].program_name
                      : applicationData.program) ||
                    ""
                  }
                  disabled
                />
              </Box>
            </FormControl>
          </Box>

          {/* Priority and Centre (read-only) */}
          <Box sx={{ mb: 3, border: "1px solid #000", p: 2 }}>
            {/* <Typography sx={{ mb: 1, fontWeight: "bold" }}>
              1. Select the Priority of Technology as available at respective
              Centre
            </Typography>
            <Grid container spacing={2}>
              {[0, 1, 2, 3, 4].map((i) => (
                <Grid item xs={12} md={2.4} key={i}>
                  <TextField
                    fullWidth
                    size="small"
                    label={`${i + 1}.`}
                    value={
                      (applicationData.priority && applicationData.priority[i]) ||
                      (applicationData.program_priority &&
                        applicationData.program_priority[i]) ||
                      ""
                    }
                    disabled
                  />
                </Grid>
              ))}
            </Grid> */}

            <Typography sx={{ mt: 2, mb: 1, fontWeight: "bold" }}>
              2. Selected Centre
            </Typography>
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              {[
                "PSTC Karachi",
                "PSTC Lahore",
                "PSTC Peshawar",
                "PSTC Quetta",
                "CM&FT Daska",
              ].map((center) => {
                const isSelected =
                  applicationData.campus_name &&
                  applicationData.campus_name.trim().toLowerCase() ===
                  center.trim().toLowerCase();

                return (
                  <Box
                    key={center}
                    sx={{
                      border: "1px solid #000",
                      padding: "8px 12px",
                      minWidth: 180,
                      minHeight: 50,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      bgcolor: isSelected ? "#e8f5e9" : "transparent", // light green background
                      position: "relative",
                    }}
                  >
                    <Typography sx={{ fontWeight: "bold" }}>{center}</Typography>

                    {isSelected && (
                      <CheckCircleIcon
                        sx={{
                          color: "green",
                          fontSize: 22,
                          ml: 1,
                        }}
                      />
                    )}
                  </Box>
                );
              })}
            </Box>

          </Box>

          {/* Particulars of Applicant */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
              3. Particulars of Applicant
            </Typography>

            <Typography sx={{ mb: 1 }}>
              Name of Candidate in Capital Letters:
            </Typography>
            {renderCharacterBoxes(applicationData.name || "", 25)}

            <Typography sx={{ mb: 1, mt: 3 }}>
              Father&apos;s Name in Capital Letters
            </Typography>
            {renderCharacterBoxes(applicationData.father_name || "", 25)}

            <Typography sx={{ mb: 1, mt: 3 }}>
              Guardian&apos;s Name in Capital Letters
            </Typography>
            {renderCharacterBoxes(applicationData.father_name || "", 25)}


            {/* DOB and Age */}
            <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
              <Box sx={{ flex: 1 }}>
                <Typography sx={{ mb: 1, fontWeight: "bold" }}>
                  Date of Birth:
                </Typography>
                <Box sx={{ display: "flex", gap: 1 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Day"
                    value={dobParts.day || ""}
                    disabled
                  />
                  <TextField
                    fullWidth
                    size="small"
                    label="Month"
                    value={dobParts.month || ""}
                    disabled
                  />
                  <TextField
                    fullWidth
                    size="small"
                    label="Year"
                    value={dobParts.year || ""}
                    disabled
                  />
                </Box>
              </Box>

              <Box sx={{ flex: 1 }}>
                <Typography sx={{ mb: 1, fontWeight: "bold" }}>
                  Age:
                </Typography>
                <Box sx={{ display: "flex", gap: 1 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Day"
                    value={exactAgeParts !== null ? String(exactAgeParts.days) : ""}
                    disabled
                  />
                  <TextField
                    fullWidth
                    size="small"
                    label="Month"
                    value={exactAgeParts !== null ? String(exactAgeParts.months) : ""}
                    disabled
                  />
                  <TextField
                    fullWidth
                    size="small"
                    label="Year"
                    value={exactAgeParts !== null ? String(exactAgeParts.years) : ""}
                    disabled
                  />
                </Box>
              </Box>
            </Box>

            {/* Domicile Details */}
            <Box sx={{ mt: 3 }}>
              <Typography sx={{ mb: 1, fontWeight: "bold" }}>
                Domicile & District Details
              </Typography>
              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 2 }}>
                <TextField
                  label="District Province"
                  value={applicationData.district_province || applicationData.province || "N/A"}
                  disabled
                  size="small"
                  sx={{ minWidth: 200 }}
                />
                <TextField
                  label="Domicile District"
                  value={applicationData.domicile_district || applicationData.domicile || "N/A"}
                  disabled
                  size="small"
                  sx={{ minWidth: 200 }}
                />
                <TextField
                  label="District City"
                  value={applicationData.district_city || "N/A"}
                  disabled
                  size="small"
                  sx={{ minWidth: 200 }}
                />
                <TextField
                  label="Place of Birth"
                  value={applicationData.city_of_birth || "N/A"}
                  disabled
                  size="small"
                  sx={{ minWidth: 200 }}
                />
              </Box>
            </Box>

            {/* Domicile */}
            <Box sx={{ mt: 3 }}>
              <Typography sx={{ mb: 1, fontWeight: "bold" }}>
                Selected Domicile
              </Typography>
              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                {[
                  "Punjab",
                  "Sindh",
                  "KPK",
                  "Balochistan",
                  "Gilgit Baltistan",
                  "FATA",
                  "AJ & K",
                ].map((dom) => (
                  <FormControlLabel
                    key={dom}
                    control={
                      <Checkbox
                        checked={applicationData.province == dom}
                        disabled
                      />
                    }
                    label={dom}
                  />
                ))}
              </Box>
            </Box>

            <Box>
              {applicationReferences?.domicile_documents?.length > 0 && (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    width: "100%",
                    marginLeft: "20px",
                    padding: "30px",
                  }}
                >
                  {/* Section Header */}
                  <h5
                    style={{
                      marginBottom: "20px",
                      fontWeight: "600",
                      color: "#333",
                    }}
                  >
                    Domicile Documents
                  </h5>

                  {/* Grid */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                      gap: "20px",
                    }}
                  >
                    {applicationReferences?.domicile_documents?.map((doc, index) => {
                      const isImage = /\.(jpeg|jpg|png|gif)$/i.test(doc.file);

                      // Function to force download
                      const handleDownload = async () => {
                        try {
                          const response = await fetch(doc.file, { mode: "cors" });
                          if (!response.ok) throw new Error("Network response was not ok");

                          const blob = await response.blob();
                          const url = window.URL.createObjectURL(blob);

                          const link = document.createElement("a");
                          link.href = url;
                          const formId = applicationData?.id || id || "unknown";
                          const docBaseName = doc.name || "document";
                          const trackedFileName = docBaseName.startsWith(`form_${formId}`)
                            ? docBaseName
                            : `form_${formId}_${docBaseName}`;
                          link.download = trackedFileName;
                          document.body.appendChild(link);
                          link.click();
                          document.body.removeChild(link);

                          window.URL.revokeObjectURL(url); // clean up
                        } catch (err) {
                          console.error("Download failed:", err);
                          alert(
                            "Download failed. The server may block cross-origin requests or your browser may restrict downloads from this URL."
                          );
                        }
                      };

                      return (
                        <div
                          key={index}
                          style={{
                            borderRadius: "12px",
                            padding: "12px",
                            background: "#fff",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
                            transition: "all 0.2s ease",
                            cursor: "pointer",
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.transform = "translateY(-4px)")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.transform = "translateY(0)")
                          }
                        >
                          {/* Preview */}
                          <div style={{ marginBottom: "12px" }}>
                            {isImage ? (
                              <img
                                src={doc.file}
                                alt={doc.name}
                                style={{
                                  width: "100%",
                                  height: "140px",
                                  objectFit: "cover",
                                  borderRadius: "8px",
                                }}
                              />
                            ) : (
                              <div
                                style={{
                                  height: "140px",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  background: "#f1f3f5",
                                  borderRadius: "8px",
                                  fontSize: "42px",
                                }}
                              >
                                📄
                              </div>
                            )}
                          </div>

                          {/* File Name */}
                          <p
                            title={doc.name}
                            style={{
                              fontSize: "13px",
                              fontWeight: "500",
                              color: "#444",
                              marginBottom: "10px",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {doc.name}
                          </p>

                          {/* Actions: View + Download */}
                          <div style={{ display: "flex", gap: "10px", alignItems:`center` }}>
                            <a
                              href={doc.file}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                fontSize: "12px",
                                color: "#1976d2",
                                fontWeight: "500",
                                textDecoration: "none",
                              }}
                            >
                              🔍 View
                            </a>

                            <button
                              onClick={handleDownload}
                              style={{
                                fontSize: "12px",
                                color: "#1976d2",
                                border: "none",
                                padding: "4px 8px",
                                borderRadius: "4px",
                                cursor: "pointer",
                              }}
                            >
                              ⬇️ Download
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </Box>
            {/* Religion, Nationality, Blood Group */}
            <Box sx={{ display: "flex", gap: 3, mt: 2 }}>
              <TextField
                fullWidth
                label="Religion"
                value={applicationData.religion || ""}
                disabled
              />
              <TextField
                fullWidth
                label="Nationality"
                value={applicationData.nationality || ""}
                disabled
              />
              <TextField
                fullWidth
                label="Blood Group"
                value={applicationData.blood_group || applicationData.bloodGroup || ""}
                disabled
              />
            </Box>
          </Box>

          <Divider sx={{ width: "100%", my: 2 }} />

          {/* Documents / CNIC */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" sx={{ textAlign: "center", mb: 2, fontWeight: "bold" }}>
              CNIC Documents
            </Typography>

            {/* CNIC Documents - Only show if at least one CNIC image is available */}
            {(applicationData.applicant_cnic_front || applicationData.applicant_cnic_back ||
              applicationData.father_cnic_front || applicationData.father_cnic_back) && (
                <Box sx={{ display: "flex", gap: 4, justifyContent: "center", mb: 2 }}>
                  {/* Applicant CNIC - Only show if at least one CNIC image is available */}
                  {(applicationData.applicant_cnic_front || applicationData.applicant_cnic_back) && (
                    <Box sx={{ textAlign: "center" }}>
                      <Typography>Applicant CNIC</Typography>
                      {applicationData.applicant_cnic_front && (
                        <Box
                          sx={{
                            width: 265,
                            height: 120,
                            borderRadius: 2,
                            overflow: "hidden",
                            boxShadow: 2,
                            backgroundColor: "#f3f3f3",
                            cursor: "pointer",
                            mt: 1,
                          }}
                          onClick={() =>
                            handleOpen(applicationData.applicant_cnic_front)
                          }
                        >
                          <img
                            src={applicationData.applicant_cnic_front}
                            alt="CNIC Front"
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                          />
                        </Box>
                      )}
                      {applicationData.applicant_cnic_back && (
                        <Box
                          sx={{
                            width: 265,
                            height: 120,
                            borderRadius: 2,
                            overflow: "hidden",
                            boxShadow: 2,
                            backgroundColor: "#f3f3f3",
                            cursor: "pointer",
                            mt: 1,
                          }}
                          onClick={() => handleOpen(applicationData.applicant_cnic_back)}
                        >
                          <img
                            src={applicationData.applicant_cnic_back}
                            alt="CNIC Back"
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                          />
                        </Box>
                      )}
                    </Box>
                  )}

                  {/* Father CNIC - Only show if at least one CNIC image is available */}
                  {(applicationData.father_cnic_front || applicationData.father_cnic_back) && (
                    <Box sx={{ textAlign: "center" }}>
                      <Typography>Father CNIC</Typography>
                      {applicationData.father_cnic_front && (
                        <Box
                          sx={{
                            width: 265,
                            height: 120,
                            borderRadius: 2,
                            overflow: "hidden",
                            boxShadow: 2,
                            backgroundColor: "#f3f3f3",
                            cursor: "pointer",
                            mt: 1,
                          }}
                          onClick={() => handleOpen(applicationData.father_cnic_front)}
                        >
                          <img
                            src={applicationData.father_cnic_front}
                            alt="Father CNIC Front"
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                          />
                        </Box>
                      )}
                      {applicationData.father_cnic_back && (
                        <Box
                          sx={{
                            width: 265,
                            height: 120,
                            borderRadius: 2,
                            overflow: "hidden",
                            boxShadow: 2,
                            backgroundColor: "#f3f3f3",
                            cursor: "pointer",
                            mt: 1,
                          }}
                          onClick={() => handleOpen(applicationData.father_cnic_back)}
                        >
                          <img
                            src={applicationData.father_cnic_back}
                            alt="Father CNIC Back"
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                          />
                        </Box>
                      )}
                    </Box>
                  )}
                </Box>
              )}

            <Dialog open={open} onClose={handleClose} maxWidth="md">
              <DialogTitle>
                <IconButton
                  edge="end"
                  color="inherit"
                  onClick={handleClose}
                  aria-label="close"
                  sx={{ position: "absolute", top: 8, color: "gray" }}
                >
                  <CloseIcon />
                </IconButton>
              </DialogTitle>
              <DialogContent>
                <img
                  src={currentImage}
                  alt="Expanded view"
                  style={{ width: "100%", height: "auto", borderRadius: 8 }}
                />
              </DialogContent>
            </Dialog>
          </Box>

          <Divider sx={{ width: "100%", my: 2 }} />

          {/* Emergency Contact */}
          <Box sx={{ mb: 2 }}>
            <Typography variant="h6" sx={{ textAlign: "center", mb: 2, fontWeight: "bold" }}>
              Emergency Contact
            </Typography>

            {/* <TwoColumnField
              label="Name"
              value={applicationData.emergency_contact_name || ""}
              placeholder="Emergency contact name"
            /> */}
            <TwoColumnField
              label="Landline Number"
              value={applicationData.emergency_contact_no || applicationData.emergency_contact_phone || ""}
              placeholder="Emergency contact phone"
            />
            {/* <TwoColumnField
              label="Address"
              value={applicationData.emergency_contact_address || ""}
              placeholder="Emergency contact address"
            /> */}
          </Box>

          <Divider sx={{ width: "100%", my: 2 }} />

          {/* Academics */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" sx={{ textAlign: "center", mb: 2, fontWeight: "bold" }}>
              Academics
            </Typography>

            {academics && academics.length > 0 ? (
              academics.map((academic, idx) => (
                <Box key={idx} sx={{ mb: 3 }}>
                  <Typography sx={{ fontWeight: "bold", mb: 1 }}>{academic.degree || "Academic"}</Typography>

                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <TextField
                        label="Degree"
                        fullWidth
                        size="small"
                        value={academic.degree || ""}
                        disabled
                        sx={{ mb: 1 }}
                      />
                      <TextField
                        label="Board"
                        fullWidth
                        size="small"
                        value={academic.board || ""}
                        disabled
                        sx={{ mb: 1 }}
                      />
                      <TextField
                        label="Year"
                        fullWidth
                        size="small"
                        value={academic.year || ""}
                        disabled
                        sx={{ mb: 1 }}
                      />
                      <TextField
                        label="Roll No"
                        fullWidth
                        size="small"
                        value={academic.roll_no || ""}
                        disabled
                        sx={{ mb: 1 }}
                      />
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <TextField
                        label="Marks Obtained"
                        fullWidth
                        size="small"
                        value={academic.obtain_marks || ""}
                        disabled
                        sx={{ mb: 1 }}
                      />
                      <TextField
                        label="Total Marks"
                        fullWidth
                        size="small"
                        value={academic.total_marks || ""}
                        disabled
                        sx={{ mb: 1 }}
                      />
                      <TextField
                        label="Grade / Division"
                        fullWidth
                        size="small"
                        value={academic.division || academic.grade || ""}
                        disabled
                        sx={{ mb: 1 }}
                      />
                      <TextField
                        label="Percentage"
                        fullWidth
                        size="small"
                        value={academic.percentage ? `${Number(academic.percentage).toFixed(2)}%` : ""}
                        disabled
                        sx={{ mb: 1 }}
                      />
                    </Grid>
                  </Grid>

                  {/* Result preview */}
                  <Typography sx={{ fontWeight: "bold", mb: 1 }}>Academic Result</Typography>
                  {academic.result && (
                    <Box mt={2} sx={{ textAlign: "center" }}>
                      {academic.result.endsWith(".pdf") ? (
                        <iframe
                          src={academic.result}
                          width="100%"
                          height="300px"
                          style={{ border: "1px solid darkgray" }}
                          title={`result-${idx}`}
                        />
                      ) : (
                        <img
                          src={academic.result}
                          alt="Result"
                          style={{
                            maxWidth: "60%",
                            height: "auto",
                            border: "1px solid darkgray",
                            borderRadius: 12,
                            objectFit: "contain",
                            cursor: "pointer",
                          }}
                          onClick={() => handleImageClick(academic.result)}
                        />
                      )}
                    </Box>
                  )}
                </Box>
              ))
            ) : (
              <Typography align="center">No academic records found</Typography>
            )}

            <Dialog
              open={dialogOpen}
              onClose={handleClose2}
              maxWidth="md"
              fullWidth
            >
              <DialogTitle>
                <IconButton
                  edge="end"
                  color="inherit"
                  onClick={handleClose2}
                  aria-label="close"
                  sx={{ position: "absolute", top: 8, color: "gray" }}
                >
                  <CloseIcon />
                </IconButton>
              </DialogTitle>
              <DialogContent>
                <img
                  src={selectedImage}
                  alt="Enlarged Result"
                  style={{ width: "100%", height: "auto", borderRadius: 12 }}
                />
              </DialogContent>
            </Dialog>
          </Box>

          <Divider sx={{ width: "100%", my: 2 }} />

          {/* Test Selections */}
          {tests && tests.length > 0 && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" sx={{ textAlign: "center", mb: 2, fontWeight: "bold" }}>
                Test Selections
              </Typography>
              {tests.map((test, idx) => (
                <Box key={idx} sx={{ mb: 2 }}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <TextField
                        label="Test Type"
                        fullWidth
                        size="small"
                        value={test.type || ""}
                        disabled
                        sx={{ mb: 1 }}
                      />
                      <TextField
                        label="Roll No"
                        fullWidth
                        size="small"
                        value={test.roll_no || ""}
                        disabled
                        sx={{ mb: 1 }}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        label="Obtained Marks"
                        fullWidth
                        size="small"
                        value={test.obtain_marks || ""}
                        disabled
                        sx={{ mb: 1 }}
                      />
                      <TextField
                        label="Total Marks"
                        fullWidth
                        size="small"
                        value={test.total_marks || ""}
                        disabled
                        sx={{ mb: 1 }}
                      />
                      <TextField
                        label="Test Date"
                        fullWidth
                        size="small"
                        value={test.test_date || ""}
                        disabled
                        sx={{ mb: 1 }}
                      />
                    </Grid>
                  </Grid>
                </Box>
              ))}
            </Box>
          )}

          {/* <Divider sx={{ width: "100%", my: 2 }} /> */}

          {/* Applied Programs */}
          {/* <Box sx={{ mb: 3 }}>
            <Typography variant="h6" sx={{ textAlign: "center", mb: 2, fontWeight: "bold" }}>
              Applied Programs
            </Typography>

            {programData && programData.length > 0 ? (
              <Box>
                {programData
                  .reduce((acc, program) => {
                    const existing = acc.find((p) => p.program_name === program.program_name);
                    if (existing) {
                      existing.quotas.push({
                        quota_name: program.quota_name,
                        program_group: program.program_group,
                      });
                    } else {
                      acc.push({
                        program_name: program.program_name,
                        quotas: [{ quota_name: program.quota_name, program_group: program.program_group }],
                      });
                    }
                    return acc;
                  }, [])
                  .map((program, idx) => (
                    <Box key={idx} sx={{ mb: 1 }}>
                      <Typography sx={{ fontWeight: "bold" }}>
                        {idx + 1}. {program.program_name}{" "}
                        {program.quotas.map((q, i) => (<span key={i}>({q.quota_name})</span>))}
                      </Typography>
                    </Box>
                  ))}
              </Box>
            ) : (
              <Typography align="center">No program choices available</Typography>
            )}
          </Box> */}

          {/* Research proposal / publications / vouchers etc. - kept similar to your existing view but styled */}
          {(applicationData.application_type === "PH.D" || applicationData.application_type === "Phd-5") && (
            <>
              <Divider sx={{ width: "100%", my: 2 }} />
              <Box sx={{ mb: 2 }}>
                <Typography variant="h6" sx={{ textAlign: "center", mb: 2, fontWeight: "bold" }}>
                  Research Proposal Details
                </Typography>
                <TwoColumnField label="Supervisor" value={applicationData.instructor_name || ""} />
                <TwoColumnField label="Research Proposal Title" value={applicationData.proposal_title || ""} />
                {applicationData.proposal_attachment && (
                  <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
                    <Box
                      sx={{
                        width: 265,
                        height: 120,
                        borderRadius: 2,
                        overflow: "hidden",
                        boxShadow: 2,
                        backgroundColor: "#f3f3f3",
                        cursor: "pointer",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <a href={applicationData.proposal_attachment} target="_blank" rel="noreferrer" style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>
                        <Typography sx={{ fontWeight: "bold" }}>Open Proposal Attachment</Typography>
                      </a>
                    </Box>
                  </Box>
                )}
              </Box>
            </>
          )}

          {(applicationData.application_type === "PH.D" || applicationData.application_type === "Phd-5") && publications && publications.length > 0 && (
            <>
              <Divider sx={{ width: "100%", my: 2 }} />
              <Box sx={{ mb: 2 }}>
                <Typography variant="h6" sx={{ textAlign: "center", mb: 2, fontWeight: "bold" }}>
                  Research Publications
                </Typography>
                {publications.map((pub, i) => (
                  <Box key={i} sx={{ mb: 2 }}>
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
            </>
          )}

          <Divider sx={{ width: "100%", my: 2 }} />

          {/* Voucher Information */}
          {vouchers && vouchers.length > 0 && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" sx={{ textAlign: "center", mb: 2, fontWeight: "bold" }}>
                Voucher Information
              </Typography>
              {vouchers.map((voucher, idx) => (
                <Box key={idx} sx={{ mb: 2 }}>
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
        </Paper>
      </Container>
    </DashboardLayout>
  );
};

export default ViewApplicationV2;
