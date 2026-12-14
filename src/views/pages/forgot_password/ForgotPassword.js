import { React, useState, useEffect } from 'react';
import { Link, useNavigate } from "react-router-dom";
import Card from "@mui/material/Card";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDInput from "components/MDInput";
import MDButton from "components/MDButton";
import pcsir_logo from "assets/images/logo-pcsir.webp"
import pstc_lahore_logo from "assets/images/pstc_lahore.png"
import pstc_karachi_logo from "assets/images/pstc_karachi.png"
import pstc_daska_logo from "assets/images/cmft_daska.png"
import pstc_peshawar_logo from "assets/images/pstc_peshawer.png"
import pstc_quetta_logo from "assets/images/pstc_quetta.png"
import iiee_v1_logo from "assets/images/iiee_v1.png"
import bg_image from "assets/images/bg_image.jpg"
import BasicLayoutR from "layouts/authentication/components/BasicLayoutR";
import bgImage from "assets/images/background_image_bzu.webp";
import CircularProgress from '@mui/material/CircularProgress';
import { ToastContainer, toast } from "react-toastify";
import logo from "assets/images/Logo-BZU.png";
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import FormHelperText from '@mui/material/FormHelperText';

const BASE_URL = process.env.REACT_APP_BASE_URL;

function ForgotPassword() {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState('');
  const [mainLogo, setMainLogo] = useState(null);
  const [lastName, setLastName] = useState('');
  const [cnic, setCnic] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [phoneError, setPhoneError] = useState(false);
  const [cnicError, setCnicError] = useState(false);
  const [showPasswordFields, setShowPasswordFields] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [showCredentials, setShowCredentials] = useState(false);
  const [userCredentials, setUserCredentials] = useState({ email: '', password: '' });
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

  const validatePhone = (value) => {
    const phoneRegex = /^03\d{9}$/;
    return phoneRegex.test(value);
  };

  const validateCnic = (value) => {
    // Remove dashes for validation
    const cleanCnic = value.replace(/-/g, '');
    // Should be exactly 13 digits
    return /^\d{13}$/.test(cleanCnic);
  };

  const formatCnic = (value) => {
    // Remove all non-numeric characters
    let cleaned = value.replace(/\D/g, '');

    // Limit to 13 digits
    if (cleaned.length > 13) {
      cleaned = cleaned.slice(0, 13);
    }

    // Add dashes in appropriate positions: XXXXX-XXXXXXX-X
    if (cleaned.length > 5 && cleaned.length <= 12) {
      cleaned = cleaned.slice(0, 5) + '-' + cleaned.slice(5);
    } else if (cleaned.length > 12) {
      cleaned = cleaned.slice(0, 5) + '-' + cleaned.slice(5, 12) + '-' + cleaned.slice(12);
    }

    return cleaned;
  };

  const handlePhoneChange = (e) => {
    let value = e.target.value;

    // Remove all non-numeric characters
    value = value.replace(/\D/g, '');

    // Limit input to 11 digits
    if (value.length > 11) {
      value = value.slice(0, 11);
    }

    setPhone(value);

    // Only show error if input is non-empty and either:
    // - doesn't start with "03"
    // - is less than 11 digits
    const isValid = value.startsWith('03') && value.length === 11;
    setPhoneError(value.length > 0 && !isValid);
  };

  const handleCnicChange = (e) => {
    const formattedValue = formatCnic(e.target.value);
    setCnic(formattedValue);

    // Validate CNIC
    const isValid = validateCnic(formattedValue);
    setCnicError(formattedValue.length > 0 && !isValid);
  };

  const handleCloseModal = () => {
    if (!showPasswordFields && !showCredentials) {
      setOpenModal(false);
      navigate('/'); // Redirect to login page
    }
  };

  const validatePasswords = () => {
    if (!newPassword.trim()) {
      toast.error("Please enter a new password.");
      return false;
    }
    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters long.");
      return false;
    }
    if (!confirmPassword.trim()) {
      toast.error("Please confirm your password.");
      return false;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return false;
    }
    return true;
  };

  const setNewPasswordRequest = async (event) => {
    if (event) event.preventDefault();
    if (!validatePasswords()) {
      return;
    }

    setPasswordLoading(true);

    const data = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      cnic: cnic.replace(/-/g, ''),
      phone: phone,
      newPassword: newPassword
    };

    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    };

    try {
      const response = await fetch(`${BASE_URL}/auth/set_new_password`, requestOptions);
      const result = await response.json();

      if (response.ok && result.success) {
        // Show credentials for 15 seconds
        setUserCredentials({
          email: result.email || '',
          password: result.password || newPassword
        });
        setShowPasswordFields(false);
        setShowCredentials(true);
        setPasswordLoading(false);

        // Hide credentials after 15 seconds
        setTimeout(() => {
          setShowCredentials(false);
          setOpenModal(false);
          navigate('/');
        }, 30000);
      } else {
        const errorMessage = result.error || "Failed to set new password. Please try again.";
        toast.error(errorMessage);
        setPasswordLoading(false);
      }
    } catch (error) {
      console.error("Error during password reset:", error);
      toast.error("An unexpected error occurred. Please try again later.");
      setPasswordLoading(false);
    }
  };

  const validateInput = () => {
    let isValid = true;

    // Validate First Name
    if (!firstName.trim()) {
      toast.error("Please enter your first name.");
      isValid = false;
    }

    // Validate Last Name
    if (!lastName.trim()) {
      toast.error("Please enter your last name.");
      isValid = false;
    }

    // Validate CNIC
    if (!cnic.trim()) {
      toast.error("Please enter your CNIC.");
      isValid = false;
    } else if (cnicError || !validateCnic(cnic)) {
      toast.error("Please enter a valid CNIC (13 digits).");
      isValid = false;
    }

    // Validate WhatsApp Number
    if (!phone.trim()) {
      toast.error("Please enter your WhatsApp number.");
      isValid = false;
    } else if (phoneError || !validatePhone(phone)) {
      toast.error("Please enter a valid WhatsApp number starting with 03 and 11 digits long.");
      isValid = false;
    }

    return isValid;
  };

  const sendForgotPasswordRequest = async (event) => {
    if (event) event.preventDefault();
    if (!validateInput()) {
      return;
    }

    setLoading(true);

    // Prepare the data payload
    const data = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      cnic: cnic.replace(/-/g, ''), // Send CNIC without dashes
      phone: phone
    };

    console.log("Data for Forgot-Password: ", data);

    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    };

    try {
      // Call the API
      const response = await fetch(`${BASE_URL}/auth/forgot_password_verify`, requestOptions);

      // Parse the response JSON
      const result = await response.json();

      // Handle different response statuses
      if (response.ok && result.success) {
        setSuccessMessage("Verification successful! Please enter your new password.");
        setShowPasswordFields(true);
        setOpenModal(true);
        setLoading(false);
      } else {
        const errorMessage = result.error || "Failed to send reset instructions. Please try again.";
        toast.error(errorMessage);
        setLoading(false);
      }
    } catch (error) {
      // Handle fetch errors
      console.error("Error during forgot password request:", error);
      toast.error("An unexpected error occurred. Please try again later.");
      setLoading(false);
    }
  };

  const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    boxShadow: 24,
    borderRadius: '10px',
    p: 4,
    textAlign: 'center',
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
          bgColor="secondary"
          borderRadius="lg"
          coloredShadow="success"
          mx={2}
          p={2}
          textAlign="center"
        >
          <MDTypography variant="h4" fontWeight="medium" color="white" mt={1}>
            Forgot Password
          </MDTypography>
        </MDBox>
        <MDBox pt={2} pb={3} px={3}>
          <MDBox component="form" role="form" onSubmit={sendForgotPasswordRequest}>

            {/* First Name */}
            <MDBox mb={2}>
              <MDInput
                id="firstName"
                name="firstName"
                type="text"
                label="First Name *"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                variant="standard"
                fullWidth
              />
            </MDBox>

            {/* Last Name */}
            <MDBox mb={2}>
              <MDInput
                id="lastName"
                name="lastName"
                type="text"
                label="Last Name *"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                variant="standard"
                fullWidth
              />
            </MDBox>

            {/* CNIC */}
            <MDBox mb={2}>
              <MDInput
                id="cnic"
                name="cnic"
                type="text"
                label="CNIC (e.g. 12345-1234567-1) *"
                value={cnic}
                onChange={handleCnicChange}
                variant="standard"
                fullWidth
                error={cnicError}
                placeholder="XXXXX-XXXXXXX-X"
              />
              {cnicError && (
                <FormHelperText error>
                  CNIC must be 13 digits long.
                </FormHelperText>
              )}
            </MDBox>

            {/* WhatsApp Number */}
            <MDBox mb={2}>
              <MDInput
                id="phone"
                name="phone"
                type="text"
                label="WhatsApp Number (e.g. 03XXXXXXXXX) *"
                value={phone}
                onChange={handlePhoneChange}
                variant="standard"
                fullWidth
                error={phoneError}
              />
              {phoneError && (
                <FormHelperText error>
                  WhatsApp number must start with 03 and be 11 digits long.
                </FormHelperText>
              )}
            </MDBox>

            <MDBox mt={3}>
              <MDButton
                variant="gradient"
                color="secondary"
                fullWidth
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <CircularProgress color="inherit" size={20} />
                ) : (
                  "Reset Password"
                )}
              </MDButton>
            </MDBox>

            <MDBox mt={2} textAlign="center">
              <MDTypography variant="button" color="text">
                Remember your password?{" "}
                <MDTypography
                  component={Link}
                  to={`/`}
                  variant="button"
                  color="secondary"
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

      {/* Modal */}
      <Modal
        open={openModal}
        onClose={handleCloseModal}
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
      >
        <Box sx={modalStyle}>
          {showPasswordFields ? (
            // Password Input Fields
            <>
                <MDTypography id="modal-title" variant="h6" component="h2" mb={2}>
                Set New Password
              </MDTypography>
              <MDBox component="form" onSubmit={setNewPasswordRequest}>
              <MDTypography id="modal-description" variant="body2" mb={3}>
                {successMessage}
              </MDTypography>

              <MDBox mb={2}>
                <MDInput
                  type="password"
                  label="New Password *"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  variant="standard"
                  fullWidth
                />
              </MDBox>

              <MDBox mb={3}>
                <MDInput
                  type="password"
                  label="Confirm Password *"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  variant="standard"
                  fullWidth
                />
              </MDBox>

              <MDButton
                variant="gradient"
                color="secondary"
                type="submit"
                disabled={passwordLoading}
                fullWidth
              >
                {passwordLoading ? (
                  <CircularProgress color="inherit" size={20} />
                ) : (
                  "Save Password"
                )}
              </MDButton>
              </MDBox>
            </>
          ) : showCredentials ? (
            // Show Credentials
            <>
              <MDTypography id="modal-title" variant="h6" component="h2" mb={2}>
                Password Reset Successful!
              </MDTypography>
              <MDTypography variant="body2" mb={2}>
                Your login credentials:
              </MDTypography>

              <MDBox
                sx={{
                  backgroundColor: '#f5f5f5',
                  padding: 2,
                  borderRadius: 1,
                  mb: 2
                }}
              >
                <MDTypography variant="body2" mb={1}>
                  <strong>Email:</strong> {userCredentials.email}
                </MDTypography>
                <MDTypography variant="body2">
                  <strong>Password:</strong> {userCredentials.password}
                </MDTypography>
              </MDBox>

              <MDTypography variant="caption" color="warning" mb={2}>
                Please save these credentials. This window will close automatically in a few seconds.
                <a style={{
                  color: '#1976d2',
                  textDecoration: 'underline',
                  cursor: 'pointer'
                }} onClick={() => {
                  setShowCredentials(false);
                  setOpenModal(false);
                  navigate('/');
                }}>
                  Continue to Login
                </a>
              </MDTypography>

            </>
          ) : (
            // Default Success Message (shouldn't show in new flow)
            <>
              <MDTypography id="modal-title" variant="h6" component="h2" mb={2}>
                Reset Instructions Sent
              </MDTypography>
              <MDTypography id="modal-description" variant="body2" mb={3}>
                {successMessage}
              </MDTypography>
              <MDButton variant="gradient" color="secondary" onClick={handleCloseModal}>
                OK
              </MDButton>
            </>
          )}
        </Box>
      </Modal>
    </BasicLayoutR>
  );
}

export default ForgotPassword;
