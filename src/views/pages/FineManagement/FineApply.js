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
import { Dropdown } from "semantic-ui-react";

const { info } = colors;
const BASE_URL = process.env.REACT_APP_BASE_URL;
const token = sessionStorage.getItem("token");

const FineApply = () => {
    const [fineId, setFineId] = useState(null);
    const [name, setName] = useState("");
    const [designation, setDesignation] = useState("");
    const [selectedFine, setSelectedFine] = useState(null);
    const [departments, setDepartments] = useState([]);
    const [department_id, setDepartmentId] = useState(null);
    const [fines, setFines] = useState([]);
    const [campaigns, setCampaigns] = useState([]);
    const [campaign_id, setCampaignId] = useState(null);
    const [roles, setRoles] = useState("");
    const [showAddModal, setShowAddModal] = useState(false);
    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showViewModal, setShowViewModal] = useState(false);
    const [finePerDay, setFinePerDay] = useState(10);
    const [description, setDescription] = useState("");
    const [searchKeyword, setSearchKeyword] = useState("");
    const [formErrors, setFormErrors] = useState({
        department_id: null,
        campaign_id: null,
        finePerDay: null,
        description: "",
    });

    // Fetch Departments

    const getDepartments = async () => {
        const requestOptions = {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        };
        await fetch(`${BASE_URL}/department/get_departments_by_campaign/${campaign_id}`, requestOptions)
            .then((response) => response.json())
            .then((data) => {
                setDepartments(data.departments);
            })
            .catch((error) => console.log(error));
    };

    // Fetch Campaigns

    const getCampaigns = async () => {
        const requestOptions = {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        };
        await fetch(`${BASE_URL}/campaign/get_campaigns`, requestOptions)
            .then((response) => response.json())
            .then((data) => {
                setCampaigns(data?.campaigns);
            })
            .catch((error) => console.log(error));
    };

    // Fetch Committees
    const getFines = async () => {
        try {
            const response = await fetch(`${BASE_URL}/fee_voucher/get_fines`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });
            const data = await response.json();
            setFines(data.fines || []);
        } catch (error) {
            console.error("Error fetching fines:", error);
        }
    };

    // Add Fine
    const addFine = async () => {
        if (finePerDay<=0)
        {
            toast.error("Fine must be greater than 0");
            return;
        }
        const data = { campaign_id, department_id, fine_per_day: finePerDay, description };

        try {
            const response = await fetch(`${BASE_URL}/fee_voucher/add_fine`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) throw new Error("Failed to add committee");

            toast.success("Fine added successfully");
            getFines();
            resetForm();
        } catch (error) {
            toast.error("Failed to add fine");
        } finally {
            setShowAddModal(false);
        }
    };

    // Update Committee
    const updateFine = async () => {
        if (finePerDay<=0)
        {
            toast.error("Fine must be greater than 0");
            return;
        }
        const data = { campaign_id, department_id, fine_per_day: finePerDay, description };
        try {
            const response = await fetch(
                `${BASE_URL}/fee_voucher/update_fine/${fineId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(data),
                }
            );

            if (!response.ok) throw new Error("Failed to update fine");

            toast.success("Fine updated successfully");
            getFines();
            resetForm();
        } catch (error) {
            toast.error("Failed to update fine");
        } finally {
            setShowUpdateModal(false);
        }
    };

    // Delete Fine
    const deleteFine = async () => {
        try {
            const response = await fetch(
                `${BASE_URL}/fee_voucher/delete_fine/${fineId}`,
                {
                    method: "DELETE",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (!response.ok) throw new Error("Failed to delete fine!");

            toast.success("Fine deleted successfully");
            getFines();
            resetForm();
        } catch (error) {
            toast.error("Failed to delete fine!");
        } finally {
            setShowDeleteModal(false);
        }
    };

    // Helpers
    const resetForm = () => {
        setFineId(null);
        setCampaignId(null);
        setDepartmentId(null);
        setFinePerDay(10);
        setDescription("");
        setFormErrors({
        department_id: null,
        campaign_id: null,
        finePerDay: null,
        description: "",
    });
    };

    const callErrors = (CAMPAIGNID, DEPARTMENTID, FINEPERDAY, DESCRIPTION) => {
        const errors = {};
        if (CAMPAIGNID === null) errors.campaign_id = " *Campaign is Required";
        if (DEPARTMENTID === null) errors.department_id = " *Department is Required";
        if (FINEPERDAY == 0 || FINEPERDAY == null) errors.finePerDay = " *Fine per Day is Required";
        if (DESCRIPTION === "") errors.description = " *Description is required";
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
    const showAddFineModal = () => setShowAddModal(true);

    const showUpdateFineModal = (id) => {
        setFineId(id);
        const fine = fines.find((f) => f.id === id);
        setCampaignId(fine.campaign_id);
        setDepartmentId(fine.department_id);
        setFinePerDay(fine.fine_per_day);
        setDescription(fine.description);
        setShowUpdateModal(true);
    };

    const showDeleteFineModal = (id) => {
        setFineId(id);
        setShowDeleteModal(true);
    };

    const viewCommittee = (id) => {
        const fine = fines.find((f) => f.id === id);
        setSelectedFine(fine);
        setShowViewModal(true);
    };

    useEffect(()=>{
        if (campaign_id) getDepartments()
    },[campaign_id])

    useEffect(() => {
        getFines();
        // getDepartments();
        getCampaigns();
    }, []);

    // Table columns and rows
    const columns = [
        { Header: "Sr.No", accessor: "serial", align: "center" },
        { Header: "Campaign Name", accessor: "campaign_name", align: "center" },
        { Header: "Department Name", accessor: "department_name", align: "center" },
        { Header: "Fine per Day", accessor: "fine_per_day", align: "center" },
        { Header: "Description", accessor: "description", align: "center"},
        { Header: "Actions", accessor: "actions", align: "center" },
    ];

    const rows = fines.map((fine, index) => ({
        serial: index + 1,
        campaign_name: fine.campaign_name,
        department_name: fine.department_name,
        fine_per_day: fine.fine_per_day,
        description: fine.description,
        actions: (
            <>
                <IconButton onClick={() => showUpdateFineModal(fine.id)}>
                    <EditIcon className="icon-button-edit" />
                </IconButton>
                <IconButton onClick={() => viewCommittee(fine.id)}>
                    <VisibilityOutlinedIcon className="icon-button-view" />
                </IconButton>
                <IconButton onClick={() => showDeleteFineModal(fine.id)}>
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
                                    onClick={showAddFineModal}
                                    color="info.main"
                                >
                                    Add
                                </Button>
                            </MDBox>
                            <MDBox pt={3}>
                                {fines && fines.length > 0 ? (
                                    <DataTable
                                    table={{ columns, rows }}
                                    isSorted={false}
                                    entriesPerPage={false}
                                    showTotalEntries={false}
                                    noEndBorder
                                />
                                ):(
                                    <div style={{padding:`2%`, display:`flex`, justifyContent:`center`, alignItems:`center`}}>
                                        <span style={{display:`inline-block`, padding:`1%`, borderTop: `1px solid green`, borderBottom: `1px solid green`}}>No records to show</span></div>
                                )}
                            </MDBox>
                        </Card>
                    </Grid>
                </Grid>
            </MDBox>

            {/* Add Fine Dialog */}
            <Dialog
                open={showAddModal}
                onClose={() => setShowAddModal(false)}
                maxWidth="lg"
                PaperProps={{ className: "dialog-paper" }}
            >
                <DialogTitle className="dialog-title">Add Fine</DialogTitle>
                <DialogContent className="dialog-content">
                    <div className="row">
                        <div className="col-md-6">
                            <div className="form-outline mt-3">
                                <label>Campaigns</label>
                                <Dropdown
                                    placeholder="Select Department"
                                    fluid
                                    selection
                                    value={campaign_id}
                                    onChange={(e, { value }) => setCampaignId(value)}
                                    onFocus={handleFocus}
                                    options={campaigns?.map((camp) => ({
                                        key: camp.id,
                                        text: camp.name,
                                        value: camp.id,
                                    }))}
                                />
                            </div>
                            <div style={{ color: "red" }}>{formErrors.campaign_id}</div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-outline mt-3">
                                <label>Department</label>
                                <Dropdown
                                    placeholder="Select Department"
                                    fluid
                                    selection
                                    value={department_id}
                                    onChange={(e, { value }) => setDepartmentId(value)}
                                    onFocus={handleFocus}
                                    options={departments?.map((dept) => ({
                                        key: dept.id,
                                        text: dept.name,
                                        value: dept.id,
                                    }))}
                                />
                            </div>
                            <div style={{ color: "red" }}>{formErrors.department_id}</div>
                        </div>
                        <div className="col-md-6 left-fields">
                            <div className="form-outline mt-3">
                            <label>Fine per Day</label>
                            <input
                                placeholder="Fine per Day"
                                name="finePerDay"
                                type="number"
                                value={finePerDay}
                                onChange={(e) => setFinePerDay(e.target.value)}
                                onFocus={handleFocus}
                                min={0}
                                className="form-control"
                            />
                            </div>
                            <div className="error-message">{formErrors.finePerDay}</div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-outline mt-3">
                            <label>Description</label>
                            <input
                                placeholder="Description"
                                name="description"
                                type="text"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                onFocus={handleFocus}
                                className="form-control"
                            />
                            </div>
                            <div className="error-message">{formErrors.description}</div>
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
                            if (campaign_id && department_id && finePerDay && description) addFine();
                            else callErrors(campaign_id, department_id, finePerDay, description);
                        }}
                    >
                        Add
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Update Fine Dialog */}
            <Dialog
                open={showUpdateModal}
                onClose={() => setShowUpdateModal(false)}
                PaperProps={{ className: "dialog-paper" }}
            >
                <DialogTitle className="dialog-title">Update Fine</DialogTitle>
                <DialogContent className="dialog-content">
                    <div className="row">
                        <div className="col-md-6">
                            <div className="form-outline mt-3">
                                <label>Campaigns</label>
                                <Dropdown
                                    placeholder="Select Department"
                                    fluid
                                    selection
                                    value={campaign_id}
                                    onChange={(e, { value }) => setCampaignId(value)}
                                    onFocus={handleFocus}
                                    options={campaigns?.map((camp) => ({
                                        key: camp.id,
                                        text: camp.name,
                                        value: camp.id,
                                    }))}
                                />
                            </div>
                            <div style={{ color: "red" }}>{formErrors.campaign_id}</div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-outline mt-3">
                                <label>Department</label>
                                <Dropdown
                                    placeholder="Select Department"
                                    fluid
                                    selection
                                    value={department_id}
                                    onChange={(e, { value }) => setDepartmentId(value)}
                                    onFocus={handleFocus}
                                    options={departments?.map((dept) => ({
                                        key: dept.id,
                                        text: dept.name,
                                        value: dept.id,
                                    }))}
                                />
                            </div>
                            <div style={{ color: "red" }}>{formErrors.department_id}</div>
                        </div>
                        <div className="col-md-6 left-fields">
                            <div className="form-outline mt-3">
                            <label>Fine per Day</label>
                            <input
                                placeholder="Fine per Day"
                                name="finePerDay"
                                type="number"
                                value={finePerDay}
                                onChange={(e) => setFinePerDay(e.target.value)}
                                onFocus={handleFocus}
                                min={0}
                                className="form-control"
                            />
                            </div>
                            <div className="error-message">{formErrors.finePerDay}</div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-outline mt-3">
                            <label>Description</label>
                            <input
                                placeholder="Description"
                                name="description"
                                type="text"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                onFocus={handleFocus}
                                className="form-control"
                            />
                            </div>
                            <div className="error-message">{formErrors.description}</div>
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
                        onClick={updateFine}
                    >
                        Update
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Delete Fine Dialog */}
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
                        onClick={deleteFine}
                    >
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>

            {/* View Fine Dialog */}
            <Dialog
                open={showViewModal}
                onClose={() => setShowViewModal(false)}
                PaperProps={{ className: "dialog-paper" }}
            >
                <DialogTitle className="dialog-delete">View Fine</DialogTitle>
                <DialogContent className="dialog-content">
                    {selectedFine && (
                        <>
                            <div className="flex-container">
                                <strong className="label1">Campaign Name</strong>
                                <span className="value1">{selectedFine.campaign_name}</span>
                            </div>
                            <div className="flex-container">
                                <strong className="label1">Department Name</strong>
                                <span className="value1">{selectedFine.department_name}</span>
                            </div>
                            <div className="flex-container">
                                <strong className="label1">Fine per Day</strong>
                                <span className="value1">{selectedFine.fine_per_day}</span>
                            </div>
                            <div className="flex-container">
                                <strong className="label1">Description</strong>
                                <span className="value1">{selectedFine.description}</span>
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

export default FineApply;