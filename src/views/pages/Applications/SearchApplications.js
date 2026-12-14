import { React, useState } from "react";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Button from "@mui/material/Button";
import InputBase from "@mui/material/InputBase";
import Paper from "@mui/material/Paper";
import { Stack, CircularProgress, Modal, Box, Typography } from "@mui/material";
import DataTable from "examples/Tables/DataTable";
import { ToastContainer, toast } from "react-toastify";
import nodata from "assets/images/nodata.png";
import MDBadge from "@mui/material/Badge";
import IconButton from "@mui/material/IconButton";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ListIcon from "@mui/icons-material/List";
const BASE_URL = process.env.REACT_APP_BASE_URL;
const token = sessionStorage.getItem("token");
// import { hasAdmissionPermission } from "hooks/permissions";

function SearchApplications() {
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [logsModal, setLogsModal] = useState(false);
  const [logs, setLogs] = useState([]);
  const [logsLoading, setLogsLoading] = useState(false);
  const [selectedApplicationId, setSelectedApplicationId] = useState(null);

  const columns = [
    { Header: "Sr.No", accessor: "serial", align: "center" },
    { Header: "Application ID", accessor: "id", align: "center" },
    { Header: "Applicant Name", accessor: "name", align: "center" },
    { Header: "Father Name", accessor: "father_name", align: "center" },
    { Header: "Step", accessor: "step", align: "center" },
    { Header: "Status", accessor: "status", align: "center" },
    { Header: "Email", accessor: "email", align: "center" },
    { Header: "Phone", accessor: "phone", align: "center" },
    { Header: "CNIC", accessor: "applicant_cnic", align: "center" },
    { Header: "Actions", accessor: "actions", align: "center" },
  ];

  const handleView = (id) => {
    window.open(`/admissions/view-application/${id}`);
  };

  const handleViewLogs = async (applicationId) => {
    setSelectedApplicationId(applicationId);
    setLogsModal(true);
    setLogsLoading(true);
    setLogs([]);
    
    try {
      const requestOptions = {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      };
      const response = await fetch(`${BASE_URL}/submit_application/get_application_logs/${applicationId}`, requestOptions);
      const result = await response.json();
      
      if (response.ok) {
        setLogs(result.logs || []);
        if ((result.logs || []).length === 0) {
          toast.info("No logs found for this application");
        }
      } else {
        toast.error(result.error || "Failed to fetch logs");
      }
    } catch (error) {
      toast.error("An error occurred while fetching logs");
    } finally {
      setLogsLoading(false);
    }
  };

  const handleCloseLogsModal = () => {
    setLogsModal(false);
    setLogs([]);
    setSelectedApplicationId(null);
  };

  const rows = results.length > 0
    ? results.map((app, index) => ({
        serial: index + 1,
        id: app.id,
        name: app.name,
        father_name: app.father_name,
        step: app.step || "-",
        status: app.is_completed === 1 ? (
          <MDBox ml={-1}>
            <MDBadge badgeContent="Completed" color="success" variant="gradient" size="sm" />
          </MDBox>
        ) : (
          <MDBox ml={-1}>
            <MDBadge badgeContent="Incomplete" color="warning" variant="gradient" size="sm" />
          </MDBox>
        ),
        email: app.email,
        phone: app.phone,
        applicant_cnic: app.applicant_cnic,
        actions: (
          <>
            {/* {hasAdmissionPermission("Search Applications", "READ") && ( */}
              <IconButton onClick={() => handleView(app.id)}>
                <VisibilityIcon style={{ color: "blue" }} />
              </IconButton>
            {/* )} */}
            <IconButton onClick={() => handleViewLogs(app.id)}>
              <ListIcon style={{ color: "green" }} />
            </IconButton>
          </>
        ),
      }))
    : [];

  const handleFetch = async () => {
    if (!searchTerm.trim()) {
      toast.error("Please enter a search term");
      return;
    }
    setLoading(true);
    setResults([]);
    try {
      const requestOptions = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ search: searchTerm.trim() }),
      };
      const response = await fetch(BASE_URL + "/application/search_application_forms", requestOptions);
      const result = await response.json();
      if (response.ok) {
        setResults(result.results || []);
        if ((result.results || []).length === 0) {
          toast.info("No applications found");
        }
      } else {
        toast.error(result.error || "Failed to fetch applications");
      }
    } catch (error) {
      toast.error("An error occurred while searching");
    } finally {
      setLoading(false);
    }
  };

  const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '80%',
    maxWidth: '800px',
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
    maxHeight: '80vh',
    overflow: 'auto',
  };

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
                  Search Applications
                </MDTypography>
                <MDTypography variant="caption" color="text" mb={2}>
                  You can search by Form No.,Email, Phone, Name, Father Name, or CNIC with dashes.
                </MDTypography>
                <Stack direction="row" spacing={2} alignItems="center" mt={2}>
                  <Paper component="form" onSubmit={e => { e.preventDefault(); handleFetch(); }} sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', width: 400 }}>
                    <InputBase
                      sx={{ ml: 1, flex: 1, fontSize: "16px" }}
                      placeholder="Enter search term"
                      inputProps={{ "aria-label": "search applications" }}
                      value={searchTerm}
                      onChange={e => setSearchTerm(e.target.value)}
                    />
                  </Paper>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleFetch}
                    disabled={loading}
                    style={{ color: "white" }}
                  >
                    {loading ? <CircularProgress size={24} color="inherit" /> : "Fetch"}
                  </Button>
                </Stack>
              </MDBox>
            </Card>
            <Card>
              <MDBox pt={3} pb={3}>
                {loading ? (
                  <MDBox display="flex" justifyContent="center" p={5}>
                    <CircularProgress />
                  </MDBox>
                ) : results.length > 0 ? (
                  <DataTable
                    table={{ columns, rows }}
                    isSorted={false}
                    entriesPerPage={false}
                    showTotalEntries={false}
                    noEndBorder
                  />
                ) : (
                  <MDBox display="flex" flexDirection="column" alignItems="center" p={5}>
                    <img
                      src={nodata}
                      style={{ width: "20%", height: "20%" }}
                      alt="No Data"
                    />
                    <MDTypography variant="body1" mt={2}>
                      No applications found. Please try a different search term.
                    </MDTypography>
                  </MDBox>
                )}
              </MDBox>
            </Card>
          </Grid>
        </Grid>
      </MDBox>

      {/* Logs Modal */}
      <Modal
        open={logsModal}
        onClose={handleCloseLogsModal}
        aria-labelledby="logs-modal-title"
        aria-describedby="logs-modal-description"
      >
        <Box sx={modalStyle}>
          <Typography id="logs-modal-title" variant="h6" component="h2" mb={2}>
            Application Logs - ID: {selectedApplicationId}
          </Typography>
          
          {logsLoading ? (
            <Box display="flex" justifyContent="center" p={3}>
              <CircularProgress />
            </Box>
          ) : logs.length > 0 ? (
            <Box>
              <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f0f0f0' }}>
                    <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Sr.No</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Application ID</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>User ID</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Email</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Message</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Previous Data</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>New Data</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.map((log, index) => (
                    <tr key={index} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white' }}>
                      <td style={{ border: '1px solid #ddd', padding: '8px' }}>{index + 1}</td>
                      <td style={{ border: '1px solid #ddd', padding: '8px' }}>{log.application_form || '-'}</td>
                      <td style={{ border: '1px solid #ddd', padding: '8px' }}>{log.user_id || '-'}</td>
                      <td style={{ border: '1px solid #ddd', padding: '8px' }}>{log.email || '-'}</td>
                      <td style={{ border: '1px solid #ddd', padding: '8px' }}>{log.message || '-'}</td>
                      <td style={{ border: '1px solid #ddd', padding: '8px', maxWidth: '200px', wordWrap: 'break-word' }}>
                        {log.previous_data ? (
                          <pre style={{ fontSize: '12px', whiteSpace: 'pre-wrap', margin: 0 }}>
                            {typeof log.previous_data === 'object' ? JSON.stringify(log.previous_data, null, 2) : log.previous_data}
                          </pre>
                        ) : '-'}
                      </td>
                      <td style={{ border: '1px solid #ddd', padding: '8px', maxWidth: '200px', wordWrap: 'break-word' }}>
                        {log.new_data ? (
                          <pre style={{ fontSize: '12px', whiteSpace: 'pre-wrap', margin: 0 }}>
                            {typeof log.new_data === 'object' ? JSON.stringify(log.new_data, null, 2) : log.new_data}
                          </pre>
                        ) : '-'}
                      </td>
                      <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                        {log.created_at ? new Date(log.created_at).toLocaleString() : 
                         log.updated_at ? new Date(log.updated_at).toLocaleString() : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Box>
          ) : (
            <Typography variant="body1" textAlign="center" p={3}>
              No logs found for this application.
            </Typography>
          )}
          
          <Box mt={3} display="flex" justifyContent="flex-end">
            <Button variant="contained" onClick={handleCloseLogsModal}>
              Close
            </Button>
          </Box>
        </Box>
      </Modal>
    </DashboardLayout>
  );
}

export default SearchApplications;