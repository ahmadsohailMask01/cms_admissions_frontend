import React, { useState, useRef, useEffect } from "react";
import { Container, Menu, Icon, Card, Grid } from "semantic-ui-react";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  Avatar,
  Typography,
  DialogActions,
  TextField,
  IconButton,
  Select,
  MenuItem,
  Divider,
  Box,
  Paper,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import InputAdornment from "@mui/material/InputAdornment";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

import OutlinedInput from "@mui/material/OutlinedInput";
import EditIcon from "@mui/icons-material/Edit";
import PageLayout from "examples/LayoutContainers/PageLayout";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import Cropper from "react-cropper";
import "cropperjs/dist/cropper.css"; // Import the Cropper's styles
import Navbar from "./Components/Navbar";
import "../student_dashboard/student_dashboard.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ApplicationBar from "examples/Navbars/ApplicationBar";
import CircularProgress from "@mui/material/CircularProgress";

const StudentDashboardV3 = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isTablet = useMediaQuery(theme.breakpoints.down('lg'));
  
  const user = JSON.parse(sessionStorage.getItem("user"));
  const token = sessionStorage.getItem("token");
  const BASE_URL = process.env.REACT_APP_BASE_URL;
  const [applications, setApplications] = useState([]);
  const [startApplicationModal, setStartApplicationModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [campuses, setCampuses] = useState([]);
  const [campus, setCampus] = useState("1");
  const [isResume, setIsResume] = useState(false);
  const { organization_id } = useParams();
  const [profile, setProfile] = useState({});
  const [openProfileDialog, setOpenProfileDialog] = useState(false);
  const [openEditProfileDialog, setOpenEditProfileDialog] = useState(false);
  const [openChangePasswordDialog, setOpenChangePasswordDialog] =
    useState(false);
  const [editProfile, setEditProfile] = useState({
    first_name: "",
    last_name: "",
    phone: "",
  });
  const [passwords, setPasswords] = useState({
    current_password: "",
    new_password: "",
  });
  const [profileImage, setProfileImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null); // Preview for the uploaded image
  const [croppedImage, setCroppedImage] = useState(null); // Cropped image after the user confirms crop
  const [openCropModal, setOpenCropModal] = useState(false); // State to open the crop modal

  const fileInputRef = useRef(null); // Create a ref for the hidden file input
  const cropperRef = useRef(null); // Ref for the cropper component
  const [selectedDegree, setSelectedDegree] = useState("bs");
  const [degreeOptions, setDegreeOptions] = useState([]);
  const [selectedPostIntermediateDegree, setSelectedPostIntermediateDegree] =
    useState("");

  // New state for campaigns
  const [campaigns, setCampaigns] = useState([]);
  const [selectedCampaign, setSelectedCampaign] = useState(null);

  const getCampuses = async () => {
    const requestOptions = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    await fetch(`${BASE_URL}/campus/get_campuses`, requestOptions)
      .then((response) => response.json())
      .then((data) => {
        setCampuses(data.campuses);
      })
      .catch((error) => console.log(error));
  };

  // New function to get active campaigns
  const getActiveCampaigns = async () => {
    const requestOptions = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    await fetch(
      `${BASE_URL}/campaign/get_active_and_admission_open_campaigns`,
      requestOptions
    )
      .then((response) => response.json())
      .then((data) => {
        console.log('Active Campaigns: ', data)
        setCampaigns(data.campaigns || []);
      })
      
      .catch((error) => console.log(error));
  };

  const fetchProfile = async () => {
    const response = await fetch(`${BASE_URL}/auth/get_user_info`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.ok) {
      const data = await response.json();
      setProfile(data.user);
      setEditProfile({
        first_name: data.user.first_name,
        last_name: data.user.last_name,
        phone: data.user.phone,
      });
      setImagePreview(data.user.profile_image_url); // Set existing image as preview
    }
  };

  const handleOpenProfileDialog = () => {
    setOpenProfileDialog(true);
    fetchProfile();
  };

  const handleCloseStartApplicationModal = () => {
    setStartApplicationModal(false);
    setSelectedDegree("");
    setSelectedPostIntermediateDegree("");
    setSelectedCampaign(null);
  };

  const handleOpenStartApplicationModal = (campaign) => {
    setSelectedCampaign(campaign);
    // setStartApplicationModal(true);
    handleStartApplication(campaign);
  };

  const handleCloseProfileDialog = () => {
    setOpenProfileDialog(false);
  };

  const handleOpenEditProfileDialog = () => {
    setOpenEditProfileDialog(true);
    fetchProfile(); // Preload data for editing
  };

  const handleCloseEditProfileDialog = () => {
    setOpenEditProfileDialog(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditProfile((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  // Handle image upload
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(file);
      setImagePreview(URL.createObjectURL(file)); // Create a preview URL
      setOpenCropModal(true); // Open the crop modal when image is selected
    }
  };

  // Trigger the hidden file input click when pencil icon is clicked
  const handlePencilClick = () => {
    fileInputRef.current.click(); // Trigger file input click
  };

  // Handle cropping image
  const handleCrop = () => {
    const cropper = cropperRef.current?.cropper;
    if (cropper) {
      const canvas = cropper.getCroppedCanvas(); // Get the cropped image as a canvas
      canvas.toBlob((blob) => {
        const croppedFile = new File([blob], "cropped_image.png", {
          type: "image/png",
        });
        const croppedbase64 = canvas.toDataURL();
        setProfileImage(croppedbase64); // Update the profile image with cropped file
        setImagePreview(canvas.toDataURL()); // Set the cropped image as the preview
        setOpenCropModal(false); // Close the crop modal
      });
    }
  };

  const handleDegreeChange = (event) => {
    const degree = event.target.value;
    setSelectedDegree(degree);
    setSelectedPostIntermediateDegree(""); // Reset intermediate degree

    if (degree === "mphil" || degree === "phd") {
      setDegreeOptions([
        "BS/B.Sc (Hons)(4 Years)",
        "BA/B.Sc or Equivalent & M.A/M.Sc",
      ]);
      setIsNextButtonDisabled(true); // Disable until intermediate degree is selected
    } else {
      setDegreeOptions([]); // Clear options for Degree1 and Degree2
      setIsNextButtonDisabled(false); // Enable for Degree1 and Degree2
    }
  };

  const handlePostIntermediateDegreeChange = (event) => {
    const value = event.target.value;
    setSelectedPostIntermediateDegree(value);
    // Enable "Next" button once an intermediate degree is selected
    setIsNextButtonDisabled(!value); // Disable if no value is selected
  };

  const handleStartApplication = async (selectedCampaign) => {
    setIsLoading(true);
    let type;
    if (selectedDegree === "bs") {
      type = "Undergraduate";
    } else if (
      selectedDegree === "mphil" &&
      selectedPostIntermediateDegree === "BS/B.Sc (Hons)(4 Years)"
    ) {
      type = "Postgraduate";
    } else if (
      selectedDegree === "phd" &&
      selectedPostIntermediateDegree === "BS/B.Sc (Hons)(4 Years)"
    ) {
      type = "PH.D";
    } else if (selectedDegree === "bs5") {
      type = "Undergraduate-5";
    } else if (
      selectedDegree === "mphil" &&
      selectedPostIntermediateDegree === "BA/B.Sc or Equivalent & M.A/M.Sc"
    ) {
      type = "Postgraduate-5";
    } else if (
      selectedDegree === "phd" &&
      selectedPostIntermediateDegree === "BA/B.Sc or Equivalent & M.A/M.Sc"
    ) {
      type = "Phd-5";
    }

    let data = {
      application_type: type,
      campus_id: campus,
      campaign_id: selectedCampaign?.id, // Include campaign ID in payload
    };

    const response = await fetch(
      `${BASE_URL}/application/create_application_v3`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      }
    );

    if (response.ok) {
      const data = await response.json();
      navigate(`/pcsir-application-form?a=${data.application_id}&type=${type}`);
      // navigate(`/pcsir-application-form?a=${data.application_id}&type=IIEE/PSTC`);
      setIsLoading(false);
      setStartApplicationModal(false);
    } else {
      const error = await response.json();
      setIsLoading(false);
      toast.error(error.error);
    }
  };

  // Set an initial state to track if the Next button is enabled or disabled
  const [isNextButtonDisabled, setIsNextButtonDisabled] = useState(
    selectedDegree === "bs" ? false : true
  );

  const handleSubmitEditProfile = async () => {
    let data = {
      first_name: editProfile.first_name,
      last_name: editProfile.last_name,
      phone: editProfile.phone,
      image: profileImage,
    };
    const response = await fetch(`${BASE_URL}/auth/update_user_info`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      console.log("Profile updated successfully");
      const data = await response.json();
      setProfile(data.user); // Update profile state
      setOpenEditProfileDialog(false);
    } else {
      console.error("Failed to update profile");
    }
  };
  // New function to handle password change
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswords((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmitPasswordChange = async () => {
    let data = {
      current_password: passwords.current_password,
      new_password: passwords.new_password,
    };
    const response = await fetch(`${BASE_URL}/auth/change_password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      console.log("Password changed successfully");
      setOpenChangePasswordDialog(false);
    } else {
      console.error("Failed to change password");
    }
  };
  const getApplications = async () => {
    const requestOptions = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    await fetch(`${BASE_URL}/application/get_applications_v2`, requestOptions)
      .then((response) => response.json())
      .then((data) => {
        setApplications(data.applications);
        if (data.applications.length > 0) {
          if (
            data.applications[0].is_completed == 0 &&
            data.applications[0].cannot_edit == false
          ) {
            setIsResume(true);
          }
        }
      })
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    getApplications();
    getCampuses();
    getActiveCampaigns(); // Fetch active campaigns
  }, []);

  useEffect(() => {
    if (!token) {
      navigate("/");
    }
  }, [token, navigate]);

  return (
    <PageLayout>
      <Navbar />
      <ToastContainer />
      <Container style={{ 
        marginTop: isMobile ? "1em" : "2em",
        padding: isMobile ? "0 1em" : "0 2em"
      }}>
        <ApplicationBar title="Welcome to PCSIR Admission Portal" />
        <Divider style={{ marginBottom: "2em", backgroundColor: "#28166F" }} />

        {/* Responsive Cards Grid */}
        <Grid stackable columns={isMobile ? 1 : isTablet ? 2 : 4}>
          {isResume && (
            <Grid.Column>
              <Card
                style={{
                  backgroundColor: "white",
                  color: "#28166F",
                  borderRadius: "10px",
                  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                  fontFamily: "Helvetica, Arial, sans-serif",
                  border: "1px solid #28166F",
                  height: isMobile ? "120px" : "100px",
                  cursor: "pointer",
                  transition: "transform 0.2s ease",
                }}
                onClick={() =>
                  navigate(
                    `/pcsir-application-form?a=${applications[0].id}&type=${applications[0].application_type}`
                  )
                  // navigate(`/pcsir-application-form?a=${applications[0].id}&type=IIEE/PSTC`)
                }
                onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-2px)"}
                onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}
              >
                <Card.Content textAlign="center" style={{ 
                  padding: isMobile ? "1.5em 1em" : "1em"
                }}>
                  <Icon name="play" size={isMobile ? "big" : "large"} style={{ color: "#28166F" }} />
                  <Card.Header
                    style={{
                      marginTop: "0.5em",
                      fontSize: isMobile ? "1em" : "0.9em",
                      color: "#28166F",
                    }}
                  >
                    Resume Application
                  </Card.Header>
                </Card.Content>
              </Card>
            </Grid.Column>
          )}
          <Grid.Column>
            <Card
              style={{
                backgroundColor: "white",
                color: "#28166F",
                borderRadius: "10px",
                boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                fontFamily: "Helvetica, Arial, sans-serif",
                border: "1px solid #28166F",
                height: isMobile ? "120px" : "100px",
                cursor: "pointer",
                transition: "transform 0.2s ease",
              }}
              onClick={() => navigate(`/student-dashboard-applications`)}
              onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-2px)"}
              onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}
            >
              <Card.Content textAlign="center" style={{ 
                padding: isMobile ? "1.5em 1em" : "1em"
              }}>
                <Icon
                  name="file alternate outline"
                  size={isMobile ? "big" : "large"}
                  style={{ color: "#28166F" }}
                />
                <Card.Header
                  style={{
                    marginTop: "0.5em",
                    fontSize: isMobile ? "1em" : "0.9em",
                    color: "#28166F",
                  }}
                >
                  My Applications
                </Card.Header>
              </Card.Content>
            </Card>
          </Grid.Column>
        </Grid>

        {/* Active Campaigns Section */}
        <Box sx={{ mt: isMobile ? 3 : 4 }}>
          <Typography
            variant={isMobile ? "h6" : "h5"}
            component="h2"
            gutterBottom
            sx={{ color: "#28166F", fontWeight: "bold" }}
          >
            Active Admission Campaigns
          </Typography>
          <Typography
            variant={isMobile ? "body1" : "h6"}
            component="h2"
            gutterBottom
            sx={{ 
              color: "#28166F", 
              fontWeight: "light",
              fontSize: isMobile ? "0.9rem" : "1.25rem"
            }}
          >
            Read the details of each admission campaign below and then click Start Application to proceed.
          </Typography>
          <Divider
            style={{ marginBottom: "1em", backgroundColor: "#28166F" }}
          />

          {campaigns.length === 0 ? (
            <Paper
              elevation={1}
              sx={{ 
                p: isMobile ? 2 : 3, 
                textAlign: "center", 
                color: "#666" 
              }}
            >
              <Typography variant={isMobile ? "body2" : "body1"}>
                No active campaigns available at the moment.
              </Typography>
            </Paper>
          ) : (
            <Grid stackable columns={1}>
              {campaigns.map((campaign) => (
                <Grid.Column key={campaign.id}>
                  <Paper
                    elevation={2}
                    sx={{
                      p: isMobile ? 2 : 3,
                      mb: 2,
                      border: "1px solid #28166F",
                      borderRadius: "8px",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: isMobile ? "column" : "row",
                        justifyContent: "space-between",
                        alignItems: isMobile ? "stretch" : "flex-start",
                        gap: isMobile ? 2 : 0,
                      }}
                    >
                      <Box sx={{ flex: 1, pr: isMobile ? 0 : 2 }}>
                        <Typography
                          variant={isMobile ? "h6" : "h5"}
                          sx={{ 
                            color: "#28166F", 
                            fontWeight: "bold", 
                            mb: 1,
                            fontSize: isMobile ? "1.1rem" : "1.5rem"
                          }}
                        >
                          {campaign.name || "Campaign"}
                        </Typography>
                        <Typography
                          variant={"h4"}
                          sx={{ 
                            color: "#28166F", 
                            fontWeight: "bold", 
                            mb: 1,
                            fontSize: isMobile ? "0.83rem" : "1.20rem"
                          }}
                        >
                          Campus: {campaign.campus_name || "Campus"}
                        </Typography>
                        <Typography
                          variant={isMobile ? "body2" : "h6"}
                          sx={{ 
                            color: "#28166F", 
                            fontWeight: "bold", 
                            mb: 1,
                            fontSize: isMobile ? "0.85rem" : "1.25rem"
                          }}
                        >
                          End Date:{" "}
                          {new Date(campaign.end_date).toLocaleString("en-PK", {
                            timeZone: "Asia/Karachi",
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </Typography>

                        {campaign.description && (
                          <Box
                            sx={{ 
                              mb: 2,
                              "& *": {
                                fontSize: isMobile ? "0.85rem !important" : "inherit"
                              }
                            }}
                            dangerouslySetInnerHTML={{
                              __html: campaign.description,
                            }}
                          />
                        )}
                      </Box>

                      <Button
                        variant="contained"
                        sx={{
                          backgroundColor: "#28166F",
                          "&:hover": {
                            backgroundColor: "#1a0e4d",
                          },
                          minWidth: isMobile ? "100%" : "140px",
                          height: "fit-content",
                          fontSize: isMobile ? "0.9rem" : "0.875rem",
                        }}
                        style={{ color: "white" }}
                        onClick={() =>
                          handleOpenStartApplicationModal(campaign)
                        }
                      >
                        Start Application
                      </Button>
                    </Box>
                  </Paper>
                </Grid.Column>
              ))}
            </Grid>
          )}
        </Box>
      </Container>

      {/* Start Application Modal */}
      <Dialog
        open={startApplicationModal}
        onClose={handleCloseStartApplicationModal}
        PaperProps={{
          className: "dialog-paper",
          style: {
            minWidth: isMobile ? "90%" : "400px",
            maxWidth: isMobile ? "95%" : "500px",
            margin: isMobile ? "1em" : "2em",
          },
        }}
        fullWidth={isMobile}
        maxWidth={isMobile ? "sm" : "md"}
      >
        <DialogTitle className="dialog-title" style={{ 
          paddingBottom: "8px",
          fontSize: isMobile ? "1.1rem" : "1.25rem"
        }}>
          Start Application
          {selectedCampaign && (
            <Typography
              variant="subtitle2"
              sx={{ 
                color: "#666", 
                mt: 0.5, 
                fontSize: isMobile ? "0.75rem" : "0.85rem",
                cursor: "pointer",
                "&:hover": {
                  color: "#28166F",
                  textDecoration: "underline"
                }
              }}
              onClick={() => handleOpenStartApplicationModal(selectedCampaign)}
            >
              Campaign: {selectedCampaign.name || "Selected Campaign"}
            </Typography>
          )}
        </DialogTitle>
        <DialogContent
          className="dialog-content2"
          style={{ 
            paddingTop: "16px", 
            paddingBottom: "16px",
            paddingLeft: isMobile ? "16px" : "24px",
            paddingRight: isMobile ? "16px" : "24px"
          }}
        >
          <Typography
            className="center-content"
            style={{ 
              marginBottom: "16px",
              fontSize: isMobile ? "0.9rem" : "1rem"
            }}
          >
            I want to Apply in:
          </Typography>
          <Select
            value={selectedDegree}
            onChange={handleDegreeChange}
            className="degree-select"
            displayEmpty
            disabled={!campus}
            fullWidth
            style={{ marginBottom: "16px" }}
            input={
              <OutlinedInput
                endAdornment={
                  <InputAdornment position="end">
                    <ArrowDropDownIcon />
                  </InputAdornment>
                }
                style={{
                  fontSize: isMobile ? "0.9rem" : "1rem"
                }}
              />
            }
          >
            <MenuItem value="" disabled>
              Select Degree
            </MenuItem>
            <MenuItem value="bs">Undergraduate</MenuItem>
            <MenuItem value="bs5">BS 5th Semester</MenuItem>
            <MenuItem value="mphil">M.Phil</MenuItem>
            <MenuItem value="phd">Ph.d</MenuItem>
          </Select>

          {(selectedDegree === "mphil" || selectedDegree === "phd") &&
            degreeOptions.length > 0 && (
              <>
                <Typography
                  className="center-content"
                  style={{ 
                    marginBottom: "16px", 
                    marginTop: "16px",
                    fontSize: isMobile ? "0.9rem" : "1rem"
                  }}
                >
                  Which degree you studied after intermediate:
                </Typography>
                <Select
                  placeholder="Select options"
                  value={selectedPostIntermediateDegree}
                  onChange={handlePostIntermediateDegreeChange}
                  className="degree-select"
                  displayEmpty
                  fullWidth
                  input={
                    <OutlinedInput
                      endAdornment={
                        <InputAdornment position="end">
                          <ArrowDropDownIcon />
                        </InputAdornment>
                      }
                      style={{
                        fontSize: isMobile ? "0.9rem" : "1rem"
                      }}
                    />
                  }
                >
                  <MenuItem value="" disabled>
                    Select One
                  </MenuItem>
                  {degreeOptions.map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </Select>
              </>
            )}
        </DialogContent>
        <DialogActions style={{ 
          padding: isMobile ? "16px" : "20px",
          borderTop: "1px solid #f0f2f5",
          flexDirection: isMobile ? "column" : "row",
          gap: isMobile ? "8px" : "0"
        }}>
          <Button
            className="dialog-actions-button negative"
            onClick={handleCloseStartApplicationModal}
            style={{
              width: isMobile ? "100%" : "auto",
              fontSize: isMobile ? "0.9rem" : "0.875rem"
            }}
          >
            Cancel
          </Button>
          <Button
            className="dialog-actions-button positive"
            onClick={handleStartApplication}
            disabled={isNextButtonDisabled}
            style={{
              width: isMobile ? "100%" : "auto",
              fontSize: isMobile ? "0.9rem" : "0.875rem"
            }}
          >
            {isLoading ? (
              <CircularProgress size={isMobile ? 20 : 24} style={{ color: "#fff" }} />
            ) : (
              "Next"
            )}
          </Button>
        </DialogActions>
      </Dialog>
    </PageLayout>
  );
};

export default StudentDashboardV3;