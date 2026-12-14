import React, { useState, useEffect, useRef } from "react";
import Grid from "@mui/material/Grid";
import MDBox from "components/MDBox";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import ReportsBarChart from "examples/Charts/BarCharts/ReportsBarChart";
import ReportsLineChart from "examples/Charts/LineCharts/ReportsLineChart";
import ComplexStatisticsCard from "examples/Cards/StatisticsCards/ComplexStatisticsCard";
import MDTypography from "components/MDTypography";
import reportsBarChartData from "layouts/dashboard/data/reportsBarChartData";
import reportsLineChartData from "layouts/dashboard/data/reportsLineChartData";
import Projects from "layouts/dashboard/components/Projects";
import OrdersOverview from "layouts/dashboard/components/OrdersOverview";
import nodata from "assets/images/nodata.png";
import { Dropdown } from "semantic-ui-react";
import { TextField, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

import Card from "@mui/material/Card";
import Icon from "@mui/material/Icon";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import MDProgress from "components/MDProgress";
import DataTable from "examples/ReportTable/index";
import "semantic-ui-css/semantic.min.css";
import "./dashboard.css";

// Custom Searchable Dropdown Component
const SearchableDropdown = ({ 
  options = [], 
  value, 
  onChange, 
  placeholder = "Select...", 
  disabled = false,
  valueKey = "id",
  labelKey = "name",
  className = "form-control form-control-md"
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const safeOptions = Array.isArray(options) ? options : [];
  const [filteredOptions, setFilteredOptions] = useState(safeOptions);
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const safeOpts = Array.isArray(options) ? options : [];
    const newFiltered = safeOpts.filter(option => {
      const label = option && option[labelKey] ? String(option[labelKey]) : "";
      return label.toLowerCase().includes((searchTerm || "").toLowerCase());
    });
    setFilteredOptions(prev =>
      JSON.stringify(prev) === JSON.stringify(newFiltered) ? prev : newFiltered
    );
  }, [searchTerm, options, labelKey]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearchTerm("");
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (option) => {
    onChange(option ? option[valueKey] : "");
    setIsOpen(false);
    setSearchTerm("");
  };

  const handleInputClick = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
      if (!isOpen) {
        setTimeout(() => inputRef.current?.focus(), 100);
      }
    }
  };

  const getDisplayValue = () => {
    if (value === undefined || value === null || value === "") return "";
    const safeOpts = Array.isArray(options) ? options : [];
    const selectedOption = safeOpts.find(opt => opt && opt[valueKey] == value);
    return selectedOption && selectedOption[labelKey] ? selectedOption[labelKey] : "";
  };

  return (
    <div className="searchable-dropdown" ref={dropdownRef} style={{ position: 'relative' }}>
      <div
        className={`${className} ${disabled ? 'disabled' : ''}`}
        onClick={handleInputClick}
        style={{
          cursor: disabled ? 'not-allowed' : 'pointer',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: disabled ? '#f5f5f5' : 'white',
          opacity: disabled ? 0.6 : 1
        }}
      >
        {isOpen ? (
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={`Search ${placeholder.toLowerCase()}...`}
            style={{
              border: 'none',
              outline: 'none',
              background: 'transparent',
              width: '100%',
              fontSize: 'inherit'
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setIsOpen(false);
                setSearchTerm("");
              }
            }}
          />
        ) : (
          <span style={{ color: (value !== undefined && value !== null && value !== "") ? 'inherit' : '#999' }}>
            {getDisplayValue() || placeholder}
          </span>
        )}
        <span style={{ marginLeft: '8px' }}>
          {isOpen ? '▲' : '▼'}
        </span>
      </div>

      {isOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            backgroundColor: 'white',
            border: '1px solid #ccc',
            borderTop: 'none',
            maxHeight: '200px',
            overflowY: 'auto',
            zIndex: 1000,
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}
        >
          {/* Clear/All option */}
          <div
            onClick={() => handleSelect({ [valueKey]: "", [labelKey]: "" })}
            style={{
              padding: '8px 12px',
              cursor: 'pointer',
              borderBottom: '1px solid #eee',
              backgroundColor: (!value || value === "") ? '#f0f0f0' : 'transparent'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#f0f0f0'}
            onMouseLeave={(e) => e.target.style.backgroundColor = (!value || value === "") ? '#f0f0f0' : 'transparent'}
          >
            All {placeholder.replace('Select ', '').replace('All ', '')}
          </div>

          {filteredOptions.length === 0 ? (
            <div style={{ padding: '8px 12px', color: '#999', fontStyle: 'italic' }}>
              No options found
            </div>
          ) : (
            filteredOptions.map((option, index) => (
              <div
                key={option && option[valueKey] ? option[valueKey] : index}
                onClick={() => handleSelect(option)}
                style={{
                  padding: '8px 12px',
                  cursor: 'pointer',
                  backgroundColor: (option && option[valueKey] == value) ? '#e3f2fd' : 'transparent'
                }}
                onMouseEnter={(e) => {
                  if (option && option[valueKey] != value) {
                    e.target.style.backgroundColor = '#f0f0f0';
                  }
                }}
                onMouseLeave={(e) => {
                  if (option && option[valueKey] != value) {
                    e.target.style.backgroundColor = 'transparent';
                  }
                }}
              >
                {option && option[labelKey]}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

const BASE_URL = process.env.REACT_APP_BASE_URL;

function Dashboard() {
  const { sales, tasks } = reportsLineChartData;
  let userDepartment = null;
  try {
    const rawDept = sessionStorage.getItem("department_id");
    userDepartment = (rawDept && rawDept !== "undefined") ? JSON.parse(rawDept) : null;
  } catch (e) {
    userDepartment = null;
  }

  let user = null;
  try {
    const rawUser = sessionStorage.getItem("user");
    user = (rawUser && rawUser !== "undefined") ? JSON.parse(rawUser) : null;
  } catch (e) {
    user = null;
  }
  const organization_id = user?.organization_id || 1;

  const [studentsEnrolled, setStudentsEnrolled] = useState(0);
  const [totalApplications, setTotalApplications] = useState(0);
  const [completedApplications, setCompletedApplications] = useState(0);
  const [successfulAdmissions, setSuccessfulAdmissions] = useState(0);
  const [totalPaidStudents, setTotalPaidStudents] = useState(0);
  const [totalUnpaid, setTotalUnpaid] = useState(0);
  const [totalUnverifiedStudents, setTotalUnverifiedStudents] = useState(0);
  const [totalVerifiedStudents, setTotalVerifiedStudents] = useState(0);
  const [totalProcessingPaidVouchers, setTotalProcessingPaidVouchers] = useState(0);
  const [departmentReport, setDepartmentReport] = useState([]);
  const [selectedProvince, setSelectedProvince] = useState("");

  const [provincesList, setProvincesList] = useState([]);
  const [selectedGender, setSelectedGender] = useState("");
  const [selectedReligion, setSelectedReligion] = useState("");
  const [selectedNationality, setSelectedNationality] = useState("");
  const [isCampaignSelected, setIsCampaignSelected] = useState(false);
  const [degree_id, setDegreeId] = useState("");
  const [all_degrees, setAllDegrees] = useState([]);
  const [all_departments, setAllDepartments] = useState([]);
  const [department_id, setDepartmentId] = useState(userDepartment || "");
  const [all_campaigns, setAllCampaigns] = useState([]);
  const allCampaignsRef = useRef([]);
  const [campaign_id, setCampaignId] = useState();
  const campaign_id_ref = useRef();
  const [filtersVisible, setFiltersVisible] = useState(false);
  const [selectedDateRange, setSelectedDateRange] = useState([null, null]);

  const [searchTerm, setSearchTerm] = useState('');
  const filteredDepartments = searchTerm
    ? departmentReport.filter(dept =>
        dept.department_name?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : departmentReport;

  // Define static options for gender, religion, and nationality
  const genderOptions = [
    { id: "male", name: "Male" },
    { id: "female", name: "Female" },
    { id: "other", name: "Other" }
  ];

  const religionOptions = [
    { id: "Muslim", name: "Muslim" },
    { id: "Non-Muslim", name: "Non-Muslim" }
  ];

  const nationalityOptions = [
    { id: "Pakistani", name: "Pakistani" },
    { id: "Overseas", name: "Overseas" },
    { id: "Other", name: "Other" }
  ];

  const getAuthHeaders = () => {
    const currentToken = sessionStorage.getItem("token");
    return {
      "Content-Type": "application/json",
      ...(currentToken ? { Authorization: `Bearer ${currentToken}` } : {}),
    };
  };

  const getAllCampaigns = async () => {
    try {
      const response = await fetch(`${BASE_URL}/campaign/get_campaigns`, {
        method: "GET",
        headers: getAuthHeaders(),
      });
      const data = await response.json();
      const campaigns = Array.isArray(data?.campaigns) ? data.campaigns : [];
      setAllCampaigns(campaigns);
      allCampaignsRef.current = campaigns;
      const activeCampaign = campaigns.find((camp) => camp.status == 1) || campaigns[0];
      if (activeCampaign) {
        setCampaignId(activeCampaign.id);
        campaign_id_ref.current = activeCampaign.id;
        getDepartments(activeCampaign.id);
        setFiltersVisible(true);
        setIsCampaignSelected(true);
        fetchDepartmentReport(activeCampaign.id);
      } else {
        setIsCampaignSelected(false);
      }
    } catch (error) {
      console.error("Error fetching campaigns:", error);
    }
  };

  useEffect(() => {
    const fetchProvinces = async () => {
      try {
        const response = await fetch(`${BASE_URL}/submit_application/get_states`, {
          method: "GET",
          headers: getAuthHeaders(),
        });
        const data = await response.json();
        if (data && data.states) {
          setProvincesList(data.states);
        }
      } catch (error) {
        console.error("Error fetching provinces:", error);
      }
    };

    fetchProvinces();
  }, [BASE_URL]);

  const getDepartments = async (targetCampaignId) => {
    const campId = targetCampaignId || campaign_id || campaign_id_ref.current;
    if (!campId) return;

    try {
      const response = await fetch(
        `${BASE_URL}/department/get_departments_by_campaign/${campId}`,
        {
          method: "GET",
          headers: getAuthHeaders(),
        }
      );
      const data = await response.json();
      const departments = Array.isArray(data?.departments) ? data.departments : [];
      const formattedDepartments = departments.map((dept) => ({
        ...dept,
        id: dept.id || dept.department_id,
        name: dept.name || dept.department_name,
      }));
      setAllDepartments(formattedDepartments);

      if (userDepartment != null && formattedDepartments.length > 0) {
        const matchedDept = formattedDepartments.find((d) => d.id == userDepartment) || formattedDepartments[0];
        setDepartmentId(matchedDept.id);
        getPrograms(matchedDept.id, campId);
      } else {
        // When no specific department is pre-selected, fetch all programs for the campaign
        getPrograms(null, campId);
      }
    } catch (error) {
      console.error("Error fetching departments:", error);
      setAllDepartments([]);
      getPrograms(null, campId);
    }
  };

  const getPrograms = async (selectedDeptId, targetCampaignId) => {
    const campId = targetCampaignId || campaign_id || campaign_id_ref.current;
    let url = "";
    if (selectedDeptId && selectedDeptId !== "all") {
      url = campId
        ? `${BASE_URL}/degree/get_degrees_by_department/${selectedDeptId}?campaign_id=${campId}`
        : `${BASE_URL}/degree/get_degrees_by_department/${selectedDeptId}`;
    } else {
      url = campId
        ? `${BASE_URL}/degree/get_degrees_by_department/all?campaign_id=${campId}`
        : `${BASE_URL}/degree/get_degrees_by_department/all`;
    }

    try {
      const response = await fetch(url, {
        method: "GET",
        headers: getAuthHeaders(),
      });
      const data = await response.json();
      const degrees = Array.isArray(data?.degrees) ? data.degrees : [];
      const formattedDegrees = degrees.map((degree) => ({
        ...degree,
        id: degree.id || degree.degree_id || degree.program_id,
        name: degree.name || degree.degree_name || degree.program_name,
      }));
      setAllDegrees(formattedDegrees);
    } catch (error) {
      console.error("Error fetching programs:", error);
      setAllDegrees([]);
    }
  };

  useEffect(() => {
    getAllCampaigns();
  }, []);

  const handleCampaign = (value) => {
    campaign_id_ref.current = value;
    setCampaignId(value);
    setDepartmentId(userDepartment ? userDepartment : "");
    setDegreeId("");
    if (value) {
      getDepartments(value);
      setFiltersVisible(true);
      setIsCampaignSelected(true);
      fetchDepartmentReport(value);
    } else {
      setAllDepartments([]);
      setAllDegrees([]);
      setFiltersVisible(false);
      setIsCampaignSelected(false);
    }
  };

  const fetchDashboardDataWithFilters = async () => {
    if (!campaign_id) return;

    const filters = {
      department_id,
      program_id: degree_id,
      province: selectedProvince,
      gender: selectedGender,
      religion: selectedReligion,
      nationality: selectedNationality,
    };

    const queryString = new URLSearchParams(
      Object.entries(filters).reduce((acc, [key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          acc[key] = value;
        }
        return acc;
      }, {})
    ).toString();

    try {
      const response = await fetch(
        `${BASE_URL}/application/get_dashboard_data/${campaign_id}?${queryString}`,
        {
          method: "GET",
          headers: getAuthHeaders(),
        }
      );

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      setTotalApplications(data.total_applications || 0);
      setCompletedApplications(data.completed_applications || 0);
      setSuccessfulAdmissions(data.successfull_admission_granted || 0);
      setTotalPaidStudents(data.total_paid_students || 0);
      setTotalUnpaid(data.total_unpaid_students || 0);
      setTotalUnverifiedStudents(data.total_unverified_applications || 0);
      setTotalVerifiedStudents(data.total_verified_students || 0);
      setStudentsEnrolled(data.total_applications_as_first_preference || 0);
      setTotalProcessingPaidVouchers(data.total_processing_paid_vouchers || 0);
    } catch (error) {
      console.error("Error fetching dashboard data with filters:", error);
    }
  };

  const fetchDepartmentReport = async (campaign) => {
    if (!campaign) return;

    try {
      const response = await fetch(
        `${BASE_URL}/application/campaign_department_report/${campaign}`,
        {
          method: "GET",
          headers: getAuthHeaders(),
        }
      );

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      setDepartmentReport(Array.isArray(data?.report) ? data.report : []);
    } catch (error) {
      console.error("Error fetching department report:", error);
      setDepartmentReport([]);
    }
  };

  useEffect(() => {
    if(userDepartment == null){
      if (campaign_id) {
        fetchDashboardDataWithFilters();
      }
    } else {
      if (campaign_id && department_id) {
        fetchDashboardDataWithFilters();
      }
    }
  }, [
    campaign_id,
    department_id,
    degree_id,
    selectedProvince,
    selectedGender,
    selectedReligion,
    selectedNationality,
  ]);

  const handleDepartment = (value) => {
    setDepartmentId(value);
    setDegreeId(""); // Reset program selection when department changes
    getPrograms(value);
  };

  const handleProgram = (value) => {
    setDegreeId(value);
  };

  const handleDateChange = (dates) => {
    setSelectedDateRange(dates);
  };

  const columns = [
    { Header: "Department", accessor: "departments", align: "center" },
    {
      Header: "No. of Applicantions",
      accessor: "applications",
      align: "center",
    },
    {
      Header: "Completion Percentage",
      accessor: "completion",
      align: "center",
    },
  ];

  const rows = filteredDepartments.map((item) => ({
    departments: item.department_name,
    applications: item.total_applications,
    completion: (
      <MDBox width="10rem">
        <MDBox display="flex" justifyContent="space-between" alignItems="center" mb={0.5}>
          <MDTypography variant="caption" color="text">
            {item.completed_percentage ? `${item.completed_percentage.toFixed(2)}%` : '0.00%'}
          </MDTypography>
        </MDBox>
        <MDProgress
          value={item.completed_percentage}
          color="info"
          variant="gradient"
          label={false}
        />
      </MDBox>
    ),
  }));

  const [menu, setMenu] = useState(null);

  const openMenu = ({ currentTarget }) => setMenu(currentTarget);
  const closeMenu = () => setMenu(null);

  const renderMenu = (
    <Menu
      id="simple-menu"
      anchorEl={menu}
      anchorOrigin={{
        vertical: "top",
        horizontal: "left",
      }}
      transformOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      open={Boolean(menu)}
      onClose={closeMenu}
    >
      <MenuItem onClick={closeMenu}>Action</MenuItem>
      <MenuItem onClick={closeMenu}>Another action</MenuItem>
      <MenuItem onClick={closeMenu}>Something else</MenuItem>
    </Menu>
  );

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <div className="p-4">
        <label htmlFor="campaign" className="block mb-2">
          Select Campaign
        </label>
        <SearchableDropdown
          options={all_campaigns}
          value={campaign_id}
          onChange={handleCampaign}
          placeholder="Select Campaign"
          valueKey="id"
          labelKey="name"
        />

        <Grid item xs={12}>
          <div className="d-flex align-items-end justify-content-between">
            {filtersVisible && (
              <div className="d-flex flex-wrap gap-4 mt-4">
                <div className="filter-dropdown">
                  <SearchableDropdown
                    options={all_departments}
                    value={department_id}
                    onChange={handleDepartment}
                    placeholder="All Departments"
                    disabled={userDepartment ? true : false}
                    valueKey="id"
                    labelKey="name"
                  />
                </div>

                <div className="filter-dropdown">
                  <SearchableDropdown
                    options={all_degrees}
                    value={degree_id}
                    onChange={handleProgram}
                    placeholder="All Programs"
                    valueKey="id"
                    labelKey="name"
                  />
                </div>

                <div className="filter-dropdown">
                  <SearchableDropdown
                    options={provincesList}
                    value={selectedProvince}
                    onChange={setSelectedProvince}
                    placeholder="All Provinces"
                    valueKey="name"
                    labelKey="name"
                  />
                </div>

                <div className="filter-dropdown">
                  <SearchableDropdown
                    options={genderOptions}
                    value={selectedGender}
                    onChange={setSelectedGender}
                    placeholder="All Genders"
                    valueKey="id"
                    labelKey="name"
                  />
                </div>

                <div className="filter-dropdown">
                  <SearchableDropdown
                    options={religionOptions}
                    value={selectedReligion}
                    onChange={setSelectedReligion}
                    placeholder="All Religions"
                    valueKey="id"
                    labelKey="name"
                  />
                </div>

                <div className="filter-dropdown">
                  <SearchableDropdown
                    options={nationalityOptions}
                    value={selectedNationality}
                    onChange={setSelectedNationality}
                    placeholder="All Nationalities"
                    valueKey="id"
                    labelKey="name"
                  />
                </div>
              </div>
            )}
          </div>
        </Grid>
      </div>
      <MDBox py={3} mt={2}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6} lg={3}>
            <MDBox mb={1.5}>
              <ComplexStatisticsCard
                color="dark"
                icon="Total"
                title="Total Applications"
                count={totalApplications}
              />
            </MDBox>
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <MDBox mb={1.5}>
              <ComplexStatisticsCard
                icon="thumb_up"
                color="success"
                title="Completed Applicantions"
                count={completedApplications}
              />
            </MDBox>
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <MDBox mb={1.5}>
              <ComplexStatisticsCard
                icon="paid"
                color="primary"
                title="Processing Paid Vouchers"
                count={totalProcessingPaidVouchers}
              />
            </MDBox>
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <MDBox mb={1.5}>
              <ComplexStatisticsCard
                color="secondary"
                icon="person_add"
                title="Successful Admission Granted"
                count={successfulAdmissions}
              />
            </MDBox>
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <MDBox mb={1.5}>
              <ComplexStatisticsCard
                color="primary"
                icon="paid"
                title="Total Paid Students"
                count={totalPaidStudents}
              />
            </MDBox>
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <MDBox mb={1.5}>
              <ComplexStatisticsCard
                color="light"
                icon="money_off"
                title="Total Unpaid"
                count={totalUnpaid}
              />
            </MDBox>
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <MDBox mb={1.5}>
              <ComplexStatisticsCard
                color="warning"
                icon="person_off"
                title="Total Unverified students"
                count={totalUnverifiedStudents}
              />
            </MDBox>
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <MDBox mb={1.5}>
              <ComplexStatisticsCard
                color="info"
                icon="verified"
                title="Total Verified students"
                count={totalVerifiedStudents}
              />
            </MDBox>
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            {degree_id && (
              <MDBox mb={1.5}>
                <ComplexStatisticsCard
                  color="dark"
                  icon="school"
                  title="Total Applications as first Preference"
                  count={studentsEnrolled}
                />
              </MDBox>
            )}
          </Grid>
        </Grid>
        <MDBox mt={4.5}>
        </MDBox>
        {userDepartment == null &&(
        <MDBox>
          <Grid item xs={12} md={6} lg={4}>
            <Card className="dashboard-table">
              <MDBox
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                p={3}
              >
                <MDBox>
                  <MDTypography variant="h6" gutterBottom>
                    Current Campaign Report
                  </MDTypography>
                  <TextField
                    placeholder="Search by Department"
                    variant="outlined"
                    fullWidth
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        width: {
                          xs: '100%',
                          sm: '70%',
                          md: '50%',
                          lg: '400px',
                        },
                      },
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon />
                        </InputAdornment>
                      ),
                    }}
                  />
                </MDBox>
              </MDBox>
              <MDBox
                sx={{
                  height: "428px",
                  overflowY: "auto",
                }}
              >
                {isCampaignSelected ? (
                  <DataTable
                    table={{ columns, rows }}
                    showTotalEntries={false}
                    isSorted={false}
                    noEndBorder
                    entriesPerPage={false}
                  />
                ) : (
                  <div style={{ textAlign: "center" }}>
                    <img
                      src={nodata}
                      alt="No Data"
                      style={{
                        display: "block",
                        margin: "auto",
                        width: "20%",
                        height: "20%",
                      }}
                    />
                  </div>
                )}
              </MDBox>
            </Card>
          </Grid>
        </MDBox>
        )}
      </MDBox>
      <Footer />
    </DashboardLayout>
  );
}

export default Dashboard;