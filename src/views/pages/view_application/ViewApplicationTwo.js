import { React, useState, useRef, useEffect } from "react";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Button from "@mui/material/Button";
import { ToastContainer, toast } from "react-toastify";
import { Dropdown } from "semantic-ui-react";
import { useParams } from "react-router-dom";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import CloseIcon from "@mui/icons-material/Close";
import Stack from "@mui/material/Stack";
import { Typography } from "@mui/material";
const BASE_URL = process.env.REACT_APP_BASE_URL;
const token = sessionStorage.getItem("token");

function ViewApplicationTwo() {
  const { application_id } = useParams();
  const [application, setApplication] = useState({});
  const [imageUrl, setImageUrl] = useState("");
  const [academics, setAcademics] = useState([]);
  const [work_experience, setWorkExperience] = useState([]);
  const [extra_curricular, setExtraCurricular] = useState([]);
  const [references, setReferences] = useState([]);
  const [payment, setPayment] = useState([]);
  const [openRejectModal, setOpenRejectModal] = useState(false);
  const [openAcceptModal, setOpenAcceptModal] = useState(false);
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const fullScreen = useMediaQuery(theme.breakpoints.down("xl"));
  const [fullWidth, setFullWidth] = useState(true);
  const [maxWidth, setMaxWidth] = useState("md");
  const [showRejectModal, setShowRejectModal] = useState(false);

  const [applicant_image_issue, setApplicantImageIssue] = useState("");
  const [applicant_cnic_issue, setApplicantCnicIssue] = useState("");
  const [father_cnic_issue, setFatherCnicIssue] = useState("");
  const [academic_issues, setAcademicIssues] = useState([]);
  const [other_issues, setOtherIssues] = useState("");

  const dropdownOptions = [
    {
      key: "",
      text: "",
      value: "",
    },
    {
      key: "1",
      text: "Blurry Image",
      value: "Blurry Image",
    },
    {
      key: "2",
      text: "Low Resolution",
      value: "Low Resolution",
    },
    {
      key: "3",
      text: "Incomplete Image",
      value: "Incomplete Image",
    },
    {
      key: "4",
      text: "Wrong Orientation",
      value: "Wrong Orientation",
    },
    {
      key: "5",
      text: "Unreadable Text",
      value: "Unreadable Text",
    },
    {
      key: "6",
      text: "Others",
      value: "Others",
    },
  ];

  //handle Functions
  const handleRejectModal = () => {
    setOpenRejectModal(!openRejectModal);
  };

  const handleAcceptModal = () => {
    setOpenAcceptModal(!openAcceptModal);
  };

  const showModal = () => {
    setShowRejectModal(true);
  };
  const handleOkRejectModal = () => {
    rejectApplication();
    setShowRejectModal(false);
  };
  const handleCancelRejectModal = () => {
    setShowRejectModal(false);
  };
  //API Calls
  const getApplication = async () => {
    const requestOptions = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    await fetch(
      `${BASE_URL}/application/get_application/${application_id}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((data) => {
        setApplication(data.application[0]);
        setAcademics(data.academics);
        setWorkExperience(data.work_experience);
        setExtraCurricular(data.extra_curricular);
        setReferences(data.references);
        setPayment(data.payment);
      })
      .catch((error) => console.log(error));
  };

  const verifyApplication = async () => {
    let data = {
      application_id: application_id,
    };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    };
    await fetch(
      `${BASE_URL}/application/verify_application`,
      requestOptions
    )
      .then((response) => response.json())
      .then((data) => {
        toast.success("Application Verified Successfully");
        getApplication();
        handleAcceptModal();
      })
      .catch((error) => console.log(error));
  };

  const rejectApplication = async () => {
    let data = {
      application_id: application_id,
      applicant_image_issue,
      applicant_cnic_issue,
      father_cnic_issue,
      academic_issues,
      other_issues,
    };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    };
    await fetch(
      `${BASE_URL}/application/reject_application`,
      requestOptions
    )
      .then((response) => response.json())
      .then((data) => {
        toast.success("Application Rejected Successfully");
        getApplication();
      })
      .catch((error) => console.log(error));
  };

  const handleApplicantImageRejectionReason = (value) => {
    setApplicantImageIssue(value);
  };

  const handleApplicantCnicImageRejectionReason = (value) => {
    setApplicantCnicIssue(value);
  };

  const handleFatherCnicImageRejectionReason = (value) => {
    setFatherCnicIssue(value);
  };

  const handleAcademicImageRejectionReason = (degreeName, value) => {
    const degreeIndex = academic_issues.findIndex(
      (item) => item.degreeName === degreeName
    );

    if (degreeIndex !== -1) {
      const updatedAcademicImageRejectionReason = [...academic_issues];
      updatedAcademicImageRejectionReason[degreeIndex] = {
        degree_name: degreeName,
        issue: value,
      };
      setAcademicIssues(updatedAcademicImageRejectionReason);
    } else {
      setAcademicIssues([
        ...academic_issues,
        { degree_name: degreeName, issue: value },
      ]);
    }
  };

  useEffect(() => {
    getApplication();
  }, []);
  return (
    <DashboardLayout>
      <ToastContainer />
      <DashboardNavbar />
      <div className="container-fluid mt-5">
        <div className="row">
          <Stack
            spacing={2}
            direction="row"
            alignItems="center"
            justifyContent="right"
            mb={2}
          >
            {application.is_verified == 0 ? (
              <Button
                variant="outlined"
                startIcon={<CloseIcon />}
                style={{
                  color: "red",
                  borderColor: "red",
                }}
                onClick={() => showModal()}
              >
                Reject Application
              </Button>
            ) : (
              ""
            )}
            {application.is_verified == 2 ? (
              <Button
                variant="outlined"
                startIcon={<DoneAllIcon />}
                style={{
                  color: "red",
                  borderColor: "red",
                }}
                disabled
              >
                Application Rejected
              </Button>
            ) : (
              ""
            )}
            {application.is_verified == 0 || application.is_verified == 2 ? (
              <Button
                variant="outlined"
                startIcon={<DoneAllIcon />}
                style={{
                  color: "green",
                  borderColor: "green",
                }}
                onClick={() => handleAcceptModal()}
              >
                Accept Application
              </Button>
            ) : (
              ""
            )}
            {application.is_verified == 1 ? (
              <Button
                variant="outlined"
                startIcon={<DoneAllIcon />}
                style={{
                  color: "green",
                  borderColor: "green",
                }}
                disabled
              >
                Application Accepted
              </Button>
            ) : (
              ""
            )}
          </Stack>

          <Dialog
            fullWidth={fullWidth}
            maxWidth={maxWidth}
            open={showRejectModal}
            onClose={handleCancelRejectModal}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
          >
            <DialogTitle id="alert-dialog-title">
              {"Reject Application"}
            </DialogTitle>
            <DialogContent>
              <div className="row">
                <div className="col-md-12">
                  <label>Applicant Image</label>
                  <div>
                    <Dropdown
                      placeholder="Choose an option"
                      fluid
                      selection
                      options={dropdownOptions}
                      onChange={(e, { value }) => {
                        handleApplicantImageRejectionReason(value);
                      }}
                    />
                  </div>
                  <br></br>

                  <label>Applicant CNIC Image</label>
                  <div>
                    <Dropdown
                      placeholder="Choose an option"
                      fluid
                      selection
                      options={dropdownOptions}
                      onChange={(e, { value }) => {
                        handleApplicantCnicImageRejectionReason(value);
                      }}
                    />
                  </div>
                  <br></br>

                  <label>Father CNIC Image</label>
                  <div>
                    <Dropdown
                      placeholder="Choose an option"
                      fluid
                      selection
                      options={dropdownOptions}
                      onChange={(e, { value }) => {
                        handleFatherCnicImageRejectionReason(value);
                      }}
                    />
                  </div>
                  <br></br>

                  {academics.map((academic, index) => (
                    <div key={index}>
                      <label>
                        {academic.previous_degree_level_name} Attachment
                      </label>
                      <div>
                        <Dropdown
                          placeholder="Choose an option"
                          fluid
                          selection
                          options={dropdownOptions}
                          onChange={(e, { value }) => {
                            handleAcademicImageRejectionReason(
                              academic.previous_degree_level_name,
                              value
                            );
                          }}
                        />
                      </div>
                      <br />
                    </div>
                  ))}

                  <label>Other Issues</label>
                  <div className="form-outline mt-1">
                    <input
                      name="program_name"
                      type="text"
                      value={other_issues}
                      onChange={(e) => setOtherIssues(e.target.value)}
                      className="form-control form-control-lg"
                      placeholder="Enter Other Issues"
                    />
                  </div>
                </div>
              </div>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCancelRejectModal}>Cancel</Button>
              <Button onClick={handleOkRejectModal} autoFocus>
                Reject
              </Button>
            </DialogActions>
          </Dialog>

          <Dialog
            open={openAcceptModal}
            onClose={handleAcceptModal}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
          >
            <DialogTitle id="alert-dialog-title">
              {"Accept Application"}
            </DialogTitle>
            <DialogContent>
              <Typography
                variant="body2"
                color="text.secondary"
                style={{
                  fontSize: "16px",
                }}
              >
                Are you sure you want to accept this application?
              </Typography>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleAcceptModal}>Cancel</Button>
              <Button onClick={verifyApplication} autoFocus>
                Accept
              </Button>
            </DialogActions>
          </Dialog>
          <div className="col-md-6">
            <div className="card" style={{ width: "100%" }}>
              <div className="card-body">
                <h4>Applicant Details</h4>
                <div className="box">
                  <div className="row">
                    <h4>Personal Details:</h4>
                    {application.admission_type_name != "" &&
                    application.admission_type_name != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Admission Type:</b> <br />
                          {application.admission_type_name}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.admission_category_name != "" &&
                    application.admission_category_name != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Admission Category:</b> <br />
                          {application.admission_category_name}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.admission_sub_category_name != "" &&
                    application.admission_sub_category_name != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Admission Sub Category:</b> <br />
                          {application.admission_sub_category_name}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.first_preference_name != "" &&
                    application.first_preference_name != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>First Preference:</b> <br />
                          {application.first_preference_name}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.second_preference_name != "" &&
                    application.second_preference_name != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Second Preference:</b> <br />
                          {application.second_preference_name}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.third_preference_name != "" &&
                    application.third_preference_name != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Third Preference:</b> <br />
                          {application.third_preference_name}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.title != "" || application.title != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Title:</b> <br />
                          {application.title}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.first_name != "" &&
                    application.first_name != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>First Name:</b> <br />
                          {application.first_name}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.last_name != "" &&
                    application.last_name != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Last Name:</b> <br />
                          {application.last_name}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.father_name != "" &&
                    application.father_name != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Father Name:</b> <br />
                          {application.father_name}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.gender != "" && application.gender != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Gender:</b>
                          <br />
                          {application.gender}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.dob != "" && application.dob != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Date of Birth:</b>
                          <br />
                          {application.dob}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.applicant_cnic != "" &&
                    application.applicant_cnic != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                          onClick={() => {
                            setImageUrl(application.applicant_cnic_image);
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Applicant CNIC:</b>
                          <br />
                          {application.applicant_cnic}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.father_cnic != "" &&
                    application.father_cnic != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Father CNIC:</b>
                          <br />
                          {application.father_cnic}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.marital_status != "" &&
                    application.marital_status != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Marital Status:</b>
                          <br />
                          {application.marital_status}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.blood_group != "" &&
                    application.blood_group != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Blood Group:</b>
                          <br />
                          {application.blood_group}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.religion != "" &&
                    application.religion != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Religion:</b>
                          <br />
                          {application.religion}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.p_house_no != "" &&
                    application.p_house_no != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Permanent House No:</b>
                          <br />
                          {application.p_house_no}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.p_street_no != "" &&
                    application.p_street_no != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Permanent Street No:</b>
                          <br />
                          {application.p_street_no}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.p_city != "" && application.p_city != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Permanent City:</b>
                          <br />
                          {application.p_city}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.p_country != "" &&
                    application.p_country != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Permanent Country:</b>
                          <br />
                          {application.p_country}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.p_postal_code != "" &&
                    application.p_postal_code != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Permanent Postal Code:</b>
                          <br />
                          {application.p_postal_code}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.p_province != "" &&
                    application.p_province != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Permanent Province:</b>
                          <br />
                          {application.p_province}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.c_house_no != "" &&
                    application.c_house_no != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Currentt House No:</b>
                          <br />
                          {application.c_house_no}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.c_street_no != "" &&
                    application.c_street_no != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Current Street No:</b>
                          <br />
                          {application.c_street_no}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.c_city != "" && application.c_city != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Current City:</b>
                          <br />
                          {application.c_city}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.c_country != "" &&
                    application.c_country != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Current Country:</b>
                          <br />
                          {application.c_country}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.c_postal_code != "" &&
                    application.c_postal_code != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Current Postal Code:</b>
                          <br />
                          {application.c_postal_code}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.c_province != "" &&
                    application.c_province != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Current Province:</b>
                          <br />
                          {application.c_province}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.emergency_contact_name != "" &&
                    application.emergency_contact_name != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Name of Emergency Contact:</b>
                          <br />
                          {application.emergency_contact_name}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.emergency_contact_no != "" &&
                    application.emergency_contact_no != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Contact No of Emergency Contact:</b>
                          <br />
                          {application.emergency_contact_no}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.city_of_birth != "" &&
                    application.city_of_birth != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>City of Birth:</b>
                          <br />
                          {application.city_of_birth}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.country_of_permanent_residence != "" &&
                    application.country_of_permanent_residence != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Country of Permanent Residence:</b>
                          <br />
                          {application.country_of_permanent_residence}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.nationality != "" &&
                    application.nationality != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Nationality:</b>
                          <br />
                          {application.nationality}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.other_nationality != "" &&
                    application.other_nationality != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Other Nationality:</b>
                          <br />
                          {application.other_nationality}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.disability != "" &&
                    application.disability != null ? (
                      <div className="col-md-6 mt-2">
                        <h5
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <input type="checkbox" className="form-check-input" />
                          <b>Disability:</b>
                          <br />
                          {application.disability}
                        </h5>
                      </div>
                    ) : (
                      ""
                    )}
                  </div>
                </div>
                {academics.length > 0 ? (
                  <div className="box mt-3">
                    <div className="row">
                      <input type="checkbox" className="form-check-input" />
                      <h4
                        onClick={() => {
                          setImageUrl("/report_card.jpg");
                        }}
                      >
                        Academics:
                      </h4>
                      {application.research_area != "" &&
                      application.research_area != null ? (
                        <div className="col-md-6 mt-2">
                          <h5
                            style={{
                              fontWeight: "normal",
                            }}
                          >
                            <b>Research Area:</b> <br />
                            {application.research_area}
                          </h5>
                        </div>
                      ) : (
                        ""
                      )}
                      {application.research_year != "" &&
                      application.research_year != null ? (
                        <div className="col-md-6 mt-2">
                          <h5
                            style={{
                              fontWeight: "normal",
                            }}
                          >
                            <b>Research Year:</b> <br />
                            {application.research_year}
                          </h5>
                        </div>
                      ) : (
                        ""
                      )}
                      <div
                        className="col-md-12"
                        style={{
                          overflowX: "auto",
                        }}
                      >
                        <table
                          className="table table-bordered"
                          style={{
                            fontSize: "10px",
                          }}
                        >
                          <thead>
                            <tr>
                              <th>#</th>
                              <th>Degree Level</th>
                              <th>Degree/Certificate Title</th>
                              <th>Study Group/Specialization*</th>
                              <th>Reg./RollNo.</th>
                              <th>Year</th>
                              <th>Obtained Marks/CGPA</th>
                              <th>Total Marks/CGPA</th>
                              <th>Subjects/Majors</th>
                              <th>Institute Name</th>
                              <th>Board/University</th>
                              <th>Awaiting Result</th>
                            </tr>
                          </thead>
                          <tbody>
                            {academics.map((academic, index) => (
                              <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{academic.previous_degree_level_name}</td>
                                <td>
                                  {academic.degree_certificate_title_name}
                                </td>
                                <td>{academic.specialization_name}</td>
                                <td>{academic.roll_no}</td>
                                <td>{academic.year}</td>
                                <td>{academic.obtained_marks}</td>
                                <td>{academic.total_marks}</td>
                                <td>{academic.subjects}</td>
                                <td>{academic.institute_name}</td>
                                <td>{academic.board_university}</td>
                                <td>
                                  {academic.awaiting_result === 1
                                    ? "Yes"
                                    : "No"}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                ) : (
                  ""
                )}
                {work_experience.length > 0 ? (
                  <div className="box mt-3">
                    <div className="row">
                      <h4>Work Experience:</h4>
                      <div className="col-md-12" style={{ overflowX: "auto" }}>
                        <table
                          className="table table-bordered"
                          style={{
                            fontSize: "10px",
                          }}
                        >
                          <thead>
                            <tr>
                              <th>#</th>
                              <th>Position</th>
                              <th>Job Category</th>
                              <th>Employer</th>
                              <th>City</th>
                              <th>Start Date</th>
                              <th>End Date</th>
                            </tr>
                          </thead>
                          <tbody>
                            {work_experience.map((work, index) => (
                              <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{work.position}</td>
                                <td>{work.job_category_name}</td>
                                <td>{work.employer}</td>
                                <td>{work.city}</td>
                                <td>{work.start_date}</td>
                                <td>{work.end_date}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                ) : (
                  ""
                )}
                {extra_curricular.length > 0 ? (
                  <div className="box mt-3">
                    <div className="row">
                      <div
                        className="col-md-12"
                        style={{
                          overflowX: "auto",
                        }}
                      >
                        <table
                          className="table table-bordered"
                          style={{
                            fontSize: "10px",
                          }}
                        >
                          <thead>
                            <tr>
                              <th>#</th>
                              <th>Activity</th>
                              <th>Duration (months)</th>
                              <th>Position Held</th>
                              <th>Level</th>
                              <th>Type</th>
                              <th>Year</th>
                            </tr>
                          </thead>
                          <tbody>
                            {extra_curricular.map((extra, index) => (
                              <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{extra.activity}</td>
                                <td>{extra.duration}</td>
                                <td>{extra.position_held}</td>
                                <td>{extra.level}</td>
                                <td>{extra.type}</td>
                                <td>{extra.year}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                ) : (
                  ""
                )}
                {references.length > 0 ? (
                  <div className="box mt-3">
                    <h4>References:</h4>
                    <div
                      className="col-md-12"
                      style={{
                        overflowX: "auto",
                      }}
                    >
                      <table
                        className="table table-bordered"
                        style={{
                          fontSize: "10px",
                        }}
                      >
                        <thead>
                          <tr>
                            <th></th>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Contact No</th>
                            <th>Email</th>
                            <th>Address</th>
                            <th>Comments</th>
                          </tr>
                        </thead>
                        <tbody>
                          {references.map((reference, index) => (
                            <tr key={index}>
                              <td>{index + 1}</td>
                              <td>{reference.first_name}</td>
                              <td>{reference.last_name}</td>
                              <td>{reference.contact_no}</td>
                              <td>{reference.email}</td>
                              <td>{reference.address}</td>
                              <td>{reference.comments}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  ""
                )}
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card" style={{ width: "100%" }}>
              <div className="card-body">
                <h4>Applicant Attachments</h4>
                {imageUrl != "" ? (
                  <>
                    <img
                      src={imageUrl}
                      style={{
                        width: "100%",
                      }}
                    />
                  </>
                ) : (
                  ""
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default ViewApplicationTwo;
