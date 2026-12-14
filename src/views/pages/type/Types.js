import { React, useState, useEffect } from "react";
import typeStyles from './Types.module.css'
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import DataTable from "examples/Tables/DataTable";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import DoneIcon from "@mui/icons-material/Done";
import AssignmentIcon from '@mui/icons-material/Assignment';
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import Checkbox from '@mui/material/Checkbox';
import { Dropdown, Divider } from 'semantic-ui-react'
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Button from '@mui/material/Button';

const BASE_URL = process.env.REACT_APP_BASE_URL;

function Types() {

    // Variable Declarations
    const [types, setTypes] = useState([]);
    const [degrees, setDegrees] = useState([]);
    const [showAddTypeModal, setShowAddTypeModal] = useState(false);
    const [showDeleteTypeModal, setShowDeleteTypeModal] = useState(false);
    const [showUpdateTypeModal, setShowUpdateTypeModal] = useState(false);
    const [showAssignTypeModal, setShowAssignTypeModal] = useState(false);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [is_active, setIsActive] = useState(0);
    const [form_id, setFormId] = useState('');
    const [forms, setForms] = useState([]);
    const [selectedDegree, setSelectedDegree] = useState([]);
    const [hasDegree, setHasDegree] = useState([]);

    //Dialog Settings
    const [open, setOpen] = useState(false);
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

    // Session Storage handling
    var user = JSON.parse(sessionStorage.getItem("user"));
    if (user) {
        var organization_id = user.organization_id;
    } else {
        var organization_id = null;
    }

    // Rows & Columns Injection
    const columns = [
        { Header: "#", accessor: "serial", align: "left" },
        { Header: "Type Name", accessor: "type_name", align: "left" },
        { Header: "Description", accessor: "description", align: "center" },
        { Header: "Actions", accessor: "actions", align: "center" },
    ];

    const rows =
        types.length > 0
            ? types.map((type, index) => ({
                serial: index + 1,
                type_name: type.name,
                description: type.description,
                actions: (
                    <>
                        <IconButton aria-label="delete" onClick={() => showTypeDeleteModal(type.id)}>
                            <DeleteIcon style={{ color: "red" }} />
                        </IconButton>

                        <IconButton aria-label="edit" onClick={() => showTypeUpdateModal(type.id)}>
                            <EditIcon style={{ color: "green" }} />
                        </IconButton>

                        <IconButton aria-label="assign" onClick={() => showTypeAssignModal(type.id)}>
                            <AssignmentIcon style={{ color: "blue" }} />
                        </IconButton>
                    </>
                ),
            }))
            : [
                {
                    serial: null,
                    type_name: null,
                    description: null,
                    actions: null,
                },
            ];

    // GET Api calls
    const getTypes = async () => {
        const requestOptions = {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        };
        await fetch(`${BASE_URL}/get_types/${organization_id}/`, requestOptions)
            .then((response) => response.json())
            .then((data) => {
                setTypes(data.types);
            })
            .catch((error) => console.log(error));
    };

    const getForms = async () => {
        const requestOptions = {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        };
        await fetch(`${BASE_URL}/get_forms/${organization_id}/`, requestOptions)
            .then((response) => response.json())
            .then((data) => {
                setForms(data.forms);
            })
            .catch((error) => console.log(error));
    };

    const getDegrees = async () => {
        const requestOptions = {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        };
        await fetch(`${BASE_URL}/get_degrees/${organization_id}/`, requestOptions)
            .then(response => response.json())
            .then(data => {
                setDegrees(data.degrees);
            }
            )
            .catch(error => console.log(error))
    };

    const getHasDegree = async (id) => {
        const requestOptions = {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        };
        await fetch(`${BASE_URL}/get-degrees-in-type/${id}/`, requestOptions)
            .then((response) => response.json())
            .then((data) => {
                const temp_array = data.type_degrees.map((element) => element.degree_id)
                setHasDegree(temp_array)
            })
            .catch((error) => console.log(error));
    };

    // Add Type Functions
    const showTypeAddModal = () => {
        setShowAddTypeModal(true)
    }
    const handleOkAddTypeModal = () => {
        addType()
        setShowAddTypeModal(false)
    }
    const handleCancelAddTypeModal = () => {
        setShowAddTypeModal(false)
    }
    const addType = () => {
        let data = { name, description, organization_id, is_active, form_id }
        const requestOptions = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        };
        fetch(`${BASE_URL}/add_type/`, requestOptions)
            .then((response) => response.json())
            .then((data) => {
                getTypes();
            })
            .catch((error) => console.log(error));
    };

    // Delete Type Functions
    const showTypeDeleteModal = (id) => {
        setShowDeleteTypeModal(id)
    };
    const handleOkDeleteTypeModal = () => {
        deleteType(showDeleteTypeModal);
        setShowDeleteTypeModal(false);
    };
    const handleCancelDeleteTypeModal = () => {
        setShowDeleteTypeModal(false);
    };
    const deleteType = async (id) => {
        const requestOptions = {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        };
        await fetch(`${BASE_URL}/delete_type/${id}/`, requestOptions)
            .then((response) => response.json())
            .then((data) => {
                getTypes();
            })
            .catch((error) => console.log(error));
    };

    // Update Type Functions
    const showTypeUpdateModal = (id) => {
        setShowUpdateTypeModal(id)
    };
    const handleOkUpdateTypeModal = () => {
        updateType(showUpdateTypeModal);
        setShowUpdateTypeModal(false);
    };
    const handleCancelUpdateTypeModal = () => {
        setShowUpdateTypeModal(false);
    };
    const updateType = (id) => {
        let data = { id: id, name: name, description: description, form_id: form_id, is_active: is_active }
        const requestOptions = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        };
        fetch(`${BASE_URL}/update_type/`, requestOptions)
            .then((response) => response.json())
            .then((data) => {
                getTypes();
            })
            .catch((error) => console.log(error));
    };

    // Assign Degree To Type Functions
    const showTypeAssignModal = (id) => {
        getHasDegree(id)
        setShowAssignTypeModal(id)
    };
    const handleOkAssignTypeModal = () => {
        assignType(showAssignTypeModal);
        setShowAssignTypeModal(false);
    };
    const handleCancelAssignTypeModal = () => {
        setShowAssignTypeModal(false);
    };
    const assignType = (id) => {
        const requestOptions = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                type_id: id,
                organization_id: organization_id,
                degree_ids: selectedDegree,
            }),
        };
        fetch(`${BASE_URL}/assign-degrees-to-type/`, requestOptions)
            .then((response) => response.json())
            .then((data) => {
                // getForms();
            })
            .catch((error) => console.log(error));
    };

    const handleCheckboxChange = () => {
        setIsActive(is_active === 1 ? 0 : 1);
    };

    const handleTypeChange = (value) => {
        setFormId(value)
    };

    const handleSelectDegree = (e, degreeId) => {
        if (e.target.checked) {
            setSelectedDegree([...selectedDegree, degreeId])
        } else {
            setSelectedDegree(selectedDegree.filter((id) => id !== degreeId))
        }
    };

    // Initial Renderings
    useEffect(() => {
        getForms();
        getTypes();
        getDegrees();
    }, []);

    useEffect(() => {
        setSelectedDegree(hasDegree);
    }, [hasDegree])

    return (
        <DashboardLayout>
            <DashboardNavbar />
            <MDBox pt={6} pb={3}>
                <Grid container spacing={6}>
                    <Grid item xs={12}>
                        <Card>
                            <MDBox
                                mx={2}
                                mt={-3}
                                py={3}
                                px={2}
                                variant="gradient"
                                bgColor="info"
                                borderRadius="lg"
                                coloredShadow="info"
                                display="flex"
                                justifyContent="space-between"
                                alignItems="center"
                            >
                                <MDTypography variant="h6" color="white">
                                    Types
                                </MDTypography>
                                <Button
                                    variant="outlined"
                                    startIcon={<DoneIcon />}
                                    onClick={showTypeAddModal}
                                    style={{
                                        color: "white",
                                        borderColor: "white",
                                        fontWeight: "bold",
                                    }}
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

            <Dialog
                fullScreen={fullScreen}
                open={showAddTypeModal}
                onClose={handleCancelAddTypeModal}
                aria-labelledby="responsive-dialog-title"
            >
                <DialogTitle id="responsive-dialog-title">{"Add Type"}</DialogTitle>
                <DialogContent>
                    <div className="form-outline mt-3">
                        <label>Type Name</label>
                        <input
                            name="name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="form-control form-control-lg"
                            placeholder="Enter Type Name"
                        />
                    </div>

                    <div className="form-outline mt-3">
                        <label>Description</label>
                        <input
                            name="name"
                            type="text"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="form-control form-control-lg"
                            placeholder="Enter Description"
                        />
                    </div>

                    <div className="form-outline mt-3">
                        <label>Is Active</label>
                        <Checkbox
                            toggle
                            checked={is_active === 1}
                            onChange={handleCheckboxChange}
                        />
                    </div>

                    <div className="form-outline mt-3">
                        <label>Form</label>
                        <Dropdown
                            placeholder="Select Form"
                            fluid
                            selection
                            value={form_id}
                            onChange={(e, { value }) => setFormId(value)}
                            options={forms.map((form) => ({
                                key: form.id,
                                text: form.name,
                                value: form.id,
                            }))}
                        />
                    </div>
                </DialogContent>
                <DialogActions>
                    <Button negative onClick={handleCancelAddTypeModal}>
                        Cancel
                    </Button>
                    <Button positive onClick={handleOkAddTypeModal}>
                        Done
                    </Button>
                </DialogActions>
            </Dialog>

            <Dialog
                fullScreen={fullScreen}
                open={showDeleteTypeModal}
                onClose={handleCancelDeleteTypeModal}
                aria-labelledby="responsive-dialog-title"
            >
                <DialogTitle id="responsive-dialog-title">{"Delete Type"}</DialogTitle>
                <DialogContent>
                    Are you sure you want to delete this Type?
                </DialogContent>
                <DialogActions>
                    <Button negative onClick={handleCancelDeleteTypeModal}>
                        Cancel
                    </Button>
                    <Button positive onClick={handleOkDeleteTypeModal}>
                        Done
                    </Button>
                </DialogActions>
            </Dialog>

            <Dialog
                fullScreen={fullScreen}
                open={showUpdateTypeModal}
                onClose={handleCancelUpdateTypeModal}
                aria-labelledby="responsive-dialog-title"
            >
                <DialogTitle id="responsive-dialog-title">{"Update Type"}</DialogTitle>
                <DialogContent>
                    <div className="form-outline mt-3">
                        <label>Type Name</label>
                        <input
                            name="name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="form-control form-control-lg"
                            placeholder="Enter Type Name"
                        />
                    </div>

                    <div className="form-outline mt-3">
                        <label>Description</label>
                        <input
                            name="name"
                            type="text"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="form-control form-control-lg"
                            placeholder="Enter Description"
                        />
                    </div>

                    <div className="form-outline mt-3">
                        <label>Is Active</label>
                        <Checkbox
                            toggle
                            checked={is_active === 1}
                            onChange={handleCheckboxChange}
                        />
                    </div>

                    <div className="form-outline mt-3">
                        <label>Form</label>
                        <Dropdown
                            placeholder="Select Form"
                            fluid
                            selection
                            value={form_id}
                            onChange={(e, { value }) => setFormId(value)}
                            options={forms.map((form) => ({
                                key: form.id,
                                text: form.name,
                                value: form.id,
                            }))}
                        />
                    </div>
                </DialogContent>
                <DialogActions>
                    <Button negative onClick={handleCancelUpdateTypeModal}>
                        Cancel
                    </Button>
                    <Button positive onClick={handleOkUpdateTypeModal}>
                        Done
                    </Button>
                </DialogActions>
            </Dialog>

            <Dialog
                fullScreen={fullScreen}
                open={showAssignTypeModal}
                onClose={handleCancelAssignTypeModal}
                aria-labelledby="responsive-dialog-title"
            >
                <DialogTitle id="responsive-dialog-title">{"Assign Type"}</DialogTitle>
                <DialogContent>
                    <div className="row">
                        <div className="col md-2 text-center">
                            <h6>Sr/No</h6>
                        </div>
                        <div className="col md-2 text-center">
                            <h6>Select</h6>
                        </div>
                        <div className="col md-3"></div>
                        <div className="col md-2 text-center">
                            <h6>Degree</h6>
                        </div>
                        &nbsp;
                        <Divider></Divider>
                    </div>

                    {degrees.map((degree, index) => (
                        <div className="row" key={degree.id}>
                            <div className="col md-2 text-center">
                                <h6>{index + 1}</h6>
                            </div>
                            <div className="col md-2 text-center">
                                <Checkbox
                                    checked={selectedDegree.includes(degree.id)}
                                    onChange={(e) => handleSelectDegree(e, degree.id)}
                                />
                            </div>
                            <div className="col md-3"></div>
                            <div className="col md-2 text-center">
                                <h6>{degree.program_name}</h6>
                            </div>
                            &nbsp;
                            <Divider></Divider>
                        </div>
                    ))}
                </DialogContent>
                <DialogActions>
                    <Button negative onClick={handleCancelAssignTypeModal}>
                        Cancel
                    </Button>
                    <Button positive onClick={handleOkAssignTypeModal}>
                        Done
                    </Button>
                </DialogActions>
            </Dialog>

        </DashboardLayout>
    );
}

export default Types;