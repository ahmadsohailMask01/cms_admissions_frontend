import React, { useState, useEffect } from "react";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import MDBox from "components/MDBox";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import DataTable from "examples/Tables/DataTable";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityOutlinedIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import Dialog from "@mui/material/Dialog";
import MDBadge from "components/MDBadge";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { ToastContainer, toast } from "react-toastify";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import InputBase from "@mui/material/InputBase";
import Paper from "@mui/material/Paper";
import Select from "react-select";
import colors from "assets/theme/base/colors";
import "react-toastify/dist/ReactToastify.css";
import "../campus/Campus.css";
//import { hasAdmissionPermission } from "hooks/permissions";

const { info } = colors;

const BASE_URL = process.env.REACT_APP_BASE_URL;

const FeeStructureV2 = () => {
  const getAuthHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${sessionStorage.getItem("token")}`,
  });

  // State variables
  const [campaigns, setCampaigns] = useState([]);
  const [degrees, setDegrees] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [quotas, setQuotas] = useState([]);
  const [feeStructures, setFeeStructures] = useState([]);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [selectedQuota, setSelectedQuota] = useState(null);
  const [quotaFilter, setQuotaFilter] = useState(null);
  const [totalFee, setTotalFee] = useState("");
  const [showAddFeeModal, setShowAddFeeModal] = useState(false);
  const [showUpdateFeeModal, setShowUpdateFeeModal] = useState(false);
  const [showViewFeeModal, setShowViewFeeModal] = useState(false);
  const [showDeleteFeeModal, setShowDeleteFeeModal] = useState(false);
  const [currentFeeStructureId, setCurrentFeeStructureId] = useState(null);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedFeeStructure, setSelectedFeeStructure] = useState(null);
  const [formErrors, setFormErrors] = useState({
    campaign: "",
    program: "",
    quota: "",
    totalFee: "",
  });
  const [filteredFeeStructures, setFilteredFeeStructures] = useState([]);

  // Fetch campaigns
  const getCampaigns = async () => {
    const requestOptions = {
      method: "GET",
      headers: getAuthHeaders(),
    };
    try {
      const response = await fetch(
        `${BASE_URL}/campaign/get_campaigns`,
        requestOptions
      );
      console.log("Campaigns response status:", response.status);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Campaigns data received:", data);
      setCampaigns(data.campaigns || []);
    } catch (error) {
      console.error("Fetch campaigns error:", error);
      toast.error("Failed to fetch campaigns");
    }
  };

  // Fetch admission categories / quotas
  const getQuotas = async () => {
    const requestOptions = {
      method: "GET",
      headers: getAuthHeaders(),
    };
    try {
      const response = await fetch(
        `${BASE_URL}/quota/get_quotas`,
        requestOptions
      );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setQuotas(data.quotas || []);
    } catch (error) {
      console.error("Fetch quotas error:", error);
      toast.error("Failed to fetch admission categories/quotas");
    }
  };

  // Fetch degrees in campaign
  const getDegreesInCampaign = async (campaignId) => {
    const requestOptions = {
      method: "GET",
      headers: getAuthHeaders(),
    };
    try {
      const response = await fetch(
        `${BASE_URL}/campaign/get_degrees_in_campaign/${campaignId}`,
        requestOptions
      );
      console.log("Degrees response status:", response.status);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Degrees data received:", data);
      setDegrees(data.degrees || []);

      // Extract programs from degrees
      const allPrograms = [];
      data.degrees?.forEach((degree) => {
        if (degree.degree_name) {
          allPrograms.push({
            id: degree.degree_id,
            program_name: degree.degree_name,
          });
        }
      });
      setPrograms(allPrograms);
    } catch (error) {
      console.error("Fetch degrees error:", error);
      toast.error("Failed to fetch degrees");
      setDegrees([]);
      setPrograms([]);
    }
  };

  // Fetch fee structures
  const getFeeStructures = async (campaignId) => {
    if (!campaignId) return;

    const requestOptions = {
      method: "GET",
      headers: getAuthHeaders(),
    };
    try {
      const response = await fetch(
        `${BASE_URL}/campaign/get_fee_structure/${campaignId}`,
        requestOptions
      );
      console.log("Fee structures response status:", response.status);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Fee structures data received:", data);
      setFeeStructures(data.fee_structures || []);
    } catch (error) {
      console.error("Fetch fee structures error:", error);
      toast.error("Failed to fetch fee structures");
      setFeeStructures([]);
    }
  };

  // Add fee structure
  const addFeeStructure = async () => {
    if (!validateFeeForm()) return;

    const feeData = {
      campaign_id: selectedCampaign.value,
      program_id: selectedProgram.value,
      quota_id: selectedQuota ? selectedQuota.value : null,
      total_fee: parseFloat(totalFee),
    };

    try {
      const response = await fetch(`${BASE_URL}/campaign/add_fee_structure`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(feeData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.message || errorData.error || "Failed to add fee structure"
        );
      }

      await response.json();
      toast.success("Fee structure added successfully");
      getFeeStructures(selectedCampaign.value);
      resetForm();
      setShowAddFeeModal(false);
    } catch (error) {
      console.error("Error adding fee structure:", error);
      toast.error(error.message || "Failed to add fee structure");
    }
  };

  // Update fee structure
  const updateFeeStructure = async () => {
    if (!validateFeeForm()) return;

    const feeData = {
      id: currentFeeStructureId,
      campaign_id: selectedCampaign.value,
      program_id: selectedProgram.value,
      quota_id: selectedQuota ? selectedQuota.value : null,
      total_fee: parseFloat(totalFee),
    };

    try {
      const response = await fetch(
        `${BASE_URL}/campaign/update_fee_structure`,
        {
          method: "POST",
          headers: getAuthHeaders(),
          body: JSON.stringify(feeData),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.message ||
            errorData.error ||
            "Failed to update fee structure"
        );
      }

      toast.success("Fee structure updated successfully");
      getFeeStructures(selectedCampaign.value);
      resetForm();
      setShowUpdateFeeModal(false);
    } catch (error) {
      console.error("Error updating fee structure:", error);
      toast.error(error.message || "Failed to update fee structure");
    }
  };

  // Delete fee structure
  const deleteFeeStructure = async () => {
    try {
      console.log("Deleting fee structure with ID:", currentFeeStructureId);
      const response = await fetch(
        `${BASE_URL}/campaign/delete_fee_structure/${currentFeeStructureId}`,
        {
          method: "DELETE",
          headers: getAuthHeaders(),
        }
      );

      console.log("Delete response status:", response.status);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.message ||
            errorData.error ||
            "Failed to delete fee structure"
        );
      }

      toast.success("Fee structure deleted successfully");
      getFeeStructures(selectedCampaign.value);
    } catch (error) {
      console.error("Error deleting fee structure:", error);
      toast.error(error.message || "Failed to delete fee structure");
    } finally {
      setShowDeleteFeeModal(false);
    }
  };

  // View fee structure
  const viewFeeStructure = (id) => {
    const feeStructure = feeStructures.find((fs) => fs.id === id);
    setSelectedFeeStructure(feeStructure);
    setShowViewFeeModal(true);
  };

  // Filter fee structures by search keyword and quota filter
  const applyFilters = (list, searchTerm, selectedQuotaFilter) => {
    const normalizedSearch = (searchTerm || "").trim().toLowerCase();
    return list.filter((feeStructure) => {
      const quotaMatchFilter = selectedQuotaFilter
        ? selectedQuotaFilter.value === "__legacy__"
          ? !feeStructure.quota_id
          : feeStructure.quota_id === selectedQuotaFilter.value
        : true;

      if (!quotaMatchFilter) return false;
      if (!normalizedSearch) return true;

      const programMatch =
        feeStructure.program_name &&
        feeStructure.program_name.toLowerCase().includes(normalizedSearch);
      const quotaNameMatch =
        feeStructure.quota_name &&
        feeStructure.quota_name.toLowerCase().includes(normalizedSearch);
      const degreeMatch =
        feeStructure.degree_name &&
        feeStructure.degree_name.toLowerCase().includes(normalizedSearch);
      const feeMatch =
        feeStructure.total_fee &&
        feeStructure.total_fee.toString().includes(normalizedSearch);
      return programMatch || quotaNameMatch || degreeMatch || feeMatch;
    });
  };

  // Search functionality
  const handleSearchKeywordChange = (e) => {
    setSearchKeyword(e.target.value);
  };

  // Quota filter functionality
  const handleQuotaFilterChange = (selectedOption) => {
    setQuotaFilter(selectedOption);
  };

  // Re-apply filters whenever data, search, or quota filter changes
  useEffect(() => {
    setFilteredFeeStructures(
      applyFilters(feeStructures, searchKeyword, quotaFilter)
    );
  }, [feeStructures, searchKeyword, quotaFilter]);

  // Form validation
  const validateFeeForm = () => {
    const errors = {};

    if (!selectedCampaign) {
      errors.campaign = " * Campaign is required";
    }
    if (!selectedProgram) {
      errors.program = " * Program is required";
    }
    if (!selectedQuota) {
      errors.quota = " * Admission category / quota is required";
    }
    if (!totalFee || totalFee.trim() === "") {
      errors.totalFee = " * Total fee is required";
    } else if (isNaN(totalFee) || parseFloat(totalFee) <= 0) {
      errors.totalFee = " * Total fee must be a positive number";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle focus to clear errors
  const handleFocus = (fieldName) => {
    setFormErrors((prevFormErrors) => ({
      ...prevFormErrors,
      [fieldName]: "",
    }));
  };

  // Reset form
  const resetForm = () => {
    setSelectedProgram(null);
    setSelectedQuota(null);
    setTotalFee("");
    setFormErrors({
      campaign: "",
      program: "",
      quota: "",
      totalFee: "",
    });
  };

  // Handle campaign selection
  const handleCampaignChange = (selectedOption) => {
    setSelectedCampaign(selectedOption);
    if (selectedOption) {
      getDegreesInCampaign(selectedOption.value);
      getFeeStructures(selectedOption.value);
    } else {
      setDegrees([]);
      setPrograms([]);
      setFeeStructures([]);
      setFilteredFeeStructures([]);
    }
    setSelectedProgram(null);
    handleFocus("campaign");
  };

  // Dialog handlers
  const showFeeAddModal = () => {
    resetForm();
    setShowAddFeeModal(true);
  };

  const showFeeUpdateModal = (id) => {
    const feeStructure = feeStructures.find((fs) => fs.id === id);
    if (feeStructure) {
      setCurrentFeeStructureId(id);
      setSelectedProgram({
        value: feeStructure.program_id,
        label: feeStructure.program_name,
      });
      setSelectedQuota(
        feeStructure.quota_id
          ? {
              value: feeStructure.quota_id,
              label: feeStructure.quota_name,
            }
          : null
      );
      setTotalFee(feeStructure.total_fee.toString());
      setFormErrors({
        campaign: "",
        program: "",
        quota: "",
        totalFee: "",
      });
      setShowUpdateFeeModal(true);
    }
  };

  const showFeeDeleteModal = (id) => {
    setCurrentFeeStructureId(id);
    setShowDeleteFeeModal(true);
  };

  // Initial render
  useEffect(() => {
    getCampaigns();
    getQuotas();
  }, []);

  // Prepare options for react-select
  const campaignOptions = campaigns.map((campaign) => ({
    value: campaign.id,
    label: campaign.name,
  }));

  const programOptions = programs.map((program) => ({
    value: program.id,
    label: `${program.program_name}`,
  }));

  const quotaOptions = quotas.map((quota) => ({
    value: quota.id,
    label: quota.name,
  }));

  // Table columns
  const columns = [
    { Header: "Sr.No", accessor: "serial", align: "center" },
    { Header: "Program Name", accessor: "program_name", align: "center" },
    {
      Header: "Admission Category / Quota",
      accessor: "quota_name",
      align: "center",
    },
    { Header: "Total Fee", accessor: "total_fee", align: "center" },
    { Header: "Actions", accessor: "actions", align: "center" },
  ];

  // Table rows
  const rows = filteredFeeStructures.map((feeStructure, index) => ({
    serial: index + 1,
    program_name: feeStructure.program_name || "N/A",
    quota_name: feeStructure.quota_name || "Default (All Categories)",
    total_fee: `PKR ${feeStructure.total_fee?.toLocaleString() || "0"}`,
    actions: (
      <>
        {/* {hasAdmissionPermission("FeeStructure", "UPDATE") && ( */}
          <IconButton onClick={() => showFeeUpdateModal(feeStructure.id)}>
            <EditIcon className="icon-button-edit" />
          </IconButton>
        {/* )} */}
        {/* {hasAdmissionPermission("FeeStructure", "READ") && ( */}
          <IconButton onClick={() => viewFeeStructure(feeStructure.id)}>
            <VisibilityOutlinedIcon className="icon-button-view" />
          </IconButton>
        {/* )} */}
        {/* {hasAdmissionPermission("FeeStructure", "DELETE") && ( */}
          <IconButton onClick={() => showFeeDeleteModal(feeStructure.id)}>
            <DeleteIcon className="icon-button-delete" />
          </IconButton>
        {/* )} */}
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
            <Card className="mt-5 card1">
              <MDBox
                mx={0}
                mt={0}
                py={2}
                px={2}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "20px",
                    flexWrap: "wrap",
                  }}
                >
                  <div style={{ minWidth: "260px" }}>
                    <Select
                      options={campaignOptions}
                      value={selectedCampaign}
                      onChange={handleCampaignChange}
                      placeholder="Select Campaign"
                      isClearable
                      menuPortalTarget={document.body} // <-- renders dropdown at body level
                      styles={{
                        control: (provided) => ({
                          ...provided,
                          minHeight: "40px",
                          fontSize: "14px",
                        }),
                        menuPortal: (base) => ({
                          ...base,
                          zIndex: 9999, // make sure it's above other elements
                        }),
                      }}
                    />
                  </div>
                  <div style={{ minWidth: "220px" }}>
                    <Select
                      options={quotaOptions}
                      value={quotaFilter}
                      onChange={handleQuotaFilterChange}
                      placeholder="Filter by Category / Quota"
                      isClearable
                      menuPortalTarget={document.body}
                      styles={{
                        control: (provided) => ({
                          ...provided,
                          minHeight: "40px",
                          fontSize: "14px",
                        }),
                        menuPortal: (base) => ({
                          ...base,
                          zIndex: 9999,
                        }),
                      }}
                    />
                  </div>
                  <Paper component="form" className="search-paper">
                    <InputBase
                      sx={{ ml: 1, flex: 1, fontSize: "16px" }}
                      placeholder="Search"
                      inputProps={{ "aria-label": "search fee structure" }}
                      value={searchKeyword}
                      onChange={handleSearchKeywordChange}
                    />
                    <SearchIcon className="search-icon" />
                  </Paper>
                </div>
                {/* {hasAdmissionPermission("FeeStructure", "CREATE") && ( */}
                  <Button
                    variant="filled"
                    endIcon={<AddIcon className="add-icon" />}
                    onClick={showFeeAddModal}
                    className="add-button"
                  >
                    Add
                  </Button>
                {/* )} */}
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

      {/* Add Fee Structure Dialog */}
      <Dialog
        open={showAddFeeModal}
        onClose={() => setShowAddFeeModal(false)}
        aria-labelledby="responsive-dialog-title"
        maxWidth="lg"
        PaperProps={{
          className: "dialog-paper",
        }}
      >
        <DialogTitle id="responsive-dialog-title" className="dialog-title">
          {"Add Fee Structure"}
        </DialogTitle>
        <DialogContent className="dialog-content">
          <div className="row">
            <div className="col-md-6">
              <div className="form-outline mt-3">
                <label>Campaign</label>
                <Select
                  options={campaignOptions}
                  value={selectedCampaign}
                  onChange={handleCampaignChange}
                  placeholder="Select Campaign"
                  isClearable
                  onFocus={() => handleFocus("campaign")}
                  styles={{
                    control: (provided) => ({
                      ...provided,
                      minHeight: "48px",
                      fontSize: "16px",
                    }),
                  }}
                />
              </div>
              <div className="error-message1">{formErrors.campaign}</div>
            </div>

            <div className="col-md-6">
              <div className="form-outline mt-3">
                <label>Program</label>
                <Select
                  options={programOptions}
                  value={selectedProgram}
                  onChange={(selectedOption) => {
                    setSelectedProgram(selectedOption);
                    handleFocus("program");
                  }}
                  placeholder="Select Program"
                  isClearable
                  onFocus={() => handleFocus("program")}
                  styles={{
                    control: (provided) => ({
                      ...provided,
                      minHeight: "48px",
                      fontSize: "16px",
                    }),
                  }}
                />
              </div>
              <div className="error-message1">{formErrors.program}</div>
            </div>

            <div className="col-md-6">
              <div className="form-outline mt-3">
                <label>Admission Category / Quota</label>
                <Select
                  options={quotaOptions}
                  value={selectedQuota}
                  onChange={(selectedOption) => {
                    setSelectedQuota(selectedOption);
                    handleFocus("quota");
                  }}
                  placeholder="Select Category / Quota"
                  isClearable
                  onFocus={() => handleFocus("quota")}
                  menuPortalTarget={document.body}
                  styles={{
                    control: (provided) => ({
                      ...provided,
                      minHeight: "48px",
                      fontSize: "16px",
                    }),
                    menuPortal: (base) => ({
                      ...base,
                      zIndex: 9999,
                    }),
                  }}
                />
              </div>
              <div className="error-message1">{formErrors.quota}</div>
            </div>

            <div className="col-md-6">
              <div className="form-outline mt-3">
                <label>Total Fee</label>
                <input
                  name="total_fee"
                  type="number"
                  step="0.01"
                  min="0"
                  value={totalFee}
                  onChange={(e) => setTotalFee(e.target.value)}
                  onFocus={() => handleFocus("totalFee")}
                  className="form-control form-control-lg"
                  placeholder="Enter total fee"
                />
              </div>
              <div className="error-message1">{formErrors.totalFee}</div>
            </div>
          </div>
        </DialogContent>
        <DialogActions style={{ marginRight: "20px" }}>
          <Button
            className="dialog-actions-button negative"
            onClick={() => setShowAddFeeModal(false)}
          >
            Cancel
          </Button>
          <Button
            className="dialog-actions-button positive"
            onClick={addFeeStructure}
          >
            Add
          </Button>
        </DialogActions>
      </Dialog>

      {/* Update Fee Structure Dialog */}
      <Dialog
        open={showUpdateFeeModal}
        onClose={() => setShowUpdateFeeModal(false)}
        aria-labelledby="responsive-dialog-title"
        maxWidth="lg"
        PaperProps={{
          className: "dialog-paper",
        }}
      >
        <DialogTitle id="responsive-dialog-title" className="dialog-title">
          {"Update Fee Structure"}
        </DialogTitle>
        <DialogContent className="dialog-content">
          <div className="row">
            <div className="col-md-6">
              <div className="form-outline mt-3">
                <label>Campaign</label>
                <Select
                  options={campaignOptions}
                  value={selectedCampaign}
                  onChange={handleCampaignChange}
                  placeholder="Select Campaign"
                  isClearable
                  onFocus={() => handleFocus("campaign")}
                  styles={{
                    control: (provided) => ({
                      ...provided,
                      minHeight: "48px",
                      fontSize: "16px",
                    }),
                  }}
                />
              </div>
              <div className="error-message1">{formErrors.campaign}</div>
            </div>

            <div className="col-md-6">
              <div className="form-outline mt-3">
                <label>Program</label>
                <Select
                  options={programOptions}
                  value={selectedProgram}
                  onChange={(selectedOption) => {
                    setSelectedProgram(selectedOption);
                    handleFocus("program");
                  }}
                  placeholder="Select Program"
                  isClearable
                  onFocus={() => handleFocus("program")}
                  styles={{
                    control: (provided) => ({
                      ...provided,
                      minHeight: "48px",
                      fontSize: "16px",
                    }),
                  }}
                />
              </div>
              <div className="error-message1">{formErrors.program}</div>
            </div>

            <div className="col-md-6">
              <div className="form-outline mt-3">
                <label>Admission Category / Quota</label>
                <Select
                  options={quotaOptions}
                  value={selectedQuota}
                  onChange={(selectedOption) => {
                    setSelectedQuota(selectedOption);
                    handleFocus("quota");
                  }}
                  placeholder="Select Category / Quota"
                  isClearable
                  onFocus={() => handleFocus("quota")}
                  menuPortalTarget={document.body}
                  styles={{
                    control: (provided) => ({
                      ...provided,
                      minHeight: "48px",
                      fontSize: "16px",
                    }),
                    menuPortal: (base) => ({
                      ...base,
                      zIndex: 9999,
                    }),
                  }}
                />
              </div>
              <div className="error-message1">{formErrors.quota}</div>
            </div>

            <div className="col-md-6">
              <div className="form-outline mt-3">
                <label>Total Fee</label>
                <input
                  name="total_fee"
                  type="number"
                  step="0.01"
                  min="0"
                  value={totalFee}
                  onChange={(e) => setTotalFee(e.target.value)}
                  onFocus={() => handleFocus("totalFee")}
                  className="form-control form-control-lg"
                  placeholder="Enter total fee"
                />
              </div>
              <div className="error-message1">{formErrors.totalFee}</div>
            </div>
          </div>
        </DialogContent>
        <DialogActions style={{ marginRight: "20px" }}>
          <Button
            className="dialog-actions-button negative"
            onClick={() => setShowUpdateFeeModal(false)}
          >
            Cancel
          </Button>
          <Button
            className="dialog-actions-button positive"
            onClick={updateFeeStructure}
          >
            Update
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Fee Structure Dialog */}
      <Dialog
        open={showDeleteFeeModal}
        onClose={() => setShowDeleteFeeModal(false)}
        PaperProps={{
          sx: {
            width: "450px",
            borderRadius: "20px",
            opacity: 1,
            overflow: "hidden",
          },
        }}
      >
        <DialogTitle id="responsive-dialog-title" className="dialog-delete">
          Delete Fee Structure
        </DialogTitle>
        <DialogContent className="content-delete">
          Are you sure you want to delete this fee structure?
        </DialogContent>
        <DialogActions>
          <Button
            className="dialog-actions-button negative"
            onClick={() => setShowDeleteFeeModal(false)}
          >
            Cancel
          </Button>
          <Button
            className="dialog-actions-button positive"
            onClick={deleteFeeStructure}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Fee Structure Dialog */}
      <Dialog
        open={showViewFeeModal}
        onClose={() => setShowViewFeeModal(false)}
        PaperProps={{
          className: "dialog-paper",
        }}
      >
        <DialogTitle id="responsive-dialog-title" className="dialog-delete">
          View Fee Structure
        </DialogTitle>
        <DialogContent className="dialog-content">
          {selectedFeeStructure && (
            <>
              <div className="flex-container">
                <strong className="label1">Program Name</strong>
                <span className="value1">
                  {selectedFeeStructure.program_name || "N/A"}
                </span>
              </div>
              <div className="flex-container">
                <strong className="label1">Admission Category / Quota</strong>
                <span className="value1">
                  {selectedFeeStructure.quota_name || "Default (All Categories)"}
                </span>
              </div>
              <div className="flex-container">
                <strong className="label1">Total Fee</strong>
                <span className="value1">
                  Rs. {selectedFeeStructure.total_fee?.toLocaleString() || "0"}
                </span>
              </div>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            className="dialog-actions-button negative"
            onClick={() => setShowViewFeeModal(false)}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </DashboardLayout>
  );
};

export default FeeStructureV2;
