import { React, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Card from "@mui/material/Card";
import Checkbox from "@mui/material/Checkbox";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDInput from "components/MDInput";
import MDButton from "components/MDButton";
import CoverLayout from "layouts/authentication/components/CoverLayout";
import bgImage from "assets/images/background_image_bzu.webp";
import CircularProgress from "@mui/material/CircularProgress";
import { useParams } from "react-router-dom";
import { set } from "date-fns";
import { ToastContainer, toast } from "react-toastify";
import logo from "assets/images/Logo-BZU.png";
import pcsir_logo from "assets/images/logo-pcsir.webp";
import pstc_lahore_logo from "assets/images/pstc_lahore.png"
import pstc_karachi_logo from "assets/images/pstc_karachi.png"
import pstc_daska_logo from "assets/images/cmft_daska.png"
import pstc_peshawar_logo from "assets/images/pstc_peshawer.png"
import pstc_quetta_logo from "assets/images/pstc_quetta.png"
import iiee_v1_logo from "assets/images/iiee_v1.png"
import bg_image from "assets/images/bg_image.jpg";
import BasicLayoutR from "layouts/authentication/components/BasicLayoutR";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import FormHelperText from "@mui/material/FormHelperText";
const BASE_URL = process.env.REACT_APP_BASE_URL;

function StudentRegister() {
  const navigate = useNavigate();
  const organization_id = "1";
  const [first_name, setFirstName] = useState("");
  const [last_name, setLastName] = useState("");
  const [mainLogo, setMainLogo] = useState(null);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cnic, setCnic] = useState("");
  const [loading, setLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [campus_id, setCampusId] = useState(null);
  const [campuses, setCampuses] = useState([]);
  const [phoneError, setPhoneError] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const user = JSON.parse(sessionStorage.getItem('user'));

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

  const selectStyle = {
    width: "100%",
    padding: "10px 14px",
    border: "1.5px solid #d1d5db",
    borderRadius: "10px",
    backgroundColor: "#fff",
    fontSize: "15px",
    color: "#333",
    outline: "none",
    boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
    transition: "all 0.2s ease",
    appearance: "none",
    backgroundImage:
      "linear-gradient(45deg, transparent 50%, #555 50%), linear-gradient(135deg, #555 50%, transparent 50%)",
    backgroundPosition:
      "calc(100% - 20px) calc(50% - 3px), calc(100% - 15px) calc(50% - 3px)",
    backgroundSize: "5px 5px, 5px 5px",
    backgroundRepeat: "no-repeat",
  };

  const handleFocus = (e) => {
    e.target.style.borderColor = "#6366f1"; // Indigo
    e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.15)";
  };

  const handleBlur = (e) => {
    e.target.style.borderColor = "#d1d5db";
    e.target.style.boxShadow = "0 1px 3px rgba(0,0,0,0.08)";
  };

  const validatePhone = (value) => {
    const phoneRegex = /^03\d{9}$/;
    return phoneRegex.test(value);
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateCnic = (cnic) => {
    // Remove dashes and check if it's exactly 13 digits
    const cleanedCnic = cnic.replace(/-/g, "");
    return cleanedCnic.length === 13 && /^\d+$/.test(cleanedCnic);
  };

  const handleCampusChange = (e) => {
    const { name, value } = e.target;
    setCampusId(value);
  };

  const validateForm = () => {
    const errors = {};

    // Check required fields
    if (!first_name.trim()) {
      errors.first_name = "First name is required";
    }

    if (!last_name.trim()) {
      errors.last_name = "Last name is required";
    }

    if (!email.trim()) {
      errors.email = "Email is required";
    } else if (!validateEmail(email)) {
      errors.email = "Please enter a valid email address";
    }

    // if (!cnic.trim()) {
    //   errors.cnic = "CNIC is required";
    // } else if (!validateCnic(cnic)) {
    //   errors.cnic = "CNIC must be 13 digits in format XXXXX-XXXXXXX-X";
    // }

    if (!phone.trim()) {
      errors.phone = "WhatsApp number is required";
    } else if (!validatePhone(phone)) {
      errors.phone = "WhatsApp number must start with 03 and be 11 digits long";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePhoneChange = (e) => {
    let value = e.target.value;

    // Remove all non-numeric characters
    value = value.replace(/\D/g, "");

    // Limit input to 11 digits
    if (value.length > 11) {
      value = value.slice(0, 11);
    }

    setPhone(value);

    // Clear phone error when user starts typing
    if (formErrors.phone) {
      setFormErrors((prev) => ({ ...prev, phone: "" }));
    }

    // Only show error if input is non-empty and either:
    // - doesn't start with "03"
    // - is less than 11 digits
    const isValid = value.startsWith("03") && value.length === 11;
    setPhoneError(value.length > 0 && !isValid);
  };

  const getCampuses = async () => {
    try {
      const response = await fetch(`${BASE_URL}/campus/get_campuses_public`);
      const data = await response.json();
      setCampuses(data.campuses);
    } catch (error) {
      toast.error("An error occurred while fetching campuses.");
    }
  };

  useEffect(() => {
    getCampuses();
  }, []);

  // Function to format CNIC with dashes
  const formatCnic = (value) => {
    // Remove all non-digit characters
    const cleaned = value.replace(/\D/g, "");

    // Insert dashes at appropriate positions
    let formatted = cleaned;
    if (cleaned.length > 5) {
      formatted = cleaned.substring(0, 5) + "-" + cleaned.substring(5);
    }
    if (cleaned.length > 12) {
      formatted = formatted.substring(0, 13) + "-" + formatted.substring(13);
    }

    // Limit to the correct length (15 characters including dashes)
    return formatted.substring(0, 15);
  };

  // Handle CNIC input change
  const handleCnicChange = (e) => {
    const formattedCnic = formatCnic(e.target.value);
    setCnic(formattedCnic);

    // Clear CNIC error when user starts typing
    if (formErrors.cnic) {
      setFormErrors((prev) => ({ ...prev, cnic: "" }));
    }
  };

  // Clear form errors when user starts typing in other fields
  const handleInputChange = (field, value, setter) => {
    setter(value);
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    navigate("/"); // Redirect to login page
  };

  const registerStudent = async (event) => {
    if (event) event.preventDefault();
    // Validate form before making API call
    if (!validateForm()) {
      toast.error("Please fill in all required fields correctly.");
      return;
    }

    if (!campus_id) {
      toast.error("Please select your campus to proceed!");
      return;
    }

    // Additional phone validation check
    if (phoneError) {
      toast.error(
        "Please enter a valid phone number starting with 03 and 11 digits long."
      );
      return;
    }

    setLoading(true);

    // Prepare the data payload
    const data = {
      first_name: first_name.trim(),
      last_name: last_name.trim(),
      email: email.trim().toLowerCase(),
      organization_id: organization_id,
      phone: phone.trim(),
      // cnic: cnic.trim(),
      campus_id: campus_id,
    };

    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    };

    try {
      // Call the API
      const response = await fetch(
        `${BASE_URL}/auth/register_applicant`,
        requestOptions
      );

      // Parse the response JSON
      const result = await response.json();

      // Handle different response statuses
      if (response.ok && result.success) {
        setSuccessMessage(
          result.message ||
          "Registration successful. Credentials sent to your email"
        );
        setOpenModal(true);
      } else {
        const errorMessage =
          result.error || "Registration failed. Please try again.";
        toast.error(errorMessage);
      }
    } catch (error) {
      // Handle fetch errors
      console.error("Error during registration:", error);
      toast.error("An unexpected error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const modalStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "background.paper",
    boxShadow: 24,
    borderRadius: "10px",
    p: 4,
    textAlign: "center",
  };

  return (
    <BasicLayoutR image={bg_image}>
      <ToastContainer />
      <Card
        sx={{
          margin: "auto",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {mainLogo ? (<img
          src={mainLogo}
          alt="University Logo"
          style={{
            height: "120px",
            objectFit: "contain",
            borderRadius: "10px",
            marginBottom: 10,
            marginTop: 6,
          }}
        />) : "Loading Logo..."}
        <MDBox
          variant="gradient"
          bgColor="info"
          borderRadius="lg"
          coloredShadow="info"
          mx={2}
          p={2}
          textAlign="center"
        >
          <MDTypography variant="h4" fontWeight="medium" color="white" mt={1}>
            Applicant Registration
          </MDTypography>
        </MDBox>
        <MDBox pt={2} pb={3} px={3}>
          <MDBox component="form" role="form" onSubmit={registerStudent}>
            <MDBox mb={2}>
              <MDInput
                id="first_name"
                name="first_name"
                type="text"
                label="First Name *"
                value={first_name}
                onChange={(e) =>
                  handleInputChange("first_name", e.target.value, setFirstName)
                }
                variant="standard"
                fullWidth
                error={!!formErrors.first_name}
              />
              {formErrors.first_name && (
                <FormHelperText error>{formErrors.first_name}</FormHelperText>
              )}
            </MDBox>
            <MDBox mb={2}>
              <MDInput
                id="last_name"
                name="last_name"
                type="text"
                label="Last Name *"
                value={last_name}
                onChange={(e) =>
                  handleInputChange("last_name", e.target.value, setLastName)
                }
                variant="standard"
                fullWidth
                error={!!formErrors.last_name}
              />
              {formErrors.last_name && (
                <FormHelperText error>{formErrors.last_name}</FormHelperText>
              )}
            </MDBox>
            <MDBox mb={2}>
              <MDInput
                id="email"
                name="email"
                type="email"
                label="Email *"
                value={email}
                onChange={(e) =>
                  handleInputChange("email", e.target.value, setEmail)
                }
                variant="standard"
                fullWidth
                error={!!formErrors.email}
              />
              {formErrors.email && (
                <FormHelperText error>{formErrors.email}</FormHelperText>
              )}
            </MDBox>
            {/* <MDBox mb={2}>
              <MDInput
                id="cnic"
                name="cnic"
                type="text"
                label="CNIC *"
                value={cnic}
                onChange={handleCnicChange}
                variant="standard"
                fullWidth
                error={!!formErrors.cnic}
              />
              {formErrors.cnic && (
                <FormHelperText error>
                  {formErrors.cnic}
                </FormHelperText>
              )}
            </MDBox> */}
            <MDBox mb={2}>
              <MDInput
                id="phone"
                name="phone"
                type="text"
                label="WhatsApp Number e.g. 03XXXXXXXXX *"
                value={phone}
                onChange={handlePhoneChange}
                variant="standard"
                fullWidth
                error={phoneError || !!formErrors.phone}
              />
              {(phoneError || formErrors.phone) && (
                <FormHelperText error>
                  {formErrors.phone ||
                    "WhatsApp number must start with 03 and be 11 digits long."}
                </FormHelperText>
              )}
            </MDBox>
            <MDBox mb={2}>
              <select
                id="campus_id"
                name="campus_id"
                value={campus_id}
                onChange={handleCampusChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                style={selectStyle}
                required
              >
                <option value="">Select your campus</option>
                {campuses.map((campus) => (
                  <option key={campus.id} value={campus.id}>
                    {campus.name}
                  </option>
                ))}
              </select>
            </MDBox>
            <MDBox mt={2}>
              <MDButton
                variant="gradient"
                color="info"
                fullWidth
                type="submit"
              >
                {loading ? (
                  <CircularProgress color="inherit" size={20} />
                ) : (
                  "Sign Up"
                )}
              </MDButton>
            </MDBox>
            <MDBox mt={1} textAlign="center">
              <MDTypography variant="button" color="text">
                Already have an account?{" "}
                <MDTypography
                  component={Link}
                  to={`/`}
                  variant="button"
                  color="info"
                  fontWeight="medium"
                  textGradient
                >
                  Sign In
                </MDTypography>
              </MDTypography>
            </MDBox>
          </MDBox>
        </MDBox>
      </Card>

      {/* Success Modal */}
      <Modal
        open={openModal}
        onClose={handleCloseModal}
        aria-labelledby="success-modal-title"
        aria-describedby="success-modal-description"
      >
        <Box sx={modalStyle}>
          <MDTypography
            id="success-modal-title"
            variant="h6"
            component="h2"
            mb={2}
          >
            Registration Successful
          </MDTypography>
          <MDTypography id="success-modal-description" variant="body2" mb={3}>
            {successMessage}
          </MDTypography>
          <MDButton
            variant="gradient"
            color="secondary"
            onClick={handleCloseModal}
          >
            OK
          </MDButton>
        </Box>
      </Modal>
    </BasicLayoutR>
  );
}

export default StudentRegister;
