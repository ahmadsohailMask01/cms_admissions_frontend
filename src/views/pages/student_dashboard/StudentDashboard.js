import React, { useEffect, useState } from "react";
//import css file
import "./student_dashboard.css";
import Button from "@mui/material/Button";
import { InputText } from "primereact/inputtext";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useNavigate } from "react-router-dom";
import StudentDashboardLayout from "layouts/authentication/components/StudentDashboardLayout";
import PageLayout from "examples/LayoutContainers/PageLayout";
import BasicLayout from "layouts/authentication/components/ApplicationFromLayout";
import styles from "./studentDashboard.module.css";
import { Card } from "semantic-ui-react";
import AddIcon from "@mui/icons-material/Add";
import { useParams } from "react-router-dom";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import StudentNavbar from "components/StudentNavbar/StudentNavbar";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.white,
    color: theme.palette.common.black,
    fontWeight: 700,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 1,
  },
}));
function StudentDashboard() {
  const BASE_URL = process.env.REACT_APP_BASE_URL;
  const token = sessionStorage.getItem("token");
  const navigate = useNavigate();
  const { organization_id } = useParams();
  const [fullWidth, setFullWidth] = useState(true);
  const [maxWidth, setMaxWidth] = useState('md');
  //States
  const [campaigns, setCampaigns] = useState([{}]);
  const [applications, setApplications] = useState([{}]);
  const [application_ids, setApplicationIds] = useState([]);
  const [normal_issues, setNormalIssues] = useState([]);
  const [academic_issues, setAcademicIssues] = useState([]);
  const [user, setUser] = useState({});
  const [showIssuesModal, setShowIssuesModal] = useState(false);
  //End States

  const showModal = (id) => {
    getIssues(id);
    setShowIssuesModal(true);
  };

  const handleOkIssuesModal = () => {
    setShowIssuesModal(false);
  };

  const handleCancelIssuesModal = () => {
    setShowIssuesModal(false);
  };

  //Functions
  const getCampaigns = async () => {
    const requestOptions = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    await fetch(BASE_URL + `/api/campaign/get_active_campaigns`, requestOptions)
      .then((response) => response.json())
      .then((data) => {
        console.log("Active Campaigns: ", data);
        
        setCampaigns(data.campaigns);
      })
      .catch((error) => console.log(error));
  };
  const handleSignoutClick = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("permissions");
    window.location.href = "/";
  };
  const handleCreateNewApplication = (campaign_id) => {
    let data = {
      campaign_id: campaign_id,
    };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    };
    fetch(BASE_URL + "/api/application/create_application", requestOptions)
      .then((response) => response.json())
      .then((data) => {
        // console.log(data);
        getApplications();
        let application_id = data.application_id;
        console.log(application_id);
        navigate(`/application_form/${application_id}/${data.form_id}`);
      })
      .catch((error) => console.log(error));
  };
  const handleContinueApplication = (application_id, form_id) => {
    navigate(`/application_form/${application_id}/${form_id}`);
  };

  const handlePrintButton = (application_id) => {
    navigate(`/test-slip/${application_id}/`);
  };
  const handleContinueApplication2 = (campaign_id) => {
    //get application id by campaign id and user id from applications
    let application_id = 0;
    let form_id = 0;
    applications.map((application) => {
      if (
        application.campaign_id === campaign_id &&
        application.user_id === user.id
      ) {
        application_id = application.id;
        form_id = application.form_id;
      }
    });
    navigate(`/application_form/${application_id}/${form_id}`);
  };
  const getApplications = async () => {
    const requestOptions = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    //get applications by user id
    await fetch(BASE_URL + "/api/application/get_applications", requestOptions)
      .then((response) => response.json())
      .then((data) => {
        setApplications(data.applications);
        let application_ids = [];
        data.applications.map((application) => {
          application_ids.push(application.campaign_id);
        });
        setApplicationIds(application_ids);
      })
      .catch((error) => console.log(error));
  };

  const getIssues = async (id) => {
    console.log('Id', id);
    const requestOptions = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    await fetch(BASE_URL + `/api/application/get_issues_by_application/${id}`, requestOptions)
      .then((response) => response.json())
      .then((data) => {
        setNormalIssues(data.normal_issues);
        setAcademicIssues(data.academic_issues);
      })
      .catch((error) => console.log(error));
  };
  //End Functions
  //useEffects
  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      window.location.href = `/student-login/${organization_id}`;
    }
  });
  useEffect(() => {
    getCampaigns();
    let user = JSON.parse(sessionStorage.getItem("user"));
    setUser(user);
    getApplications();
    //remove all navigation history
    window.onpopstate = function () {
      window.history.forward();
    };
  }, []);

  return (
    <div>
      <div className={styles.container}>
        <StudentNavbar organization_id={organization_id}/>
        <BasicLayout>
          <div className="row">
            <div className="mt-3">
              <Card style={{ width: "190%", height: "80%" }}>
                <div className="card-body">
                  <p className="h5 mb-4 text-red-500 font-bold">
                    Please carefully select the appropriate admission campaign
                    below for which you intend to submit the admission
                    application.
                    <br />
                    Click on Create New Application button for that campaign to
                    start your admission application.
                  </p>
                  {campaigns.map((campaign) => (
                    <div key={campaign.id} className="box mt-3">
                      <div className="row">
                        <div className="col-md-6 col-sm-12 col-xs-12">
                          <p className="h5 text-grey-800">
                            {campaign.name} - {campaign.campaign_type_name}
                          </p>
                          <span className="text-grey-400">
                            {/* Format it only date show */}
                            End Date:{" "}
                            {new Date(campaign.end_date).toLocaleDateString()}
                          </span>
                          <br />
                        </div>
                        <div className="col-md-6 col-sm-12 col-xs-12">
                          {application_ids.includes(campaign.id) ? (
                            <button
                              className="ui primary button float-end"
                            // onClick={() =>
                            //   handleContinueApplication2(campaign.id)
                            // }
                            >
                              Continue Application From Previous Applicantion
                              Section
                              <i className="arrow alternate circle right outline icon"></i>
                            </button>
                          ) : (
                            <button
                              className="ui primary button float-end"
                              onClick={() =>
                                handleCreateNewApplication(campaign.id)
                              }
                            >
                              <i className="plus icon"></i>Create New
                              Application
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  <p className="h5 text-grey-800 mt-5 font-bold">
                    Applicant Profile
                  </p>
                  <span className="text-grey-400 font-extralight">
                    Your basic profile information.
                  </span>
                  <div className="box mt-3 text-center">
                    <div className="row">
                      <div className="col-md-4 col-sm-12 col-xs-12">
                        <p className="h5 text-grey-800">First Name</p>
                        <span className="text-grey-400">{user.first_name}</span>
                        <br />
                      </div>
                      <div className="col-md-4 col-sm-12 col-xs-12">
                        <p className="h5 text-grey-800">Last Name</p>
                        <span className="text-grey-400">{user.last_name}</span>
                        <br />
                      </div>
                      <div className="col-md-4 col-sm-12 col-xs-12">
                        <p className="h5 text-grey-800">Email</p>
                        <span className="text-grey-400">{user.email}</span>
                        <br />
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
              <Card style={{ width: "190%", height: "60%", marginTop: "4%" }}>
                <div className="card-body">
                  <p className="h5 text-grey-800 font-bold mb-4">
                    Previous Applications
                  </p>
                  <div className="box">
                    <table
                      className="table"
                      style={{
                        width: "100%",
                        fontSize: "14px",
                      }}
                    >
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Registration Date</th>
                          <th>Applicant ID</th>
                          <th>Campaign</th>
                          <th>1st Preference</th>
                          <th>2nd Preference</th>
                          <th>3rd Preference</th>
                          <th>Actions</th>
                          <th>Print Test Slip</th>
                          <th>Issues</th>
                        </tr>
                      </thead>
                      <tbody>
                        {applications.map((application) => (
                          <tr key={application.id}>
                            <td>{application.id}</td>
                            <td>{new Date(application.created_at).toLocaleDateString()}</td>
                            <td>{application.id}</td>
                            <td>
                              {`${application.campaign_name} - ${application.campaign_type} - ${application.campus_name}`}
                            </td>
                            <td>{application.first_preference_name}</td>
                            <td>{application.second_preference_name}</td>
                            <td>{application.third_preference_name}</td>
                            <td>
                              {application.is_completed === 0 ? (
                                <button
                                  className="ui primary button"
                                  size="small"
                                  onClick={() =>
                                    handleContinueApplication(
                                      application.id,
                                      application.form_id
                                    )
                                  }
                                >
                                  Continue Application
                                </button>
                              ) : (
                                <button
                                  className="ui primary button"
                                  size="small"
                                // onClick={() => handleContinueApplication(application.id, application.form_id)}
                                >
                                  Completed
                                </button>
                              )}
                            </td>
                            <td>
                            <button
                                  className="ui primary button"
                                  size="small"
                                  onClick={() => handlePrintButton(application.id)}
                                >
                                  Print Test Slip
                                </button>
                            </td>
                            <td>
                            {
                              application.is_verified === 2 ? (
                                <button
                                  className="ui primary button"
                                  size="small"
                                  onClick={() => showModal(application.id)}
                                >
                                  Issues
                                </button>
                              ) : null
                            }
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <Dialog
            fullWidth={fullWidth}
            maxWidth={maxWidth}
            open={showIssuesModal}
            onClose={handleCancelIssuesModal}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
          >
            {/* <DialogTitle id="alert-dialog-title">
              {"Application Issues"}
            </DialogTitle> */}
            <DialogContent>
              
            <h2><u>Normal Issues</u></h2>
              {normal_issues.map((iss) => (
                <div key={iss.id}>
                  {
                    iss.applicant_image_issue === null ? null : (
                      <h4><span style={{color: "black"}}>‣ Applicant Image Issue:</span> {iss.applicant_image_issue}</h4>
                    )
                  }
                  {
                    iss.applicant_cnic_issue === null ? null : (
                      <h4><span style={{color: "black"}}>‣ Applicant CNIC Issue:</span> {iss.applicant_cnic_issue}</h4>
                    )
                  }
                  {
                    iss.father_cnic_issue === null ? null : (
                      <h4><span style={{color: "black"}}>‣ Father CNIC Issue:</span> {iss.father_cnic_issue}</h4>
                    )
                  }
                  {
                    iss.other_issue === null ? null : (
                      <h4><span style={{color: "black"}}>‣ Other Issues:</span> {iss.other_issue}</h4>
                    )
                  }
                </div>
              ))}
              <br></br>
              <h2><u>Academic Issues</u></h2>
              {academic_issues.map((iss) => (
                <div key={iss.id}>
                  <h4><span style={{color: "black"}}>‣ {iss.degree_level}:</span> {iss.issue}</h4>
                </div>
              ))}
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCancelIssuesModal} autoFocus>
                Close
              </Button>
            </DialogActions>
          </Dialog>

        </BasicLayout>
      </div>
    </div>
  );
}

export default StudentDashboard;
