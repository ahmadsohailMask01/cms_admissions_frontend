import { React, useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import Card from "@mui/material/Card";
import Switch from "@mui/material/Switch";
import Grid from "@mui/material/Grid";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDInput from "components/MDInput";
import bg_image from "assets/images/bg_image.jpg"
import pcsir_logo from "assets/images/logo-pcsir.webp"
import pstc_lahore_logo from "assets/images/pstc_lahore.png"
import pstc_karachi_logo from "assets/images/pstc_karachi.png"
import pstc_daska_logo from "assets/images/cmft_daska.png"
import pstc_peshawar_logo from "assets/images/pstc_peshawer.png"
import pstc_quetta_logo from "assets/images/pstc_quetta.png"
import iiee_v1_logo from "assets/images/iiee_v1.png"
import MDButton from "components/MDButton";
import BasicLayout from "layouts/authentication/components/BasicLayout";
import bgImage from "assets/images/background_image_bzu.jpg";
import initial_img from "assets/images/initial_msg.jpg";
// import bgImage from "assets/images/bg-sign-in-basic.png";
import { ToastContainer, toast } from "react-toastify";
import CircularProgress from '@mui/material/CircularProgress';
import { AccountCircle, Lock, Visibility, VisibilityOff, Info, Phone, Email, Person } from '@mui/icons-material';
import {
    FormControl,
    IconButton,
    InputAdornment,
    TextField,
} from '@mui/material';
import Snackbar, { SnackbarOrigin } from '@mui/material/Snackbar';
import './style.css'
import logo from "assets/images/Logo-BZU.png";
const BASE_URL = process.env.REACT_APP_BASE_URL;
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import useQuery from "hooks/useQuery";
function StudentLogin() {
    const navigate = useNavigate();
    const query = useQuery();
    sessionStorage.setItem('session_key', query.get('session_key'));
    const sessionKey = sessionStorage.getItem('session_key')
    console.log("Session Key: ", query.get('session_key'));
    const organization_id = "1";
    const [rememberMe, setRememberMe] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const handleSetRememberMe = () => setRememberMe(!rememberMe);
    const [mainLogo, setMainLogo] = useState(null);
    const [degree, setDegree] = useState({});
    const [degreeSnackbar, setDegreeSnackbar] = useState(false);
    const [openDialog, setOpenDialog] = useState(false);
    const [redirectLoad, setRedirecting] = useState(false);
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

    // useEffect(() => {
    //     const token = sessionStorage.getItem('token');
    //     const user = JSON.parse(sessionStorage.getItem('user'));
    //     var is_staff;
    //     if (user) {
    //         is_staff = user.is_staff;
    //     }
    //     if (token && is_staff === true) {
    //         window.location.href = '/admin_dashboard';
    //     }
    //     if (token && is_staff === false) {
    //         window.location.href = '/dashboard';
    //     }
    // }, []);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});

    const handleLogin = async (event) => {
        event.preventDefault();
        setIsLoading(true);
        const validationErrors = {};
        if (!email) {
            validationErrors.email = 'Email is required';
        }
        if (!password) {
            validationErrors.password = 'Password is required';
        }
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        })
            .then((res) => res.json())
            .then((data) => {
                console.log(data);
                if (data.token) {
                    // if (data.user.role_id == 4) {
                    //     navigate('/student-dashboard');
                    //     setIsLoading(false)
                    // } else {
                    //     toast.error("Invalid Credentials");
                    //     setIsLoading(false);
                    // }
                    const userRole = data?.user?.role;
                    const isStudentOrApplicant = userRole === "applicant" || userRole === "Student";
                    if (data?.user && isStudentOrApplicant) {
                        sessionStorage.setItem('token', data.token);
                        sessionStorage.setItem('user', JSON.stringify(data.user));
                        navigate('/student-dashboard');
                        setIsLoading(false);
                    }
                    else if (data?.user && !isStudentOrApplicant) {
                        toast.error("You cannot Login Applicant Side!");
                        setIsLoading(false);
                    }
                } else {
                    toast.error(data.error);
                    setIsLoading(false);
                }
            });
    };

    const validateUserSession = async () => {
        setRedirecting(true);
        await fetch(`${BASE_URL}/auth/validate_user_session`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ session_key: sessionKey }),
        })
            .then((res) => res.json())
            .then((data) => {
                console.log(data);
                if (data.token) {
                    sessionStorage.setItem('token', data.token);
                    sessionStorage.setItem('user', JSON.stringify(data.user));
                    // if (data.user.role_id == 4) {
                    //     navigate('/student-dashboard');
                    //     setIsLoading(false)
                    // } else {
                    //     toast.error("Invalid Credentials");
                    //     setIsLoading(false);
                    // }

                    navigate('/student-dashboard');
                } else {
                    toast.error(data.error);
                }
            }).finally(() => { setRedirecting(false) });
    };

    useEffect(() => {
        if (sessionKey != 'null' && sessionKey != null) {
            validateUserSession();
        }
    }, [sessionKey])

    const handleApply = async (token) => {
        setIsLoading(true);
        let data = {
            degree_id: degree.id,
            campus_id: degree.campus_id,
        }
        const requestOptions = {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(data),
        };
        await fetch(`${BASE_URL}/application/create_application_v2`, requestOptions)
            .then((response) => response.json())
            .then((data) => {
                if (data.campaign_id) {
                    //delete degree_id and campus_id from sessionStorage
                    sessionStorage.removeItem("degree_id");
                    sessionStorage.removeItem("campus_id");
                    navigate(`/student-dashboard-view-application/${organization_id}?a=${data.application_id}`);
                }
                else {
                    toast.error(data.error);
                }
                setIsLoading(false);
            })
            .catch((error) => console.log(error));
    };
    const handleTogglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const getDegree = () => {
        //get degree_id from sessionStorage
        const degree_id = sessionStorage.getItem("degree_id");
        console.log(degree_id);
        //call API
        if (degree_id != null) {
            fetch(`${BASE_URL}/degree/get_degree/${degree_id}`)
                .then((res) => res.json())
                .then((data) => {
                    setDegree(data);
                    if (data.program_name !== null || data.program_name !== "") {
                        setDegreeSnackbar(true);
                        //campus_id = data.campus_id; in session
                        sessionStorage.setItem("campus_id", data.campus_id);
                    }
                });
        }

    }
    // useEffect(() => {
    //     setOpenDialog(true); // Open dialog on mount
    // }, []);

    // Support Info Card
    const SupportInfoCard = () => (
        <Card
            sx={{
                margin: "auto",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                padding: 3,
                height: "100%",
            }}
        >
            <MDBox
                variant="gradient"
                bgColor="secondary"
                borderRadius="lg"
                coloredShadow="secondary"
                mx={2}
                mt={-3}
                p={2}
                mb={3}
                textAlign="center"
            >
                <MDTypography variant="h4" fontWeight="medium" color="white" mt={1}>
                    Need Help?
                </MDTypography>
            </MDBox>
            <MDBox display="flex" flexDirection="column" gap={3}>
                <MDBox display="flex" alignItems="center">
                    <MDBox
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        width="3rem"
                        height="3rem"
                        bgColor="secondary"
                        borderRadius="lg"
                        shadow="md"
                        mr={2}
                    >
                        <Phone color="inherit" sx={{ color: "white" }} />
                    </MDBox>
                    <MDBox>
                        <MDTypography variant="h6" fontWeight="medium">
                            Support Helpline
                        </MDTypography>
                        <MDTypography variant="button" color="text">
                            +92-300-1234567
                        </MDTypography>
                    </MDBox>
                </MDBox>

                <MDBox display="flex" alignItems="center">
                    <MDBox
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        width="3rem"
                        height="3rem"
                        bgColor="secondary"
                        borderRadius="lg"
                        shadow="md"
                        mr={2}
                    >
                        <Email color="inherit" sx={{ color: "white" }} />
                    </MDBox>
                    <MDBox>
                        <MDTypography variant="h6" fontWeight="medium">
                            Support Email
                        </MDTypography>
                        <MDTypography variant="button" color="text">
                            support@bzu.edu.pk
                        </MDTypography>
                    </MDBox>
                </MDBox>

                <MDBox display="flex" alignItems="center">
                    <MDBox
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        width="3rem"
                        height="3rem"
                        bgColor="secondary"
                        borderRadius="lg"
                        shadow="md"
                        mr={2}
                    >
                        <Info color="inherit" sx={{ color: "white" }} />
                    </MDBox>
                    <MDBox>
                        <MDTypography variant="h6" fontWeight="medium">
                            Working Hours
                        </MDTypography>
                        <MDTypography variant="button" color="text">
                            Mon - Fri, 9:00 AM - 5:00 PM
                        </MDTypography>
                    </MDBox>
                </MDBox>

                <MDBox mt={4}>
                    <MDTypography variant="h6" fontWeight="medium" mb={2} textAlign="center">
                        New Applicant?
                    </MDTypography>
                    <MDButton
                        component={Link}
                        to="/student-register"
                        variant="gradient"
                        color="info"
                        fullWidth
                    >
                        Create Account
                    </MDButton>
                </MDBox>
            </MDBox>
        </Card>
    );
    return (redirectLoad ? <div>Redirecting</div> : (<BasicLayout image={bg_image}>
        <ToastContainer />
        <Snackbar
            open={degreeSnackbar}
            onClose={() => setDegreeSnackbar(false)}
            message={`Your are Applying for: ${degree.program_name}`}
            anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            ContentProps={{
                'aria-describedby': 'message-id',
                style: {
                    backgroundColor: 'white',
                    color: 'black',
                    fontWeight: 'bold'
                }
            }}
        />

        {/* Login Card */}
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
                    marginBottom: 30,
                    marginTop: 6,
                }}
            />) : "Loading Logo..."}
            <MDBox
                variant="gradient"
                bgColor="info"
                borderRadius="lg"
                coloredShadow="info"
                mx={2}
                mt={-3}
                p={2}
                mb={1}
                textAlign="center"
            >
                <MDTypography variant="h4" fontWeight="medium" color="white" mt={1}>
                    Applicant Sign in
                </MDTypography>
            </MDBox>
            <MDBox pt={4} pb={3} px={3}>
                <MDBox component="form" role="form" onSubmit={handleLogin}>
                    <MDBox mb={2}>
                        <Grid item xs={12}>
                            <FormControl fullWidth>
                                <TextField
                                    id="email"
                                    label="Email Address"
                                    variant="outlined"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    error={!!errors.email}
                                    helperText={errors.email}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <AccountCircle />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            </FormControl>
                        </Grid>
                    </MDBox>
                    <MDBox mb={2}>
                        <Grid item xs={12}>
                            <FormControl fullWidth>
                                <TextField
                                    id="password"
                                    label="Password"
                                    type={showPassword ? 'text' : 'password'}
                                    variant="outlined"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    error={!!errors.password}
                                    helperText={errors.password}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <Lock />
                                            </InputAdornment>
                                        ),
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton onClick={handleTogglePasswordVisibility}>
                                                    {showPassword ? <VisibilityOff /> : <Visibility />}
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            </FormControl>
                        </Grid>
                    </MDBox>
                    <MDBox display="flex" alignItems="center" ml={-1}>
                        <Switch checked={rememberMe} onChange={handleSetRememberMe} />
                        <MDTypography
                            variant="button"
                            fontWeight="regular"
                            color="text"
                            onClick={handleSetRememberMe}
                            sx={{ cursor: "pointer", userSelect: "none", ml: -1 }}
                        >
                            &nbsp;&nbsp;Remember me
                        </MDTypography>
                    </MDBox>
                    <MDBox mt={4} mb={1}>
                        <MDButton variant="gradient" color="info" fullWidth type="submit">
                            {isLoading ? <CircularProgress color="inherit" size={20} /> : 'Sign in'}
                        </MDButton>
                    </MDBox>
                    <MDBox mt={3} mb={1} textAlign="center">
                        <>
                            <MDTypography variant="button" color="text">
                                Don&apos;t have an account?{" "}
                                <MDTypography
                                    component={Link}
                                    to={`/student-register`}
                                    variant="button"
                                    color="info"
                                    fontWeight="medium"
                                    textGradient
                                >
                                    Sign up
                                </MDTypography>
                            </MDTypography>
                            <br />
                            <MDTypography variant="button" color="text">
                                Forgot Password?{" "}
                                <MDTypography
                                    component={Link}
                                    to={`/forgot-password`}
                                    variant="button"
                                    color="info"
                                    fontWeight="medium"
                                    textGradient
                                >
                                    Reset Password?
                                </MDTypography>
                            </MDTypography>
                        </>
                    </MDBox>
                </MDBox>
            </MDBox>
        </Card>

        {/* Support Info Card - Only visible in BasicLayout */}
        <Dialog
            open={openDialog}
            onClose={() => setOpenDialog(false)}
            aria-labelledby="instruction-dialog-title"
            aria-describedby="instruction-dialog-description"
        >
            <DialogTitle id="instruction-dialog-title">Important Instructions</DialogTitle>
            <DialogContent dividers>
                <div style={{ textAlign: 'center' }}>
                    <img
                        src={initial_img}
                        alt="Instructions"
                        style={{
                            maxWidth: '100%',
                            height: 'auto',
                        }}
                    />
                </div>
            </DialogContent>
            <DialogActions>
                <Button onClick={() => setOpenDialog(false)} color="primary" autoFocus>
                    OK
                </Button>
            </DialogActions>
        </Dialog>

    </BasicLayout>))
}
export default StudentLogin;