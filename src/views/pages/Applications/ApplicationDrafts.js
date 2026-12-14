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
import EditIcon from "@mui/icons-material/Edit";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { ToastContainer, toast } from "react-toastify";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import InputBase from "@mui/material/InputBase";
import Paper from "@mui/material/Paper";
import CircularProgress from "@mui/material/CircularProgress";
import colors from "assets/theme/base/colors";
import "react-toastify/dist/ReactToastify.css";
import "../campus/Campus.css";
// import { hasAdmissionPermission } from "hooks/permissions";

const { info } = colors;
const BASE_URL = process.env.REACT_APP_BASE_URL;
const token = sessionStorage.getItem("token");

const ApplicationDrafts = () => {
  // State variables
  const [drafts, setDrafts] = useState([]);
  const [applicationFormId, setApplicationFormId] = useState("");
  const [draftNo, setDraftNo] = useState("");
  const [draftDate, setDraftDate] = useState("");
  const [amount, setAmount] = useState("");
  const [showAddDraftModal, setShowAddDraftModal] = useState(false);
  const [showUpdateDraftModal, setShowUpdateDraftModal] = useState(false);
  const [showDeleteDraftModal, setShowDeleteDraftModal] = useState(false);
  const [currentDraftId, setCurrentDraftId] = useState(null);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [showCancelDraftModal, setShowCancelDraftModal] = useState(false);
  const [cancelDraftId, setCancelDraftId] = useState(null);

  const [formErrors, setFormErrors] = useState({
    application_form_id: "",
    draft_no: "",
    draft_date: "",
    amount: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  // Fetch all drafts
  const getDrafts = async () => {
    setIsLoading(true);
    const requestOptions = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };

    try {
      const response = await fetch(`${BASE_URL}/application/get_all_drafts`, requestOptions);
      const data = await response.json();

      if (response.ok) {
        setDrafts(data.drafts || data || []);
      } else {
        toast.error("Failed to fetch drafts");
        setDrafts([]);
      }
    } catch (error) {
      console.error("Error fetching drafts:", error);
      toast.error("Failed to fetch drafts");
      setDrafts([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Add draft
  const addDraft = async () => {
    const data = {
      application_form_id: parseInt(applicationFormId),
      draft_no: draftNo,
      draft_date: draftDate,
      amount: parseFloat(amount)
    };

    try {
      const response = await fetch(`${BASE_URL}/application/add_draft`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to add draft");
      }

      toast.success("Draft added successfully");
      getDrafts();
      resetForm();
    } catch (error) {
      console.error("Error adding draft:", error);
      toast.error("Failed to add draft");
    } finally {
      setShowAddDraftModal(false);
    }
  };

  // Update draft
  const updateDraft = async () => {
    const data = {
      id: currentDraftId,
      application_form_id: parseInt(applicationFormId),
      draft_no: draftNo,
      draft_date: draftDate,
      amount: parseFloat(amount)
    };

    try {
      const response = await fetch(`${BASE_URL}/application/update_draft`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorResponse = await response.json();
        throw new Error(errorResponse.message || "Failed to update draft");
      }

      toast.success("Draft updated successfully");
      getDrafts();
      resetForm();
    } catch (error) {
      console.error("Error updating draft:", error);
      toast.error("Failed to update draft");
    } finally {
      setShowUpdateDraftModal(false);
    }
  };

  // Delete draft
  const deleteDraft = async () => {
    try {
      const response = await fetch(`${BASE_URL}/application/delete_draft/${currentDraftId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to delete draft");
      }

      setDrafts(drafts.filter((draft) => draft.id !== currentDraftId));
      toast.success("Draft deleted successfully");
    } catch (error) {
      console.error("Error deleting draft:", error);
      toast.error("Failed to delete draft");
    } finally {
      setShowDeleteDraftModal(false);
    }
  };
  const updateDraftStatus = async (draftID) => {
    try {
      const response = await fetch(`${BASE_URL}/application/update_application_draft_status/${draftID}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to update draft status");
      }

      toast.success("Draft status updated successfully");
      getDrafts();
    } catch (error) {
      console.error("Error updating draft status:", error);
      toast.error("Failed to update draft status");
    }
  }

  // Form validation
  const validateForm = () => {
    const errors = {};

    if (!applicationFormId || applicationFormId === "") {
      errors.application_form_id = "Application Form ID is required";
    }
    if (!draftNo || draftNo.trim() === "") {
      errors.draft_no = "Draft Number is required";
    }
    if (!draftDate || draftDate.trim() === "") {
      errors.draft_date = "Draft Date is required";
    }
    if (!amount || amount === "" || isNaN(parseFloat(amount))) {
      errors.amount = "Valid amount is required";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle form focus to clear errors
  const handleFocus = (e) => {
    const { name } = e.target;
    setFormErrors((prevFormErrors) => ({
      ...prevFormErrors,
      [name]: "",
    }));
  };

  // Reset form
  const resetForm = () => {
    setApplicationFormId("");
    setDraftNo("");
    setDraftDate("");
    setAmount("");
    setFormErrors({
      application_form_id: "",
      draft_no: "",
      draft_date: "",
      amount: ""
    });
  };

  // Search functionality
  const handleSearchKeywordChange = (e) => {
    const searchTerm = e.target.value.trim().toLowerCase();
    setSearchKeyword(searchTerm);

    if (searchTerm === "") {
      getDrafts();
    } else {
      const filteredDrafts = drafts.filter((draft) => {
        return (
          draft.draft_no.toLowerCase().includes(searchTerm) ||
          draft.application_form_id.toString().includes(searchTerm) ||
          draft.amount.toString().includes(searchTerm) ||
          draft.draft_date.toLowerCase().includes(searchTerm)
        );
      });
      setDrafts(filteredDrafts);
    }
  };

  // Modal handlers
  const showDraftAddModal = () => {
    resetForm();
    setShowAddDraftModal(true);
  };

  const showDraftUpdateModal = (id) => {
    setCurrentDraftId(id);
    const draft = drafts.find((d) => d.id === id);
    if (draft) {
      setApplicationFormId(draft.application_form_id.toString());
      setDraftNo(draft.draft_no);
      setDraftDate(draft.draft_date);
      setAmount(draft.amount.toString());
    }
    setShowUpdateDraftModal(true);
  };

  const showDraftDeleteModal = (id) => {
    setCurrentDraftId(id);
    setShowDeleteDraftModal(true);
  };

  const handleCancelAddDraftModal = () => {
    setShowAddDraftModal(false);
    resetForm();
  };

  const handleOkAddDraftModal = () => {
    if (validateForm()) {
      addDraft();
    }
  };

  const handleOkUpdateDraftModal = () => {
    if (validateForm()) {
      updateDraft();
    }
  };

  // Initial render
  useEffect(() => {
    getDrafts();
  }, []);

  // Table configuration
  const columns = [
    { Header: "Sr.No", accessor: "serial", align: "center" },
    { Header: "ID", accessor: "id", align: "center" },
    { Header: "Application Form ID", accessor: "application_form_id", align: "center" },
    { Header: "Draft No", accessor: "draft_no", align: "center" },
    { Header: "Draft Date", accessor: "draft_date", align: "center" },
    { Header: "Amount", accessor: "amount", align: "center" },
    { Header: "Actions", accessor: "actions", align: "center" },
  ];

  const rows = drafts.map((draft, index) => ({
    serial: index + 1,
    id: draft.id,
    application_form_id: draft.application_form_id,
    draft_no: draft.draft_no,
    draft_date: draft.draft_date,
    amount: `${parseFloat(draft.amount).toFixed(2)} PKR`,
    actions: (
      <>
        {/* {hasAdmissionPermission("ApplicationDrafts", "UPDATE") && ( */}
          <IconButton onClick={() => showDraftUpdateModal(draft.id)}>
            <EditIcon className="icon-button-edit" />
          </IconButton>
        {/* )} */}
        {/* {hasAdmissionPermission("ApplicationDrafts", "DELETE") && ( */}
          <IconButton onClick={() => showDraftDeleteModal(draft.id)}>
            <DeleteIcon className="icon-button-delete" />
          </IconButton>
        {/* )} */}
        <Button
          variant="text"
          color={draft.is_cancel ? "error" : "success"} // red for canceled, green for not canceled
          disabled={draft.is_cancel === true}
          onClick={() => {
            setCancelDraftId(draft.id);
            setShowCancelDraftModal(true);
          }}
        >
          {draft.is_cancel ? "Canceled" : "Cancel"}
        </Button>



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
                    placeholder="Search drafts..."
                    inputProps={{ "aria-label": "search drafts" }}
                    value={searchKeyword}
                    onChange={handleSearchKeywordChange}
                  />
                  <SearchIcon className="search-icon" />
                </Paper>
                {/* {hasAdmissionPermission("ApplicationDrafts", "CREATE") && ( */}
                  <Button
                    className="add-button"
                    variant="filled"
                    endIcon={<AddIcon className="add-icon" />}
                    onClick={showDraftAddModal}
                    color="info.main"
                  >
                    Add
                  </Button>
                {/* )} */}
              </MDBox>
              <MDBox pt={3}>
                {isLoading ? (
                  <MDBox display="flex" justifyContent="center" p={3}>
                    <CircularProgress />
                  </MDBox>
                ) : (
                  <DataTable
                    table={{ columns, rows }}
                    isSorted={false}
                    entriesPerPage={false}
                    showTotalEntries={false}
                    noEndBorder
                  />
                )}
              </MDBox>
            </Card>
          </Grid>
        </Grid>
      </MDBox>

      {/* Add Draft Dialog */}
      <Dialog
        open={showAddDraftModal}
        onClose={handleCancelAddDraftModal}
        maxWidth="lg"
        PaperProps={{
          className: "dialog-paper",
        }}
      >
        <DialogTitle id="responsive-dialog-title" className="dialog-title">
          Add Application Draft
        </DialogTitle>
        <DialogContent className="dialog-content">
          <div className="row">
            <div className="col-md-6 left-fields">
              <div className="form-outline mt-3">
                <label>Application Form ID</label>
                <input
                  name="application_form_id"
                  type="number"
                  value={applicationFormId}
                  onChange={(e) => setApplicationFormId(e.target.value)}
                  onFocus={handleFocus}
                  className="form-control form-control-lg"
                  placeholder="Enter Application Form ID"
                />
                <div className="error-message1">{formErrors.application_form_id}</div>
              </div>
              <div className="form-outline mt-3">
                <label>Draft Number</label>
                <input
                  name="draft_no"
                  type="text"
                  value={draftNo}
                  onChange={(e) => setDraftNo(e.target.value)}
                  onFocus={handleFocus}
                  className="form-control form-control-lg"
                  placeholder="Enter Draft Number"
                />
                <div className="error-message1">{formErrors.draft_no}</div>
              </div>
            </div>
            <div className="col-md-6 form-sideline">
              <div className="form-outline mt-3">
                <label>Draft Date</label>
                <input
                  name="draft_date"
                  type="date"
                  value={draftDate}
                  onChange={(e) => setDraftDate(e.target.value)}
                  onFocus={handleFocus}
                  className="form-control form-control-lg"
                />
                <div className="error-message">{formErrors.draft_date}</div>
              </div>
              <div className="form-outline mt-3">
                <label>Amount</label>
                <input
                  name="amount"
                  type="number"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  onFocus={handleFocus}
                  className="form-control form-control-lg"
                  placeholder="Enter Amount"
                />
                <div className="error-message">{formErrors.amount}</div>
              </div>
            </div>
          </div>
        </DialogContent>
        <DialogActions>
          <Button
            className="dialog-actions-button negative"
            onClick={handleCancelAddDraftModal}
          >
            Cancel
          </Button>
          <Button
            className="dialog-actions-button positive"
            onClick={handleOkAddDraftModal}
          >
            Add
          </Button>
        </DialogActions>
      </Dialog>

      {/* Update Draft Dialog */}
      <Dialog
        open={showUpdateDraftModal}
        onClose={() => setShowUpdateDraftModal(false)}
        maxWidth="lg"
        PaperProps={{
          className: "dialog-paper",
        }}
      >
        <DialogTitle id="responsive-dialog-title" className="dialog-title">
          Update Application Draft
        </DialogTitle>
        <DialogContent className="dialog-content">
          <div className="row">
            <div className="col-md-6">
              <div className="form-outline mt-3">
                <label>Application Form ID</label>
                <input
                  name="application_form_id"
                  type="number"
                  value={applicationFormId}
                  onChange={(e) => setApplicationFormId(e.target.value)}
                  onFocus={handleFocus}
                  className="form-control form-control-lg"
                  placeholder="Enter Application Form ID"
                />
                <div className="error-message1">{formErrors.application_form_id}</div>
              </div>
              <div className="form-outline mt-3">
                <label>Draft Number</label>
                <input
                  name="draft_no"
                  type="text"
                  value={draftNo}
                  onChange={(e) => setDraftNo(e.target.value)}
                  onFocus={handleFocus}
                  className="form-control form-control-lg"
                  placeholder="Enter Draft Number"
                />
                <div className="error-message1">{formErrors.draft_no}</div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="form-outline mt-3">
                <label>Draft Date</label>
                <input
                  name="draft_date"
                  type="date"
                  value={draftDate}
                  onChange={(e) => setDraftDate(e.target.value)}
                  onFocus={handleFocus}
                  className="form-control form-control-lg"
                />
                <div className="error-message">{formErrors.draft_date}</div>
              </div>
              <div className="form-outline mt-3">
                <label>Amount</label>
                <input
                  name="amount"
                  type="number"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  onFocus={handleFocus}
                  className="form-control form-control-lg"
                  placeholder="Enter Amount"
                />
                <div className="error-message">{formErrors.amount}</div>
              </div>
            </div>
          </div>
        </DialogContent>
        <DialogActions>
          <Button
            className="dialog-actions-button negative"
            onClick={() => setShowUpdateDraftModal(false)}
          >
            Cancel
          </Button>
          <Button
            className="dialog-actions-button positive"
            onClick={handleOkUpdateDraftModal}
          >
            Update
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Draft Dialog */}
      <Dialog
        open={showDeleteDraftModal}
        onClose={() => setShowDeleteDraftModal(false)}
        PaperProps={{
          sx: {
            width: "450px",
            borderRadius: "20px",
            opacity: 1,
            overflow: "hidden",
          },
        }}
      >
        <DialogTitle className="dialog-delete">Delete Application Draft</DialogTitle>
        <DialogContent className="content-delete">
          Are you sure you want to delete this application draft?
        </DialogContent>
        <DialogActions>
          <Button
            className="dialog-actions-button negative"
            onClick={() => setShowDeleteDraftModal(false)}
          >
            Cancel
          </Button>
          <Button
            className="dialog-actions-button positive"
            onClick={deleteDraft}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog
        open={showCancelDraftModal}
        onClose={() => setShowCancelDraftModal(false)}
        PaperProps={{
          sx: {
            width: "450px",
            borderRadius: "20px",
            opacity: 1,
            overflow: "hidden",
          },
        }}
      >
        <DialogTitle className="dialog-delete">Cancel Application Draft</DialogTitle>
        <DialogContent className="content-delete">
          Are you sure you want to cancel this application draft?
        </DialogContent>
        <DialogActions>
          <Button
            className="dialog-actions-button negative"
            onClick={() => setShowCancelDraftModal(false)}
          >
            No
          </Button>
          <Button
            className="dialog-actions-button positive"
            onClick={() => {
              updateDraftStatus(cancelDraftId);
              setShowCancelDraftModal(false);
            }}
          >
            Yes, Cancel
          </Button>
        </DialogActions>
      </Dialog>

    </DashboardLayout>


  );
};

export default ApplicationDrafts;