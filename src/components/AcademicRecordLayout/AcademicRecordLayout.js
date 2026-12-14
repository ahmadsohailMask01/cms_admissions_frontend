import React, { useState, useEffect } from "react";
import { Typography, Divider } from "@mui/material";
import { toast } from "react-toastify";

const AcademicInfoLayout = ({
  previousPrograms,
  universities,
  subjects,
  submitAcademics,
  getDegreesInCampaign,
  token,
  BASE_URL,
  application_id,
}) => {
  const academicTypeOrder = ["matric", "inter", "bsc", "bs", "ma", "mphil", "phd"];

  const [academics, setAcademics] = useState([
    {
      type: "matric",
      exam_system: "Annual",
      degree: "",
      board: "",
      other_board: "",
      year: "",
      roll_no: "",
      total_marks: "",
      obtain_marks: "",
      division: "",
      grade: "",
      percentage: "",
      result: "",
      subjects: [{ name: "", total_marks: "", obtain_marks: "" }],
    },
  ]);

  // ------------------ HANDLERS ------------------

  const handleAcademicChange = (index, field, value) => {
    const updated = [...academics];
    updated[index][field] = value;
    setAcademics(updated);
  };

  const handleFileUpload = (index, e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      const updated = [...academics];
      updated[index].result = reader.result; // Base64 string
      setAcademics(updated);
    };
    if (file) reader.readAsDataURL(file);
  };

  const handleAddAcademic = () => {
    const nextType = academicTypeOrder[academics.length] || "";
    const newRecord = {
      type: nextType,
      exam_system: "Annual",
      degree: "",
      board: "",
      other_board: "",
      year: "",
      roll_no: "",
      total_marks: "",
      obtain_marks: "",
      division: "",
      grade: "",
      percentage: "",
      result: "",
      subjects: [{ name: "", total_marks: "", obtain_marks: "" }],
    };
    setAcademics([...academics, newRecord]);
  };

  const handleRemoveAcademic = (index) => {
    const updated = [...academics];
    updated.splice(index, 1);
    setAcademics(updated);
  };

  const handleAddSubject = (academicIndex) => {
    const updated = [...academics];
    updated[academicIndex].subjects.push({
      name: "",
      total_marks: "",
      obtain_marks: "",
    });
    setAcademics(updated);
  };

  const handleRemoveSubject = (academicIndex, subjectIndex) => {
    const updated = [...academics];
    updated[academicIndex].subjects.splice(subjectIndex, 1);
    setAcademics(updated);
  };

  const handleSubjectChange = (academicIndex, subjectIndex, field, value) => {
    const updated = [...academics];
    updated[academicIndex].subjects[subjectIndex][field] = value;
    setAcademics(updated);
  };

  // ------------------ SUBMIT ------------------

  const handleSubmit = async () => {
    const data = {
      step: 2,
      application_id,
      academics,
    };
    const success = await submitAcademics(data);
    if (success) {
      toast.success("Academics submitted successfully!");
      await getDegreesInCampaign();
    }
  };

  // ------------------ JSX ------------------

  return (
    <div className="row">
      {academics.map((academic, index) => (
        <div key={index} className="col-md-12 box mt-3 mb-3 p-3">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <Typography variant="h6" className="text-primary">
              {index === 0
                ? "Matric / O Level or Equivalent Detail"
                : `Academic Record ${index + 1}`}
            </Typography>
            {index > 0 && (
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => handleRemoveAcademic(index)}
              >
                Remove
              </button>
            )}
          </div>
          <Divider className="mb-3" />

          {/* ROW 1 */}
          <div className="row">
            {/* Degree */}
            <div className="col-md-4">
              <label>Degree<span className="text-danger"> *</span></label>
              <select
                value={academic.degree}
                onChange={(e) =>
                  handleAcademicChange(index, "degree", e.target.value)
                }
                className="form-control"
              >
                <option value="">Select Degree</option>
                {previousPrograms
                  .filter((p) => p.type === academic.type)
                  .map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
              </select>
            </div>

            {/* Board / Institute */}
            <div className="col-md-4">
              <label>Board / Institute<span className="text-danger"> *</span></label>
              <select
                value={academic.board}
                onChange={(e) =>
                  handleAcademicChange(index, "board", e.target.value)
                }
                className="form-control"
              >
                <option value="">Select Board / Institute</option>
                {universities.map((u) => (
                  <option key={u.id} value={u.name}>
                    {u.name}
                  </option>
                ))}
                {!universities.some((u) => u.name === academic.board) &&
                  academic.board && (
                    <option value={academic.board}>{academic.board}</option>
                  )}
              </select>
            </div>

            {/* Year */}
            <div className="col-md-4">
              <label>Year<span className="text-danger"> *</span></label>
              <select
                className="form-control"
                value={academic.year}
                onChange={(e) =>
                  handleAcademicChange(index, "year", e.target.value)
                }
              >
                <option value="">Select Year</option>
                {Array.from(
                  { length: new Date().getFullYear() - 1980 + 1 },
                  (_, i) => new Date().getFullYear() - i
                ).map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* ROW 2 */}
          <div className="row mt-2">
            <div className="col-md-4">
              <label>Roll / Reg. No<span className="text-danger"> *</span></label>
              <input
                type="text"
                className="form-control"
                value={academic.roll_no}
                onChange={(e) =>
                  handleAcademicChange(index, "roll_no", e.target.value)
                }
                placeholder="Enter Roll / Reg. No"
              />
            </div>

            <div className="col-md-4">
              <label>Exam System<span className="text-danger"> *</span></label>
              <select
                className="form-control"
                value={academic.exam_system}
                onChange={(e) =>
                  handleAcademicChange(index, "exam_system", e.target.value)
                }
              >
                <option value="Annual">Annual</option>
                <option value="Semester">Semester</option>
              </select>
            </div>

            <div className="col-md-4">
              <label>Division<span className="text-danger"> *</span></label>
              <select
                className="form-control"
                value={academic.division}
                onChange={(e) =>
                  handleAcademicChange(index, "division", e.target.value)
                }
              >
                <option value="">Select Division</option>
                <option value="1st">1st</option>
                <option value="2nd">2nd</option>
                <option value="3rd">3rd</option>
              </select>
            </div>
          </div>

          {/* ROW 3 */}
          <div className="row mt-2">
            <div className="col-md-4">
              <label>
                {academic.exam_system === "Semester" ? "Total CGPA" : "Total Marks"}
                <span className="text-danger"> *</span>
              </label>
              <input
                type="number"
                className="form-control"
                placeholder={
                  academic.exam_system === "Semester" ? "Total CGPA" : "Total Marks"
                }
                value={academic.total_marks}
                onChange={(e) =>
                  handleAcademicChange(index, "total_marks", e.target.value)
                }
              />
            </div>

            <div className="col-md-4">
              <label>
                {academic.exam_system === "Semester"
                  ? "Obtained CGPA"
                  : "Obtained Marks"}
                <span className="text-danger"> *</span>
              </label>
              <input
                type="number"
                className="form-control"
                placeholder={
                  academic.exam_system === "Semester"
                    ? "Obtained CGPA"
                    : "Obtained Marks"
                }
                value={academic.obtain_marks}
                onChange={(e) =>
                  handleAcademicChange(index, "obtain_marks", e.target.value)
                }
              />
            </div>

            <div className="col-md-4">
              <label>Result Attachment<span className="text-danger"> *</span></label>
              <input
                type="file"
                accept=".png,.jpeg,.jpg,.pdf"
                className="form-control"
                onChange={(e) => handleFileUpload(index, e)}
              />
              {academic.result && (
                <small>
                  <a href={academic.result} target="_blank" rel="noopener noreferrer">
                    View Uploaded File
                  </a>
                </small>
              )}
            </div>
          </div>

          {/* SUBJECTS */}
          <div className="mt-3 mb-2">
            <h6 className="text-primary">Subjects</h6>
          </div>

          {academic.subjects.map((subject, sIndex) => (
            <div key={sIndex} className="row mb-2">
              <div className="col-md-4">
                <label>Subject</label>
                <select
                  className="form-control"
                  value={subject.name}
                  onChange={(e) =>
                    handleSubjectChange(index, sIndex, "name", e.target.value)
                  }
                >
                  <option value="">Select Subject</option>
                  {subjects.map((sub) => (
                    <option key={sub.id} value={sub.name}>
                      {sub.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-3">
                <label>Total Marks</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Total"
                  value={subject.total_marks}
                  onChange={(e) =>
                    handleSubjectChange(index, sIndex, "total_marks", e.target.value)
                  }
                />
              </div>
              <div className="col-md-3">
                <label>Obtained</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Obtained"
                  value={subject.obtain_marks}
                  onChange={(e) =>
                    handleSubjectChange(index, sIndex, "obtain_marks", e.target.value)
                  }
                />
              </div>
              <div className="col-md-2 d-flex align-items-end">
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => handleRemoveSubject(index, sIndex)}
                >
                  ×
                </button>
              </div>
            </div>
          ))}

          <div className="text-center mt-2">
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm"
              onClick={() => handleAddSubject(index)}
            >
              Add Subject
            </button>
          </div>
        </div>
      ))}

      <div className="col-md-12 text-center mt-3">
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={handleAddAcademic}
        >
          Add Academic Record
        </button>
      </div>

      <div className="col-md-12 text-center mt-4">
        <button type="button" className="btn btn-success" onClick={handleSubmit}>
          Submit Academics
        </button>
      </div>
    </div>
  );
};

export default AcademicInfoLayout;
