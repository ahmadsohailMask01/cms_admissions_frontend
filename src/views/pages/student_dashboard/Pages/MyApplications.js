import React, { useState, useEffect } from "react";
import { Container, Menu, Icon, Card, Grid } from "semantic-ui-react";
import { Button, Typography } from "@mui/material";
import PageLayout from "examples/LayoutContainers/PageLayout";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import * as Icons from "react-bootstrap-icons";
import ProgressBar from "../Components/ProgressBar";
import Navbar from "../Components/Navbar";
import ApplicationBar from "examples/Navbars/ApplicationBar";
import { Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";
import ApplicationFormPrint from "./ApplicationFormPrint";
import GetApplications from "./GetApplications";
import VoucherDialog from "./VoucherDialog";

const MyApplications = () => {
  const navigate = useNavigate();
  const [myApplications, setMyApplications] = useState([]);
  const [admissionVoucher, setAdmissionVoucher] = useState({});
  const [latestApplication, setLatestApplication] = useState({});
  const [application_id,setApplicationId] = useState("");
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(sessionStorage.getItem("user"));
  const { organization_id } = useParams();
  const BASE_URL = process.env.REACT_APP_BASE_URL;
  const token = sessionStorage.getItem("token");
  const [open, setOpen] = useState(false);
  const [voucherModal, setVoucherModal] = useState(false);
  const handleOpen = (application_id) => {
    setApplicationId(application_id);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

const getApplications = async () => {
  const requestOptions = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  };
  
try {
  const response = await fetch(`${BASE_URL}/application/get_applications_v2`, requestOptions);
  const data = await response.json();
  if(!response.ok) {
    throw new Error("Network response was not ok");
  } else {
    setMyApplications(data.applications);
    setLatestApplication(data.applications[0] || {});
  }

} catch (error) {
  console.error("Error fetching applications:", error);
} finally {
  setLoading(false);
}

  };
  const generateVoucher = async (application_id) => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/fee_voucher/generate_application_form_voucher/${application_id}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data.admission_voucher;
    } catch (error) {
      console.error("Error generating voucher:", error);
      throw error;
    }
  };

  const handleOpenVoucherModal = async (id) => {
    try {
      const voucher = await generateVoucher(id);
      setAdmissionVoucher(voucher);
      setVoucherModal(true);
    } catch (error) {
      console.error("Error generating voucher:", error);
      alert("Error generating voucher");
    }
  };
    const handleCloseVoucherModal = () => {
    setVoucherModal(false);
  };
  useEffect(() => {
    getApplications();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <PageLayout>
      <div>
        <Navbar/>
        <Container style={{ marginTop: "2em" }}>
          <ApplicationBar title="Welcome to PCSIR Admission Portal" />
        </Container>

        {/* All Applications */}
        <Container style={{ marginTop: "2em" }}>
          <h5
            style={{
              fontFamily: "Helvetica, Arial, sans-serif",
              marginBottom: "1em",
            }}
          >
            All Applications
          </h5>
          <div
            style={{ borderBottom: "1px solid #ccc", marginBottom: "1em" }}
          ></div>
          {myApplications.length > 0 ? (
          <Grid stackable columns={3}>
            {myApplications.map((application) => (
              <Grid.Column key={application.id}>
                <Card
                  style={{
                    backgroundColor: "white",
                    color: "#28166F",
                    borderRadius: "10px",
                    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                    fontFamily: "Helvetica, Arial, sans-serif",
                    border: "1px solid #28166F",
                    //hieght of all card should be same 
                    height: "100%",
                    width: "100%",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                    cursor: "default"
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = "0 8px 16px rgba(0,0,0,0.12)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.1)";
                  }}
                >
                  <Card.Content textAlign="center">
                  <ProgressBar percentage={application.percentage} />
                    <Icon
                      name="file alternate outline"
                      size="huge"
                      style={{ color: "#28166F" }}
                    />
                    <Card.Header style={{ marginTop: "1em", fontSize: "1em" }}>
                      Your Application for {application.campaign_name}
                    </Card.Header>
                    <button
                       style={{
                        backgroundColor: application.cannot_edit ? "#28166F" : "#28166F", // Change color if disabled
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        width: "100%",
                        padding: "5px",
                        cursor: application.cannot_edit ? "not-allowed" : "pointer", // Change cursor if disabled
                        fontSize: "14px",
                      }}
                      disabled={application.cannot_edit} // Correct usage of disabled attribute
                      onClick={() => {
                        navigate(
                          `/pcsir-application-form?a=${application.id}&type=${application.application_type}`
                        );
                        // navigate(
                        //   `/pcsir-application-form?a=${application.id}&type=IIEE/PSTC`
                        // );
                      }}
                    >
                      {application.cannot_edit ? (
                        <>
                          Application Completed <Icon name="check" />
                        </>
                      ) : (
                        <>
                          View Application <Icon name="arrow right" />
                        </>
                      )}
                    </button>
                    {application.percentage >=80 && (
                      <>
                    <button 
                     style={{
                      marginTop: "1em",
                      backgroundColor:"#28166F", // Change color if disabled
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      width: "100%",
                      padding: "5px",
                      cursor:"pointer", // Change cursor if disabled
                      fontSize: "14px",
                    }}
                    onClick={() => handleOpen(application.id)}
                    >
                      View Application form
                    </button>
                    </>
                    )}
                    {application.percentage >= 80 && (
                    <>
                      <button
                        style={{
                          marginTop: "1em",
                          backgroundColor: "#28166F",
                          color: "white",
                          border: "none",
                          borderRadius: "4px",
                          width: "100%",
                          padding: "5px",
                          cursor: "pointer",
                          fontSize: "14px",
                        }}
                        onClick={() => {
                          navigate(
                            `/test-slip?a=${application.id}`
                          );
                        }}
                      >
                        Download Test Slip <Icon name="download" />
                      </button>
                      <Typography variant="h6" style={{ marginTop: "1em" }}>
                      Admission Status: {application.admission_status} <br />
                      Processing Fee Status: {application.payment_status}<br />
                      Processing Paid Amount: {application.paid_amount} PKR<br />
                      Processing Remaining Amount: {application.remaining_amount} PKR
                      {application.remaining_amount > 0 && (
                        <>
                          <button
                            style={{
                              marginTop: "1em",
                              backgroundColor: "#28166F",
                              color: "white",
                              border: "none",
                              borderRadius: "4px",
                              width: "100%",
                              padding: "5px",
                              cursor: "pointer",
                              fontSize: "14px",
                            }}
                            onClick={() => {handleOpenVoucherModal(application.id)}}
                          >
                            Generate Voucher
                          </button>
                        </>
                      )}
                    </Typography>
                    </>
                    )}
                  </Card.Content>
                </Card>
              </Grid.Column>
            ))}
          </Grid>
           ) : (
            <div style={{ textAlign: "center", marginTop: "2em" }}>
              No applications found.Just apply in Programs Section
            </div>
          )}
        </Container>
      </div>
            {/* Dialog for displaying the application form */}
            <Dialog open={open} onClose={handleClose} fullWidth maxWidth="lg">
        <DialogTitle>Your Application Form</DialogTitle>
        <DialogContent>
        <div className="box-scroll">
                   
                    <ApplicationFormPrint id={application_id} /> 
                    {/* <GetApplications id={application_id} />  */}
          </div>
        </DialogContent>
        <DialogActions style={{ padding: "20px", borderTop: "1px solid #f0f2f5" }}>
          <Button onClick={handleClose} color="primary" variant="outlined">
            Close
          </Button>
        </DialogActions>
      </Dialog>
       <VoucherDialog
              voucherModal={voucherModal}
              handleCloseVoucherModal={handleCloseVoucherModal}
              admissionVoucher={admissionVoucher}
            />
    </PageLayout>
  );
};

export default MyApplications;
