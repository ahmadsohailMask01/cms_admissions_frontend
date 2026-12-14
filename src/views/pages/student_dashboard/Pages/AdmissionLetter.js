import React, {useState} from "react";
import { Box, Typography, Paper, Divider, Button } from "@mui/material";
import { useParams } from "react-router-dom";
import logo from "assets/images/Logo-BZU.png";;
import "./letter.css";
import PageLayout from "examples/LayoutContainers/PageLayout";
import { useEffect } from "react";
const BASE_URL = process.env.REACT_APP_BASE_URL;

const AdmissionLetter = () => {
  const { selected_id } = useParams();
  const [data, setData] = useState([]); 
  const getAddmissionLetterData = async () => {
    // console.log(selected_id);
    try {
      const response = await fetch(
        `${BASE_URL}/application/get_admission_letter_details/${selected_id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      const result = await response.json();
      setData(result.admission_letter);
    } catch (error) {
      console.log(error);
    }
  };
  const details = {
    applicant: {
      id: data.application_id,
      name: data.name,
      mobile: data.mobile_number,
      guardian: data.guardian_name,
      address: data.postal_address,
    },
    university: {
      name: "Bahauddin Zakariya University",
      program: data.program_name,
      campus: data.department_name,
    },
    admission: {
      program: data.program_name,
      feeSubmissionDate: new Date(data.due_date).toLocaleDateString(),
      printDate: new Date(data.print_date).toLocaleDateString(),
    },
    bankDetails: "Bank Al-Habib USD A/C# 0044-0418-000060-75-7",
  };

  const handlePrint = () => {
    window.print();
  };
 useEffect(() => {
    getAddmissionLetterData();
  }, []);
  return (
    <PageLayout>
      <Paper className="paper-container">
      <Box textAlign="center">
          <Button variant="contained" color="primary" onClick={handlePrint} className="print-button-container">
            Print Admission Letter
          </Button>
        </Box>
        {/* Header with Details and Logo */}
        <Box className="header-box">
          {/* Left Box with Applicant Details */}
          <Box className="applicant-details">
            <Typography variant="body1" className="details">
              Application ID:<strong> {details.applicant.id}</strong>
            </Typography>
            <Typography variant="body1" className="details">
              Full Name:<strong> {details.applicant.name}</strong>
            </Typography>
            <Typography variant="body1" className="details">
              Mobile Number:<strong> {details.applicant.mobile}</strong>
            </Typography>
            <Typography variant="body1" className="details">
              Guardian Name:<strong> {details.applicant.guardian}</strong>
            </Typography>
            <Typography variant="body1" className="details">
              Postal Address:<strong> {details.applicant.address}</strong>
            </Typography>
          </Box>

          {/* Right Logo */}
          <Box component="img" src={logo} alt="Logo" className="logo" />
        </Box>

        {/* Date and University Information */}
        <Box className="date-university">
          <Typography variant="body2" className="date-Uni">
            Date:<strong> {details.admission.printDate}</strong>
          </Typography>
          <Typography variant="body1">{details.university.name}</Typography>
          <Typography variant="body1">{details.university.program}</Typography>
        </Box>

        {/* Letter Content */}
        <Typography variant="h5" className="letter-title">
          Letter of Admission
        </Typography>

        <Divider className="divider" />

        <Typography variant="body1" paragraph className="applicant">
          Dear <strong>{details.applicant.name}</strong>,
        </Typography>
        <Typography variant="body1" className="para" paragraph>
          We are pleased to inform you that the Admission Committee has selected
          you for provisional admission in{" "}
          <strong>{details.admission.program}</strong> programme for
          the <strong>{details.university.campus}</strong>, The Bahauddin
          Zakariya University.
        </Typography>

        {/* Admission Details */}
        <Typography className="details-box2 notes">
          Please Note the following Details:
        </Typography>
        <Box className="details-note">
          <Typography variant="body1" className="details-box1">
            Applicant ID:<strong> {details.admission.program}</strong>
          </Typography>
          <Typography variant="body1" className="details-box1">
            Admission Program:<strong> {details.admission.program}</strong>
          </Typography>
          <Typography variant="body1" className="details-box1">
            Fee Submission Deadline:
            <strong> {details.admission.feeSubmissionDate}</strong>
          </Typography>
         
        </Box>

        {/* Admission Requirements */}
        <Typography variant="body1" gutterBottom className="notes">
          Your admission is provisional and subject to the fulfillment of the
          following requirements:
        </Typography>
        <ul style={{ marginBottom: "20px", }}>
          <li>
            <Typography variant="body1" className="notes">
              Meeting minimum eligibility requirements of the programme.
            </Typography>
          </li>
          <li>
            <Typography variant="body1" className="notes">
              Payment of fee within due date.
            </Typography>
          </li>
          <li>
            <Typography variant="body1" className="notes">
              Verification of testimonials and submission of result
              cards/certificates within 3 weeks after declaration of result.
            </Typography>
          </li>
        </ul>

        {/* Fee Submission */}
        <Typography variant="body1" className="fee-sub notes">
          Please find attached the Fee Voucher which you are required to deposit
          along with the requisite fee at the following banks, no later than the
          above-mentioned due date. Failure to submit the fee on time shall
          result in the cancellation of admission and the same will be offered
          to the next candidate in waiting.
        </Typography>
        <Typography paragraph className="fee-details">
          {details.bankDetails}
        </Typography>
        <Typography variant="body1" paragraph className="notes">
          We look forward to your professional development under the guidance of
          highly qualified faculty and staff of The Bahauddin Zakariya
          University.
        </Typography>
        <Typography variant="body1" className="notes">With best wishes,</Typography>

        {/* Signature */}
        <Typography variant="body1" className="signature">
          Yours Sincerely,
        </Typography>
        <Typography variant="body1" className="notes">Director Admission</Typography>
        <Typography variant="body1" className="notes">{details.university.name}</Typography>

       
      </Paper>
    </PageLayout>
  );
};

export default AdmissionLetter;
