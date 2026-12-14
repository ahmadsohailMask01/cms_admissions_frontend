import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Grid,
  Box,
  Chip,
  TextField,
  Button,
  Card,
  CardContent,
  Tab,
  Tabs,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Paper,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import MDBox from "components/MDBox";
import PageLayout from "examples/LayoutContainers/PageLayout";
import logo from "assets/images/Logo-BZU.png";
import "../student_dashboard/Pages/voucher.css";
import VisibilityOutlinedIcon from "@mui/icons-material/Visibility";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import PersonSearchIcon from "@mui/icons-material/PersonSearch";
import CloseIcon from "@mui/icons-material/Close";

const BASE_URL = process.env.REACT_APP_BASE_URL;

const BzuMeritLists = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const [allPrograms, setAllPrograms] = useState([]);
  const [filteredPrograms, setFilteredPrograms] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Search states
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFaculty, setSelectedFaculty] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [selectedProgram, setSelectedProgram] = useState("");
  const [campaign_name, setCampaignName] = useState("");
  
  // Dropdown options
  const [faculties, setFaculties] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [programs, setPrograms] = useState([]);

  // Tab states
  const [tabValue, setTabValue] = useState(0);
  
  // Personal search states
  const [personalSearchQuery, setPersonalSearchQuery] = useState("");
  const [personalMeritLists, setPersonalMeritLists] = useState([]);
  const [personalSearchLoading, setPersonalSearchLoading] = useState(false);
  const [personalSearchError, setPersonalSearchError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  // Campaign dialog states
  const [campaignDialogOpen, setCampaignDialogOpen] = useState(false);
  const [campaigns, setCampaigns] = useState([]);
  const [campaignsLoading, setCampaignsLoading] = useState(false);
  const [selectedCampaignId, setSelectedCampaignId] = useState(null);

  // Fetch active campaigns
  const fetchActiveCampaigns = async () => {
    setCampaignsLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/campaign/get_active_campaigns_no_auth`);
      const data = await response.json();
      setCampaigns(data.campaigns || []);
    } catch (error) {
      console.error("Error fetching campaigns:", error);
      setCampaigns([]);
    } finally {
      setCampaignsLoading(false);
    }
  };

  // Fetch programs with merit lists for specific campaign
  const fetchProgramsWithMeritLists = async (campaignId = null) => {
    setLoading(true);
    try {
      const url = campaignId 
        ? `${BASE_URL}/degree/get_programs_with_merit_list/${campaignId}`
        : `${BASE_URL}/degree/get_programs_with_merit_list`;
      
      const response = await fetch(url);
      const data = await response.json();
      setCampaignName(data.campaign_name);
      setAllPrograms(data.grouped_degrees);
      setFilteredPrograms(data.grouped_degrees);
      
      // Extract unique faculties, departments, and programs for dropdowns
      const uniqueFaculties = [...new Set(data.grouped_degrees.map(item => item.faculty_name))];
      const uniqueDepartments = [...new Set(data.grouped_degrees.map(item => item.department_name))];
      const uniquePrograms = [...new Set(data.grouped_degrees.map(item => item.name))];
      
      setFaculties(uniqueFaculties);
      setDepartments(uniqueDepartments);
      setPrograms(uniquePrograms);
      
    } catch (error) {
      console.error("Error fetching programs with merit lists:", error);
    } finally {
      setLoading(false);
    }
  };

  // Handle campaign selection
  const handleCampaignSelect = (campaign) => {
    setSelectedCampaignId(campaign.id);
    setCampaignDialogOpen(false);
    fetchProgramsWithMeritLists(campaign.id);
  };

  // Open campaign dialog
  const handleOpenCampaignDialog = () => {
    setCampaignDialogOpen(true);
    fetchActiveCampaigns();
  };

  // Close campaign dialog
  const handleCloseCampaignDialog = () => {
    setCampaignDialogOpen(false);
  };

  // Search merit lists by CNIC or Form Number
  const searchMeritListsByPersonalInfo = async () => {
    if (!personalSearchQuery.trim()) {
      setPersonalSearchError("Please enter your CNIC or Form Number");
      return;
    }

    setPersonalSearchLoading(true);
    setPersonalSearchError("");
    setHasSearched(true);

    try {
      const response = await fetch(
        `${BASE_URL}/application/get_merit_list_by_form_or_cnic`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            search_query: personalSearchQuery.trim()
          })
        }
      );

      const data = await response.json();
      
      if (response.ok) {
        setPersonalMeritLists(data.meritlists || []);
        if (data.meritlists && data.meritlists.length === 0) {
          setPersonalSearchError("No merit lists found for the provided CNIC or Form Number");
        }
      } else {
        setPersonalSearchError(data.message || "Error searching merit lists");
        setPersonalMeritLists([]);
      }
    } catch (error) {
      console.error("Error searching merit lists:", error);
      setPersonalSearchError("Failed to search merit lists. Please try again.");
      setPersonalMeritLists([]);
    } finally {
      setPersonalSearchLoading(false);
    }
  };

  // Clear personal search
  const clearPersonalSearch = () => {
    setPersonalSearchQuery("");
    setPersonalMeritLists([]);
    setPersonalSearchError("");
    setHasSearched(false);
  };

  useEffect(() => {
    if (tabValue === 1) {
      // Open campaign dialog when switching to "All Programs" tab
      if (allPrograms.length === 0 && !selectedCampaignId) {
        handleOpenCampaignDialog();
      }
    }
  }, [tabValue]);

  // Filter programs based on search criteria with debounce
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      let filtered = allPrograms;

      // Filter by search term (searches in program name, department, and faculty)
      if (searchTerm) {
        filtered = filtered.filter(program =>
          program.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          program.department_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          program.faculty_name.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      // Filter by selected faculty
      if (selectedFaculty) {
        filtered = filtered.filter(program => program.faculty_name === selectedFaculty);
      }

      // Filter by selected department
      if (selectedDepartment) {
        filtered = filtered.filter(program => program.department_name === selectedDepartment);
      }

      // Filter by selected program
      if (selectedProgram) {
        filtered = filtered.filter(program => program.name === selectedProgram);
      }

      setFilteredPrograms(filtered);
    }, 300); // 300ms debounce delay

    return () => clearTimeout(timeoutId);
  }, [searchTerm, selectedFaculty, selectedDepartment, selectedProgram, allPrograms]);

  // Clear all filters
  const clearFilters = () => {
    setSearchTerm("");
    setSelectedFaculty("");
    setSelectedDepartment("");
    setSelectedProgram("");
  };

  // Handle view action for merit list
  const handleViewAction = (meritList) => {
    const token = meritList.url_token;
    window.open(`${BASE_URL}/application/view_merit_list/${token}`);
  };

  // Get available departments based on selected faculty
  const getAvailableDepartments = () => {
    if (!selectedFaculty) return departments;
    return [...new Set(allPrograms
      .filter(program => program.faculty_name === selectedFaculty)
      .map(program => program.department_name))];
  };

  // Get available programs based on selected faculty and department
  const getAvailablePrograms = () => {
    let filtered = allPrograms;
    if (selectedFaculty) {
      filtered = filtered.filter(program => program.faculty_name === selectedFaculty);
    }
    if (selectedDepartment) {
      filtered = filtered.filter(program => program.department_name === selectedDepartment);
    }
    return [...new Set(filtered.map(program => program.name))];
  };

  // Memoize the available departments and programs to prevent unnecessary re-renders
  const availableDepartments = React.useMemo(() => getAvailableDepartments(), [selectedFaculty, departments, allPrograms]);
  const availablePrograms = React.useMemo(() => getAvailablePrograms(), [selectedFaculty, selectedDepartment, allPrograms]);

  // Handle tab change
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <PageLayout>
      <Container maxWidth="lg">
        {/* University Logo */}
        <Box display="flex" justifyContent="center" alignItems="center" my={4}>
          <img
            src={logo}
            alt="University Logo"
            style={{
              height: "120px",
              objectFit: "contain",
              borderRadius: "10px",
            }}
          />
        </Box>

        {/* Page Title */}
        <Typography variant="h3" align="center" gutterBottom>
          Bahauddin Zakariya University, Multan Merit Lists - {campaign_name || "Latest"} Admissions
        </Typography>

        {/* Tabs */}
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
          <Tabs value={tabValue} onChange={handleTabChange} centered>
            <Tab 
              label="Search by CNIC/Form No" 
              icon={<PersonSearchIcon />} 
              iconPosition="start"
            />
            <Tab 
              label="Browse All Programs" 
              icon={<SearchIcon />} 
              iconPosition="start"
            />
          </Tabs>
        </Box>

        {/* Campaign Selection Dialog */}
        <Dialog
          open={campaignDialogOpen}
          onClose={handleCloseCampaignDialog}
          maxWidth="md"
          fullWidth
          fullScreen={isMobile}
        >
          <DialogTitle sx={{  
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}>
            <Typography variant="h5">Select Campaign</Typography>
            <Button
              color="inherit"
              onClick={handleCloseCampaignDialog}
              sx={{ minWidth: 'auto', p: 1 }}
            >
              <CloseIcon />
            </Button>
          </DialogTitle>
          <DialogContent sx={{ p: isMobile ? 2 : 3 }}>
            {campaignsLoading ? (
              <Box display="flex" justifyContent="center" alignItems="center" py={4}>
                <CircularProgress />
                <Typography variant="body1" sx={{ ml: 2 }}>
                  Loading campaigns...
                </Typography>
              </Box>
            ) : campaigns.length > 0 ? (
              <Grid container spacing={1}>
                {campaigns.map((campaign) => (
                  <Grid item xs={12} key={campaign.id}>
                    <Paper
                      elevation={2}
                      sx={{
                        p: isMobile ? 2 : 3,
                        mb: 2,
                        mt: 2,
                        border: "1px solid #28166F",
                        borderRadius: "8px",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        "&:hover": {
                          backgroundColor: "#f8f9fa",
                          transform: "translateY(-2px)",
                          boxShadow: 3
                        }
                      }}
                      onClick={() => handleCampaignSelect(campaign)}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: isMobile ? "column" : "row",
                          justifyContent: "space-between",
                          alignItems: isMobile ? "stretch" : "flex-start",
                          gap: isMobile ? 2 : 0,
                        }}
                      >
                        <Box sx={{ flex: 1, pr: isMobile ? 0 : 2 }}>
                          <Typography
                            variant={isMobile ? "h6" : "h5"}
                            sx={{ 
                              color: "#28166F", 
                              fontWeight: "bold", 
                              mb: 1,
                              fontSize: isMobile ? "1.1rem" : "1.5rem"
                            }}
                          >
                            {campaign.name || "Campaign"}
                          </Typography>
                          <Typography
                            variant={isMobile ? "body2" : "h6"}
                            sx={{ 
                              color: "#28166F", 
                              fontWeight: "bold", 
                              mb: 1,
                              fontSize: isMobile ? "0.85rem" : "1.25rem"
                            }}
                          >
                            End Date:{" "}
                            {new Date(campaign.end_date).toLocaleString("en-PK", {
                              timeZone: "Asia/Karachi",
                              weekday: "long",
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </Typography>

                          {campaign.description && (
                            <Box
                              sx={{ 
                                mb: 2,
                                "& *": {
                                  fontSize: isMobile ? "0.85rem !important" : "inherit"
                                }
                              }}
                              dangerouslySetInnerHTML={{
                                __html: campaign.description,
                              }}
                            />
                          )}
                        </Box>

                        <Button
                          variant="contained"
                          sx={{
                            backgroundColor: "#28166F",
                            "&:hover": {
                              backgroundColor: "#1a0e4d",
                            },
                            minWidth: isMobile ? "100%" : "140px",
                            height: "fit-content",
                            fontSize: isMobile ? "0.9rem" : "0.875rem",
                          }}
                          style={{ color: "white" }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCampaignSelect(campaign);
                          }}
                        >
                          View
                        </Button>
                      </Box>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Typography
                variant="body1"
                align="center"
                color="textSecondary"
                py={4}
              >
                No active campaigns found.
              </Typography>
            )}
          </DialogContent>
        </Dialog>

        {/* Personal Search Tab */}
        {tabValue === 0 && (
          <Box>
            {/* Search Instructions */}
            <Card sx={{ mb: 4, backgroundColor: '#f8f9fa' }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Find Your Merit Lists
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Enter your CNIC (with dashes) or Form Number to find all merit lists where you appear.
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Example: 12345-6789012-3 (for CNIC) or 12345 (for Form Number)
                </Typography>
              </CardContent>
            </Card>

            {/* Personal Search Section */}
            <Card sx={{ mb: 4 }}>
              <CardContent>
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs={12} md={8}>
                    <TextField
                      fullWidth
                      variant="outlined"
                      label="Enter your CNIC or Form Number"
                      value={personalSearchQuery}
                      onChange={(e) => setPersonalSearchQuery(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          searchMeritListsByPersonalInfo();
                        }
                      }}
                      InputProps={{
                        startAdornment: <PersonSearchIcon sx={{ color: 'text.secondary', mr: 1 }} />,
                      }}
                      disabled={personalSearchLoading}
                    />
                  </Grid>
                  <Grid item xs={12} md={2}>
                    <Button
                      fullWidth
                      variant="contained"
                      onClick={searchMeritListsByPersonalInfo}
                      disabled={personalSearchLoading}
                      style={{ color: '#ffffff' }}
                      sx={{ 
                        height: '56px',
                        backgroundColor: '#28166F',
                        '&:hover': {
                          backgroundColor: '#1e0f5a'
                        }
                      }}
                    >
                      {personalSearchLoading ? (
                        <CircularProgress size={24} color="inherit" />
                      ) : (
                        "Search"
                      )}
                    </Button>
                  </Grid>
                  <Grid item xs={12} md={2}>
                    <Button
                      fullWidth
                      variant="contained"
                      color="primary"
                      onClick={clearPersonalSearch}
                      disabled={personalSearchLoading}
                      style={{ color: '#ffffff' }}
                      sx={{ height: '56px' }}
                      startIcon={<ClearIcon />}
                    >
                      Clear
                    </Button>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            {/* Error Message */}
            {personalSearchError && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {personalSearchError}
              </Alert>
            )}

            {/* Personal Merit Lists Results */}
            {hasSearched && personalMeritLists.length > 0 && (
              <Box>
                <Typography variant="h5" gutterBottom sx={{ color: '#28166F' }}>
                  Your Merit Lists ({personalMeritLists.length} found)
                </Typography>
                
                {personalMeritLists.map((meritList, index) => (
                  <Card key={index} sx={{ mb: 3 }}>
                    <CardContent>
                      <Typography
                        variant="h6"
                        gutterBottom
                        sx={{
                          backgroundColor: "#28166F",
                          padding: "12px",
                          borderRadius: "4px",
                          textAlign: "center",
                          color: "#ffffff",
                          mb: 2,
                        }}
                      >
                        {meritList.name}
                      </Typography>

                      <Grid container spacing={2} sx={{ mb: 2 }}>
                        <Grid item xs={12} md={6}>
                          <Typography variant="body2" color="text.secondary">
                            <strong>Program:</strong> {meritList.program_name || 'N/A'}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} md={6}>
                          <Typography variant="body2" color="text.secondary">
                            <strong>Department:</strong> {meritList.department_name || 'N/A'}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} md={6}>
                          <Typography variant="body2" color="text.secondary">
                            <strong>Faculty:</strong> {meritList.faculty_name || 'N/A'}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} md={6}>
                          <Typography variant="body2" color="text.secondary">
                            <strong>Session Type:</strong> {meritList.type || 'N/A'}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} md={6}>
                          <Typography variant="body2" color="text.secondary">
                            <strong>List Number:</strong> {meritList.list_number || 'N/A'}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} md={6}>
                          <Typography variant="body2" color="text.secondary">
                            <strong>Last Date:</strong> {meritList.last_date || 'N/A'}
                          </Typography>
                        </Grid>
                      </Grid>

                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Chip
                          label={meritList.is_approve ? "Approved" : "Pending"}
                          color={meritList.is_approve ? "success" : "warning"}
                          size="small"
                        />
                        <Button
                          variant="contained"
                          color="info"
                          startIcon={<VisibilityOutlinedIcon />}
                          onClick={() => handleViewAction(meritList)}
                          sx={{ 
                            backgroundColor: '#17a2b8',
                            '&:hover': {
                              backgroundColor: '#138496'
                            }
                          }}
                        >
                          View Merit List
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            )}

            {/* No Results Found */}
            {hasSearched && personalMeritLists.length === 0 && !personalSearchError && !personalSearchLoading && (
              <Card sx={{ mb: 3 }}>
                <CardContent>
                  <Typography
                    variant="body1"
                    align="center"
                    color="textSecondary"
                    sx={{ py: 4 }}
                  >
                    No merit lists found for the provided CNIC or Form Number.
                    <br />
                    Please check your input and try again.
                  </Typography>
                </CardContent>
              </Card>
            )}
          </Box>
        )}

        {/* Browse All Programs Tab */}
        {tabValue === 1 && (
          <Box>
            {!selectedCampaignId ? (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography variant="h6" gutterBottom>
                  Select a Campaign to View Merit Lists
                </Typography>
                <Button
                  variant="contained"
                  onClick={handleOpenCampaignDialog}
                  sx={{
                    backgroundColor: '#28166F',
                    '&:hover': {
                      backgroundColor: '#1e0f5a'
                    }
                  }}
                  style={{ color: 'white' }}
                >
                  Select Campaign
                </Button>
              </Box>
            ) : (
              <>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography
                    variant="subtitle1"
                    color="textSecondary"
                  >
                    Browse and search merit lists by faculty, department, or program
                  </Typography>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleOpenCampaignDialog}
                    size="small"
                    style={{ color: '#ffffff' }}
                  >
                    Change Campaign
                  </Button>
                </Box>

                {/* Search and Filter Section */}
                <Card sx={{ mb: 4 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Search & Filter Options
                    </Typography>
                    
                    <Grid container spacing={2} alignItems="center">
                      {/* Search Bar */}
                      <Grid item xs={12} md={4}>
                        <TextField
                          fullWidth
                          variant="outlined"
                          label="Search Programs, Departments, or Faculties"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          InputProps={{
                            startAdornment: <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />,
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <Button
                          fullWidth
                          variant="contained"
                          color="primary"
                          onClick={clearFilters}
                          startIcon={<ClearIcon />}
                          sx={{ height: '56px' }}
                          style={{ color: '#ffffff' }}
                        >
                          Clear Filters
                        </Button>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>

                {/* Results Summary */}
                <Typography variant="h6" gutterBottom>
                  Showing {filteredPrograms.length} program(s)
                </Typography>

                {/* Display Programs with Merit Lists */}
                {loading ? (
                  <Box display="flex" justifyContent="center" alignItems="center" my={5}>
                    <CircularProgress />
                    <Typography variant="body1" sx={{ ml: 2 }}>
                      Loading programs...
                    </Typography>
                  </Box>
                ) : filteredPrograms.length > 0 ? (
                  filteredPrograms.map((program, index) => (
                    <Box key={index} my={4}>
                      <Card>
                        <CardContent>
                          {/* Program Header */}
                          <Typography
                            variant="h5"
                            gutterBottom
                            sx={{
                              backgroundColor: "#28166F",
                              padding: "12px",
                              borderRadius: "4px",
                              textAlign: "center",
                              color: "#ffffff",
                              mb: 2,
                            }}
                          >
                            {program.name}
                          </Typography>

                          {/* Program Details */}
                          <Grid container spacing={2} sx={{ mb: 2 }}>
                            <Grid item xs={12} md={6}>
                              <Typography variant="body2" color="text.secondary">
                                <strong>Faculty:</strong> {program.faculty_name}
                              </Typography>
                            </Grid>
                            <Grid item xs={12} md={6}>
                              <Typography variant="body2" color="text.secondary">
                                <strong>Department:</strong> {program.department_name}
                              </Typography>
                            </Grid>
                          </Grid>

                          {/* Sessions */}
                          <Box sx={{ mb: 2 }}>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                              <strong>Available Sessions:</strong>
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                              {program.sessions.map((session, sessionIndex) => (
                                <Chip
                                  key={sessionIndex}
                                  label={session.session}
                                  variant="outlined"
                                  size="small"
                                  color="primary"
                                />
                              ))}
                            </Box>
                          </Box>

                          {/* Merit Lists */}
                          {program.merit_lists.length > 0 ? (
                            <Box>
                              <Typography variant="h6" gutterBottom>
                                Merit Lists ({program.merit_lists.length})
                              </Typography>
                              <MDBox
                                sx={{
                                  border: "1px solid #ddd",
                                  borderRadius: "4px",
                                  overflowY: "auto",
                                }}
                              >
                                <div className="table-responsive">
                                  <table className="table table-striped table-hover">
                                    <thead className="table-dark">
                                      <tr>
                                        <th scope="col">Merit List Name</th>
                                        <th scope="col" className="text-center">Session Type</th>
                                        <th scope="col" className="text-center">List Number</th>
                                        <th scope="col" className="text-center">Last Date</th>
                                        <th scope="col" className="text-center">Status</th>
                                        <th scope="col" className="text-center">Actions</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {program.merit_lists.map((meritList, meritIndex) => (
                                        <tr key={meritIndex}>
                                          <td>
                                            <Typography
                                              variant="h6"
                                              color="primary"
                                              sx={{ 
                                                cursor: 'pointer', 
                                                textDecoration: 'underline',
                                                fontSize: '14px'
                                              }}
                                              onClick={() => handleViewAction(meritList)}
                                              title="View Merit List"
                                            >
                                              {meritList.name}
                                            </Typography>
                                          </td>
                                          <td className="text-center">{meritList.type}</td>
                                          <td className="text-center">{meritList.list_number}</td>
                                          <td className="text-center">{meritList.last_date}</td>
                                          <td className="text-center">
                                            <Chip
                                              label={meritList.is_approve ? "Approved" : "Pending"}
                                              color={meritList.is_approve ? "success" : "warning"}
                                              size="small"
                                            />
                                          </td>
                                          <td className="text-center">
                                            <button
                                              className="btn btn-info btn-sm"
                                              onClick={() => handleViewAction(meritList)}
                                              title="View Merit List"
                                            >
                                              <VisibilityOutlinedIcon fontSize="small" />
                                            </button>
                                          </td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              </MDBox>
                            </Box>
                          ) : (
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              sx={{ 
                                textAlign: 'center',
                                py: 2,
                                backgroundColor: '#f5f5f5',
                                borderRadius: '4px'
                              }}
                            >
                              No merit lists available for this program
                            </Typography>
                          )}
                        </CardContent>
                      </Card>
                    </Box>
                  ))
                ) : (
                  <Typography
                    variant="body1"
                    align="center"
                    color="textSecondary"
                    my={5}
                  >
                    {searchTerm || selectedFaculty || selectedDepartment || selectedProgram
                      ? "No programs found matching your search criteria."
                      : "No programs available for the selected campaign."}
                  </Typography>
                )}
              </>
            )}
          </Box>
        )}
      </Container>
    </PageLayout>
  );
};

export default BzuMeritLists;