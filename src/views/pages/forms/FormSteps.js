import { React, useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import formStyles from "./Forms.module.css";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import DataTable from "examples/Tables/DataTable";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import DoneIcon from "@mui/icons-material/Done";
import AssignmentIcon from "@mui/icons-material/Assignment";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { Modal, Divider } from "semantic-ui-react";
import Checkbox from "@mui/material/Checkbox";
import { Checkbox as SemanticCheckbox } from "semantic-ui-react";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Button from "@mui/material/Button";
import { set } from "date-fns";
import { useParams } from "react-router-dom";
const BASE_URL = process.env.REACT_APP_BASE_URL;
const token = sessionStorage.getItem("token");
function FormSteps() {
    let {form_id} = useParams();
    //States
    const [formSteps, setFormSteps] = useState([]);
    //functions
    const getFormSteps = async () => {
        const requestOptions = {
            method: "GET",
            headers: { 
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            },
        };
        const response = await fetch(`${BASE_URL}/api/form/get_form_steps/${form_id}`, requestOptions);
        const data = await response.json();
        setFormSteps(data.steps);
        // console.log(data.steps);
    };
    useEffect(() => {
        getFormSteps();
    }, []);
  return (
    <DashboardLayout>
      <DashboardNavbar />
      <div className="container-fluid">
      <MDBox
        display="flex"
        justifyContent="left"
        alignItems="left"
        textAlign="left"
        pt={2}
      >
        <MDTypography variant="h3" gutterBottom>
          Form Steps
        </MDTypography>
      </MDBox>
      <div className="row">
      {formSteps.map((step) => (
        
        <div key={step.id} style={{ marginTop: '40px' }} className="col-md-2">
      <Link to={`/form/${form_id}/step/${step.id}`} style={{ textDecoration: 'none' }}>
        {/* The Card that looks like a page */}
        <Card variant="outlined" style={{ height: '297px', marginBottom: '10px', boxShadow: '0px 0px 5px rgba(0,0,0,0.3)' }}>
          <CardContent>
            {/* The card content goes here, you can adjust as you see fit */}
          </CardContent>
        </Card>

        {/* Step Name below the card */}
        <Typography variant="h6" align="center">
          {step.step_name}
        </Typography>
      </Link>
    </div>
        
      ))}
    </div>
    </div>
      </DashboardLayout>
  )
}

export default FormSteps
