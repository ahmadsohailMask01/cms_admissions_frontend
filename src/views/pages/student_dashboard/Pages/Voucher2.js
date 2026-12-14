import React, { useRef, useState, useEffect } from "react";
import {
  Grid,
  Paper,
  Typography,
  Box,
  Button,
} from "@mui/material";
import { useReactToPrint } from "react-to-print";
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
// Import additional bank logos - you may need to add these to your assets
import bill from 'assets/images/1bill.jpg';
import alfalah from 'assets/images/alfa.png';
import nbp from 'assets/images/nbp.jpg';
import ubllogo from 'assets/images/ubl_new.png';
import QRCode from "react-qr-code";
import "./voucher.css";
import { useParams } from "react-router-dom";

// Compact VoucherSection component
const VoucherSection = ({ title, images, voucherData }) => {

  function numberToWordsPKR(num) {
    const a = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
      'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen',
      'sixteen', 'seventeen', 'eighteen', 'nineteen'];
    const b = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

    if ((num = num.toString()).length > 9) return 'Overflow';
    const n = ('000000000' + num).slice(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
    if (!n) return '';

    let str = '';
    str += (n[1] !== '00') ? (a[+n[1]] || b[n[1][0]] + ' ' + a[n[1][1]]) + ' crore ' : '';
    str += (n[2] !== '00') ? (a[+n[2]] || b[n[2][0]] + ' ' + a[n[2][1]]) + ' lakh ' : '';
    str += (n[3] !== '00') ? (a[+n[3]] || b[n[3][0]] + ' ' + a[n[3][1]]) + ' thousand ' : '';
    str += (n[4] !== '0') ? a[+n[4]] + ' hundred ' : '';
    str += (n[5] !== '00') ? ((str !== '') ? 'and ' : '') + (a[+n[5]] || b[n[5][0]] + ' ' + a[n[5][1]]) + ' ' : '';

    const result = str.trim();
    return result.charAt(0).toUpperCase() + result.slice(1) + ' only';
  }

  return (
    <Box sx={{
      border: "1px solid #000",
      p: 0.25,
      height: "100%",
      fontSize: "10px"
    }}>
      <Grid container>
        {/* Header Row */}
        <Grid item xs={12}>
          <Grid container>
            <Grid item xs={3} sx={{ borderRight: "1px solid #000", borderBottom: "1px solid #000", p: 0.25 }} style={{ textAlign: "center", alignItems: "center" }}>
              <Typography variant="body2" fontSize="12px" fontWeight="bold">{title}</Typography>
            </Grid>
            <Grid item xs={9} sx={{ borderBottom: "1px solid #000", p: 0.25 }} style={{ textAlign: "center", alignItems: "center" }}>
              <Typography variant="body2" fontSize="12px">Voucher no: <strong>{voucherData.challan_no}</strong></Typography>
            </Grid>
          </Grid>
        </Grid>
        {/* Bill Row */}
        <Grid item xs={12}>
          <Grid container sx={{ borderBottom: "1px solid #000" }}>
            <Grid item xs={3} sx={{ borderRight: "1px solid #000", p: 0.25, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Box component="img" src={images.bill} alt="1BILL" sx={{ height: 35, maxWidth: "100%" }} />
            </Grid>
            <Grid item xs={9} sx={{ p: 0.25 }}>
              <Typography variant="body2" fontSize="10px" fontWeight="bold" style={{ textAlign: "center", alignItems: "center" }}>All Mobiles Banking Channels</Typography>
              <Typography variant="body2" fontSize="10px" style={{ textAlign: "center", alignItems: "center" }}>1 Bill Inv. ID/Consumer No.</Typography>
              {voucherData.program_group === "MORNING" ? (
                <Typography variant="body2" fontSize="10px" fontWeight="bold" style={{ textAlign: "center", alignItems: "center" }}>1016205150{voucherData.challan_no}</Typography>
              ) : (
                <Typography variant="body2" fontSize="10px" fontWeight="bold" style={{ textAlign: "center", alignItems: "center" }}>1016205148{voucherData.challan_no}</Typography>
              )}
            </Grid>
          </Grid>
        </Grid>
        {/* UBL Row */}
        <Grid item xs={12}>
          <Grid container sx={{ borderBottom: "1px solid #000" }}>
            <Grid item xs={3} sx={{ borderRight: "1px solid #000", p: 0.25, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Box component="img" src={images.ubl} alt="UBL" sx={{ height: 30, maxWidth: "90%" }} />
            </Grid>
            <Grid item xs={9} sx={{ p: 0.25 }}>
              <Typography variant="body2" fontSize="10px" fontWeight="bold" style={{ textAlign: "center", alignItems: "center" }}>Only pay via UBL bank counter <br />Online Bank transfer is not acceptable</Typography>
              {voucherData.program_group === "MORNING" ? (
                <Typography variant="body2" fontSize="10px" style={{ textAlign: "center", alignItems: "center" }}>PCSIR Morning Students Fee</Typography>
              ) : (
                <Typography variant="body2" fontSize="10px" style={{ textAlign: "center", alignItems: "center" }}>PCSIR Evening Students Fee</Typography>
              )}
              {voucherData.program_group === "MORNING" ? (
                <Typography variant="body2" fontSize="10px" style={{ textAlign: "center", alignItems: "center" }}>314953124</Typography>
              ) : (
                <Typography variant="body2" fontSize="10px" style={{
                  textAlign:
                    "center", alignItems: "center"
                }}> 314953353</Typography>
              )}
            </Grid>
          </Grid>
        </Grid>

        {/* Bank Alfalah Row */}
        <Grid item xs={12}>
          <Grid container sx={{ borderBottom: "1px solid #000" }}>
            <Grid item xs={3} sx={{ borderRight: "1px solid #000", p: 0.25, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Box component="img" src={images.alfalah} alt="Bank Alfalah" sx={{ height: 40, maxWidth: "100%" }} />
            </Grid>
            <Grid item xs={9} sx={{ p: 0.25 }}>
              <Typography variant="body2" fontSize="10px" style={{ textAlign: "center", alignItems: "center" }}>To be posted in <strong>Alfalah Transact</strong> via <strong>Fee <br />Collection tab</strong> (API)</Typography>
              {voucherData.program_group === "MORNING" ? (
                <Typography variant="body2" fontSize="10px" fontWeight="bold" style={{ textAlign: "center", alignItems: "center" }}>PCSIR - MORNING</Typography>
              ) : (
                <Typography variant="body2" fontSize="10px" fontWeight="bold" style={{ textAlign: "center", alignItems: "center" }}>PCSIR - EVENING</Typography>
              )}
            </Grid>
          </Grid>
        </Grid>

        {/* NBP Row */}
        <Grid item xs={12}>
          <Grid container sx={{ borderBottom: "1px solid #000" }}>
            <Grid item xs={3} sx={{ borderRight: "1px solid #000", p: 0.25, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Box component="img" src={images.nbp} alt="NBP" sx={{ height: 20, maxWidth: "100%" }} />
            </Grid>
            <Grid item xs={9} sx={{ p: 0.25 }} style={{ textAlign: "center", alignItems: "center" }}>
              <Typography variant="body2" fontSize="10px" fontWeight="bold">Collection Via NBP CMS</Typography>
              <Typography variant="body2" fontSize="10px">(Inst.Cir#:197/2024)</Typography>
              {voucherData.program_group === "MORNING" ? (
                <Typography variant="body2" fontSize="10px" fontWeight="bold">PCSIR Morning Fee - API</Typography>
              ) : (
                <Typography variant="body2" fontSize="10px" fontWeight="bold"> PCSIR Evening Fee - API</Typography>
              )}
            </Grid>
          </Grid>
        </Grid>

        {/* University Logo Row */}
        <Grid item xs={12}>
          <Grid container sx={{ borderBottom: "1px solid #000" }}>
            <Grid item xs={3} sx={{ borderRight: "1px solid #000", p: 0.25, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Box component="img" src={images.PCSIRLogo} alt="PCSIR Logo" sx={{ height: 60, maxWidth: "100%" }} />
            </Grid>
            <Grid item xs={9} sx={{ p: 0.25 }} style={{ textAlign: "center", alignItems: "center" }}>
              <Typography variant="body2" fontSize="13px" fontWeight="bold">PCSIR, {voucherData.campus_name}</Typography>
              <Typography variant="body2" fontSize="13px" fontWeight="bold">(PAKISTAN)</Typography>
            </Grid>
          </Grid>
        </Grid>

        {/* Department Row */}
        <Grid item xs={12} sx={{ bgcolor: "#000", color: "#fff", p: 0.25, textAlign: "center" }}>
          <Typography variant="body2" fontSize="10px" fontWeight="bold">{voucherData.department_name}</Typography>
        </Grid>

        {/* Student Details Table */}
        <Grid item xs={12}>
          <Box sx={{ width: "100%" }} style={{ textAlign: "center" }}>
            <Grid container>
              <Grid item xs={12} sx={{ borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="15px"><strong>{voucherData.program_name}</strong></Typography>
                <Typography variant="body2" fontSize="15px"><strong>{voucherData.quota_name}</strong></Typography>
              </Grid>
            </Grid>
            {/* Print Date Row */}
            <Grid container>
              <Grid item xs={4} sx={{ borderRight: "1px solid #000", borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">Issue Date</Typography>
              </Grid>
              <Grid item xs={8} sx={{ borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px"><strong>{new Date(voucherData.print_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}</strong></Typography>
              </Grid>
            </Grid>

            {/* Student Name Row */}
            <Grid container>
              <Grid item xs={4} sx={{ borderRight: "1px solid #000", borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">Student Name</Typography>
              </Grid>
              <Grid item xs={8} sx={{ borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">{voucherData.name}</Typography>
              </Grid>
            </Grid>

            {/* Father Name Row */}
            <Grid container>
              <Grid item xs={4} sx={{ borderRight: "1px solid #000", borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">Father Name</Typography>
              </Grid>
              <Grid item xs={8} sx={{ borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">{voucherData.father_name}</Typography>
              </Grid>
            </Grid>

            {/* Student CNIC Row */}
            <Grid container>
              <Grid item xs={4} sx={{ borderRight: "1px solid #000", borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">CNIC</Typography>
              </Grid>
              <Grid item xs={8} sx={{ borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">{voucherData.cnic}</Typography>
              </Grid>
            </Grid>

            {/* Contact Row */}
            <Grid container>
              <Grid item xs={4} sx={{ borderRight: "1px solid #000", borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">Contact</Typography>
              </Grid>
              <Grid item xs={8} sx={{ borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">{voucherData.contact}</Typography>
              </Grid>
            </Grid>
            {/* Total Fees Row */}
            <Grid container>
              <Grid item xs={4} sx={{ borderRight: "1px solid #000", borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px" fontWeight="bold">Fee Payable</Typography>
              </Grid>
              <Grid item xs={8} sx={{ borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px" fontWeight="bold">PKR {Number(voucherData.amount).toLocaleString('en-PK')}/-</Typography>
              </Grid>
            </Grid>
            <Grid container>
              <Grid item xs={12} sx={{ borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px" fontWeight="bold">{numberToWordsPKR(parseInt(voucherData.amount))}</Typography>
              </Grid>
            </Grid>
          </Box>
        </Grid>

        {/* QR Code Row */}
        <Grid item xs={12} sx={{ textAlign: "center", p: 0.5, borderBottom: "1px solid #000" }}>
          <Box sx={{ height: 70, maxWidth: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}>
            <QRCode
              value={voucherData.challan_no}
              size={70}
              style={{ height: "60", maxWidth: "100%", width: "100%" }}
            />
          </Box>
        </Grid>

        {/* Valid Date Row */}
        <Grid item xs={12} sx={{ p: 0.25, borderBottom: "1px solid #000", textAlign: "center" }}>
          <Typography variant="body2" fontSize="10px">This Challan is Valid up to <strong>{new Date(voucherData.due_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}</strong></Typography>
        </Grid>

        {/* Signature Row */}
        <Grid item xs={12}>
          <Grid container>
            <Grid item xs={6} sx={{ borderRight: "1px solid #000", p: 0.25, textAlign: "center" }}>
              <Typography variant="body2" fontSize="10px">Sign Officer</Typography>
            </Grid>
            <Grid item xs={6} sx={{ p: 0.25, textAlign: "center" }}>
              <Typography variant="body2" fontSize="10px">Sign Cashier</Typography>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};

const Voucher2 = () => {
  const componentRef = useRef();
  const { voucher_id } = useParams();
  const BASE_URL = process.env.REACT_APP_BASE_URL;
  const [voucherData, setVoucherData] = useState({});
  const user = JSON.parse(sessionStorage.getItem('user'));
  const [mainLogo, setMainLogo] = useState(null);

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

  // Import all the required images
  const images = {
    bill: bill,
    alfalah: alfalah,
    nbp: nbp,
    ubl: ubllogo,
    PCSIRLogo: mainLogo ? mainLogo : "Loading Logo...",
    qrcode: qrcode
  };

  const apiResponse = async () => {
    try {
      const response = await fetch(
        `${BASE_URL}/fee_voucher/get_voucher_by_id/${voucher_id}`,
        {
          method: "GET",
        }
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      console.log(data);
      setVoucherData(data.admission_voucher);
    } catch (error) {
      console.error("Error fetching voucher:", error);
    }
  };

  useEffect(() => {
    apiResponse();
  }, []);

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  // Show loading if data is not yet loaded
  if (!voucherData || !voucherData.challan_no) {
    return (
      <PageLayout>
        <div>Loading...</div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <Button
          variant="contained"
          color="primary"
          onClick={handlePrint}
          className="print-button"
          sx={{ mb: 2 }}
          style={{ color: "#fff", backgroundColor: "#3f51b5", padding: "10px 20px", fontSize: "16px", fontWeight: "bold" }}
        >
          Print Voucher
        </Button>
      </div>
      <Box ref={componentRef} sx={{ p: 0.5 }}>
        <Grid container spacing={0.5}>
          <Grid item xs={12}>
            <Typography variant="h6" align="center" gutterBottom sx={{ mb: 0.5 }}>
              Fee Voucher - PCSIR
            </Typography>
          </Grid>

          {/* Voucher copies - 4 sections in a row */}
          <Grid item sm={3}>
            <VoucherSection title="Treasure Copy" images={images} voucherData={voucherData} />
          </Grid>
          <Grid item sm={3}>
            <VoucherSection title="Student Copy" images={images} voucherData={voucherData} />
          </Grid>
          <Grid item sm={3}>
            <VoucherSection title="PCSIR - Copy" images={images} voucherData={voucherData} />
          </Grid>
          <Grid item sm={3}>
            <VoucherSection title="Bank - Copy" images={images} voucherData={voucherData} />
          </Grid>
        </Grid>
      </Box>
    </PageLayout>
  );
};

export default Voucher2;