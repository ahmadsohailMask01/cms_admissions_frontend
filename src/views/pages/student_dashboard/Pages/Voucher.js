import React, {useEffect, useState} from "react";
import {
  Grid,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
} from "@mui/material";
import { Divider } from "@mui/material";
import PageLayout from "examples/LayoutContainers/PageLayout";
import qrcode from "assets/images/small-logos/qrcode.svg";
import pcsir_logo from "assets/images/logo-pcsir.webp"
import pstc_lahore_logo from "assets/images/pstc_lahore.png"
import pstc_karachi_logo from "assets/images/pstc_karachi.png"
import pstc_daska_logo from "assets/images/cmft_daska.png"
import pstc_peshawar_logo from "assets/images/pstc_peshawer.png"
import pstc_quetta_logo from "assets/images/pstc_quetta.png"
import iiee_v1_logo from "assets/images/iiee_v1.png"
import logo from "assets/images/BZU-logo.png";
import UblLogo from "assets/images/ubl.png";
import HblLogo from "assets/images/hbl.png";
import BillLogo from "assets/images/1bill.jpg"
import "../Pages/voucher.css";
import { useReactToPrint } from "react-to-print";
import { useRef } from "react";

const Voucher = ({ admissionVoucher }) => {
  const componentRef = useRef();
  const [mainLogo, setMainLogo] = useState(null);
  const user = JSON.parse(sessionStorage.getItem('user'));
  const vouchers = [
    {
      printDate: admissionVoucher.print_date.split("T")[0],
      challanNo: admissionVoucher.challan_no,
      cnic: admissionVoucher.cnic,
      name: admissionVoucher.name,
      fatherName: admissionVoucher.father_name,
      contact: admissionVoucher.contact,
      dob: admissionVoucher.dob,
      headerText: "Treasure Copy",
      validityDate: admissionVoucher.due_date.split("T")[0],
      feeBreakdown: [
        { label: admissionVoucher.label, amount: admissionVoucher.processing_fee },
        { label: `Total Tests: ${admissionVoucher.total_tests} X Test Fee Each: ${admissionVoucher.each_test_fee} `, amount: admissionVoucher.test_fee },
        { label: "Total Rupees", amount: admissionVoucher.amount },
      ],
    },
    {
      printDate: admissionVoucher.print_date.split("T")[0],
      challanNo: admissionVoucher.challan_no,
      cnic: admissionVoucher.cnic,
      name: admissionVoucher.name,
      fatherName: admissionVoucher.father_name,
      contact: admissionVoucher.contact,
      dob: admissionVoucher.dob,
      headerText: "Bank Copy",
      validityDate: admissionVoucher.due_date.split("T")[0],
      feeBreakdown: [
        { label: admissionVoucher.label, amount: admissionVoucher.processing_fee },
        { label: `Total Tests: ${admissionVoucher.total_tests} X Test Fee Each: ${admissionVoucher.each_test_fee} `, amount: admissionVoucher.test_fee },
        { label: "Total Rupees", amount: admissionVoucher.amount },
      ],
    },
    {
      printDate: admissionVoucher.print_date.split("T")[0],
      challanNo: admissionVoucher.challan_no,
      cnic: admissionVoucher.cnic,
      name: admissionVoucher.name,
      fatherName: admissionVoucher.father_name,
      contact: admissionVoucher.contact,
      dob: admissionVoucher.dob,
      headerText: "PCSIR Copy",
      validityDate: admissionVoucher.due_date.split("T")[0],
      feeBreakdown: [
        { label: admissionVoucher.label, amount: admissionVoucher.processing_fee },
        { label: `Total Tests: ${admissionVoucher.total_tests} X Test Fee Each: ${admissionVoucher.each_test_fee} `, amount: admissionVoucher.test_fee },
        { label: "Total Rupees", amount: admissionVoucher.amount },
      ],
    },
    {
      printDate: admissionVoucher.print_date.split("T")[0],
      challanNo: admissionVoucher.challan_no,
      cnic: admissionVoucher.cnic,
      name: admissionVoucher.name,
      fatherName: admissionVoucher.father_name,
      contact: admissionVoucher.contact,
      dob: admissionVoucher.dob,
      headerText: "Student Copy",
      validityDate: admissionVoucher.due_date.split("T")[0],
      feeBreakdown: [
        { label: admissionVoucher.label, amount: admissionVoucher.processing_fee },
        { label: `Total Tests: ${admissionVoucher.total_tests} X Test Fee Each: ${admissionVoucher.each_test_fee} `, amount: admissionVoucher.test_fee },
        { label: "Total Rupees", amount: admissionVoucher.amount },
      ],
    },
  ];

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

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    // Set landscape orientation for printing
    pageStyle: `
      @page {
        size: A4 landscape;
        margin: 0.5cm;
      }
    `,
  });

  return (
    <PageLayout>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Button
          variant="contained"
          color="primary"
          onClick={handlePrint}
          className="print-button"
          style={{ color: "white" }}
        >
          Print Voucher
        </Button>
      </div>
      <div ref={componentRef} className="print-container">
        <Grid container spacing={1} className="grid-container">
          {vouchers.map((voucher, index) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={3}
              key={index}
              className="voucher-grid-item"
            >
              {/* Logo and University Name */}
              <Grid
                container
                justifyContent="center"
                alignItems="center"
                className="logo-container"
              >
                {mainLogo ? (<img src={mainLogo} alt="University Logo" />) : "Loading Logo..."}
                <Typography className="university-name">
                  PCSIR
                  <Typography className="challanNo">
                    <strong>Bank Challan No:</strong> {voucher.challanNo}
                  </Typography>
                </Typography>
                <img src={qrcode} alt="QR Code" />
              </Grid>

              {/* Bank Name and QR Code */}
              <TableContainer component={Paper}
                sx={{
                  maxWidth: 500,
                  margin: "auto",
                  mt: 4,
                  borderRadius: 0
                }}
              >
                <Table>
                  <TableBody>
                    {/* Row 1 */}
                    <TableRow sx={{ height: 20 }}> {/* Increase row height */}
                      <TableCell
                        sx={{
                          width: "90%",
                          border: "3px solid black",
                          verticalAlign: "middle",
                          padding: "4px 8px",
                        }}
                      >
                        <Typography fontWeight="bold" fontSize={12}>PCSIR Morning Students Fee  MCA
                          No.314953124</Typography>

                      </TableCell>
                      <TableCell
                        sx={{
                          width: "10%",
                          border: "3px solid black",
                          verticalAlign: "middle",
                          padding: "4px 8px",
                        }}
                        align="center"
                      >
                        <img src={UblLogo} alt="QR Code" width={30} />

                      </TableCell>
                    </TableRow>

                    {/* Row 2 */}
                    <TableRow sx={{ height: 20 }}>
                      <TableCell
                        sx={{
                          width: "90%",
                          border: "3px solid black",
                          verticalAlign: "middle",
                          padding: "4px 8px",
                        }}
                      >
                        <Typography fontWeight="bold" fontSize={12}>Processing Fee - PCSIR Through (HBL Mobile App)</Typography>

                      </TableCell>
                      <TableCell
                        sx={{
                          width: "10%",
                          border: "3px solid black",
                          verticalAlign: "middle",
                          padding: "4px 8px",
                        }}
                        align="center"
                      >

                        <img src={HblLogo} alt="QR Code" width={30} />

                      </TableCell>
                    </TableRow>

                    {/* Row 3 */}
                    <TableRow sx={{ height: 20 }}>
                      <TableCell
                        sx={{
                          width: "90%",
                          border: "3px solid black",
                          verticalAlign: "middle",
                          padding: "4px 8px"
                        }}
                      >
                        <Typography fontWeight="bold" fontSize={12}>All Mobile Banking Channels 1Bill Invoice ID / Consumer No:10011451508010001600</Typography>

                      </TableCell>
                      <TableCell
                        sx={{
                          width: "10%",
                          border: "3px solid black",
                          verticalAlign: "middle",
                          padding: "4px 8px"
                        }}
                        align="center"
                      >

                        <img src={BillLogo} alt="QR Code" width={30} />

                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
              <Typography className="cash">
                Cash/Cheque/Draft:_____________
              </Typography>

              {/* Table with Details */}
              <TableContainer component={Paper} className="table-container"
                sx={{
                  borderRadius: 0
                }}>

                <Table>
                  <TableRow className="table-header">
                    <TableCell
                      colSpan={2}
                      className="voucher-header"
                      sx={{
                        textAlign: "center"
                      }}>
                      {voucher.headerText}
                    </TableCell>
                  </TableRow>
                  <TableBody>
                    {[
                      { label: "Print Date", value: voucher.printDate },
                      { label: "Challan #", value: voucher.challanNo },
                      { label: "CNIC", value: voucher.cnic },
                      { label: "Name", value: voucher.name },
                      { label: "Father Name", value: voucher.fatherName },
                      { label: "Contact No", value: voucher.contact },
                      { label: "Date of Birth", value: voucher.dob },
                    ].map((row, idx) => (
                      <TableRow key={idx}>
                        <TableCell className="table-cell">
                          {row.label}
                        </TableCell>
                        <TableCell className="table-cell2">
                          {row.value}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>

              {/* Fee Breakdown */}
              <TableContainer component={Paper} className="fee-table-container"
                sx={{
                  borderRadius: 0
                }}
              >
                <Table>
                  <TableBody>
                    {voucher.feeBreakdown.map((fee, idx) => (
                      <TableRow key={idx}>
                        <TableCell className="fee-cell">{fee.label}</TableCell>
                        <TableCell className="fee-amount">
                          {fee.amount}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>

              <Typography className="voucher-validity-text">
                This challan is valid for deposit of fee till{" "}
                {new Date(voucher.validityDate).toISOString().split('T')[0]}
              </Typography>

              <Grid
                container
                alignItems="center"
                className="signature-container"
              >
                <Grid item xs={6} className="sign-officer">
                  <Typography className="officer">Sign Officer</Typography>
                </Grid>

                <Grid item xs={6} className="sign-cashier">
                  <Typography className="cashier">Sign Cashier</Typography>
                </Grid>
              </Grid>
            </Grid>
          ))}
        </Grid>
      </div>
    </PageLayout>
  );
};

export default Voucher;