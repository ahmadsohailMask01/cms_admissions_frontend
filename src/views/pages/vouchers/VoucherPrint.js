import { React, useRef, useState, useEffect } from 'react'
import { useParams } from 'react-router-dom';
import styles from "./TestSlip.module.css";
import PageLayout from "examples/LayoutContainers/PageLayout";
import { Divider } from 'semantic-ui-react';
import { Card, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
const BASE_URL = process.env.REACT_APP_BASE_URL;
const token = sessionStorage.getItem("token");
import { useReactToPrint } from 'react-to-print';

function VoucherPrint() {

    const pdfRef = useRef(null);

    const { application_id } = useParams();
    const navigate = useNavigate();
    const [test_data_application, setTestDataApplication] = useState([]);
    const [test_details, setTestDetails] = useState([]);

    const getTestData = async () => {
        const requestOptions = {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
        };
        await fetch(`${BASE_URL}/application/get_test_and_application_by_application_id/${application_id}`, requestOptions)
            .then((response) => response.json())
            .then((data) => {
                if (data.error && data.error === "Test not required") {
                    navigate(`/student-dashboard/1/`);
                } else {
                    setTestDataApplication(data.application);
                    setTestDetails(data.test);
                }
            })
            .catch((error) => {
                console.log(error);
            });
    };

    // const handleDownloadPDF = () => {
    //     const input = pdfRef.current

    //     html2pdf()
    //         .set({
    //             margin: 0.5,
    //             filename: 'Monthly-Report.pdf',
    //             image: { type: 'png', quality: 0.98 },
    //             html2canvas: { scale: 1, logging: true },
    //             jsPDF: { unit: 'mm', format: 'a3' },
    //         })
    //         .from(input)
    //         .save()
    // };

    const handlePrint = useReactToPrint({
        content: () => pdfRef.current,
    });

    // Initial Renderings
    useEffect(() => {
        getTestData();
    }, []);

    return (
        <div className={styles.container}>
            <button onClick={handlePrint}>Print</button>
            <PageLayout >
            <div >
              <div className="row">
                <div className="col-md-6">
                  <img
                    src="/temp_logo.png"
                    alt="Admission System"
                    className="logo_img"
                    style={{
                      width: "80%",
                      height: "100%",
                      marginLeft: "auto",
                      marginRight: "auto",
                    }}
                  />
                </div>

                <div style={{ padding: 35, display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
                  <h1 style={{ textAlign: 'center', color: 'black' }}><u>Prospectus Fee Voucher</u></h1>
                </div>

                <div className="col-md-6">
                  <h3><span style={{ color: 'black' }}>Name: </span><span><u>{first_name} {last_name}</u></span></h3>
                </div>

                <div className="col-md-6">
                  <h3><span style={{ color: 'black' }}>Phone: </span><span><u>{mobile_number}</u></span></h3>
                </div>


                <div className="col-md-6">
                  <div className="form-outline mt-3">
                    <h3>Voucher No : <u> {voucher_no}</u></h3>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="form-outline mt-3">
                    <h3>Form No : <u>{form_no}</u></h3>
                  </div>
                </div>

                <div className="col-md-12">
                  <h3>
                    Expiry Date: <u>{expiry_date}</u>
                  </h3>
                </div>

                <h5 style={{ color: 'black' }}>1. <span style={{ color: 'grey', fontSize: 13 }}> Fee must be deposited within due date.</span></h5>
                <h5 style={{ color: 'black' }}>2. <span style={{ color: 'grey', fontSize: 13 }}> Any kind of editing in this voucher is strictly prohibited.</span></h5>

              </div>
            </div>
            </PageLayout>
        </div>
    )
}

export default VoucherPrint
