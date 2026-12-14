import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./TestSlip.module.css";
import PageLayout from "examples/LayoutContainers/PageLayout";
import { Divider } from "semantic-ui-react";
import { Stack } from "@mui/material";
import { useReactToPrint } from "react-to-print";
import { Icon } from "semantic-ui-react";
import useQuery from "hooks/useQuery";
import QRCode from "react-qr-code";
const BASE_URL = process.env.REACT_APP_BASE_URL;
const token = sessionStorage.getItem("token");
import logo from "assets/images/BZU-logo.png";
import pcsir_logo from "assets/images/logo-pcsir.webp"
import pstc_lahore_logo from "assets/images/pstc_lahore.png"
import pstc_karachi_logo from "assets/images/pstc_karachi.png"
import pstc_daska_logo from "assets/images/cmft_daska.png"
import pstc_peshawar_logo from "assets/images/pstc_peshawer.png"
import pstc_quetta_logo from "assets/images/pstc_quetta.png"
import iiee_v1_logo from "assets/images/iiee_v1.png"

function TestSlip() {
  const navigate = useNavigate();
  const query = useQuery();
  const pdfRef = useRef(null);
  const application_id = query.get("a");
  const [application, setApplication] = useState({});
  const [mainLogo, setMainLogo] = useState(null);
  const [test, setTest] = useState([]);
  const [programs, setPrograms] = useState([]);
  const user = JSON.parse(sessionStorage.getItem('user'));

  useEffect(() => {
      if (user?.campus_name) {
        switch (user.campus_name) {
  
          case "PSTC Karachi":
            setMainLogo(pstc_karachi_logo);
            break;
  
          case "PSTC Lahore":
            setMainLogo(pstc_lahore_logo);
            break;
  
          case "PSTC Peshawar":
            setMainLogo(pstc_peshawar_logo);
            break;
  
          case "PSTC Quetta":
            setMainLogo(pstc_quetta_logo);
            break;
  
          case "CM&FT Daska":
            setMainLogo(pstc_daska_logo);
            break;
  
          case "IIEE/PSTC":
            setMainLogo(iiee_v1_logo);
            break;
  
          default:
            setMainLogo(pcsir_logo);
            break;
        }
      } else {
        setMainLogo(pcsir_logo);
      }
    }, []);

  // Function to print the PDF
  const handlePrint = useReactToPrint({
    content: () => pdfRef.current,
    documentTitle: "Test_Slip",
  });

  const getApplication = async () => {
    try {
      const response = await fetch(
        `${BASE_URL}/submit_application/entry_test_details/${application_id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const jsonData = await response.json();
      setApplication(jsonData.application);
      setTest(jsonData.test_data);
    } catch (error) {
      console.error("Error fetching application:", error);
    }
  };

  useEffect(() => {
    getApplication();
  }, []);

  // Component for individual test slip
  const TestSlipPage = ({ testData, isLast }) => (
    <div
      className={styles.testSlipPage}
      style={{ pageBreakAfter: isLast ? "auto" : "always" }}
    >
      {/* Header Section */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          {mainLogo ? (<img src={mainLogo} alt="University Logo" className={styles.logo} />) : "Loading Logo..."}
        </div>
        <div className={styles.headerCenter}>
          <h2 className={styles.universityName}>
            {user?.campus_name ?? "PCSIR"}
            <br />
            ONLINE Entery Test Form ({application?.batch_name})
          </h2>
        </div>
        <div className={styles.headerRight}>
          <div className={styles.qrCode}>
            <QRCode
              value={`Form No: ${application.id || ""}`}
              size={60}
              level="M"
              includeMargin={false}
            />
          </div>
          <div className={styles.formNumber}>
            <span className={styles.undergraduateLabel}>Undergraduate</span>
            <br />
            <strong>Form No. {application.id || ""}</strong>
          </div>
        </div>
      </div>

      {/* Title */}
      <div className={styles.title}>
        <h3>
          <u>University Admission Test / Roll No Slip / Admit Card</u>
        </h3>
        <h4>
          For<br /><br />
          {testData?.grouped_programs.map((program, index) => (
            <div key={index}>
              {program.base_name} - {program.department_name}
            </div>
          ))}
        </h4>
      </div>

      {/* Main Content Table */}
      <div className={styles.mainContent}>
        <table className={styles.admitTable}>
          <tbody>
            <tr>
              <td className={styles.labelCell}>Test Date</td>
              <td className={styles.valueCell}>
                {testData?.test_datetime && !isNaN(new Date(testData.test_datetime).getTime())
                  ? new Date(testData.test_datetime).toLocaleDateString(
                    "en-US",
                    {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    }
                  )
                  : "To be announced"}
              </td>
              <td rowSpan="6" className={styles.photoCell}>
                <div className={styles.photoContainer}>
                  <img
                    src={
                      application.applicant_image || "/api/placeholder/120/150"
                    }
                    alt="Applicant"
                    className={styles.applicantPhoto}
                  />
                </div>
              </td>
            </tr>
            <tr>
              <td className={styles.labelCell}>Arrival Time</td>
              <td className={styles.valueCell}>
                {testData?.test_datetime && !isNaN(new Date(testData.test_datetime).getTime())
                  ? new Date(
                    new Date(testData.test_datetime).getTime() -
                    60 * 60 * 1000
                  ).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })
                  : "To be announced"}
              </td>
            </tr>
            <tr>
              <td className={styles.labelCell}>Test Time</td>
              <td className={styles.valueCell}>
                {testData?.test_datetime && !isNaN(new Date(testData.test_datetime).getTime())
                  ? new Date(testData.test_datetime).toLocaleTimeString(
                    "en-US",
                    {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                    }
                  )
                  : "To be announced"}
              </td>
            </tr>
            <tr>
              <td className={styles.labelCell}>Candidate Name</td>
              <td className={styles.valueCell}>{application.name || ""}</td>
            </tr>
            <tr>
              <td className={styles.labelCell}>Father Name</td>
              <td className={styles.valueCell}>
                {application.father_name || ""}
              </td>
            </tr>
            <tr>
              <td className={styles.labelCell}>Address</td>
              <td className={styles.valueCell}>
                {application.permanent_address || ""}
              </td>
            </tr>
            <tr>
              <td className={styles.labelCell}>Test Center</td>
              <td className={styles.valueCell}>
                {testData?.test_location || "To be announced"}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div
        className={styles.description}
        dangerouslySetInnerHTML={{ __html: testData?.description || "" }}
      />
      {/* Instructions */}
      <div className={styles.instructions}>
        <h4>
          <strong>Note:</strong>
        </h4>
        <ol>
          <li>
            Please bring Original CNIC/Original Passport/Form B/Original
            Picture.
          </li>
          <li>
            Bring a printout of this Roll Slip because No Entry into test center
            without Roll Slip.
          </li>
          <li>
            Mobile Phone, Calculators or any Electronic device is not allowed in
            the Test Center
          </li>
          <li>
            No Candidates will be allowed to enter into the test centre without
            Face MASK. Please Follow the precautionary measure against the
            spread of COVID 19.
          </li>
          <li>
            Please bring Clipboard and Ball Point Black or Blue to tick mark the
            answers of MCQs. Lead Pencil is not allowed.
          </li>
          <li>
            Roll Number Slip is being issued Provisionally Subject to
            verification of Processing Test Fee.
          </li>
          <li>Please bring you own drinking water bottle with you.</li>
        </ol>
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <h4>
          <strong>Please take this slip with you at the time of test.</strong>
        </h4>
      </div>
    </div>
  );

  return (
    <div className={styles.container}>
      <PageLayout>
        <button
          onClick={() => {
            navigate(`/student-dashboard`);
          }}
          style={{ margin: "20px" }}
          className="btn btn-primary"
        >
          Go to Dashboard
        </button>
        <button
          onClick={handlePrint}
          style={{ margin: "20px" }}
          className="btn btn-primary"
        >
          <Icon name="print" /> Print Test Slip
        </button>

        <div ref={pdfRef} className={styles.printContainer}>
          {test.length > 0 ? (
            test.map((testItem, index) => (
              <TestSlipPage
                key={index}
                testData={testItem}
                isLast={index === test.length - 1}
              />
            ))
          ) : (
            <div className='text-center'>
              <h3>There are no tests available for your selected programs. Or You have not Select Campus Test in Test Section</h3>
            </div>
          )}
        </div>
      </PageLayout>
    </div>
  );
}

export default TestSlip;
