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
import colors from "assets/theme/base/colors";
import "react-toastify/dist/ReactToastify.css";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import "../campus/Campus.css";

const { info } = colors;
const BASE_URL = process.env.REACT_APP_BASE_URL;
const token = sessionStorage.getItem("token");

const Committee = () => {
  const [committees, setCommittees] = useState([]);
  const [name, setName] = useState("");
  const [designation, setDesignation] = useState("");
  const [roles, setRoles] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [currentCommitteeId, setCurrentCommitteeId] = useState(null);
  const [selectedCommittee, setSelectedCommittee] = useState(null);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [formErrors, setFormErrors] = useState({
    name: "",
    designation: "",
    roles: "",
  });

  // Fetch Committees
  const getCommittees = async () => {
    try {
      const response = await fetch(`${BASE_URL}/committee/get_committees`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      setCommittees(data.committees || []);
    } catch (error) {
      console.error("Error fetching committees:", error);
    }
  };

  // Add Committee
  const addCommittee = async () => {
    const data = { name, designation, roles };

    try {
      const response = await fetch(`${BASE_URL}/committee/add_committee`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Failed to add committee");

      toast.success("Committee added successfully");
      getCommittees();
      resetForm();
    } catch (error) {
      toast.error("Failed to add committee");
    } finally {
      setShowAddModal(false);
    }
  };

  // Update Committee
  const updateCommittee = async () => {
    const data = { name, designation, roles };

    try {
      const response = await fetch(
        `${BASE_URL}/committee/update_committee/${currentCommitteeId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(data),
        }
      );

      if (!response.ok) throw new Error("Failed to update committee");

      toast.success("Committee updated successfully");
      getCommittees();
      resetForm();
    } catch (error) {
      toast.error("Failed to update committee");
    } finally {
      setShowUpdateModal(false);
    }
  };

  // Delete Committee
  const deleteCommittee = async () => {
    try {
      const response = await fetch(
        `${BASE_URL}/committee/delete_committee/${currentCommitteeId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) throw new Error("Failed to delete committee");

      toast.success("Committee deleted successfully");
      getCommittees();
    } catch (error) {
      toast.error("Failed to delete committee");
    } finally {
      setShowDeleteModal(false);
    }
  };

  // Helpers
  const resetForm = () => {
    setName("");
    setDesignation("");
    setRoles("");
    setFormErrors({ name: "", designation: "", roles: "" });
  };

  const callErrors = (NAME, DESIGNATION, ROLES) => {
    const errors = {};
    if (NAME === "") errors.name = " *Name is Required";
    if (DESIGNATION === "") errors.designation = " *Designation is Required";
    if (ROLES === "") errors.roles = " *Role is Required";
    setFormErrors(errors);
  };

  const handleFocus = (e) => {
    const { name } = e.target;
    setFormErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSearchKeywordChange = (e) => {
    const searchTerm = e.target.value.trim().toLowerCase();
    setSearchKeyword(searchTerm);

    if (searchTerm === "") {
      getCommittees();
    } else {
      const filtered = committees.filter((c) => {
        return (
          (c.name && c.name.toLowerCase().includes(searchTerm)) ||
          (c.designation &&
            c.designation.toLowerCase().includes(searchTerm)) ||
          (c.roles && c.roles.toLowerCase().includes(searchTerm))
        );
      });
      setCommittees(filtered);
    }
  };

  // Modals
  const showAddCommitteeModal = () => setShowAddModal(true);

  const showUpdateCommitteeModal = (id) => {
    setCurrentCommitteeId(id);
    const committee = committees.find((c) => c.id === id);
    setName(committee.name);
    setDesignation(committee.designation);
    setRoles(committee.roles);
    setShowUpdateModal(true);
  };

  const showDeleteCommitteeModal = (id) => {
    setCurrentCommitteeId(id);
    setShowDeleteModal(true);
  };

  const viewCommittee = (id) => {
    const committee = committees.find((c) => c.id === id);
    setSelectedCommittee(committee);
    setShowViewModal(true);
  };

  useEffect(() => {
    getCommittees();
  }, []);

  // Table columns and rows
  const columns = [
    { Header: "Sr.No", accessor: "serial", align: "center" },
    { Header: "Name", accessor: "committee_name", align: "center" },
    { Header: "Designation", accessor: "designation", align: "center" },
    { Header: "Role", accessor: "roles", align: "center" },
    { Header: "Actions", accessor: "actions", align: "center" },
  ];

  const rows = committees.map((committee, index) => ({
    serial: index + 1,
    committee_name: committee.name,
    designation: committee.designation,
    roles: committee.roles,
    actions: (
      <>
        <IconButton onClick={() => showUpdateCommitteeModal(committee.id)}>
          <EditIcon className="icon-button-edit" />
        </IconButton>
        <IconButton onClick={() => viewCommittee(committee.id)}>
          <VisibilityOutlinedIcon className="icon-button-view" />
        </IconButton>
        <IconButton onClick={() => showDeleteCommitteeModal(committee.id)}>
          <DeleteIcon className="icon-button-delete" />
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
                    inputProps={{ "aria-label": "search committee" }}
                    value={searchKeyword}
                    onChange={handleSearchKeywordChange}
                  />
                  <SearchIcon className="search-icon" />
                </Paper>
                <Button
                  className="add-button"
                  variant="filled"
                  endIcon={<AddIcon className="add-icon" />}
                  onClick={showAddCommitteeModal}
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

      {/* Add Committee Dialog */}
      <Dialog
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        maxWidth="lg"
        PaperProps={{ className: "dialog-paper" }}
      >
        <DialogTitle className="dialog-title">Add Committee</DialogTitle>
        <DialogContent className="dialog-content">
          <div className="row">
            <div className="col-md-6 left-fields">
              <div className="form-outline mt-3">
                <label>Name</label>
                <input
                  name="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onFocus={handleFocus}
                  className="form-control form-control-lg"
                  placeholder="Enter Name"
                />
                <div className="error-message1">{formErrors.name}</div>
              </div>
            </div>
            <div className="col-md-6 mt-3 form-sideline">
              <label>Designation</label>
              <input
                placeholder="Designation"
                name="designation"
                type="text"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                onFocus={handleFocus}
                className="form-control form-control-lg"
              />
              <div className="error-message">{formErrors.designation}</div>
            </div>
            <div className="col-md-6 left-fields">
            <div className="form-outline mt-3">
              <label>Role</label>
              <select
                name="roles"
                value={roles}
                onChange={(e) => setRoles(e.target.value)}
                onFocus={handleFocus}
                className="form-control form-control-lg"
              >
                <option value="">Select Role</option>
                <option value="Admission Admin">Admission Admin</option>
                <option value="Super Admin">Super Admin</option>
                <option value="Director">Director</option>
              </select>
              <div className="error-message">{formErrors.roles}</div>
            </div>
          </div>
          </div>
        </DialogContent>
        <DialogActions>
          <Button
            className="dialog-actions-button negative"
            onClick={() => {
              setShowAddModal(false);
              resetForm();
            }}
          >
            Cancel
          </Button>
          <Button
            className="dialog-actions-button positive"
            onClick={() => {
              if (name && designation && roles) addCommittee();
              else callErrors(name, designation, roles);
            }}
          >
            Add
          </Button>
        </DialogActions>
      </Dialog>

      {/* Update Committee Dialog */}
      <Dialog
        open={showUpdateModal}
        onClose={() => setShowUpdateModal(false)}
        PaperProps={{ className: "dialog-paper" }}
      >
        <DialogTitle className="dialog-title">Update Committee</DialogTitle>
        <DialogContent className="dialog-content">
          <div className="row">
            <div className="col-md-6">
              <label>Name</label>
              <input
                name="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="form-control form-control-lg"
              />
              <div className="error-message1">{formErrors.name}</div>
            </div>
            <div className="col-md-6 mt-3">
              <label>Designation</label>
              <input
                name="designation"
                type="text"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                className="form-control form-control-lg"
              />
              <div className="error-message">{formErrors.designation}</div>
            </div>
            <div className="col-md-6 mt-3">
              <label>Role</label>
              <select
                name="roles"
                value={roles}
                onChange={(e) => setRoles(e.target.value)}
                className="form-control form-control-lg"
              >
                <option value="">Select Role</option>
                <option value="Admission Admin">Admission Admin</option>
                <option value="Super Admin">Super Admin</option>
                <option value="Director">Director</option>
              </select>
              <div className="error-message">{formErrors.roles}</div>
            </div>
          </div>
        </DialogContent>
        <DialogActions>
          <Button
            className="dialog-actions-button negative"
            onClick={() => setShowUpdateModal(false)}
          >
            Cancel
          </Button>
          <Button
            className="dialog-actions-button positive"
            onClick={updateCommittee}
          >
            Update
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Committee Dialog */}
      <Dialog
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        PaperProps={{
          sx: { width: "450px", borderRadius: "20px", overflow: "hidden" },
        }}
      >
        <DialogTitle className="dialog-delete">Delete Committee</DialogTitle>
        <DialogContent className="content-delete">
          Are you sure you want to delete this Committee?
        </DialogContent>
        <DialogActions>
          <Button
            className="dialog-actions-button negative"
            onClick={() => setShowDeleteModal(false)}
          >
            Cancel
          </Button>
          <Button
            className="dialog-actions-button positive"
            onClick={deleteCommittee}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Committee Dialog */}
      <Dialog
        open={showViewModal}
        onClose={() => setShowViewModal(false)}
        PaperProps={{ className: "dialog-paper" }}
      >
        <DialogTitle className="dialog-delete">View Committee</DialogTitle>
        <DialogContent className="dialog-content">
          {selectedCommittee && (
            <>
              <div className="flex-container">
                <strong className="label1">Name</strong>
                <span className="value1">{selectedCommittee.name}</span>
              </div>
              <div className="flex-container">
                <strong className="label1">Designation</strong>
                <span className="value1">{selectedCommittee.designation}</span>
              </div>
              <div className="flex-container">
                <strong className="label1">Role</strong>
                <span className="value1">{selectedCommittee.roles}</span>
              </div>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            className="dialog-actions-button negative"
            onClick={() => setShowViewModal(false)}
          >
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </DashboardLayout>
  );
};

export default Committee;
