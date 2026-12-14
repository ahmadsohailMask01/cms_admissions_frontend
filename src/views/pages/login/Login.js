import { React, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Card from "@mui/material/Card";
import Switch from "@mui/material/Switch";
import Grid from "@mui/material/Grid";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDInput from "components/MDInput";
import MDButton from "components/MDButton";
import BasicLayout from "layouts/authentication/components/BasicLayout";
import bgImage from "assets/images/bg-2.jpeg";
import bg_image from "assets/images/bg_image.jpg";
import pcsir_logo from "assets/images/logo-pcsir.webp";
import pstc_lahore_logo from "assets/images/pstc_lahore.png";
import pstc_karachi_logo from "assets/images/pstc_karachi.png";
import pstc_daska_logo from "assets/images/cmft_daska.png";
import pstc_peshawar_logo from "assets/images/pstc_peshawer.png";
import pstc_quetta_logo from "assets/images/pstc_quetta.png";
import iiee_v1_logo from "assets/images/iiee_v1.png";
import useQuery from "hooks/useQuery";
import { ToastContainer, toast } from "react-toastify";
import CircularProgress from "@mui/material/CircularProgress";
import {
  AccountCircle,
  Lock,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";
import {
  FormControl,
  IconButton,
  InputAdornment,
  TextField,
  Box,
} from "@mui/material";
import { setISODay } from "date-fns";
import logo from "assets/images/Logo-BZU.png";
import "../login/student_login/style.css";
import { extractAdmissionPermissions } from "./permissionUtils";
const BASE_URL = process.env.REACT_APP_BASE_URL;

function Login() {
  const navigate = useNavigate();
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isComponentLoading, setIsComponentLoading] = useState(false);
  const [mainLogo, setMainLogo] = useState(null);
  const handleSetRememberMe = () => setRememberMe(!rememberMe);
  const query = useQuery();
  sessionStorage.setItem("session_key", query.get("session_key"));
  const role_id = query.get("role_id");
  if (role_id) {
    const existingRole = sessionStorage.getItem("admission_role");
    if (existingRole) {
      sessionStorage.removeItem("admission_role");
      sessionStorage.setItem(
        "admission_role",
        JSON.stringify([Number.parseInt(role_id)]),
      );
    } else {
      sessionStorage.setItem(
        "admission_role",
        JSON.stringify([Number.parseInt(role_id)]),
      );
    }
  }
  const sessionKey = sessionStorage.getItem("session_key");
  console.log("Session Key: ", query.get("session_key"));

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [redirectLoad, setRedirecting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const user = JSON.parse(sessionStorage.getItem("user"));
  const USER_DETAILS_GET_API_URL =
    process.env.REACT_APP_USER_DETAILS_GET_API_URL;
  // alert("User details initialized: " + USER_DETAILS_GET_API_URL);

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

  const resolveAccessLevel = async (token, fallbackUser = null) => {
    try {
      const userSession = sessionStorage.getItem("user");
      const userObj = userSession ? JSON.parse(userSession) : null;
      const user_id = userObj
        ? userObj.id
        : fallbackUser
          ? fallbackUser.id
          : null;

      const admissionRoleSession = sessionStorage.getItem("admission_role");
      const admission_role = admissionRoleSession
        ? JSON.parse(admissionRoleSession)
        : [];

      console.log("resolveAccessLevel hit details:", {
        user_id: user_id,
        admission_role: admission_role,
        BASE_URL: BASE_URL,
        has_token: !!token,
      });

      if (user_id && admission_role && admission_role.length > 0) {
        console.log("resolveAccessLevel: sending fetch request...");
        const accessRes = await fetch(
          `${BASE_URL}/faculty/resolve_access_level`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              user_id: user_id,
              role_ids: admission_role,
            }),
          },
        );
        const accessData = await accessRes.json();
        console.log("resolveAccessLevel response:", accessData);

        if (accessData.success) {
          const rolesAccess = accessData.roles_access;
          let combinedType = null;
          const campusMap = new Map();
          const facultyMap = new Map();
          const departmentMap = new Map();
          const programMap = new Map();

          // Precedence order: super_admin > campus > faculty > department > program
          let hasSuperAdmin = false;
          let hasCampus = false;
          let hasFaculty = false;
          let hasDept = false;
          let hasProg = false;

          let rolesToProcess = Object.keys(rolesAccess);
          if (rolesToProcess.some((r) => String(r) === "1")) {
            rolesToProcess = ["1"];
          }

          for (const roleKey of rolesToProcess) {
            const accessObj = rolesAccess[roleKey];
            if (accessObj && typeof accessObj === "object") {
              if (accessObj.type === "super_admin") hasSuperAdmin = true;
              else if (accessObj.type === "campus") hasCampus = true;
              else if (accessObj.type === "faculty") hasFaculty = true;
              else if (accessObj.type === "department") hasDept = true;
              else if (accessObj.type === "program") hasProg = true;

              if (accessObj.campuses)
                accessObj.campuses.forEach((c) => campusMap.set(c.id, c));
              if (accessObj.faculties)
                accessObj.faculties.forEach((f) => facultyMap.set(f.id, f));
              if (accessObj.departments)
                accessObj.departments.forEach((d) =>
                  departmentMap.set(d.id, d),
                );
              if (accessObj.programs)
                accessObj.programs.forEach((p) => programMap.set(p.id, p));
            }
          }

          if (hasSuperAdmin) combinedType = "super_admin";
          else if (hasCampus) combinedType = "campus";
          else if (hasFaculty) combinedType = "faculty";
          else if (hasDept) combinedType = "department";
          else if (hasProg) combinedType = "program";

          if (combinedType) {
            const flatAccessLevel = {
              type: combinedType,
              campuses_info: Array.from(campusMap.values()),
              faculties_info: Array.from(facultyMap.values()),
              departments_info: Array.from(departmentMap.values()),
              programs_info: Array.from(programMap.values()),
            };
            sessionStorage.setItem(
              "access_level",
              JSON.stringify(flatAccessLevel),
            );
            console.log(
              "resolveAccessLevel flattened and stored:",
              flatAccessLevel,
            );
          } else {
            sessionStorage.setItem("access_level", JSON.stringify({}));
          }
        } else {
          console.error("Failed to resolve access level:", accessData.error);
          sessionStorage.setItem("access_level", JSON.stringify({}));
        }
      } else {
        console.warn(
          "resolveAccessLevel: skipped fetch because parameters were missing or empty.",
          { user_id, admission_role },
        );
        sessionStorage.setItem("access_level", JSON.stringify({}));
      }
    } catch (accessErr) {
      console.error("Error resolving access level:", accessErr);
      sessionStorage.setItem("access_level", JSON.stringify({}));
    }
  };

  const fetchAndStoreUserDetails = async (user, token) => {
    try {
      const detailRes = await fetch(
        `${USER_DETAILS_GET_API_URL}/api/users/${user.id}/detail?isHierarchical=true&submodule_names=Admission%20System`,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const detailData = await detailRes.json();
      sessionStorage.setItem("user_details", JSON.stringify(detailData));

      // Extract permissions and role IDs for the Admission System hierarchy
      let extractedPermissions = [];
      let admissionRoleIds = [];

      const queryRoleId = query.get("role_id");
      const targetRoleId = queryRoleId ? Number.parseInt(queryRoleId) : null;

      if (detailData.success && detailData.data) {
        const parsedPermissions = extractAdmissionPermissions(
          detailData,
          targetRoleId,
        );
        extractedPermissions = parsedPermissions.uniquePermissions;
        admissionRoleIds = parsedPermissions.admissionRoleIds;
      }

      // Deduplicate and store permissions
      const uniquePermissions = [
        ...new Set(extractedPermissions.filter(Boolean)),
      ];
      if (uniquePermissions.length === 0) {
        toast.error(
          "You don't have permission to access the Admission System!",
        );
        sessionStorage.clear();
        throw new Error("No permissions assigned.");
      }
      sessionStorage.setItem("permissions", JSON.stringify(uniquePermissions));

      // If role_id exists in URL query parameters, restrict the roles to only that one
      if (queryRoleId) {
        sessionStorage.setItem(
          "admission_role",
          JSON.stringify([Number.parseInt(queryRoleId)]),
        );
      } else {
        // Store matching role IDs (merge with existing roles if any, e.g. from query params)
        const existingRolesSession = sessionStorage.getItem("admission_role");
        const existingRoles = existingRolesSession
          ? JSON.parse(existingRolesSession)
          : [];
        let uniqueAdmissionRoles = [
          ...new Set([...admissionRoleIds, ...existingRoles]),
        ];
        if (uniqueAdmissionRoles.some((r) => String(r) === "1")) {
          uniqueAdmissionRoles = [1];
        }
        sessionStorage.setItem(
          "admission_role",
          JSON.stringify(uniqueAdmissionRoles),
        );
      }

      // Resolve access level using the separate function
      await resolveAccessLevel(token, user);

      // Validate that we have a configured access level
      const accessLevelStr = sessionStorage.getItem("access_level");
      const accessLevelObj = accessLevelStr ? JSON.parse(accessLevelStr) : null;
      if (!accessLevelObj || !accessLevelObj.type) {
        console.log(
          "No access level configured for the user. Login allowed via permissions.",
        );
      }

      return uniquePermissions;
    } catch (error) {
      console.error("Error fetching user details:", error);
      throw error;
    }
  };

  const handleLogin = async (event) => {
    setIsLoading(true);
    event.preventDefault();

    const validationErrors = {};
    if (!email) {
      validationErrors.email = "Email is required";
    }
    if (!password) {
      validationErrors.password = "Password is required";
    }
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (data.token) {
        const userRole = data?.user?.role;
        const isStudentOrApplicant = userRole === "applicant" || userRole === "Student";
        if (data.user && !isStudentOrApplicant) {
          sessionStorage.setItem("token", data.token);
          sessionStorage.setItem("user", JSON.stringify(data.user));

          // Fetch user details right after login
          try {
            const uniquePermissions = await fetchAndStoreUserDetails(
              data.user,
              data.token,
            );

            // if (uniquePermissions.length === 0) {
            //     toast.error("You don't have permission to access the Admission System!");
            //     sessionStorage.clear();
            //     setIsLoading(false);
            //     return;
            // }

            window.location.href = '/admissions/admin-dashboard';
            setIsLoading(false);
          } catch (detailError) {
            toast.error("Error verifying permissions. Please try again.");
            sessionStorage.clear();
            setIsLoading(false);
          }
        } else if (isStudentOrApplicant) {
          toast.error("You cannot login Admin Side!");
          setIsLoading(false);
        } else {
          toast.error("Invalid credentials");
          setIsLoading(false);
        }
      } else {
        toast.error("Invalid credentials");
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("An error occurred during login");
      setIsLoading(false);
    }
  };

  const validateUserSession = async () => {
    setRedirecting(true);
    await fetch(`${BASE_URL}/auth/validate_user_session`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ session_key: sessionKey, role_id: role_id }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        if (data.token) {
          sessionStorage.setItem("token", data.token);
          sessionStorage.setItem("user", JSON.stringify(data.user));

          fetchAndStoreUserDetails(data.user, data.token)
            .then((uniquePermissions) => {
              // if (uniquePermissions.length === 0) {
              //     toast.error("You don't have permission to access the Admission System!");
              //     sessionStorage.clear();
              // }
              if (data.user) {
                window.location.href = '/admissions/admin-dashboard';
              }
            })
            .catch((err) => {
              toast.error("Error verifying permissions. Please try again.");
              sessionStorage.clear();
            });
        } else {
          toast.error(data.error);
        }
      })
      .finally(() => {
        setRedirecting(false);
      });
  };

  useEffect(() => {
    if (sessionKey != "null" && sessionKey != null) {
      validateUserSession();
    }
  }, [sessionKey]);

  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const loginWithToken = async (token) => {
    setIsComponentLoading(true);

    try {
      const res = await fetch(`${BASE_URL}/auth/login_with_token`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        // non-2xx HTTP status
        throw new Error(`Server responded with ${res.status}`);
      }

      const data = await res.json();

      if (data && data.user) {
        // Store session
        sessionStorage.setItem("token", token);
        sessionStorage.setItem("user", JSON.stringify(data.user));
        sessionStorage.setItem(
          "rolePermissions",
          JSON.stringify(data.rolePermissions),
        );
        sessionStorage.setItem(
          "department_id",
          JSON.stringify(data.department_id),
        );

        try {
          await fetchAndStoreUserDetails(data.user, token);
          if (data.user) {
            window.location.href = '/admissions/admin-dashboard';
          } else {
            toast.error("Invalid credentials, please login again.");
          }
        } catch (err) {
          toast.error("Error verifying permissions. Please try again.");
          sessionStorage.clear();
        }
      } else {
        // payload wasn't what we expected
        toast.error("Invalid credentials, please login again.");
      }
    } catch (err) {
      console.error("Login error:", err);
      //   toast.error('An error occurred. Please try again later.');
      //   window.location.href = 'https://portal.bzu.edu.pk/logout';
      window.location.href = '/admissions/admin';
    } finally {
      setIsComponentLoading(false);
    }
  };

  useEffect(() => {
    const token = query.get("token");
    if (token) {
      loginWithToken(token);
    }
  }, []);

  // Full Page Loader Component
  if (isComponentLoading) {
    return (
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "rgba(255, 255, 255, 0.8)",
          zIndex: 9999,
        }}
      >
        <CircularProgress size={60} color="secondary" />
        <MDTypography variant="h6" color="secondary" mt={2}>
          Authenticating...
        </MDTypography>
      </Box>
    );
  }

  return redirectLoad ? (
    <div>Redirecting</div>
  ) : (
    <BasicLayout image={bg_image}>
      <ToastContainer />
      <Card
        sx={{
          margin: "auto",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {mainLogo ? (
          <img
            src={mainLogo}
            alt="University Logo"
            style={{
              height: "120px",
              objectFit: "contain",
              borderRadius: "10px",
              marginBottom: 30,
              marginTop: 6,
            }}
          />
        ) : (
          "Loading Logo..."
        )}
        <MDBox
          variant="gradient"
          bgColor="secondary"
          borderRadius="lg"
          coloredShadow="secondary"
          mx={2}
          mt={-3}
          p={2}
          mb={1}
          textAlign="center"
        >
          <MDTypography variant="h4" fontWeight="medium" color="white" mt={1}>
            Admin Login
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
                    type={showPassword ? "text" : "password"}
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
              <MDButton
                variant="gradient"
                color="secondary"
                fullWidth
                type="submit"
              >
                {isLoading ? (
                  <CircularProgress color="inherit" size={20} />
                ) : (
                  "Sign in"
                )}
              </MDButton>
            </MDBox>
            {/* <MDBox mt={3} mb={1} textAlign="center">
                            <MDTypography variant="button" color="text">
                                Don&apos;t have an account?{" "}
                                <MDTypography
                                    component={Link}
                                    to="/register"
                                    variant="button"
                                    color="info"
                                    fontWeight="medium"
                                    textGradient
                                >
                                    Sign up
                                </MDTypography>
                            </MDTypography>
                        </MDBox> */}
          </MDBox>
        </MDBox>
      </Card>
    </BasicLayout>
  );
}

export default Login;
