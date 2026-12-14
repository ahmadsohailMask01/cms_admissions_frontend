import { useState } from "react"
import Grid from "@mui/material/Grid"
import Card from "@mui/material/Card"
import MDBox from "components/MDBox"
import MDTypography from "components/MDTypography"
import DashboardLayout from "examples/LayoutContainers/DashboardLayout"
import DashboardNavbar from "examples/Navbars/DashboardNavbar"
import DataTable from "examples/Tables/DataTable"
import Button from "@mui/material/Button"
import Paper from "@mui/material/Paper"
import InputBase from "@mui/material/InputBase"
import CircularProgress from "@mui/material/CircularProgress"
import { ToastContainer, toast } from "react-toastify"
import MDBadge from "components/MDBadge"
import colors from "assets/theme/base/colors"
import Dialog from "@mui/material/Dialog"
import DialogActions from "@mui/material/DialogActions"
import DialogContent from "@mui/material/DialogContent"
import DialogTitle from "@mui/material/DialogTitle"
import TextField from "@mui/material/TextField"
import Select from "@mui/material/Select"
import MenuItem from "@mui/material/MenuItem"
import FormControl from "@mui/material/FormControl"
import InputLabel from "@mui/material/InputLabel"
import CloudUploadIcon from "@mui/icons-material/CloudUpload"
import DownloadIcon from "@mui/icons-material/Download"
import FilterListIcon from "@mui/icons-material/FilterList"
import GetAppIcon from "@mui/icons-material/GetApp"
import Alert from "@mui/material/Alert"
import AlertTitle from "@mui/material/AlertTitle"
import Box from "@mui/material/Box"
import VoucherDialog from "../student_dashboard/Pages/VoucherDialog"
import "react-toastify/dist/ReactToastify.css"

const { info } = colors
const BASE_URL = process.env.REACT_APP_BASE_URL
const token = sessionStorage.getItem("token")
// import { hasAdmissionPermission } from "hooks/permissions"

const BANKS = ["HBL", "UBL", "NBP", "BAL"]

function Vouchers() {
  const [voucherNumber, setVoucherNumber] = useState("")
  const [loading, setLoading] = useState(false)
  const [vouchers, setVouchers] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedVoucher, setSelectedVoucher] = useState(null)

  // Pay voucher modal states
  const [payModalOpen, setPayModalOpen] = useState(false)
  const [selectedBank, setSelectedBank] = useState("")
  const [transactionId, setTransactionId] = useState("")
  const [paymentDateTime, setPaymentDateTime] = useState("")
  const [payingVoucherCode, setPayingVoucherCode] = useState("")

  // Bulk pay modal states
  const [bulkPayModalOpen, setBulkPayModalOpen] = useState(false)
  const [csvFile, setCsvFile] = useState(null)
  const [csvData, setCsvData] = useState([])
  const [csvErrors, setCsvErrors] = useState([])
  const [bulkPayLoading, setBulkPayLoading] = useState(false)
  const [successVouchers, setSuccessVouchers] = useState([])
  const [errorVouchers, setErrorVouchers] = useState([])
  const [admissionVoucher, setAdmissionVoucher] = useState({})
  const [voucherModal, setVoucherModal] = useState(false)

  // Filter modal states
  const [filterModalOpen, setFilterModalOpen] = useState(false)
  const [filterFromDate, setFilterFromDate] = useState("")
  const [filterToDate, setFilterToDate] = useState("")
  const [filterBank, setFilterBank] = useState("")
  const [filterLoading, setFilterLoading] = useState(false)

  const handleCloseVoucherModal = () => {
    setVoucherModal(false)
  }

  const handleOpenVoucherModal = async (code) => {
    try {
      const voucher = await generateVoucher(code)
      setAdmissionVoucher(voucher)
      setVoucherModal(true)
    } catch (error) {
      console.error("Error generating voucher:", error)
      alert("Error generating voucher")
    }
  }

  const generateVoucher = async (voucher_code) => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/fee_voucher/get_voucher_by_code_for_print/${voucher_code}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      if (!response.ok) {
        throw new Error(`Error: ${response.status} ${response.statusText}`)
      }
      const data = await response.json()
      return data.admission_voucher
    } catch (error) {
      console.error("Error generating voucher:", error)
      throw error
    }
  }

  // Fetch voucher by number
  const fetchVoucher = async () => {
    if (!voucherNumber) {
      toast.error("Please enter a voucher number")
      return
    }
    setLoading(true)
    try {
      const response = await fetch(`${BASE_URL}/fee_voucher/get_voucher_by_code/${voucherNumber}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })
      const data = await response.json()
      if (response.ok && data.vouchers) {
        setVouchers(data.vouchers)
        toast.success("Voucher fetched successfully")
      } else {
        setVouchers([])
        toast.error(data.error || "Voucher not found")
      }
    } catch (error) {
      toast.error("Error fetching voucher")
    } finally {
      setLoading(false)
    }
  }

  // Fetch all vouchers not pushed to SAP
  const fetchNotPushedVouchers = async () => {
    setLoading(true)
    try {
      const response = await fetch(`${BASE_URL}/fee_voucher/get_vouchers_not_pushed_to_sap`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })
      const data = await response.json()
      if (response.ok && Array.isArray(data.vouchers)) {
        setVouchers(data.vouchers)
        toast.success("Vouchers fetched successfully")
      } else {
        setVouchers([])
        toast.error(data.error || "No vouchers found")
      }
    } catch (error) {
      toast.error("Error fetching vouchers")
    } finally {
      setLoading(false)
    }
  }

  // Filter paid vouchers
  const handleFilterPaidVouchers = async () => {
    if (!filterFromDate || !filterToDate || !filterBank) {
      toast.error("Please fill all filter fields")
      return
    }

    setFilterLoading(true)
    try {
      const payload = {
        from_date: filterFromDate,
        to_date: filterToDate,
        bank: filterBank,
      }

      const response = await fetch(`${BASE_URL}/fee_voucher/filter_paid_processing_vouchers`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      })

      const data = await response.json()
      if (response.ok && Array.isArray(data.vouchers)) {
        setVouchers(data.vouchers)
        toast.success(`Found ${data.vouchers.length} filtered vouchers`)
        setFilterModalOpen(false)
        // Reset filter form
        setFilterFromDate("")
        setFilterToDate("")
        setFilterBank("")
      } else {
        setVouchers([])
        toast.error(data.error || "No vouchers found for the given criteria")
      }
    } catch (error) {
      toast.error("Error filtering vouchers")
    } finally {
      setFilterLoading(false)
    }
  }

  // Export vouchers to CSV
  const handleExportVouchers = () => {
    if (!vouchers || vouchers.length === 0) {
      toast.error("No vouchers to export")
      return
    }

    try {
      // Define CSV headers
      const headers = [
        "Voucher Code",
        "Is Paid",
        "Due Date",
        "Amount",
        "Transaction ID",
        "Payment Date",
        "Applicant Name",
        "Applicant Phone",
        "Applicant CNIC",
        "SAP Status",
      ]

      // Convert vouchers data to CSV format
      const csvData = vouchers.map((voucher) => [
        voucher.voucher_code || "",
        voucher.is_paid === 1 ? "Paid" : "Not Paid",
        voucher.due_date
          ? new Date(voucher.due_date).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "long",
              year: "numeric",
              timeZone: "Asia/Karachi",
            })
          : "",
        voucher.amount || "",
        voucher.transaction_id || "",
        voucher.payment_date || "",
        voucher.user_name || "",
        voucher.phone || "",
        voucher.cnic || "",
        voucher.is_added_to_sap === 1 ? "Pushed" : "Not Pushed",
      ])

      // Create CSV content
      const csvContent = [
        headers.join(","),
        ...csvData.map((row) =>
          row
            .map((field) =>
              // Escape fields that contain commas, quotes, or newlines
              typeof field === "string" && (field.includes(",") || field.includes('"') || field.includes("\n"))
                ? `"${field.replace(/"/g, '""')}"`
                : field,
            )
            .join(","),
        ),
      ].join("\n")

      // Create and download the file
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
      const link = document.createElement("a")
      const url = URL.createObjectURL(blob)
      link.setAttribute("href", url)
      link.setAttribute("download", `vouchers_export_${new Date().toISOString().split("T")[0]}.csv`)
      link.style.visibility = "hidden"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      toast.success(`Successfully exported ${vouchers.length} vouchers`)
    } catch (error) {
      console.error("Export error:", error)
      toast.error("Error exporting vouchers")
    }
  }

  const handleView = (voucher_code) => {
    const voucher = vouchers.find((v) => v.voucher_code === voucher_code)
    if (voucher) {
      setSelectedVoucher(voucher)
      setModalOpen(true)
    } else {
      toast.error("Voucher not found")
    }
  }

  // Push voucher to SAP (with modal)
  const handlePushToSAP = async (voucher_code) => {
    setLoading(true)
    try {
      const response = await fetch(`${BASE_URL}/fee_voucher/push_voucher_to_sap_manual`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ voucher_code }),
      })
      const data = await response.json()
      toast.success("Voucher pushed to SAP successfully")
      setVouchers((prev) =>
        prev.map((v) =>
          v.voucher_code === voucher_code ? { ...v, is_added_to_sap: 1, sap_response: data.response } : v,
        ),
      )
    } catch (error) {
      toast.error("Error pushing voucher to SAP")
    } finally {
      setLoading(false)
    }
  }

  // Unpay voucher
  const handleUnpayVoucher = async (voucher_code) => {
    setLoading(true)
    try {
      const response = await fetch(`${BASE_URL}/fee_voucher/unpay_voucher`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ voucher_id: voucher_code }),
      })
      const data = await response.json()
      if (response.ok) {
        toast.success("Voucher unpaid successfully")
        fetchVoucher()
      } else {
        toast.error(data.error || "Error unpaying voucher")
      }
    } catch (error) {
      toast.error("Error unpaying voucher")
    } finally {
      setLoading(false)
    }
  }
 const handleBulkPushToSap = async () => {
    setLoading(true)
    try {
      const response = await fetch(`${BASE_URL}/fee_voucher/bulk_push_to_sap_processing_vouchers`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ voucher_codes: vouchers.map((v) => v.voucher_code) }),
      })
      const data = await response.json()
      if (response.ok) {
        toast.success("Bulk push to SAP successfully process started in background")
        fetchVoucher()
      } else {
        toast.error(data.error || "Error in bulk push to SAP")
      }
    } catch (error) {
      toast.error("Error in bulk push to SAP")
    } finally {
      setLoading(false)
    }
  };
  const handleExtendDate = async (voucher_code) => {
    setLoading(true)
    try {
      const response = await fetch(`${BASE_URL}/fee_voucher/extend_voucher_date`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ voucher_id: voucher_code }),
      })
      const data = await response.json()
      if (response.ok) {
        toast.success("Voucher date extended successfully")
        fetchVoucher()
      } else {
        toast.error(data.error || "Error in extend voucher date")
      }
    } catch (error) {
      toast.error("Error in extend voucher date")
    } finally {
      setLoading(false)
    }
  }

  // Open pay voucher modal
  const handlePayVoucherClick = (voucher_code) => {
    setPayingVoucherCode(voucher_code)
    setSelectedBank("")
    setTransactionId("")
    setPaymentDateTime("")
    setPayModalOpen(true)
  }

  // Pay voucher
  const handlePayVoucher = async () => {
    if (!selectedBank || !transactionId || !paymentDateTime) {
      toast.error("Please fill all required fields")
      return
    }
    setLoading(true)
    try {
      const payload = {
        voucher_id: payingVoucherCode,
        bank: selectedBank,
        transaction_id: transactionId,
        payment_date: paymentDateTime,
      }
      const response = await fetch(`${BASE_URL}/fee_voucher/pay_voucher`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      })
      const data = await response.json()
      if (response.ok) {
        toast.success("Voucher paid successfully")
        fetchVoucher()
        setPayModalOpen(false)
      } else {
        toast.error(data.error || "Error paying voucher")
      }
    } catch (error) {
      toast.error("Error paying voucher")
    } finally {
      setLoading(false)
    }
  }

  // Download CSV template
  const downloadTemplate = () => {
    const csvContent =
      "voucher_code,bank,transaction_id,payment_date,amount\nVOUCHER001,HBL,TXN123456789,2024-01-15T10:30:00,5000\nVOUCHER002,UBL,TXN987654321,2024-01-15T11:45:00,7500"
    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "bulk_payment_template.csv"
    a.click()
    window.URL.revokeObjectURL(url)
  }

  // Parse CSV file
  const parseCsvFile = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const text = e.target.result
          const lines = text.split("\n").filter((line) => line.trim())
          const headers = lines[0].split(",").map((h) => h.trim())

          const requiredHeaders = ["voucher_code", "bank", "transaction_id", "payment_date", "amount"]
          const missingHeaders = requiredHeaders.filter((h) => !headers.includes(h))

          if (missingHeaders.length > 0) {
            reject(`Missing required columns: ${missingHeaders.join(", ")}`)
            return
          }
          const data = []
          const errors = []
          for (let i = 1; i < lines.length; i++) {
            const values = lines[i].split(",").map((v) => v.trim())
            const row = {}

            headers.forEach((header, index) => {
              row[header] = values[index] || ""
            })
            // Validate required fields
            const rowErrors = []
            if (!row.voucher_code) rowErrors.push("Voucher code is required")
            if (!row.bank) rowErrors.push("Bank is required")
            if (!BANKS.includes(row.bank)) rowErrors.push(`Bank must be one of: ${BANKS.join(", ")}`)
            if (!row.transaction_id) rowErrors.push("Transaction ID is required")
            if (!row.payment_date) rowErrors.push("Payment date is required")
            if (!row.amount || isNaN(Number.parseFloat(row.amount))) rowErrors.push("Valid amount is required")
            if (rowErrors.length > 0) {
              errors.push(`Row ${i + 1}: ${rowErrors.join(", ")}`)
            } else {
              data.push({
                voucher_id: row.voucher_code,
                bank: row.bank,
                transaction_id: row.transaction_id,
                payment_date: row.payment_date,
                amount: Number.parseFloat(row.amount),
              })
            }
          }
          resolve({ data, errors })
        } catch (error) {
          reject("Error parsing CSV file")
        }
      }
      reader.readAsText(file)
    })
  }

  // Handle CSV file upload
  const handleCsvUpload = async (event) => {
    const file = event.target.files[0]
    if (!file) return
    if (file.type !== "text/csv" && !file.name.endsWith(".csv")) {
      toast.error("Please upload a CSV file")
      return
    }
    setCsvFile(file)
    setBulkPayLoading(true)
    try {
      const { data, errors } = await parseCsvFile(file)
      setCsvData(data)
      setCsvErrors(errors)

      if (errors.length > 0) {
        toast.warning(`CSV uploaded with ${errors.length} errors. Please review before proceeding.`)
      } else {
        toast.success(`CSV uploaded successfully. ${data.length} records ready for processing.`)
      }
    } catch (error) {
      toast.error(error)
      setCsvData([])
      setCsvErrors([])
    } finally {
      setBulkPayLoading(false)
    }
  }

  // Handle bulk pay
  const handleBulkPay = async () => {
    if (csvData.length === 0) {
      toast.error("No valid data to process")
      return
    }
    if (csvErrors.length > 0) {
      toast.error("Please fix all errors before proceeding")
      return
    }
    setBulkPayLoading(true)
    try {
      const response = await fetch(`${BASE_URL}/fee_voucher/bulk_pay`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ payments: csvData }),
      })
      const data = await response.json()
      if (response.ok) {
        toast.success(`Bulk payment processed successfully. ${csvData.length} vouchers paid.`)
        // setBulkPayModalOpen(false);
        setCsvFile(null)
        setCsvData([])
        setCsvErrors([])
        setSuccessVouchers(data.success || [])
        setErrorVouchers(data.errors || [])
        // Refresh the voucher list if needed
        if (vouchers.length > 0) {
          fetchVoucher()
        }
      } else {
        toast.error(data.error || "Error processing bulk payment")
      }
    } catch (error) {
      toast.error("Error processing bulk payment")
    } finally {
      setBulkPayLoading(false)
    }
  }

  // Reset bulk pay modal
  const resetBulkPayModal = () => {
    setBulkPayModalOpen(false)
    setCsvFile(null)
    setCsvData([])
    setCsvErrors([])
  }

  // Table columns
  const columns = [
    { Header: "Voucher Code", accessor: "voucher_code", align: "center" },
    {
      Header: "Is Paid",
      accessor: "is_paid",
      align: "center",
      Cell: ({ value }) => (
        <MDBadge
          badgeContent={value === 1 ? "Paid" : "Not Paid"}
          color={value === 1 ? "success" : "warning"}
          variant="gradient"
          size="sm"
        />
      ),
    },
    { Header: "Due Date", accessor: "due_date", align: "center" },
    { Header: "Amount", accessor: "amount", align: "center" },
    { Header: "Transaction ID", accessor: "transaction_id", align: "center" },
    { Header: "Payment Date", accessor: "payment_date", align: "center" },
    { Header: "Applicant Name", accessor: "name", align: "center" },
    { Header: "Applicant Phone", accessor: "phone", align: "center" },
    { Header: "Applicant CNIC", accessor: "cnic", align: "center" },
    {
      Header: "SAP Status",
      accessor: "is_added_to_sap",
      align: "center",
      Cell: ({ value }) => (
        <MDBadge
          badgeContent={value === 1 ? "Pushed" : "Not Pushed"}
          color={value === 1 ? "success" : "error"}
          variant="gradient"
          size="sm"
        />
      ),
    },
    {
      Header: "Actions",
      accessor: "actions",
      align: "center",
      Cell: ({ row }) => (
        <>
          {/* {hasAdmissionPermission("Processing Vouchers", "MANAGE") && ( */}
            <MDBox display="flex" gap={1} justifyContent="center" flexWrap="wrap">
              <Button
                variant="contained"
                color="info"
                size="small"
                onClick={() => handleView(row.original.voucher_code)}
                sx={{ minWidth: "60px", fontSize: "0.75rem" }}
              >
                View
              </Button>
              <Button
                variant="contained"
                color="primary"
                size="small"
                disabled={row.original.is_added_to_sap === 1 || loading}
                onClick={() => handlePushToSAP(row.original.voucher_code)}
                style={{ minWidth: "80px", fontSize: "0.75rem", color: "white" }}
              >
                Push to SAP
              </Button>
            </MDBox>
          {/* )} */}
          {/* {hasAdmissionPermission("Processing Vouchers", "UPDATE") && ( */}
            <>
            {row.original.is_paid === 1 ? (
                <Button
                  variant="contained"
                  color="warning"
                  size="small"
                  disabled={loading}
                  onClick={() => handleUnpayVoucher(row.original.voucher_code)}
                  sx={{ minWidth: "60px", fontSize: "0.75rem" }}
                >
                  Unpay
                </Button>
              ) : (
                <Button
                  variant="contained"
                  color="success"
                  size="small"
                  disabled={loading}
                  onClick={() => handlePayVoucherClick(row.original.voucher_code)}
                  sx={{ minWidth: "60px", fontSize: "0.75rem" }}
                >
                  Pay
                </Button>
              )}
              <Button
                variant="contained"
                color="secondary"
                size="small"
                onClick={() => handleExtendDate(row.original.voucher_code)}
                sx={{ minWidth: "60px", fontSize: "0.75rem" }}
                style={{ marginTop: "10px", color: "white" }}
              >
                Extend 2 days
              </Button>
              <Button
                variant="contained"
                color="secondary"
                size="small"
                onClick={() => handleOpenVoucherModal(row.original.voucher_code)}
                sx={{ minWidth: "60px", fontSize: "0.75rem" }}
                style={{ marginTop: "10px", color: "white", marginLeft: "5px" }}
              >
                Print Voucher
              </Button>
            </>
          {/* )} */}
        </>
      ),
    },
  ]

  // Table rows
  const rows = vouchers.map((v) => ({
    voucher_code: v.voucher_code,
    is_paid: v.is_paid,
    due_date: new Date(v.due_date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Karachi",
    }),
    amount: v.amount,
    transaction_id: v.transaction_id,
    payment_date: v.payment_date,
    name: v.user_name,
    phone: v.phone,
    cnic: v.cnic,
    is_added_to_sap: v.is_added_to_sap,
    actions: v, // pass the whole voucher for actions
  }))

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <ToastContainer />
      <MDBox pb={3}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card className="mb-4">
              <MDBox p={3}>
                <MDTypography variant="h5" fontWeight="medium" mb={2}>
                  Processing Voucher Management
                </MDTypography>
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs={12} md={2}>
                    <Paper component="form" sx={{ display: "flex", alignItems: "center", width: "100%" }}>
                      <InputBase
                        sx={{ ml: 1, flex: 1, fontSize: "16px" }}
                        placeholder="Voucher Number"
                        inputProps={{ "aria-label": "voucher number" }}
                        value={voucherNumber}
                        onChange={(e) => setVoucherNumber(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault()
                            fetchVoucher()
                          }
                        }}
                      />
                    </Paper>
                  </Grid>
                  <Grid item xs={12} md={2}>
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={fetchVoucher}
                      disabled={loading}
                      style={{ color: "white", width: "100%" }}
                    >
                      {loading ? <CircularProgress size={20} color="inherit" /> : "Fetch Voucher"}
                    </Button>
                  </Grid>
                  <Grid item xs={12} md={2}>
                    {/* {hasAdmissionPermission("Processing Vouchers", "MANAGE") && ( */}
                      <Button
                        variant="contained"
                        color="secondary"
                        onClick={fetchNotPushedVouchers}
                        disabled={loading}
                        style={{ color: "white", width: "100%" }}
                      >
                        {loading ? <CircularProgress size={20} color="inherit" /> : "Fetch All Not Pushed"}
                      </Button>
                    {/* )} */}
                  </Grid>
                  <Grid item xs={12} md={2}>
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={() => setFilterModalOpen(true)}
                      disabled={loading}
                      style={{ color: "white", width: "100%" }}
                      startIcon={<FilterListIcon />}
                    >
                      Filter Paid
                    </Button>
                  </Grid>
                  <Grid item xs={12} md={2}>
                    {/* {hasAdmissionPermission("Processing Vouchers", "MANAGE") && ( */}
                      <Button
                        variant="contained"
                        color="primary"
                        onClick={() => setBulkPayModalOpen(true)}
                        disabled={loading}
                        style={{ color: "white", width: "100%" }}
                        startIcon={<CloudUploadIcon />}
                      >
                        Bulk Pay
                      </Button>
                    {/* )} */}
                  </Grid>
                  <Grid item xs={12} md={2}>
                    {/* {hasAdmissionPermission("Processing Vouchers", "MANAGE") && ( */}
                      <Button
                        variant="contained"
                        color="primary"
                        onClick={() => handleBulkPushToSap()}
                        disabled={!vouchers || vouchers.length === 0}
                        style={{ color: "white", width: "100%" }}
                        startIcon={<CloudUploadIcon />}
                      >
                        Push to SAP (Bulk)
                      </Button>
                    {/* )} */}
                  </Grid>
                  <Grid item xs={12} md={2}>
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={downloadTemplate}
                      style={{ width: "100%", color: "white" }}
                      startIcon={<DownloadIcon />}
                    >
                      Template
                    </Button>
                  </Grid>
                </Grid>

                {/* Second row for Export button */}
                <Grid container spacing={2} alignItems="center" mt={1}>
                  <Grid item xs={12} md={2}>
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={handleExportVouchers}
                      disabled={!vouchers || vouchers.length === 0}
                      style={{ color: "white", width: "100%" }}
                      startIcon={<GetAppIcon />}
                    >
                      Export Vouchers
                    </Button>
                  </Grid>
                </Grid>
              </MDBox>
            </Card>
            <Card>
              <MDBox pt={3} pb={3}>
                {loading ? (
                  <MDBox display="flex" justifyContent="center" p={5}>
                    <CircularProgress />
                  </MDBox>
                ) : vouchers && vouchers.length > 0 ? (
                  <DataTable
                    table={{ columns, rows }}
                    isSorted={false}
                    entriesPerPage={false}
                    showTotalEntries={false}
                    noEndBorder
                  />
                ) : (
                  <MDBox display="flex" flexDirection="column" alignItems="center" p={5}>
                    <MDTypography variant="body1" mt={2}>
                      No vouchers found. Please search or fetch to see results.
                    </MDTypography>
                  </MDBox>
                )}
              </MDBox>
            </Card>
          </Grid>
        </Grid>
      </MDBox>

      {/* Filter Paid Vouchers Modal */}
      <Dialog open={filterModalOpen} onClose={() => setFilterModalOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Filter Paid Vouchers</DialogTitle>
        <DialogContent>
          <MDBox mt={2}>
            <TextField
              fullWidth
              margin="normal"
              label="From Date"
              type="date"
              value={filterFromDate}
              onChange={(e) => setFilterFromDate(e.target.value)}
              InputLabelProps={{
                shrink: true,
              }}
              required
            />
            <TextField
              fullWidth
              margin="normal"
              label="To Date"
              type="date"
              value={filterToDate}
              onChange={(e) => setFilterToDate(e.target.value)}
              InputLabelProps={{
                shrink: true,
              }}
              required
            />
            <FormControl fullWidth margin="normal">
              <InputLabel>Select Bank</InputLabel>
              <Select
                value={filterBank}
                onChange={(e) => setFilterBank(e.target.value)}
                label="Select Bank"
                style={{
                  height: "35px",
                }}
              >
                {BANKS.map((bank) => (
                  <MenuItem key={bank} value={bank}>
                    {bank}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </MDBox>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setFilterModalOpen(false)} color="secondary">
            Cancel
          </Button>
          <Button
            onClick={handleFilterPaidVouchers}
            color="primary"
            variant="contained"
            disabled={filterLoading || !filterFromDate || !filterToDate || !filterBank}
            style={{ color: "white" }}
          >
            {filterLoading ? <CircularProgress size={20} color="inherit" /> : "Filter"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Voucher Modal */}
      <Dialog open={modalOpen} onClose={() => setModalOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Voucher SAP Response</DialogTitle>
        <DialogContent>
          {selectedVoucher ? (
            <>
              <MDTypography variant="subtitle1" fontWeight="medium" mb={1}>
                Voucher Code: {selectedVoucher.voucher_code}
              </MDTypography>
              <MDTypography variant="body2" mb={2}>
                <strong>SAP Response:</strong>
                <br />
                <pre
                  style={{
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-word",
                    background: "#f9f9f9",
                    padding: "10px",
                    borderRadius: "6px",
                  }}
                >
                  {selectedVoucher.sap_response || "No response available"}
                </pre>
              </MDTypography>
            </>
          ) : null}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setModalOpen(false)} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Pay Voucher Modal */}
      <Dialog open={payModalOpen} onClose={() => setPayModalOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Pay Voucher</DialogTitle>
        <DialogContent>
          <MDBox mt={2}>
            <FormControl fullWidth margin="normal">
              <InputLabel>Select Bank</InputLabel>
              <Select
                value={selectedBank}
                onChange={(e) => setSelectedBank(e.target.value)}
                label="Select Bank"
                style={{
                  height: "35px",
                }}
              >
                {BANKS.map((bank) => (
                  <MenuItem key={bank} value={bank}>
                    {bank}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              fullWidth
              margin="normal"
              label="Transaction ID"
              value={transactionId}
              onChange={(e) => setTransactionId(e.target.value)}
              required
            />
            <TextField
              fullWidth
              margin="normal"
              label="Payment Date & Time"
              type="datetime-local"
              value={paymentDateTime}
              onChange={(e) => setPaymentDateTime(e.target.value)}
              InputLabelProps={{
                shrink: true,
              }}
              required
            />
          </MDBox>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPayModalOpen(false)} color="secondary">
            Cancel
          </Button>
          <Button
            onClick={handlePayVoucher}
            color="primary"
            variant="contained"
            disabled={loading || !selectedBank || !transactionId || !paymentDateTime}
            style={{ color: "white" }}
          >
            {loading ? <CircularProgress size={20} color="inherit" /> : "Pay"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Bulk Pay Modal */}
      <Dialog open={bulkPayModalOpen} onClose={resetBulkPayModal} maxWidth="md" fullWidth>
        <DialogTitle>Bulk Payment Upload</DialogTitle>
        <DialogContent>
          <MDBox mt={2}>
            {/* Instructions */}
            <Alert severity="info" sx={{ mb: 3 }}>
              <AlertTitle>Instructions for Bulk Payment</AlertTitle>
              <MDTypography variant="body2" mb={1}>
                1. Download the CSV template using the Template button
              </MDTypography>
              <MDTypography variant="body2" mb={1}>
                2. Fill in the required columns: voucher_code, bank, transaction_id, payment_date, amount
              </MDTypography>
              <MDTypography variant="body2" mb={1}>
                3. Bank must be one of: {BANKS.join(", ")}
              </MDTypography>
              <MDTypography variant="body2" mb={1}>
                4. Payment date format: YYYY-MM-DDTHH:MM:SS (e.g., 2024-01-15T10:30:00)
              </MDTypography>
              <MDTypography variant="body2">
                5. Upload the modified CSV file and click Process Bulk Payment
              </MDTypography>
            </Alert>
            {/* File Upload */}
            <Box sx={{ mb: 3 }}>
              <input accept=".csv" style={{ display: "none" }} id="csv-upload" type="file" onChange={handleCsvUpload} />
              <label htmlFor="csv-upload">
                <Button
                  variant="contained"
                  component="span"
                  startIcon={<CloudUploadIcon />}
                  style={{ color: "white" }}
                  fullWidth
                  sx={{ mb: 2, height: "50px" }}
                >
                  {csvFile ? csvFile.name : "Choose CSV File"}
                </Button>
              </label>
            </Box>
            {/* Loading indicator for CSV processing */}
            {bulkPayLoading && !csvData.length && !csvErrors.length && (
              <Box display="flex" justifyContent="center" my={2}>
                <CircularProgress />
                <MDTypography variant="body2" ml={2}>
                  Processing CSV file...
                </MDTypography>
              </Box>
            )}
            {/* Data preview */}
            {csvData.length > 0 && (
              <Alert severity="success" sx={{ mb: 2 }}>
                <AlertTitle>CSV Data Preview</AlertTitle>
                <MDTypography variant="body2" mb={1}>
                  Successfully parsed {csvData.length} records
                </MDTypography>
                <div style={{ maxHeight: "200px", overflow: "auto", mt: 2, minWidth: "500px" }}>
                  <table style={{ width: "500px", fontSize: "12px", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ backgroundColor: "#f5f5f5" }}>
                        <th style={{ border: "1px solid #ddd", padding: "4px" }}>Voucher Code</th>
                        <th style={{ border: "1px solid #ddd", padding: "4px" }}>Bank</th>
                        <th style={{ border: "1px solid #ddd", padding: "4px" }}>Transaction ID</th>
                        <th style={{ border: "1px solid #ddd", padding: "4px" }}>Payment Date</th>
                        <th style={{ border: "1px solid #ddd", padding: "4px" }}>Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {csvData.map((row, index) => (
                        <tr key={index}>
                          <td style={{ border: "1px solid #ddd", padding: "4px" }}>{row.voucher_id}</td>
                          <td style={{ border: "1px solid #ddd", padding: "4px" }}>{row.bank}</td>
                          <td style={{ border: "1px solid #ddd", padding: "4px" }}>{row.transaction_id}</td>
                          <td style={{ border: "1px solid #ddd", padding: "4px" }}>{row.payment_date}</td>
                          <td style={{ border: "1px solid #ddd", padding: "4px" }}>{row.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Alert>
            )}
            {/* Errors display */}
            {csvErrors.length > 0 && (
              <Alert severity="error" sx={{ mb: 2 }}>
                <AlertTitle>CSV Validation Errors</AlertTitle>
                <div className="box" style={{ maxHeight: "200px", overflow: "auto", minWidth: "500px" }}>
                  {csvErrors.map((error, index) => (
                    <MDTypography key={index} variant="body2" sx={{ mb: 0.5 }}>
                      • {error}
                    </MDTypography>
                  ))}
                </div>
              </Alert>
            )}
            {successVouchers.length > 0 && (
              <Alert severity="success" sx={{ mb: 2 }}>
                <AlertTitle>Successful Payments</AlertTitle>
                <div className="box" style={{ maxHeight: "200px", overflow: "auto", minWidth: "500px" }}>
                  {successVouchers.map((voucher, index) => (
                    <MDTypography key={index} variant="body2" sx={{ mb: 0.5 }}>
                      • {voucher} - Paid
                    </MDTypography>
                  ))}
                </div>
              </Alert>
            )}
            {errorVouchers.length > 0 && (
              <Alert severity="error" sx={{ mb: 2 }}>
                <AlertTitle>Failed Payments</AlertTitle>
                <div className="box" style={{ maxHeight: "200px", overflow: "auto", minWidth: "500px" }}>
                  {errorVouchers.map((voucher, index) => (
                    <MDTypography key={index} variant="body2" sx={{ mb: 0.5 }}>
                      • {voucher.voucher_id} - {voucher.error || "Unknown error"}
                    </MDTypography>
                  ))}
                </div>
              </Alert>
            )}
          </MDBox>
        </DialogContent>
        <DialogActions>
          <Button onClick={resetBulkPayModal} color="secondary">
            Cancel
          </Button>
          <Button
            onClick={handleBulkPay}
            color="primary"
            variant="contained"
            disabled={bulkPayLoading || csvData.length === 0 || csvErrors.length > 0}
            style={{ color: "white" }}
          >
            {bulkPayLoading ? <CircularProgress size={20} color="inherit" /> : "Process Bulk Payment"}
          </Button>
        </DialogActions>
      </Dialog>

      <VoucherDialog
        voucherModal={voucherModal}
        handleCloseVoucherModal={handleCloseVoucherModal}
        admissionVoucher={admissionVoucher}
      />
    </DashboardLayout>
  )
}

export default Vouchers
