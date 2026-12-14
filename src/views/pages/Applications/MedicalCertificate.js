import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import MDBox from "components/MDBox";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import DataTable from "examples/Tables/DataTable";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { ToastContainer, toast } from "react-toastify";
import AddIcon from "@mui/icons-material/Add";
import InputBase from "@mui/material/InputBase";
import Paper from "@mui/material/Paper";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import PrintIcon from "@mui/icons-material/Print";
import "react-toastify/dist/ReactToastify.css";
import "../campus/Campus.css";

const BASE_URL = process.env.REACT_APP_BASE_URL;
const token = sessionStorage.getItem("token");

const MedicalCertificate = () => {
  const navigate = useNavigate();

  const [medicalCertificates, setMedicalCertificates] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [searchKeyword, setSearchKeyword] = useState("");

  // Fetch all medical certificates
  const getMedicalCertificates = async () => {
    try {
      const res = await fetch(`${BASE_URL}/application/get_medical_certificates`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setMedicalCertificates(data.medical_certificates || []);
    } catch (err) {
      console.error(err);
    }
  };

  // Delete
  const deleteMedicalCertificate = async () => {
    try {
      const res = await fetch(
        `${BASE_URL}/application/delete_medical_certificate/${currentId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (!res.ok) throw new Error("Failed to delete");
      toast.success("Deleted successfully");
      getMedicalCertificates();
    } catch (err) {
      toast.error("Failed to delete");
    } finally {
      setShowDeleteModal(false);
    }
  };

  // Generate PDF
  const generateCertificate = async (id) => {
    try {
      const res = await fetch(`${BASE_URL}/application/generate/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        window.open(url);
        toast.success("Certificate generated");
      } else {
        toast.error("Failed to generate");
      }
    } catch (err) {
      toast.error("Error generating certificate");
    }
  };

  // Search in table
  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchKeyword(term);
    if (!term) {
      getMedicalCertificates();
      return;
    }
    const filtered = medicalCertificates.filter((c) =>
      [c.candidate_name, c.form_no, c.satisfactory, c.reason]
        .some((field) => field?.toLowerCase().includes(term))
    );
    setMedicalCertificates(filtered);
  };

  useEffect(() => {
    getMedicalCertificates();
  }, []);

  // Table
  const columns = [
    { Header: "Sr.No", accessor: "serial", align: "center" },
    { Header: "Candidate Name", accessor: "candidate_name", align: "center" },
    { Header: "Form No", accessor: "form_no", align: "center" },
    { Header: "Satisfactory", accessor: "satisfactory", align: "center" },
    { Header: "Actions", accessor: "actions", align: "center" },
  ];

  const rows = medicalCertificates.map((cert, idx) => ({
    serial: idx + 1,
    candidate_name: cert.candidate_name || "N/A",
    form_no: cert.form_no || "N/A",
    satisfactory: cert.satisfactory || "N/A",
    actions: (
      <>
        <IconButton
          onClick={() => navigate(`/viewmedicalcertificate?mode=edit&id=${cert.id}`)}
          title="Edit"
        >
          <EditIcon className="icon-button-edit" />
        </IconButton>
        <IconButton
          onClick={() => navigate(`/viewmedicalcertificate?mode=view&id=${cert.id}`)}
          title="View"
        >
          <VisibilityOutlinedIcon className="icon-button-view" />
        </IconButton>
        <IconButton
          onClick={() => {
            setCurrentId(cert.id);
            setShowDeleteModal(true);
          }}
          title="Delete"
        >
          <DeleteIcon className="icon-button-delete" />
        </IconButton>
        <IconButton
          onClick={() => generateCertificate(cert.id)}
          title="Print Certificate"
        >
          <PrintIcon className="icon-button-print" />
        </IconButton>
      </>
    ),
  }));

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <ToastContainer />
      <MDBox pb={3}>
        <Grid container spacing={6}>
          <Grid item xs={12}>
            <Card className="card1">
              <MDBox
                mx={0}
                mt={0}
                py={2}
                px={2}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Paper className="search-paper" component="form">
                  <InputBase
                    sx={{ ml: 1, flex: 1, fontSize: "16px" }}
                    placeholder="Search"
                    value={searchKeyword}
                    onChange={handleSearch}
                  />
                  <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M15.5 14h-.79l-.28-.27a6.471 6.471 0 0 0 1.57-4.23 6.5 6.5 0 1 0-2.34 5.04l.27.28v.79l5 4.99L20.5 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                  </svg>
                </Paper>
                <Button
                  className="add-button"
                  variant="filled"
                  endIcon={<AddIcon className="add-icon" />}
                  onClick={() => navigate("/viewmedicalcertificate?mode=add")}
                  color="info.main"
                >
                  Add
                </Button>
              </MDBox>
              <MDBox pt={3}>
                <DataTable
                  table={{ columns, rows }}
                  isSorted={false}
                  entriesPerPage={false}
                  showTotalEntries={false}
                  noEndBorder
                />
              </MDBox>
            </Card>
          </Grid>
        </Grid>
      </MDBox>

      {/* Delete Confirmation Modal */}
      <Dialog open={showDeleteModal} onClose={() => setShowDeleteModal(false)}>
        <DialogTitle className="dialog-delete">Confirm Delete</DialogTitle>
        <DialogContent className="content-delete">
          Are you sure you want to delete this medical certificate?
        </DialogContent>
        <DialogActions>
          <Button className="dialog-actions-button negative" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button className="dialog-actions-button positive" onClick={deleteMedicalCertificate}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </DashboardLayout>
  );
};

export default MedicalCertificate;