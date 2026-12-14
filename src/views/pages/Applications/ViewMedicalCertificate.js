import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import MDBox from "components/MDBox";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import { ToastContainer, toast } from "react-toastify";
import CircularProgress from "@mui/material/CircularProgress";
import SearchIcon from "@mui/icons-material/Search";
import "react-toastify/dist/ReactToastify.css";
import "../campus/Campus.css";

const BASE_URL = process.env.REACT_APP_BASE_URL;
const token = sessionStorage.getItem("token");

const ViewMedicalCertificate = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const mode = searchParams.get("mode"); // add, edit, view
  const id = searchParams.get("id");

  const [formNo, setFormNo] = useState("");
  const [candidateDetails, setCandidateDetails] = useState(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [candidateId, setCandidateId] = useState("");

  // Form Fields
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [chest, setChest] = useState("");
  const [cns, setCns] = useState("");
  const [cvs, setCvs] = useState("");
  const [respiration, setRespiration] = useState("");
  const [git, setGit] = useState("");
  const [gat, setGat] = useState("");
  const [bp, setBp] = useState("");
  const [eyeSight, setEyeSight] = useState("");
  const [colorBlind, setColorBlind] = useState("No");
  const [satisfactory, setSatisfactory] = useState("Yes");
  const [reason, setReason] = useState("");

  const [formErrors, setFormErrors] = useState({});

  // Fetch candidate by form_no
const searchCandidate = async () => {
  if (!formNo.trim()) {
    toast.error("Enter Form No");
    return;
  }
  setSearchLoading(true);

  try {
    const res = await fetch(`${BASE_URL}/application/search_by_form_no/?form_no=${formNo}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();

    if (res.ok && data.id) {
      setCandidateDetails({
        name: data.name,
        father_name: data.father_name,
        dob: data.dob,
        form_no: formNo, // use entered form no
      });

      setCandidateId(data.id);
      toast.success("Candidate found");
    } else {
      setCandidateDetails(null);
      setCandidateId("");
      toast.error(data.message || "Candidate not found");
    }
  } catch (err) {
    console.error(err);
    toast.error("Search failed");
  } finally {
    setSearchLoading(false);
  }
};


  // Load existing data on edit/view
  useEffect(() => {
    if (mode === "edit" || mode === "view") {
      const fetchData = async () => {
        try {
          const res = await fetch(`${BASE_URL}/application/get_medical_certificates`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          const data = await res.json();
          const cert = data.medical_certificates.find((c) => c.id === parseInt(id));
          if (cert) {
            setFormNo(cert.form_no || "");
            setCandidateId(cert.candidate_id);
            setCandidateDetails({
              name: cert.candidate_name,
              father_name: cert.father_name || "N/A",
              dob: cert.dob || "N/A",
              form_no: cert.form_no
            });
            setHeight(cert.height || "");
            setWeight(cert.weight || "");
            setChest(cert.chest || "");
            setCns(cert.cns || "");
            setCvs(cert.cvs || "");
            setRespiration(cert.respiration || "");
            setGit(cert.git || "");
            setGat(cert.gat || "");
            setBp(cert.bp || "");
            setEyeSight(cert.eye_sight || "");
            setColorBlind(cert.color_blind || "No");
            setSatisfactory(cert.satisfactory || "Yes");
            setReason(cert.reason || "");
          }
        } catch (err) {
          toast.error("Failed to load data");
        }
      };
      fetchData();
    }
  }, [mode, id]);

  const validate = () => {
    const errors = {};
    if (!formNo) errors.form_no = "*Required";
    if (!candidateId) errors.candidate_id = "*Search candidate";
    if (!height) errors.height = "*Required";
    if (!weight) errors.weight = "*Required";
    if (!chest) errors.chest = "*Required";
    if (!cns) errors.cns = "*Required";
    if (!cvs) errors.cvs = "*Required";
    if (!respiration) errors.respiration = "*Required";
    if (!git) errors.git = "*Required";
    if (!gat) errors.gat = "*Required";
    if (!bp) errors.bp = "*Required";
    if (!eyeSight) errors.eye_sight = "*Required";
    if (satisfactory === "No" && !reason) errors.reason = "*Required";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const save = async () => {
    if (!validate()) return;

    const payload = {
      candidate_id: candidateId,
      height, weight, chest, cns, cvs, respiration, git, gat, bp,
      eye_sight: eyeSight, color_blind: colorBlind, satisfactory, reason
    };

    try {
      const url = mode === "add"
        ? `${BASE_URL}/application/add_medical_certificate`
        : `${BASE_URL}/application/update_medical_certificate`;

      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(mode === "edit" ? { id, ...payload } : payload),
      });

      if (!res.ok) throw new Error("Failed");
      toast.success(mode === "add" ? "Added" : "Updated");
      navigate("/Medical_Certificate");
    } catch {
      toast.error("Save failed");
    }
  };

  const isView = mode === "view";

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <ToastContainer />
      <MDBox py={3}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <h2 className="dialog-title">
              {mode === "add" ? "Add" : mode === "edit" ? "Edit" : "View"} Medical Certificate
            </h2>
          </Grid>

          {/* Form No Search */}
          <Grid item xs={12} md={6}>
            <label>Form No</label>
            <div style={{ display: "flex", gap: 8 }}>
              <input
                type="text"
                value={formNo}
                onChange={(e) => setFormNo(e.target.value)}
                className="form-control form-control-lg"
                placeholder="Enter Form No"
                disabled={isView || mode === "edit"}
                style={{ flex: 1 }}
              />
              {!isView && (
                <Button
                  variant="contained"
                  onClick={searchCandidate}
                  disabled={searchLoading || mode === "edit"}
                  className="dialog-actions-button positive"
                >
                  {searchLoading ? <CircularProgress size={20} /> : <SearchIcon />}
                </Button>
              )}
            </div>
            <div className="error-message1">{formErrors.form_no}</div>
            <div className="error-message1">{formErrors.candidate_id}</div>

           {candidateDetails && (
  <div style={{ marginTop: 12, padding: 12, background: "#f5f5f5", borderRadius: 8, fontSize: 14 }}>
    <strong>Candidate:</strong><br />
    <strong>Name:</strong> {candidateDetails.name}<br />
    <strong>Father&apos;s Name:</strong> {candidateDetails.father_name || "N/A"}<br />
    <strong>DOB:</strong> {candidateDetails.dob || "N/A"}<br />
    <strong>Form No:</strong> {candidateDetails.form_no}
  </div>
)}

          </Grid>

          {/* Form Fields */}
          {["height", "weight", "chest", "cns", "cvs", "respiration", "git", "gat", "bp", "eyeSight"].map((field, i) => {
            const fieldLabels = {
              height: "Height",
              weight: "Weight",
              chest: "Chest",
              cns: "Central Nervous System (CNS)",
              cvs: "Cardiovascular System (CVS)",
              respiration: "Respiration",
              git: "Gastrointestinal Tract (GIT)",
              gat: "Genitourinary Tract (GAT)",
              bp: "Blood Pressure (BP)",
              eyeSight: "Eye Sight",
            };
            const labelText = fieldLabels[field] || field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
            return (
              <Grid item xs={12} md={6} key={field}>
                <label>{labelText}</label>
                <input
                  type="text"
                  value={eval(field)}
                  onChange={(e) => eval(`set${field.charAt(0).toUpperCase() + field.slice(1)}(e.target.value)`)}
                  className="form-control form-control-lg"
                  disabled={isView}
                  placeholder={`Enter ${labelText}`}
                />
                <div className="error-message">{formErrors[field]}</div>
              </Grid>
            );
          })}

          <Grid item xs={12} md={6}>
            <label>Color Blind</label>
            <select
              value={colorBlind}
              onChange={(e) => setColorBlind(e.target.value)}
              className="form-control form-control-lg"
              disabled={isView}
            >
              <option value="No">No</option>
              <option value="Yes">Yes</option>
            </select>
          </Grid>

          <Grid item xs={12} md={6}>
            <label>Satisfactory</label>
            <select
              value={satisfactory}
              onChange={(e) => setSatisfactory(e.target.value)}
              className="form-control form-control-lg"
              disabled={isView}
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </Grid>

          {satisfactory === "No" && (
            <Grid item xs={12}>
              <label>Reason</label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="form-control form-control-lg"
                disabled={isView}
                placeholder="Reason for Unsatisfactory"
              />
              <div className="error-message">{formErrors.reason}</div>
            </Grid>
          )}

          <Grid item xs={12}>
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <Button
                className="dialog-actions-button negative"
                onClick={() => navigate("/Medical_Certificate")}
              >
                Back
              </Button>
              {!isView && (
                <Button className="dialog-actions-button positive" onClick={save}>
                  {mode === "add" ? "Save" : "Update"}
                </Button>
              )}
            </div>
          </Grid>
        </Grid>
      </MDBox>
    </DashboardLayout>
  );
};

export default ViewMedicalCertificate;