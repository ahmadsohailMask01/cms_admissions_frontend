import { React, useState, useRef, useEffect } from "react";
import formStyles from "./Forms.module.css";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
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
import { ExpandMore, ExpandLess } from "@mui/icons-material";
import Button from "@mui/material/Button";
import { set } from "date-fns";
import { useParams } from "react-router-dom";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import * as Icon from "react-bootstrap-icons";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import StepperComponent from "./Components/StepperComponent";
const BASE_URL = process.env.REACT_APP_BASE_URL;
const token = sessionStorage.getItem("token");
const FieldType = "FIELD";
const InputType = "INPUT";
function DraggableField({ name }) {
  const [, ref] = useDrag({
    type: FieldType,
    item: { name },
  });

  return (
    <div
      className="text-center mb-2"
      style={{
        border: "2px solid black",
        padding: "10px",
        borderRadius: "20px",
        backgroundColor: "white",
      }}
      ref={ref}
    >
      {name}
    </div>
  );
}

function DraggableInputField({
  input,
  index,
  moveInput,
  toggleMandatory,
  handleDelete,
}) {
  const ref = useRef(null);

  const [, drop] = useDrop({
    accept: InputType,
    hover: (item) => {
      if (!ref.current) {
        return;
      }
      const dragIndex = item.index;
      const hoverIndex = index;

      if (dragIndex === hoverIndex) {
        return;
      }

      moveInput(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
  });

  const [{ isDragging }, drag] = useDrag({
    type: InputType,
    item: { name: input.name, index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  drag(drop(ref));

  return (
    <>
      {input.name === "Degree Selection" ? (
        <div
          ref={ref}
          className="col-md-12"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <img
            src="/degree_selection.png"
            style={{ width: "100%", height: "90%" }}
          />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Admission Type" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="admission_type">Admission Type</label>
          <select className="form-control" id="admission_type">
            <option value="">Select....</option>
            <option value="Regular">Regular</option>
            <option value="international">International</option>
          </select>
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Admission Category" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="admission_category">Admission Category</label>
          <select className="form-control" id="admission_category">
            <option value="">Select....</option>
            <option value="Sports">Sports</option>
            <option value="Disability">Disability</option>
            <option value="ScholarShip">ScholarShip</option>
          </select>
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Admission Sub-Category" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="admission_sub_category">Admission Sub-Category</label>
          <select className="form-control" id="admission_sub_category">
            <option value="">Select....</option>
            <option value="crickrt">Cricket</option>
            <option value="blind ">Blind</option>
            <option value="hec">Hec ScholarShip</option>
          </select>
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Title" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="title">Title</label>
          <select className="form-control" id="title">
            <option value="">Select....</option>
            <option value="Mr">Mr</option>
            <option value="Mrs">Mrs</option>
            <option value="Miss">Miss</option>
          </select>
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "First Name" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="first_name">First Name</label>
          <input type="text" className="form-control" id="first_name" />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Last Name" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="last_name">Last Name</label>
          <input type="text" className="form-control" id="last_name" />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Applicant Image" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="applicant_image">Applicant Image</label>
          <img src="/image_picker.png" style={{ width: "100%" }} />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Father / Guardian Name" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="father_name">Father / Guardian Name</label>
          <input type="text" className="form-control" id="father_name" />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Gender" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="gender">Gender</label>
          <select id="gender" className="form-control">
            <option value="">Select....</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Date of Birth" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="dob">Date of Birth</label>
          <input type="date" className="form-control" id="dob" />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Marital Status" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="marital_status">Marital Status</label>
          <select id="marital_status" className="form-control">
            <option value="">Select....</option>
            <option value="Single">Single</option>
            <option value="Married">Married</option>
          </select>
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Blood Group" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="blood_group">Blood Group</label>
          <select id="blood_group" className="form-control">
            <option value="">Select....</option>
            <option value="A+">A+</option>
            <option value="B+">B+</option>
            <option value="AB+">AB+</option>
            <option value="O+">O+</option>
            <option value="A-">A-</option>
            <option value="B-">B-</option>
            <option value="AB-">AB-</option>
            <option value="O-">O-</option>
          </select>
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Religion" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="religion">Religion</label>
          <select id="religion" className="form-control">
            <option value="">Select....</option>
            <option value="Islam">Islam</option>
            <option value="Christianity">Christianity</option>
            <option value="Hinduism">Hinduism</option>
            <option value="Buddhism">Buddhism</option>
            <option value="Sikhism">Sikhism</option>
            <option value="Judaism">Judaism</option>
            <option value="Other">Other</option>
          </select>
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Permanent House No" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="permanent_house_no">Permanent House No</label>
          <input type="text" className="form-control" id="permanent_house_no" />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Permanent Street No" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="permanent_street_no">Permanent Street No</label>
          <input
            type="text"
            className="form-control"
            id="permanent_street_no"
          />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Permanent City" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="permanent_city">Permanent City</label>
          <input type="text" className="form-control" id="permanent_city" />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Permanent Province" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="permanent_province">Permanent Province</label>
          <input type="text" className="form-control" id="permanent_province" />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Permanent Country" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="permanent_country">Permanent Country</label>
          <input type="text" className="form-control" id="permanent_country" />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Permanent Postal Code" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="permanent_postal_code">Permanent Postal Code</label>
          <input
            type="text"
            className="form-control"
            id="permanent_postal_code"
          />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Current House No" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="current_house_no">Current House No</label>
          <input type="text" className="form-control" id="current_house_no" />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Current Street No" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="current_street_no">Current Street No</label>
          <input type="text" className="form-control" id="current_street_no" />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Current City" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="current_city">Current City</label>
          <input type="text" className="form-control" id="current_city" />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Current Province" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="current_province">Current Province</label>
          <input type="text" className="form-control" id="current_province" />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Current Country" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="current_country">Current Country</label>
          <input type="text" className="form-control" id="current_country" />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Current Postal Code" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="current_postal_code">Current Postal Code</label>
          <input
            type="text"
            className="form-control"
            id="current_postal_code"
          />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Emergency Contact Name" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="emergency_contact_name">Emergency Contact Name</label>
          <input
            type="text"
            className="form-control"
            id="emergency_contact_name"
          />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Emergency Contact No" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="emergency_contact_no">Emergency Contact No</label>
          <input
            type="text"
            className="form-control"
            id="emergency_contact_no"
          />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Applicant CNIC / B-Form No. (NIC)" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="applicant_cnic">
            Applicant CNIC / B-Form No. (NIC)
          </label>
          <input type="text" className="form-control" id="applicant_cnic" />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Father/Guardian CNIC" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="father_cnic">Father/Guardian CNIC</label>
          <input type="text" className="form-control" id="father_cnic" />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Father/Guardian CNIC Image" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="father_cnic_image">Father/Guardian CNIC Image</label>
          <img src="/image_picker.png" style={{ width: "100%" }} />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Applicant CNIC / B-Form No. Image" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="applicant_cnic_image">
            Applicant CNIC / B-Form No. Image
          </label>
          <img src="/image_picker.png" style={{ width: "100%" }} />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Country of Permanent Residence" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="country_of_permanent_residence">
            Country of Permanent Residence
          </label>
          <input
            type="text"
            className="form-control"
            id="country_of_permanent_residence"
          />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "City of Birth" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="city_of_birth">City of Birth</label>
          <input type="text" className="form-control" id="city_of_birth" />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Nationality" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="nationality">Nationality</label>
          <input type="text" className="form-control" id="nationality" />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Other Nationality" ? (
        <div
          ref={ref}
          className="col-md-4 mb-2"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <label htmlFor="other_nationality">Other Nationality</label>
          <input type="text" className="form-control" id="other_nationality" />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "ACADEMICS" ? (
        <div
          ref={ref}
          className="col-md-12"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <img src="/academics.PNG" style={{ width: "100%", height: "90%" }} />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "ADDITIONAL INFORMATION" ? (
        <div
          ref={ref}
          className="col-md-12"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <img
            src="/additional_information.PNG"
            style={{ width: "100%", height: "90%" }}
          />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "References" ? (
        <div
          ref={ref}
          className="col-md-12"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <img src="/references.PNG" style={{ width: "100%", height: "90%" }} />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Payment" ? (
        <div
          ref={ref}
          className="col-md-12"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <img src="/payments.PNG" style={{ width: "100%", height: "90%" }} />
          <button
            className="btn btn-sm btn-outline-primary m-2"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : input.name === "Line Break" ? (
        <div
          ref={ref}
          className="col-md-12"
          style={{ opacity: isDragging ? 0.5 : 1 }}
        >
          <h6 className="text-center">Line Break</h6>
          <button
            className="btn btn-sm btn-outline-primary m-2 text-center"
            onClick={() => toggleMandatory(input.name)}
          >
            {input.mandatory ? "Mandatory" : "Optional"}
          </button>
          <button
            className="btn btn-sm btn-outline-danger m-2 text-center"
            onClick={() => handleDelete(input.name)}
          >
            <Icon.Trash />
          </button>
        </div>
      ) : (
        <h1>Other</h1>
      )}
    </>
  );
}

function DropContainer({ onDrop, children }) {
  const [, ref] = useDrop({
    accept: FieldType,
    drop: (item) => {
      onDrop(item.name);
    },
  });

  return (
    <div
      ref={ref}
      className="border p-3"
      style={{ minHeight: "500px", backgroundColor: "white" }}
    >
      <div className="row">{children}</div>
    </div>
  );
}
function StepField() {
  const initialFields = {
    Degree: ["Degree Selection"],
    Admission: [
      "Admission Type",
      "Admission Category",
      "Admission Sub-Category",
    ],
    PersonalDetails: [
      "Title",
      "First Name",
      "Last Name",
      "Applicant Image",
      "Father / Guardian Name",
      "Gender",
      "Date of Birth",
      "Marital Status",
      "Blood Group",
      "Religion",
    ],
    Address: [
      "Permanent House No",
      "Permanent Street No",
      "Permanent City",
      "Permanent Province",
      "Permanent Country",
      "Permanent Postal Code",
      "Current House No",
      "Current Street No",
      "Current City",
      "Current Province",
      "Current Country",
      "Current Postal Code",
    ],
    EmergencyContact: ["Emergency Contact Name", "Emergency Contact No"],
    Identity: [
      "Applicant CNIC / B-Form No. (NIC)",
      "Father/Guardian CNIC",
      "Applicant CNIC / B-Form No. Image",
      "Father/Guardian CNIC Image",
    ],
    Nationality: [
      "Country of Permanent Residence",
      "City of Birth",
      "Nationality",
      "Other Nationality",
    ],
    Academics: ["ACADEMICS"],
    AdditionalInformation: ["ADDITIONAL INFORMATION"],
    References: ["References"],
    Payment: ["Payment"],
    Miscellaneous: ["Line Break"],
  };

  const [fields, setFields] = useState(initialFields);
  const [inputs, setInputs] = useState([]);
  const [stepName, setStepName] = useState("");
  let { form_id, step_id } = useParams();
  const [categoryStatus, setCategoryStatus] = useState({});
  const [steps, setSteps] = useState([]);

  const toggleCategory = (category) => {
    setCategoryStatus((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };
  const handleDrop = (name) => {
    setInputs((prev) => [...prev, { name, mandatory: false }]);
    setFields((prev) => {
      const newFields = { ...prev };
      for (const category in newFields) {
        if (name !== "Line Break" || category !== "Miscellaneous") {
          newFields[category] = newFields[category].filter(
            (field) => field !== name
          );
        }
      }
      return newFields;
    });
  };
  

  const toggleMandatory = (name) => {
    setInputs((prev) =>
      prev.map((input) =>
        input.name === name ? { ...input, mandatory: !input.mandatory } : input
      )
    );
  };

  const handleDelete = (name) => {
    setInputs((prev) => prev.filter((input) => input.name !== name));
    setFields((prev) => {
      const newFields = { ...prev };
      for (const category in initialFields) {
        if (initialFields[category].includes(name)) {
          if (name === "Line Break" && category === "Miscellaneous") {
            // Allow multiple Line Break fields by not filtering them out
            newFields[category] = [...newFields[category]];
          } else {
            newFields[category] = [...newFields[category], name];
          }
        }
      }
      return newFields;
    });
  };
  

  const moveInput = (fromIndex, toIndex) => {
    const updatedInputs = [...inputs];
    const [movedInput] = updatedInputs.splice(fromIndex, 1);
    updatedInputs.splice(toIndex, 0, movedInput);
    setInputs(updatedInputs);
  };

  const getStepName = async () => {
    const requestOptions = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    const response = await fetch(
      `${BASE_URL}/api/form/get_step/${step_id}`,
      requestOptions
    );
    const data = await response.json();
    console.log(data);
    setStepName(data.step[0].step_name);
  };

  const handleSave = async () => {
    let form_data = {
      fields: inputs,
    };
    console.log(JSON.stringify(form_data));
    const response = await fetch(
      `${BASE_URL}/api/form/add_fields_to_step/${form_id}/${step_id}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form_data),
      }
    );
    if (response.ok) {
      const data = await response.json();
      console.log(data);
      console.log("Fields added successfully");
      toast("Fields added successfully");
    } else {
      console.error("Server responded with status:", response.status);
    }
  };

const getFieldsbyStep = async () => {
  const requestOptions = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await fetch(
    `${BASE_URL}/api/form/get_fields_in_step/${step_id}`,
    requestOptions
  );
  const data = await response.json();
  console.log(data);
  setInputs(data.step_fields);
  let temp = [];
  data.step_fields.forEach((field) => {
    temp.push(field.name);
  });
  console.log(temp);
  setFields((prev) => {
    const newFields = { ...prev };
    for (const category in newFields) {
      newFields[category] = newFields[category].filter(
        (field) => !temp.includes(field) || (field === "Line Break" && category === "Miscellaneous")
      );
    }
    return newFields;
  });
};

const getFieldsbyForm = async () => {
  const requestOptions = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await fetch(
    `${BASE_URL}/api/form/get_fields_in_form/${form_id}`,
    requestOptions
  );
  const data = await response.json();
  console.log(data);
  let temp = [];
  data.form_fields.forEach((field) => {
    temp.push(field.name);
  });
  console.log(temp);
  setFields((prev) => {
    const newFields = { ...prev };
    for (const category in newFields) {
      newFields[category] = newFields[category].filter(
        (field) => !temp.includes(field) || (field === "Line Break" && category === "Miscellaneous")
      );
    }
    return newFields;
  });
};


  const getStepsbyForm = async () => {
    const requestOptions = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    const response = await fetch(
      `${BASE_URL}/api/form/get_form_steps/${form_id}`, requestOptions
    );
    const data = await response.json();
    setSteps(data.steps);
  };

  useEffect(() => {
    getStepName();
    getFieldsbyStep();
    getFieldsbyForm();
    getStepsbyForm();
  }, [step_id]);

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <ToastContainer />
      <DndProvider backend={HTML5Backend}>
        <div className="container-fluid">
        <StepperComponent  steps={steps} form_id={form_id}/>
          <div className="row mt-5">
            <Typography variant="h3" gutterBottom>
              {stepName}
            </Typography>
            <Typography variant="h5" gutterBottom className="mt-3 mb-5">
              Fields
            </Typography>
            <div
              className="col-md-3 mt-5"
              style={{ height: "600px", overflowX: "scroll" }}
            >
              {Object.keys(fields).map((category) => (
                <div key={category} className="mb-3">
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography
                      variant="h6"
                      gutterBottom
                      style={{ cursor: "pointer" }}
                      onClick={() => toggleCategory(category)}
                    >
                      {category}
                    </Typography>
                    {categoryStatus[category] ? (
                      <ExpandLess onClick={() => toggleCategory(category)} />
                    ) : (
                      <ExpandMore onClick={() => toggleCategory(category)} />
                    )}
                  </div>
                  {categoryStatus[category] &&
                    fields[category].map((name) => (
                      <DraggableField key={name} name={name} />
                    ))}
                </div>
              ))}
            </div>
            <div className="col-md-9">
              <Typography variant="h5" align="center" gutterBottom>
                Form
              </Typography>
              <DropContainer onDrop={handleDrop}>
                {inputs.map((input, idx) => (
                  <DraggableInputField
                    key={input.name}
                    index={idx}
                    input={input}
                    moveInput={moveInput}
                    toggleMandatory={toggleMandatory}
                    handleDelete={handleDelete}
                  />
                ))}
              </DropContainer>
              <button
                className="btn btn-primary mt-3 float-right"
                onClick={handleSave}
              >
                Save
              </button>
            </div>
            <div className="col-md-12">
              {/* <pre>{JSON.stringify(inputs, null, 2)}</pre> */}
            </div>
          </div>
        </div>
      </DndProvider>
    </DashboardLayout>
  );
}

export default StepField;
