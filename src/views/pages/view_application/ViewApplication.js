import { React, useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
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
import Switch from "@mui/material/Switch";
const BASE_URL = process.env.REACT_APP_BASE_URL;
const token = sessionStorage.getItem("token");

function ViewApplication() {
  const navigate = useNavigate();
  const { application_id } = useParams();
  const [application, setApplication] = useState({});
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
  const [issueFields, setIssueFields] = useState([]);
  const [reviewImage, setReviewImage] = useState("");
  const [visibleTextareas, setVisibleTextareas] = useState({});
  const [action, setAction] = useState("");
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

  const handleChangeSwitch = (fieldName, image, checked) => {
    setVisibleTextareas((prevState) => ({
      ...prevState,
      [fieldName]: checked,
    }));

    if (checked) {
      setIssueFields((prevFields) => [...prevFields, { fieldName, issue: "" }]);
      setReviewImage(image);
    } else {
      setIssueFields((prevFields) =>
        prevFields.filter((field) => field.fieldName !== fieldName)
      );
      setReviewImage("");
    }
  };

  const handleTextareaChange = (e, fieldName) => {
    const updatedIssue = e.target.value;

    setIssueFields((prevFields) =>
      prevFields.map((field) =>
        field.fieldName === fieldName
          ? { ...field, issue: updatedIssue }
          : field
      )
    );
  };
  // Use useEffect to track the changes in issueFields
  useEffect(() => {
    console.log("Updated issueFields:", issueFields);
  }, [issueFields]);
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
      application_id: application_id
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
  const resubmitApplication = async () => {
    let data = {
      application_id: application_id,
      issue_fields: issueFields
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
      `${BASE_URL}/application/resubmit_application`,
      requestOptions
    )
      .then((response) => response.json())
      .then((data) => {
        toast.success("Application send for Resubmission Successfully");
        getApplication();
      })
      .catch((error) => console.log(error));
  };
const handleSendResponse = () => {
  if(action === "send"){
    if(issueFields.length > 0){
      resubmitApplication();
    } else {
      toast.error("Please select at least one field for resubmission");
    }
  }else if(action === "verify"){
    verifyApplication();
  }else if (action === "reject"){
    rejectApplication();
  } else{
    toast.error("Please select an action");
  }
  //get array applcation array form session
  let applicationArray = JSON.parse(sessionStorage.getItem("applicationArray"));
  console.log(applicationArray);
  // get index from applicationArray
  console.log(application_id);
  let index = applicationArray.indexOf(parseInt(application_id));
  console.log(index);
  // //get value of next index form application array
  let nextIndex = index + 1;
  // // get next value from application array
  let nextValue = applicationArray[nextIndex];
  console.log(nextValue);
  if(nextValue){
    navigate(`/view-application/${nextValue}`);
  } else {
    navigate("/review-applications");}
}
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
  }, [application_id]);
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
            <div className="col-md-3">
            <select className="form-select" onChange={(e) => setAction(e.target.value)}>
              <option value="">Select Action</option>
              <option value="accept">Accept Application</option>
              <option value="reject">Reject Application</option>
              <option value="send">Send For Resubmitt</option>
            </select>
            </div>
            <Button
              variant="outlined"
              style={{
                color: "green",
                borderColor: "green",
              }}
              onClick={handleSendResponse}
              >Send Response</Button>

          </Stack>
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
          <div className="col-md-8">
            <div className="card" style={{ width: "100%" }}>
              <div className="card-body">
                <h4>Applicant Details</h4>
                <div className="box">
                  <div className="row">
                    <h4>Personal Details:</h4>
                    {application.admission_type_name != "" &&
                    application.admission_type_name != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch
                            onChange={(event) =>
                              handleChangeSwitch(
                                "Admission Type",
                                "",
                                event.target.checked
                              )
                            }
                          />
                          <b>Admission Type:</b> {"  "}
                          {application.admission_type_name}
                        </h6>
                        {visibleTextareas["Admission Type"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) => field.fieldName === "Admission Type"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Admission Type")
                            }
                            placeholder={`Describe the issue with Admission Type`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.admission_category_name != "" &&
                    application.admission_category_name != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch
                            onChange={(event) =>
                              handleChangeSwitch(
                                "Admission Category",
                                "",
                                event.target.checked
                              )
                            }
                          />
                          <b>Admission Category:</b> {"  "}
                          {application.admission_category_name}
                        </h6>
                        {visibleTextareas["Admission Category"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Admission Category"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Admission Category")
                            }
                            placeholder={`Describe the issue with Admission Category`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.admission_sub_category_name != "" &&
                    application.admission_sub_category_name != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch
                            onChange={(event) =>
                              handleChangeSwitch(
                                "Admission Sub-Category",
                                "",
                                event.target.checked
                              )
                            }
                          />
                          <b>Admission Sub Category:</b> {"  "}
                          {application.admission_sub_category_name}
                        </h6>
                        {visibleTextareas["Admission Sub-Category"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Admission Sub-Category"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Admission Sub-Category")
                            }
                            placeholder={`Describe the issue with Admission Sub-Category`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.first_preference_name != "" &&
                    application.first_preference_name != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <b>First Preference:</b> {"  "}
                          {application.first_preference_name}
                        </h6>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.second_preference_name != "" &&
                    application.second_preference_name != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <b>Second Preference:</b> {"  "}
                          {application.second_preference_name}
                        </h6>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.third_preference_name != "" &&
                    application.third_preference_name != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <b>Third Preference:</b> {"  "}
                          {application.third_preference_name}
                        </h6>
                      </div>
                    ) : (
                      ""
                    )}
                    {application.title != "" || application.title != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch
                            onChange={(event) =>
                              handleChangeSwitch(
                                "Title",
                                "",
                                event.target.checked
                              )
                            }
                          />
                          <b>Title:</b> {"  "}
                          {application.title}
                        </h6>
                        {visibleTextareas["Title"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) => field.fieldName === "Title"
                              )?.issue || ""
                            }
                            onChange={(e) => handleTextareaChange(e, "Title")}
                            placeholder={`Describe the issue with Title`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.first_name != "" &&
                    application.first_name != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch
                            onChange={(event) =>
                              handleChangeSwitch(
                                "First Name",
                                application.applicant_cnic_image,
                                event.target.checked
                              )
                            }
                          />
                          <b>First Name:</b> {"  "}
                          {application.first_name}
                        </h6>
                        {visibleTextareas["First Name"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) => field.fieldName === "First Name"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "First Name")
                            }
                            placeholder={`Describe the issue with First Name`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.last_name != "" &&
                    application.last_name != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch
                            onChange={(event) =>
                              handleChangeSwitch(
                                "Last Name",
                                application.applicant_cnic_image,
                                event.target.checked
                              )
                            }
                          />
                          <b>Last Name:</b> {"  "}
                          {application.last_name}
                        </h6>
                        {visibleTextareas["Last Name"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) => field.fieldName === "Last Name"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Last Name")
                            }
                            placeholder={`Describe the issue with Last Name`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.father_name != "" &&
                    application.father_name != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch
                            onChange={(event) =>
                              handleChangeSwitch(
                                "Father / Guardian Name",
                                application.applicant_cnic_image,
                                event.target.checked
                              )
                            }
                          />
                          <b>Father / Guardian Name:</b> {"  "}
                          {application.father_name}
                        </h6>
                        {visibleTextareas["Father / Guardian Name"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Father / Guardian Name"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Father / Guardian Name")
                            }
                            placeholder={`Describe the issue with Father / Guardian Name`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.gender != "" && application.gender != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch
                            onChange={(event) =>
                              handleChangeSwitch(
                                "Gender",
                                application.applicant_cnic_image,
                                event.target.checked
                              )
                            }
                          />
                          <b>Gender:</b>
                          {"  "}
                          {application.gender}
                        </h6>
                        {visibleTextareas["Gender"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) => field.fieldName === "Gender"
                              )?.issue || ""
                            }
                            onChange={(e) => handleTextareaChange(e, "Gender")}
                            placeholder={`Describe the issue with Gender`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.dob != "" && application.dob != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch
                            onChange={(event) =>
                              handleChangeSwitch(
                                "Date of Birth",
                                application.applicant_cnic_image,
                                event.target.checked
                              )
                            }
                          />
                          <b>Date of Birth:</b>
                          {"  "}
                          {application.dob}
                        </h6>
                        {visibleTextareas["Date of Birth"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) => field.fieldName === "Date of Birth"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Date of Birth")
                            }
                            placeholder={`Describe the issue with Date of Birth`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.applicant_cnic != "" &&
                    application.applicant_cnic != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch
                            onChange={(event) =>
                              handleChangeSwitch(
                                "Applicant CNIC / B-Form No. (NIC):",
                                application.applicant_cnic_image,
                                event.target.checked
                              )
                            }
                          />
                          <b>Applicant CNIC / B-Form No. (NIC)</b>
                          {"  "}
                          {application.applicant_cnic}
                        </h6>
                        {visibleTextareas[
                          "Applicant CNIC / B-Form No. (NIC)"
                        ] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName ===
                                  "Applicant CNIC / B-Form No. (NIC)"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(
                                e,
                                "Applicant CNIC / B-Form No. (NIC)"
                              )
                            }
                            placeholder={`Describe the issue with Applicant CNIC / B-Form No. (NIC)`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.father_cnic != "" &&
                    application.father_cnic != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch onChange={(event) => handleChangeSwitch("Father/Guardian CNIC", application.father_cnic_image, event.target.checked)} />
                          <b>Father/Guardian CNIC:</b>
                          {"  "}
                          {application.father_cnic}
                        </h6>
                        {visibleTextareas["Father/Guardian CNIC"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Father/Guardian CNIC"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Father/Guardian CNIC")
                            }
                            placeholder={`Describe the issue with Father/Guardian CNIC`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.marital_status != "" &&
                    application.marital_status != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch  onChange={(event) => handleChangeSwitch("Marital Status", "", event.target.checked)} />
                          <b>Marital Status:</b>
                          {"  "}
                          {application.marital_status}
                        </h6>
                        {visibleTextareas["Marital Status"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Marital Status"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Marital Status")
                            }
                            placeholder={`Describe the issue with Marital Status`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.blood_group != "" &&
                    application.blood_group != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch  onChange={(event) => handleChangeSwitch("Blood Group", "", event.target.checked)} />
                          <b>Blood Group:</b>
                          {"  "}
                          {application.blood_group}
                        </h6>
                        {visibleTextareas["Blood Group"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Blood Group"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Blood Group")
                            }
                            placeholder={`Describe the issue with Blood Group`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.religion != "" &&
                    application.religion != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch  onChange={(event) => handleChangeSwitch("Religion", "", event.target.checked)} />
                          <b>Religion:</b>
                          {"  "}
                          {application.religion}
                        </h6>
                        {visibleTextareas["Religion"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Religion"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Religion")
                            }
                            placeholder={`Describe the issue with Religion`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.p_house_no != "" &&
                    application.p_house_no != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch onChange={(event) => handleChangeSwitch("Permanent House No.", "", event.target.checked)} />
                          <b>Permanent House No:</b>
                          {"  "}
                          {application.p_house_no}
                        </h6>
                        {visibleTextareas["Permanent House No."] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Permanent House No."
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Permanent House No.")
                            }
                            placeholder={`Describe the issue with Permanent House No.`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.p_street_no != "" &&
                    application.p_street_no != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch onChange={(event) => handleChangeSwitch("Permanent Street No.", "", event.target.checked)} />
                          <b>Permanent Street No:</b>
                          {"  "}
                          {application.p_street_no}
                        </h6>
                        {visibleTextareas["Permanent Street No."] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Permanent Street No."
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Permanent Street No.")
                            }
                            placeholder={`Describe the issue with Permanent Street No.`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.p_city != "" && application.p_city != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch onChange={(event) => handleChangeSwitch("Permanent City", "", event.target.checked)} />
                          <b>Permanent City:</b>
                          {"  "}
                          {application.p_city}
                        </h6>
                        {visibleTextareas["Permanent City"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Permanent City"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Permanent City")
                            }
                            placeholder={`Describe the issue with Permanent City`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.p_country != "" &&
                    application.p_country != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch onChange={(event) => handleChangeSwitch("Permanent Country", "", event.target.checked)} />
                          <b>Permanent Country:</b>
                          {"  "}
                          {application.p_country}
                        </h6>
                        {visibleTextareas["Permanent Country"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Permanent Country"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Permanent Country")
                            }
                            placeholder={`Describe the issue with Permanent Country`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.p_postal_code != "" &&
                    application.p_postal_code != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch onChange={(event) => handleChangeSwitch("Permanent Postal Code", "", event.target.checked)} />
                          <b>Permanent Postal Code:</b>
                          {"  "}
                          {application.p_postal_code}
                        </h6>
                        {visibleTextareas["Permanent Postal Code"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Permanent Postal Code"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Permanent Postal Code")
                            }
                            placeholder={`Describe the issue with Permanent Postal Code`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.p_province != "" &&
                    application.p_province != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch onChange={(event) => handleChangeSwitch("Permanent Province", "", event.target.checked)} />
                          <b>Permanent Province:</b>
                          {"  "}
                          {application.p_province}
                        </h6>
                        {visibleTextareas["Permanent Province"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Permanent Province"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Permanent Province")
                            }
                            placeholder={`Describe the issue with Permanent Province`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.c_house_no != "" &&
                    application.c_house_no != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch onChange={(event) => handleChangeSwitch("Current House No.", "", event.target.checked)} />
                          <b>Current House No:</b>
                          {"  "}
                          {application.c_house_no}
                        </h6>
                        {visibleTextareas["Current House No."] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Current House No."
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Current House No.")
                            }
                            placeholder={`Describe the issue with Current House No.`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.c_street_no != "" &&
                    application.c_street_no != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch onChange={(event) => handleChangeSwitch("Current Street No.", "", event.target.checked)} />
                          <b>Current Street No:</b>
                          {"  "}
                          {application.c_street_no}
                        </h6>
                        {visibleTextareas["Current Street No."] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Current Street No."
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Current Street No.")
                            }
                            placeholder={`Describe the issue with Current Street No.`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.c_city != "" && application.c_city != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch onChange={(event) => handleChangeSwitch("Current City", "", event.target.checked)} />
                          <b>Current City:</b>
                          {"  "}
                          {application.c_city}
                        </h6>
                        {visibleTextareas["Current City"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Current City"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Current City")
                            }
                            placeholder={`Describe the issue with Current City`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.c_country != "" &&
                    application.c_country != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch onChange={(event) => handleChangeSwitch("Current Country", "", event.target.checked)} />
                          <b>Current Country:</b>
                          {"  "}
                          {application.c_country}
                        </h6>
                        {visibleTextareas["Current Country"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Current Country"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Current Country")
                            }
                            placeholder={`Describe the issue with Current Country`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.c_postal_code != "" &&
                    application.c_postal_code != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch onChange={(event) => handleChangeSwitch("Current Postal Code", "", event.target.checked)} />
                          <b>Current Postal Code:</b>
                          {"  "}
                          {application.c_postal_code}
                        </h6>
                        {visibleTextareas["Current Postal Code"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Current Postal Code"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Current Postal Code")
                            }
                            placeholder={`Describe the issue with Current Postal Code`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.c_province != "" &&
                    application.c_province != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch onChange={(event) => handleChangeSwitch("Current Province", "", event.target.checked)} />
                          <b>Current Province:</b>
                          {"  "}
                          {application.c_province}
                        </h6>
                        {visibleTextareas["Current Province"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Current Province"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Current Province")
                            }
                            placeholder={`Describe the issue with Current Province`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.emergency_contact_name != "" &&
                    application.emergency_contact_name != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch onChange={(event) => handleChangeSwitch("Emergency Contact Name", "", event.target.checked)} />
                          <b>Name of Emergency Contact:</b>
                          {"  "}
                          {application.emergency_contact_name}
                        </h6>
                        {visibleTextareas["Emergency Contact Name"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Emergency Contact Name"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Emergency Contact Name")
                            }
                            placeholder={`Describe the issue with Emergency Contact Name`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.emergency_contact_no != "" &&
                    application.emergency_contact_no != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch onChange={(event) => handleChangeSwitch("Emergency Contact No", "", event.target.checked)} />
                          <b>Contact No of Emergency Contact:</b>
                          {"  "}
                          {application.emergency_contact_no}
                        </h6>
                        {visibleTextareas["Emergency Contact No"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Emergency Contact No"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Emergency Contact No")
                            }
                            placeholder={`Describe the issue with Emergency Contact No`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.city_of_birth != "" &&
                    application.city_of_birth != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch onChange={(event) => handleChangeSwitch("City of Birth", "", event.target.checked)} />
                          <b>City of Birth:</b>
                          {"  "}
                          {application.city_of_birth}
                        </h6>
                        {visibleTextareas["City of Birth"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "City of Birth"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "City of Birth")
                            }
                            placeholder={`Describe the issue with City of Birth`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.country_of_permanent_residence != "" &&
                    application.country_of_permanent_residence != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch onChange={(event) => handleChangeSwitch("Country of Permanent Residence", "", event.target.checked)} />
                          <b>Country of Permanent Residence:</b>
                          {"  "}
                          {application.country_of_permanent_residence}
                        </h6>
                        {visibleTextareas["Country of Permanent Residence"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Country of Permanent Residence"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Country of Permanent Residence")
                            }
                            placeholder={`Describe the issue with Country of Permanent Residence`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.nationality != "" &&
                    application.nationality != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch onChange={(event) => handleChangeSwitch("Nationality", "", event.target.checked)} />
                          <b>Nationality:</b>
                          {"  "}
                          {application.nationality}
                        </h6>
                        {visibleTextareas["Nationality"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Nationality"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Nationality")
                            }
                            placeholder={`Describe the issue with Nationality`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.other_nationality != "" &&
                    application.other_nationality != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <Switch onChange={(event) => handleChangeSwitch("Other Nationality", "", event.target.checked)} />
                          <b>Other Nationality:</b>
                          {"  "}
                          {application.other_nationality}
                        </h6>
                        {visibleTextareas["Other Nationality"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "Other Nationality"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "Other Nationality")
                            }
                            placeholder={`Describe the issue with Other Nationality`}
                          />
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                    {application.disability != "" &&
                    application.disability != null ? (
                      <div className="col-md-4 mt-2">
                        <h6
                          style={{
                            fontWeight: "normal",
                          }}
                        >
                          <b>Disability:</b>
                          {"  "}
                          {application.disability}
                        </h6>
                      </div>
                    ) : (
                      ""
                    )}
                  </div>
                </div>
                {academics.length > 0 ? (
                  <div className="box mt-3">
                    <div className="row">
                      <Switch onChange={(event) => handleChangeSwitch("ACADEMICS", "", event.target.checked)} size="small" />
                      {visibleTextareas["ACADEMICS"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "ACADEMICS"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "ACADEMICS")
                            }
                            placeholder={`Describe the issue with ACADEMICS`}
                          />
                        )}
                        <h4>Academics:</h4>
                      {application.research_area != "" &&
                      application.research_area != null ? (
                        <div className="col-md-6 mt-2">
                          <h6
                            style={{
                              fontWeight: "normal",
                            }}
                          >
                            <b>Research Area:</b> {"  "}
                            {application.research_area}
                          </h6>
                        </div>
                      ) : (
                        ""
                      )}
                      {application.research_year != "" &&
                      application.research_year != null ? (
                        <div className="col-md-6 mt-2">
                          <h6
                            style={{
                              fontWeight: "normal",
                            }}
                          >
                            <b>Research Year:</b> {"  "}
                            {application.research_year}
                          </h6>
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
                              <th></th>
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
                                <td>
                                </td>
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
                    <Switch onChange={(event) => handleChangeSwitch("References", "", event.target.checked)} size="small" />
                      {visibleTextareas["References"] && (
                          <textarea
                            className="form-control"
                            value={
                              issueFields.find(
                                (field) =>
                                  field.fieldName === "References"
                              )?.issue || ""
                            }
                            onChange={(e) =>
                              handleTextareaChange(e, "References")
                            }
                            placeholder={`Describe the issue with References`}
                          />
                        )}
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
          <div className="col-md-4">
            <div className="card" style={{ width: "100%" }}>
              <div className="card-body">
                <h4>Applicant Attachments</h4>
                <hr />
                {application.applicant_image != "" ? (
                  <>
                    <h5>Applicant Image:</h5>
                    <img
                      src={
                        application.applicant_image
                      }
                      style={{
                        width: "100%",
                      }}
                    />
                  </>
                ) : (
                  ""
                )}
                {application.applicant_cnic_image != "" &&
                  application.applicant_cnic_image != null ? (
                  <>
                    <h5>Applicant Cnic Image:</h5>
                    <img
                      src={
                        application.applicant_cnic_image
                      }
                      style={{
                        width: "100%",
                      }}
                    />
                  </>
                ) : (
                  ""
                )}
                {application.father_cnic_image != "" &&
                  application.father_cnic_image != null ? (
                  <>
                    <h5>Father Cnic Image:</h5>
                    <img
                      src={
                        application.father_cnic_image
                      }
                      style={{
                        width: "100%",
                      }}
                    />
                  </>
                ) : (
                  ""
                )}
                {academics.length > 0 ? (
                  <>
                    <h5>Academics Attachments</h5>
                    {academics.map((academic, index) => (
                      <div key={index}>
                        <img
                          src={
                            academic.result_attactments
                          }
                          style={{
                            width: "100%",
                          }}
                        />
                      </div>
                    ))}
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

export default ViewApplication;
