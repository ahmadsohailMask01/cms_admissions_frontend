import { React, useRef, useState, useEffect } from 'react'
import { useParams } from 'react-router-dom';
import styles from "./PreviewVoucher.module.css";
import PageLayout from "examples/LayoutContainers/PageLayout";
// import { Divider } from 'semantic-ui-react';
import { Card, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useReactToPrint } from 'react-to-print';
import Grid from '@mui/material/Grid';
import Divider from '@mui/material/Divider';

const BASE_URL = process.env.REACT_APP_BASE_URL;
const token = sessionStorage.getItem("token");

function PreviewVoucher() {

    const pdfRef = useRef(null);
    const navigate = useNavigate();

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

    return (
        <div className={styles.container}>
            {/* <button onClick={handleDownloadPDF}>PDF</button> */}
            <button onClick={handlePrint}>Print</button>
            <PageLayout >
                <div ref={pdfRef}>
                    <Grid container>

                        <Grid item xs={4} padding={2}>
                            <Stack direction="column" justifyContent="flex-start" alignItems="center" spacing={1}>
                                <h1 className={styles.headings}>THE UNIVERSITY OF LAHORE</h1>
                                <h6 className={styles.headings_two}>Defence Road Campus, 1-km Defence Rd. Near Bhobtian Chowk Raiwind Rd, Lahore, Pakistan.</h6>
                                <h6 className={styles.headings_two}>Ph.: 042 111 865 865, Email: fee.admissions@uol.edu.pk</h6>
                                <h6 className={styles.headings_three}>BANK COPY</h6>
                                <h6 className={styles.headings_three}>Bank Al-Habib Ltd A/C# 0080-900158-01</h6>
                                <h6 className={styles.headings_three}>Allied Bank Ltd A/C# PKR1674300015322 (Bill Type 125)</h6>
                                <h6 className={styles.headings_three}>Bank Islami A/C# LinkIslami</h6>
                                <h6 className={styles.headings_four}>NEW ADMISSION</h6>
                            </Stack>

                            <Stack direction="row" justifyContent="space-between" alignItems="center" paddingTop={3}>
                                <h6 className={styles.bill_heading}>Bill No: <u>000000000000</u></h6>
                                <h6 className={styles.bill_heading}>Due Date: <u>30-01-2024</u></h6>
                            </Stack>

                            <Stack direction="column" justifyContent="flex-start" alignItems="flex-start" spacing={1} paddingTop={1}>
                                <h6 className={styles.details_heading}>Bill Date: <u>30-01-2024</u></h6>
                                <h6 className={styles.details_heading}>Applicant ID: <u>000000</u></h6>
                                <h6 className={styles.details_heading}>Applicant Name: <u>Applicant Name</u></h6>
                                <h6 className={styles.details_heading}>Father Name: <u>Father Name</u></h6>
                                <h6 className={styles.details_heading}>Department: <u>Department of Computer Sciences and Information Technology</u></h6>
                                <h6 className={styles.details_heading}>Degree: <u>Bachelor of Science in Computer Science (BSCS)</u></h6>
                                <h6 className={styles.details_heading}>Session: <u>Lahore Spring 2024 - Campaign 1</u></h6>
                                <h6 className={styles.details_heading}>Remarks: <u>New Admission</u></h6>
                            </Stack>

                            <Stack direction="row" justifyContent="space-between" alignItems="center" paddingTop={2}>
                                <h6 className={styles.bill_heading}>Description</h6>
                                <h6 className={styles.bill_heading}>Amount(PKR/Rs.)</h6>
                            </Stack>

                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <h6 className={styles.details_heading}>Registration Fee</h6>
                                <h6 className={styles.details_heading}>20,000</h6>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <h6 className={styles.details_heading}>Tuition Fee</h6>
                                <h6 className={styles.details_heading}>152,000</h6>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <h6 className={styles.details_heading}>Enrollment Fee</h6>
                                <h6 className={styles.details_heading}>3,500</h6>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <h6 className={styles.details_heading}>Examination Fee</h6>
                                <h6 className={styles.details_heading}>3,500</h6>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <h6 className={styles.details_heading}>Societies & Club Fee</h6>
                                <h6 className={styles.details_heading}>2,500</h6>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <h6 className={styles.details_heading}>Medical Diagnostics Charges	</h6>
                                <h6 className={styles.details_heading}>500</h6>
                            </Stack>

                            <Stack direction="row" justifyContent="flex-end" alignItems="center">
                                <h6 className={styles.details_heading}>Gross Fee: </h6>
                                <h6 className={styles.details_heading}><u>182,000</u></h6>
                            </Stack>
                            <Stack direction="row" justifyContent="flex-end" alignItems="center">
                                <h6 className={styles.details_heading}>Advance Tax @ 5% u/s 236I of ITO 2001: </h6>
                                <h6 className={styles.details_heading}><u>0</u></h6>
                            </Stack>
                            <Stack direction="row" justifyContent="flex-end" alignItems="center">
                                <h6 className={styles.details_heading}>Grand Total: </h6>
                                <h6 className={styles.details_heading}><u>182,000</u></h6>
                            </Stack>


                            <h6 className={styles.bill_heading}>Note: </h6>
                            <h6 className={styles.notes_heading}>• All fees paid are non-refundable & non-transferable to another person and can be changed without prior notice.</h6>
                            <h6 className={styles.notes_heading}>• The fee voucher issued is valid only for this admission.</h6>
                            <h6 className={styles.notes_heading}>• Voucher to be paid by due date.</h6>
                            <h6 className={styles.notes_heading}>• Account Title for payment by Demand Draft / Pay Order is &quot;The University of Lahore UCMD&quot;</h6>
                            <h6 className={styles.notes_heading}>• Withholding tax @ 5% leviable on Inactive taxpayer under section 236I of the ITO, 2001 where annual fee exceeds Rs. 200,000/-.</h6>
                            <h6 className={styles.notes_heading}>• If you have any further inquiry in this regard, please feel free to contact the accounts/admission office.</h6>

                            <Stack direction="row" justifyContent="space-between" alignItems="center" paddingTop={1}>
                                <h6 className={styles.bill_heading}><u>Bank Stamp</u></h6>
                                <h6 className={styles.bill_heading}><u>Fee Accountant</u></h6>
                            </Stack>
                        </Grid>

                        <Grid item xs={4} padding={2}>
                            <Stack direction="column" justifyContent="flex-start" alignItems="center" spacing={1}>
                                <h1 className={styles.headings}>THE UNIVERSITY OF LAHORE</h1>
                                <h6 className={styles.headings_two}>Defence Road Campus, 1-km Defence Rd. Near Bhobtian Chowk Raiwind Rd, Lahore, Pakistan.</h6>
                                <h6 className={styles.headings_two}>Ph.: 042 111 865 865, Email: fee.admissions@uol.edu.pk</h6>
                                <h6 className={styles.headings_three}>BANK COPY</h6>
                                <h6 className={styles.headings_three}>Bank Al-Habib Ltd A/C# 0080-900158-01</h6>
                                <h6 className={styles.headings_three}>Allied Bank Ltd A/C# PKR1674300015322 (Bill Type 125)</h6>
                                <h6 className={styles.headings_three}>Bank Islami A/C# LinkIslami</h6>
                                <h6 className={styles.headings_four}>NEW ADMISSION</h6>
                            </Stack>

                            <Stack direction="row" justifyContent="space-between" alignItems="center" paddingTop={3}>
                                <h6 className={styles.bill_heading}>Bill No: <u>000000000000</u></h6>
                                <h6 className={styles.bill_heading}>Due Date: <u>30-01-2024</u></h6>
                            </Stack>

                            <Stack direction="column" justifyContent="flex-start" alignItems="flex-start" spacing={1} paddingTop={1}>
                                <h6 className={styles.details_heading}>Bill Date: <u>30-01-2024</u></h6>
                                <h6 className={styles.details_heading}>Applicant ID: <u>000000</u></h6>
                                <h6 className={styles.details_heading}>Applicant Name: <u>Applicant Name</u></h6>
                                <h6 className={styles.details_heading}>Father Name: <u>Father Name</u></h6>
                                <h6 className={styles.details_heading}>Department: <u>Department of Computer Sciences and Information Technology</u></h6>
                                <h6 className={styles.details_heading}>Degree: <u>Bachelor of Science in Computer Science (BSCS)</u></h6>
                                <h6 className={styles.details_heading}>Session: <u>Lahore Spring 2024 - Campaign 1</u></h6>
                                <h6 className={styles.details_heading}>Remarks: <u>New Admission</u></h6>
                            </Stack>

                            <Stack direction="row" justifyContent="space-between" alignItems="center" paddingTop={2}>
                                <h6 className={styles.bill_heading}>Description</h6>
                                <h6 className={styles.bill_heading}>Amount(PKR/Rs.)</h6>
                            </Stack>

                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <h6 className={styles.details_heading}>Registration Fee</h6>
                                <h6 className={styles.details_heading}>20,000</h6>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <h6 className={styles.details_heading}>Tuition Fee</h6>
                                <h6 className={styles.details_heading}>152,000</h6>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <h6 className={styles.details_heading}>Enrollment Fee</h6>
                                <h6 className={styles.details_heading}>3,500</h6>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <h6 className={styles.details_heading}>Examination Fee</h6>
                                <h6 className={styles.details_heading}>3,500</h6>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <h6 className={styles.details_heading}>Societies & Club Fee</h6>
                                <h6 className={styles.details_heading}>2,500</h6>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <h6 className={styles.details_heading}>Medical Diagnostics Charges	</h6>
                                <h6 className={styles.details_heading}>500</h6>
                            </Stack>

                            <Stack direction="row" justifyContent="flex-end" alignItems="center">
                                <h6 className={styles.details_heading}>Gross Fee: </h6>
                                <h6 className={styles.details_heading}><u>182,000</u></h6>
                            </Stack>
                            <Stack direction="row" justifyContent="flex-end" alignItems="center">
                                <h6 className={styles.details_heading}>Advance Tax @ 5% u/s 236I of ITO 2001: </h6>
                                <h6 className={styles.details_heading}><u>0</u></h6>
                            </Stack>
                            <Stack direction="row" justifyContent="flex-end" alignItems="center">
                                <h6 className={styles.details_heading}>Grand Total: </h6>
                                <h6 className={styles.details_heading}><u>182,000</u></h6>
                            </Stack>


                            <h6 className={styles.bill_heading}>Note: </h6>
                            <h6 className={styles.notes_heading}>• All fees paid are non-refundable & non-transferable to another person and can be changed without prior notice.</h6>
                            <h6 className={styles.notes_heading}>• The fee voucher issued is valid only for this admission.</h6>
                            <h6 className={styles.notes_heading}>• Voucher to be paid by due date.</h6>
                            <h6 className={styles.notes_heading}>• Account Title for payment by Demand Draft / Pay Order is &quot;The University of Lahore UCMD&quot;</h6>
                            <h6 className={styles.notes_heading}>• Withholding tax @ 5% leviable on Inactive taxpayer under section 236I of the ITO, 2001 where annual fee exceeds Rs. 200,000/-.</h6>
                            <h6 className={styles.notes_heading}>• If you have any further inquiry in this regard, please feel free to contact the accounts/admission office.</h6>

                            <Stack direction="row" justifyContent="space-between" alignItems="center" paddingTop={1}>
                                <h6 className={styles.bill_heading}><u>Bank Stamp</u></h6>
                                <h6 className={styles.bill_heading}><u>Fee Accountant</u></h6>
                            </Stack>
                        </Grid>

                        <Grid item xs={4} padding={2}>
                            <Stack direction="column" justifyContent="flex-start" alignItems="center" spacing={1}>
                                <h1 className={styles.headings}>THE UNIVERSITY OF LAHORE</h1>
                                <h6 className={styles.headings_two}>Defence Road Campus, 1-km Defence Rd. Near Bhobtian Chowk Raiwind Rd, Lahore, Pakistan.</h6>
                                <h6 className={styles.headings_two}>Ph.: 042 111 865 865, Email: fee.admissions@uol.edu.pk</h6>
                                <h6 className={styles.headings_three}>BANK COPY</h6>
                                <h6 className={styles.headings_three}>Bank Al-Habib Ltd A/C# 0080-900158-01</h6>
                                <h6 className={styles.headings_three}>Allied Bank Ltd A/C# PKR1674300015322 (Bill Type 125)</h6>
                                <h6 className={styles.headings_three}>Bank Islami A/C# LinkIslami</h6>
                                <h6 className={styles.headings_four}>NEW ADMISSION</h6>
                            </Stack>

                            <Stack direction="row" justifyContent="space-between" alignItems="center" paddingTop={3}>
                                <h6 className={styles.bill_heading}>Bill No: <u>000000000000</u></h6>
                                <h6 className={styles.bill_heading}>Due Date: <u>30-01-2024</u></h6>
                            </Stack>

                            <Stack direction="column" justifyContent="flex-start" alignItems="flex-start" spacing={1} paddingTop={1}>
                                <h6 className={styles.details_heading}>Bill Date: <u>30-01-2024</u></h6>
                                <h6 className={styles.details_heading}>Applicant ID: <u>000000</u></h6>
                                <h6 className={styles.details_heading}>Applicant Name: <u>Applicant Name</u></h6>
                                <h6 className={styles.details_heading}>Father Name: <u>Father Name</u></h6>
                                <h6 className={styles.details_heading}>Department: <u>Department of Computer Sciences and Information Technology</u></h6>
                                <h6 className={styles.details_heading}>Degree: <u>Bachelor of Science in Computer Science (BSCS)</u></h6>
                                <h6 className={styles.details_heading}>Session: <u>Lahore Spring 2024 - Campaign 1</u></h6>
                                <h6 className={styles.details_heading}>Remarks: <u>New Admission</u></h6>
                            </Stack>

                            <Stack direction="row" justifyContent="space-between" alignItems="center" paddingTop={2}>
                                <h6 className={styles.bill_heading}>Description</h6>
                                <h6 className={styles.bill_heading}>Amount(PKR/Rs.)</h6>
                            </Stack>

                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <h6 className={styles.details_heading}>Registration Fee</h6>
                                <h6 className={styles.details_heading}>20,000</h6>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <h6 className={styles.details_heading}>Tuition Fee</h6>
                                <h6 className={styles.details_heading}>152,000</h6>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <h6 className={styles.details_heading}>Enrollment Fee</h6>
                                <h6 className={styles.details_heading}>3,500</h6>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <h6 className={styles.details_heading}>Examination Fee</h6>
                                <h6 className={styles.details_heading}>3,500</h6>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <h6 className={styles.details_heading}>Societies & Club Fee</h6>
                                <h6 className={styles.details_heading}>2,500</h6>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <h6 className={styles.details_heading}>Medical Diagnostics Charges	</h6>
                                <h6 className={styles.details_heading}>500</h6>
                            </Stack>

                            <Stack direction="row" justifyContent="flex-end" alignItems="center">
                                <h6 className={styles.details_heading}>Gross Fee: </h6>
                                <h6 className={styles.details_heading}><u>182,000</u></h6>
                            </Stack>
                            <Stack direction="row" justifyContent="flex-end" alignItems="center">
                                <h6 className={styles.details_heading}>Advance Tax @ 5% u/s 236I of ITO 2001: </h6>
                                <h6 className={styles.details_heading}><u>0</u></h6>
                            </Stack>
                            <Stack direction="row" justifyContent="flex-end" alignItems="center">
                                <h6 className={styles.details_heading}>Grand Total: </h6>
                                <h6 className={styles.details_heading}><u>182,000</u></h6>
                            </Stack>


                            <h6 className={styles.bill_heading}>Note: </h6>
                            <h6 className={styles.notes_heading}>• All fees paid are non-refundable & non-transferable to another person and can be changed without prior notice.</h6>
                            <h6 className={styles.notes_heading}>• The fee voucher issued is valid only for this admission.</h6>
                            <h6 className={styles.notes_heading}>• Voucher to be paid by due date.</h6>
                            <h6 className={styles.notes_heading}>• Account Title for payment by Demand Draft / Pay Order is &quot;The University of Lahore UCMD&quot;</h6>
                            <h6 className={styles.notes_heading}>• Withholding tax @ 5% leviable on Inactive taxpayer under section 236I of the ITO, 2001 where annual fee exceeds Rs. 200,000/-.</h6>
                            <h6 className={styles.notes_heading}>• If you have any further inquiry in this regard, please feel free to contact the accounts/admission office.</h6>

                            <Stack direction="row" justifyContent="space-between" alignItems="center" paddingTop={1}>
                                <h6 className={styles.bill_heading}><u>Bank Stamp</u></h6>
                                <h6 className={styles.bill_heading}><u>Fee Accountant</u></h6>
                            </Stack>
                        </Grid>

                    </Grid>
                </div>
            </PageLayout>
        </div>
    )
}

export default PreviewVoucher
