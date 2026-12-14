import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Card,
  CardContent,
  Grid,
  Typography,
  Avatar,
  TextField,
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Divider,
  Button,
} from "@mui/material";
import PageLayout from "examples/LayoutContainers/PageLayout";
import CloseIcon from "@mui/icons-material/Close";
import "./voucher.css";

const ModifiedApplications = () => {
  const { id } = useParams();
  const BASE_URL = process.env.REACT_APP_BASE_URL;
  const token = sessionStorage.getItem("token");
  const [applicationData, setApplicationData] = useState(null);
  const [academics, setAcademics] = useState([]);
  const [programData, setProgramData] = useState([]);
  const [open, setOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `${BASE_URL}/submit_application/get_application/${id}`,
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
        setProgramData(data.program_data || []);
      } catch (error) {
        console.error("Error fetching application data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchData();
    }
  }, [token, id]);

  if (!applicationData) {
    return <Typography>Loading...</Typography>;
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

  const handleChange = (e, index) => {
    const { name, value } = e.target;
    setAcademics((prevAcademics) => {
      const updatedAcademics = [...prevAcademics];
      const fieldName = name.split("-")[0]; // Get the field name without the index
      updatedAcademics[index] = {
        ...updatedAcademics[index],
        [fieldName]: value, // Update the specific field
      };
      return updatedAcademics;
    });
  };

  const handleSave = () => {
    console.log("Data to be saved:", applicationData);
    alert("Data saved successfully (this is a placeholder).");
  };

  const handleFileChange = (event, index) => {
    const file = event.target.files[0];

    if (file) {
      // Get the file's name and type
      const fileName = file.name; // Original filename
      const fileType = file.type; // MIME type

      // Check if it's a PDF by its MIME type or filename
      const isPdf = fileType === "application/pdf" || fileName.endsWith(".pdf");

      // Update the state based on the file type
      setAcademics((prevAcademics) => {
        const updatedAcademics = [...prevAcademics];

        // Replace the existing result with the new file URL
        updatedAcademics[index].result = URL.createObjectURL(file); // Store the file as a URL
        updatedAcademics[index].resultType = isPdf ? "pdf" : "image"; // Determine type

        return updatedAcademics;
      });
    }
  };

  return (
    <PageLayout>
      <Box padding={3} display="flex" justifyContent="center">
        <Card>
          <CardContent>
            <Grid container spacing={4}>
              {/* ACADEMICS Info */}
              <Grid item xs={12}>
                <Typography className="title-text" align="center">
                  Academics
                </Typography>
                {academics.map((academic, index) => (
                  <Box key={index} marginBottom={2}>
                    <Grid container spacing={2}>
                      {[
                        {
                          label: "Degree",
                          value: academic.degree,
                          name: `degree-${index}`,
                        },
                        {
                          label: "Board",
                          value: academic.board,
                          name: `board-${index}`,
                        },
                        {
                          label: "Roll No",
                          value: academic.roll_no,
                          name: `roll_no-${index}`,
                        },
                        {
                          label: "Marks",
                          value: academic.obtain_marks || "",
                          name: `obtain_marks-${index}`,
                        },
                        {
                          label: "Total Marks",
                          value: academic.total_marks || "",
                          name: `total_marks-${index}`,
                        },
                        {
                          label: "Division",
                          value: academic.division,
                          name: `division-${index}`,
                        },
                        {
                          label: "Exam Pass in",
                          value: academic.exam_pass_in,
                          name: `exam_pass_in-${index}`,
                        },
                        {
                          label: "Grade",
                          value: academic.grade,
                          name: `grade-${index}`,
                        },
                        {
                          label: "Position",
                          value: academic.position,
                          name: `position-${index}`,
                        },
                        {
                          label: "Percentage",
                          value: academic.percentage || "",
                          name: `percentage-${index}`,
                        },
                        {
                          label: "Elective Subject 1",
                          value: academic.elective_subject_one || "",
                          name: `elective_subject_one-${index}`,
                        },
                        {
                          label: "Subject 1 Obtained Marks",
                          value:
                            academic.elective_subject_one_obtain_marks || "",
                          name: `elective_subject_one_obtain_marks-${index}`,
                        },
                        {
                          label: "Subject 1 Total Marks",
                          value:
                            academic.elective_subject_one_total_marks || "",
                          name: `elective_subject_one_total_marks-${index}`,
                        },
                        {
                          label: "Elective Subject 2",
                          value: academic.elective_subject_two || "",
                          name: `elective_subject_two-${index}`,
                        },
                        {
                          label: "Subject 2 Obtained Marks",
                          value:
                            academic.elective_subject_two_obtain_marks || "",
                          name: `elective_subject_two_obtain_marks-${index}`,
                        },
                        {
                          label: "Subject 2 Total Marks",
                          value:
                            academic.elective_subject_two_total_marks || "",
                          name: `elective_subject_two_total_marks-${index}`,
                        },
                        {
                          label: "Elective Subject 3",
                          value: academic.elective_subject_three || "",
                          name: `elective_subject_three-${index}`,
                        },
                        {
                          label: "Subject 3 Obtained Marks",
                          value:
                            academic.elective_subject_three_obtain_marks || "",
                          name: `elective_subject_three_obtain_marks-${index}`,
                        },
                        {
                          label: "Subject 3 Total Marks",
                          value:
                            academic.elective_subject_three_total_marks || "",
                          name: `elective_subject_three_total_marks-${index}`,
                        },
                      ].map((field, fieldIndex) => (
                        <Grid
                          item
                          xs={6} // Adjust to fit two fields in a single row
                          key={field.name}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              // marginBottom: 1,
                            }}
                          >
                            <Typography
                              variant="body1"
                              sx={{
                                fontWeight: "bold",
                                width: 220,
                                marginRight: 2,
                              }}
                            >
                              {field.label}:
                            </Typography>
                            <TextField
                              variant="outlined"
                              maxWidth
                              name={field.name}
                              value={field.value}
                              onChange={(e) => handleChange(e, index)}
                              sx={{ flex: 1, 
                                maxWidth: 400 
                              }}
                            />
                          </Box>
                        </Grid>
                      ))}{" "}
                    </Grid>

                    {/* Display the result (PDF/Image) */}
                    {academic.result && (
                      <Box
                        sx={{
                          my: 3,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                        }}
                      >
                        {academic.result ? (
                          <iframe
                            src={academic.result}
                            width="70%"
                            height="400px"
                            style={{
                              border: "none",
                              maxHeight: "400px",
                              objectFit: "contain",
                              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
                              borderRadius: "12px",
                            }}
                            title="Result PDF"
                          ></iframe>
                        ) : (
                          <img
                            src={academic.result}
                            alt="Result"
                            width="100%"
                            style={{
                              height: "auto",
                              maxHeight: "400px",
                              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)", // Apply shadow
                              borderRadius: "12px",
                              objectFit: "contain", // Ensure image doesn't distort
                              transition:
                                "transform 0.3s ease, box-shadow 0.3s ease",
                              cursor: "pointer",
                            }}
                            onClick={() => handleImageClick(academic.result)} // Optional for image zoom or preview
                          />
                        )}

                        {/* File upload to replace the document */}
                        <Box
                          mt={2}
                          sx={{
                            width: "100%",
                            display: "flex",
                            justifyContent: "center",
                          }}
                        >
                          <Typography
                            variant="body2"
                            component="label"
                            marginRight={2}
                            marginTop={3}
                            textAlign="center"
                          >
                            Upload a new file if this document requires an
                            update
                          </Typography>

                          <TextField
                            type="file"
                            inputProps={{ accept: ".pdf, image/*" }} // Allow PDF and image files
                            onChange={(e) => handleFileChange(e, index)}
                            variant="outlined"
                            sx={{ marginTop: 2 }}
                          />
                        </Box>
                      </Box>
                    )}
                  </Box>
                ))}
              </Grid>

              <Divider className="custom-style" />

              {/* Save Button */}
              <Grid
                item
                xs={12}
                container
                justifyContent="center"
                marginTop={2}
              >
                <Button
                  variant="contained"
                  color="primary"
                  className="print-button"
                  onClick={handleSave}
                >
                  Save Changes
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Box>
    </PageLayout>
  );
};

export default ModifiedApplications;