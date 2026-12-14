import React, { useRef, useState, useEffect } from "react";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { useReactToPrint } from "react-to-print";
import bill from 'assets/images/1bill.jpg';
import alfalah from 'assets/images/alfa.png';
import nbp from 'assets/images/nbp.jpg';
import ubllogo from 'assets/images/ubl_new.png';
import PCSIRLogo from 'assets/images/BZU-logo.png';
import pcsir_logo from "assets/images/logo-pcsir.webp"
import pstc_lahore_logo from "assets/images/pstc_lahore.png"
import pstc_karachi_logo from "assets/images/pstc_karachi.png"
import pstc_daska_logo from "assets/images/cmft_daska.png"
import pstc_peshawar_logo from "assets/images/pstc_peshawer.png"
import pstc_quetta_logo from "assets/images/pstc_quetta.png"
import iiee_v1_logo from "assets/images/iiee_v1.png"
import qrcode from "assets/images/small-logos/qrcode.svg";
import QRCode from "react-qr-code";

// Sample student data - you'll replace this with API data later
const studentData = {
  voucherNo: "6240012048",
  billInvNo: "10011451506240012048",
  studentName: "Muhammad Huzaifa",
  fatherName: "Muhammad Ikram",
  studentCNIC: "36302-5592926-7",
  rollNo: "BSCSM-24-2331",
  semesterNo: "2",
  session: "2024",
  department: "Department of Computer Science",
  program: "BS(CS)",
  shift: "Morning - Fall Semester",
  admissionType: "Open Merit",
  issueDate: "17-Mar-2025",
  validUpto: "31-Mar-2025",
  fees: "PKR 36,250/-",
  feesInWords: "Thirty-six Thousand Two Hundred Fifty"
};

// Compact VoucherSection component for landscape printing
const VoucherSection = ({ title, images, admissionVoucher }) => {
  return (
    <Box sx={{ 
      border: "1px solid #000", 
      p: 0.25, 
      height: "100%", 
      fontSize: "10px" // Reduced font size for landscape mode
    }}>
      <Grid container>
        {/* Header Row */}
        <Grid item xs={12}>
          <Grid container>
            <Grid item xs={3} sx={{ borderRight: "1px solid #000", borderBottom: "1px solid #000", p: 0.25 }} style={{ textAlign: "center", alignItems: "center" }}>
              <Typography variant="body2" fontSize="12px" fontWeight="bold">{title}</Typography>
            </Grid>
            <Grid item xs={9} sx={{ borderBottom: "1px solid #000", p: 0.25 }} style={{ textAlign: "center", alignItems: "center" }}>
              <Typography variant="body2" fontSize="12px">Voucher no: <strong>{admissionVoucher.challan_no}</strong></Typography>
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
              <Typography variant="body2" fontSize="10px" fontWeight="bold" style={{ textAlign: "center", alignItems: "center" }}>1016205150{admissionVoucher.challan_no}</Typography>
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
              <Typography variant="body2" fontSize="10px" fontWeight="bold" style={{ textAlign: "center", alignItems: "center" }}>PCSIR Morning Students Fee</Typography>
              <Typography variant="body2" fontSize="10px" style={{ textAlign: "center", alignItems: "center" }}>314953124</Typography>
              <Typography variant="body2" fontSize="10px" fontWeight="bold" style={{ textAlign: "center", alignItems: "center" }}>Only Pay via UBL bank counter <br/>Bank transfer is not acceptable</Typography>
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
              <Typography variant="body2" fontSize="10px" style={{ textAlign: "center", alignItems: "center" }}>To be posted in <strong>Alfalah Transact</strong> via <strong>Fee <br/>Collection tab</strong> (API)</Typography>
              <Typography variant="body2" fontSize="10px" fontWeight="bold" style={{ textAlign: "center", alignItems: "center" }}>PCSIR</Typography>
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
              <Typography variant="body2" fontSize="10px" fontWeight="bold">PCSIR Morning Fee - API</Typography>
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
              <Typography variant="body2" fontSize="13px" fontWeight="bold">PCSIR</Typography>
              <Typography variant="body2" fontSize="13px" fontWeight="bold">(PAKISTAN)</Typography>
            </Grid>
          </Grid>
        </Grid>

        {/* Department Row */}
        <Grid item xs={12} sx={{ bgcolor: "#000", color: "#fff", p: 0.25, textAlign: "center" }}>
          <Typography variant="body2" fontSize="10px" fontWeight="bold">Admission Processing Fee</Typography>
        </Grid>


        {/* Student Details Table */}
        <Grid item xs={12}>
          <Box sx={{ width: "100%" }} style={{ textAlign: "center" }}>
            {/* Issue Date Row */}
            <Grid container>
              <Grid item xs={4} sx={{ borderRight: "1px solid #000", borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">Issue Date</Typography>
              </Grid>
              <Grid item xs={8} sx={{ borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">{new Date(admissionVoucher.print_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}
                </Typography>
              </Grid>
            </Grid>

            {/* Student Name Row */}
            <Grid container>
              <Grid item xs={4} sx={{ borderRight: "1px solid #000", borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">Name</Typography>
              </Grid>
              <Grid item xs={8} sx={{ borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">{admissionVoucher.name}</Typography>
              </Grid>
            </Grid>

            {/* Father Name Row */}
            <Grid container>
              <Grid item xs={4} sx={{ borderRight: "1px solid #000", borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">Father Name</Typography>
              </Grid>
              <Grid item xs={8} sx={{ borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">{admissionVoucher.father_name}</Typography>
              </Grid>
            </Grid>

            {/* Student CNIC Row */}
            <Grid container>
              <Grid item xs={4} sx={{ borderRight: "1px solid #000", borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">CNIC</Typography>
              </Grid>
              <Grid item xs={8} sx={{ borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">{admissionVoucher.cnic}</Typography>
              </Grid>
            </Grid>

            {/* Roll No Row */}
            <Grid container>
              <Grid item xs={4} sx={{ borderRight: "1px solid #000", borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">Form No.</Typography>
              </Grid>
              <Grid item xs={8} sx={{ borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">{admissionVoucher.form_no}</Typography>
              </Grid>
            </Grid>


            {/* Session Row */}
            <Grid container>
              <Grid item xs={4} sx={{ borderRight: "1px solid #000", borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">Session</Typography>
              </Grid>
              <Grid item xs={8} sx={{ borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">{admissionVoucher.session}</Typography>
              </Grid>
            </Grid>
            <Grid container>
              <Grid item xs={4} sx={{ borderRight: "1px solid #000", borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">Processing Fee</Typography>
              </Grid>
              <Grid item xs={8} sx={{ borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">PKR {admissionVoucher.processing_fee}/-</Typography>
              </Grid>
            </Grid>
            <Grid container>
              <Grid item xs={4} sx={{ borderRight: "1px solid #000", borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">Test Fee</Typography>
              </Grid>
              <Grid item xs={8} sx={{ borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">PKR {admissionVoucher.test_fee}/-</Typography>
              </Grid>
            </Grid>
            <Grid container>
              <Grid item xs={4} sx={{ borderRight: "1px solid #000", borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">Paid Amount</Typography>
              </Grid>
              <Grid item xs={8} sx={{ borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px">PKR {admissionVoucher.paid_amount}/-</Typography>
              </Grid>
            </Grid>
            {/* Fees Payable Row */}
            <Grid container>
              <Grid item xs={4} sx={{ borderRight: "1px solid #000", borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px" fontWeight="bold">Fees Payable</Typography>
              </Grid>
              <Grid item xs={8} sx={{ borderBottom: "1px solid #000", p: 0.25 }}>
                <Typography variant="body2" fontSize="10px" fontWeight="bold">PKR {admissionVoucher.amount}/-</Typography>
              </Grid>
            </Grid>

            {/* Fees In Words Row */}
            <Grid container>
              <Grid item xs={12} sx={{ borderBottom: "1px solid #000", p: 0.25, textAlign: "center" }}>
                <Typography variant="body2" fontSize="10px" fontWeight="bold"><i>{admissionVoucher.amount_in_words}</i></Typography>
              </Grid>
            </Grid>
          </Box>
        </Grid>

        {/* QR Code Row */}
<Grid item xs={12} sx={{ textAlign: "center", p: 0.5, borderBottom: "1px solid #000" }}>
  <Box sx={{ height: 70, maxWidth: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}>
    <QRCode
      value={admissionVoucher.challan_no} // Replace with dynamic value
      size={70}
      style={{ height: "60", maxWidth: "100%", width: "100%" }}
    />
  </Box>
</Grid>

        {/* Valid Date Row */}
        <Grid item xs={12} sx={{ p: 0.25, borderBottom: "1px solid #000", textAlign: "center" }}>
          <Typography variant="body2" fontSize="10px">This Challan is Valid up to<strong> {new Date(admissionVoucher.due_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric',timeZone: 'Asia/Karachi' })}</strong></Typography>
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

// Main VoucherDialog component
const VoucherDialog = ({ voucherModal, handleCloseVoucherModal, admissionVoucher }) => {
  const componentRef = useRef();
  const [mainLogo, setMainLogo] = useState(null);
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
  
  // Import all the required images
  const images = {
    bill: bill,
    alfalah: alfalah,
    nbp: nbp,
    ubl: ubllogo,
    PCSIRLogo: mainLogo?mainLogo:"Loading Logo...",
    qrcode: qrcode
  };
  
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  return (
    <Dialog
      open={voucherModal}
      onClose={handleCloseVoucherModal}
      maxWidth="xl"
      fullWidth
      PaperProps={{
        sx: {
          maxWidth: "100%", 
          width: "100%"
        }
      }}
    >
      <DialogContent>
        <Box ref={componentRef} sx={{ p: 0.5 }}>
          <Grid container spacing={0.5}>
            <Grid item xs={12}>
              <Typography variant="h6" align="center" gutterBottom sx={{ mb: 0.5 }}>
                Fee Voucher - PCSIR
              </Typography>
            </Grid>
            
            {/* Voucher copies - 4 sections in a row */}
            <Grid item sm={3}>
              <VoucherSection title="Department" images={images} admissionVoucher={admissionVoucher} />
            </Grid>
            <Grid item sm={3}>
              <VoucherSection title="Student" images={images} admissionVoucher={admissionVoucher} />
            </Grid>
            <Grid item sm={3}>
              <VoucherSection title="PCSIR" images={images} admissionVoucher={admissionVoucher} />
            </Grid>
            <Grid item sm={3}>
              <VoucherSection title="Bank" images={images} admissionVoucher={admissionVoucher} />
            </Grid>
          </Grid>
        </Box>
      </DialogContent>
      <DialogActions style={{ padding: "20px", borderTop: "1px solid #f0f2f5" }}>
        <Button onClick={handleCloseVoucherModal} color="primary" variant="outlined">
          Close
        </Button>
        <Button onClick={handlePrint} color="primary" variant="contained" style={{ color: "white" }}>
          Print Voucher
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default VoucherDialog;