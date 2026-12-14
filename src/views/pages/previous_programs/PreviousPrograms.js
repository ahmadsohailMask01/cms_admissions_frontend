import React, { useState, useEffect, useMemo, useCallback } from "react";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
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
import "react-toastify/dist/ReactToastify.css";
import "../campus/Campus.css";

const BASE_URL = process.env.REACT_APP_BASE_URL;

const getAuthHeaders = () => {
  const token = sessionStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};

const PreviousPrograms = () => {
  const [activeTab, setActiveTab] = useState(0);

  // Data state
  const [programs, setPrograms] = useState([]);
  const [levels, setLevels] = useState([]);
  const [loading, setLoading] = useState(false);

  // Filters
  const [programSearch, setProgramSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState("all");
  const [levelSearch, setLevelSearch] = useState("");

  // Program modal state
  const [showProgramModal, setShowProgramModal] = useState(false);
  const [isEditingProgram, setIsEditingProgram] = useState(false);
  const [currentProgramId, setCurrentProgramId] = useState(null);
  const [programName, setProgramName] = useState("");
  const [programLevelId, setProgramLevelId] = useState("");
  const [programFormErrors, setProgramFormErrors] = useState({});
  const [showDeleteProgramModal, setShowDeleteProgramModal] = useState(false);
  const [programToDelete, setProgramToDelete] = useState(null);

  // Level modal state
  const [showLevelModal, setShowLevelModal] = useState(false);
  const [isEditingLevel, setIsEditingLevel] = useState(false);
  const [currentLevelId, setCurrentLevelId] = useState(null);
  const [levelName, setLevelName] = useState("");
  const [levelCode, setLevelCode] = useState("");
  const [levelHeading, setLevelHeading] = useState("");
  const [levelSortOrder, setLevelSortOrder] = useState("");
  const [levelFormErrors, setLevelFormErrors] = useState({});
  const [showDeleteLevelModal, setShowDeleteLevelModal] = useState(false);
  const [levelToDelete, setLevelToDelete] = useState(null);

  const [submitting, setSubmitting] = useState(false);

  const fetchAllData = useCallback(async () => {
    setLoading(true);
    try {
      const [programsRes, levelsRes] = await Promise.all([
        fetch(`${BASE_URL}/submit_application/get_previous_programs`, {
          method: "GET",
          headers: getAuthHeaders(),
        }),
        fetch(`${BASE_URL}/submit_application/get_previous_program_levels`, {
          method: "GET",
          headers: getAuthHeaders(),
        }),
      ]);

      const programsData = await programsRes.json();
      const levelsData = await levelsRes.json();

      if (programsData.previous_programs) {
        setPrograms(programsData.previous_programs);
      }
      if (levelsData.previous_program_levels) {
        setLevels(levelsData.previous_program_levels);
      } else if (programsData.previous_program_levels) {
        setLevels(programsData.previous_program_levels);
      }
    } catch (error) {
      console.error("Failed to fetch previous programs/levels:", error);
      toast.error("Failed to load previous programs and levels.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  // ---------------- Program CRUD ----------------
  const resetProgramModal = () => {
    setIsEditingProgram(false);
    setCurrentProgramId(null);
    setProgramName("");
    setProgramLevelId("");
    setProgramFormErrors({});
  };

  const openAddProgramModal = () => {
    resetProgramModal();
    if (levelFilter !== "all") {
      const matched = levels.find((l) => l.code === levelFilter);
      if (matched) setProgramLevelId(String(matched.id));
    }
    setShowProgramModal(true);
  };

  const openEditProgramModal = (program) => {
    setIsEditingProgram(true);
    setCurrentProgramId(program.id);
    setProgramName(program.name || "");
    const matchedLevel =
      levels.find((l) => l.id === program.program_level_id) ||
      levels.find((l) => l.code === program.type);
    setProgramLevelId(matchedLevel ? String(matchedLevel.id) : "");
    setProgramFormErrors({});
    setShowProgramModal(true);
  };

  const validateProgramForm = () => {
    const errors = {};
    if (!programName.trim()) {
      errors.name = "Program / discipline name is required.";
    }
    if (!programLevelId) {
      errors.program_level_id = "Program level is required.";
    }
    setProgramFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveProgram = async () => {
    if (!validateProgramForm()) return;
    setSubmitting(true);
    try {
      const endpoint = isEditingProgram
        ? `${BASE_URL}/submit_application/update_previous_program`
        : `${BASE_URL}/submit_application/add_previous_program`;
      const method = isEditingProgram ? "PUT" : "POST";
      const payload = {
        ...(isEditingProgram ? { id: currentProgramId } : {}),
        name: programName.trim(),
        program_level_id: Number(programLevelId),
      };

      const response = await fetch(endpoint, {
        method,
        headers: getAuthHeaders(),
        body: JSON.stringify(payload),
      });
      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || "Failed to save previous program.");
        return;
      }

      toast.success(data.success || "Previous program saved successfully.");
      setShowProgramModal(false);
      resetProgramModal();
      await fetchAllData();
    } catch (error) {
      console.error("Error saving previous program:", error);
      toast.error("Failed to save previous program.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProgram = async () => {
    if (!programToDelete) return;
    setSubmitting(true);
    try {
      const response = await fetch(
        `${BASE_URL}/submit_application/delete_previous_program/${programToDelete.id}`,
        {
          method: "DELETE",
          headers: getAuthHeaders(),
        }
      );
      const data = await response.json();
      if (!response.ok) {
        toast.error(data.error || "Failed to delete previous program.");
        return;
      }

      toast.success(data.success || "Previous program deleted successfully.");
      setShowDeleteProgramModal(false);
      setProgramToDelete(null);
      await fetchAllData();
    } catch (error) {
      console.error("Error deleting previous program:", error);
      toast.error("Failed to delete previous program.");
    } finally {
      setSubmitting(false);
    }
  };

  // ---------------- Level CRUD ----------------
  const resetLevelModal = () => {
    setIsEditingLevel(false);
    setCurrentLevelId(null);
    setLevelName("");
    setLevelCode("");
    setLevelHeading("");
    setLevelSortOrder("");
    setLevelFormErrors({});
  };

  const openAddLevelModal = () => {
    resetLevelModal();
    setShowLevelModal(true);
  };

  const openEditLevelModal = (lvl) => {
    setIsEditingLevel(true);
    setCurrentLevelId(lvl.id);
    setLevelName(lvl.name || "");
    setLevelCode(lvl.code || "");
    setLevelHeading(lvl.heading || "");
    setLevelSortOrder(lvl.sort_order !== undefined && lvl.sort_order !== null ? String(lvl.sort_order) : "");
    setLevelFormErrors({});
    setShowLevelModal(true);
  };

  const validateLevelForm = () => {
    const errors = {};
    if (!levelName.trim()) {
      errors.name = "Level name is required.";
    }
    if (levelSortOrder !== "" && Number.isNaN(Number(levelSortOrder))) {
      errors.sort_order = "Sort order must be a number.";
    }
    setLevelFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveLevel = async () => {
    if (!validateLevelForm()) return;
    setSubmitting(true);
    try {
      const endpoint = isEditingLevel
        ? `${BASE_URL}/submit_application/update_previous_program_level`
        : `${BASE_URL}/submit_application/add_previous_program_level`;
      const method = isEditingLevel ? "PUT" : "POST";
      const payload = {
        ...(isEditingLevel ? { id: currentLevelId } : {}),
        name: levelName.trim(),
        code: levelCode.trim(),
        heading: levelHeading.trim(),
        ...(levelSortOrder !== "" ? { sort_order: Number(levelSortOrder) } : {}),
      };

      const response = await fetch(endpoint, {
        method,
        headers: getAuthHeaders(),
        body: JSON.stringify(payload),
      });
      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || "Failed to save program level.");
        return;
      }

      toast.success(data.success || "Program level saved successfully.");
      setShowLevelModal(false);
      resetLevelModal();
      await fetchAllData();
    } catch (error) {
      console.error("Error saving program level:", error);
      toast.error("Failed to save program level.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteLevel = async () => {
    if (!levelToDelete) return;
    setSubmitting(true);
    try {
      const response = await fetch(
        `${BASE_URL}/submit_application/delete_previous_program_level/${levelToDelete.id}`,
        {
          method: "DELETE",
          headers: getAuthHeaders(),
        }
      );
      const data = await response.json();
      if (!response.ok) {
        toast.error(data.error || "Failed to delete program level.");
        return;
      }

      toast.success(data.success || "Program level deleted successfully.");
      if (levelFilter === levelToDelete.code) {
        setLevelFilter("all");
      }
      setShowDeleteLevelModal(false);
      setLevelToDelete(null);
      await fetchAllData();
    } catch (error) {
      console.error("Error deleting program level:", error);
      toast.error("Failed to delete program level.");
    } finally {
      setSubmitting(false);
    }
  };

  // ---------------- Filtered Tables ----------------
  const filteredPrograms = useMemo(() => {
    const query = programSearch.trim().toLowerCase();
    return programs.filter((prog) => {
      if (levelFilter !== "all" && prog.type !== levelFilter) {
        return false;
      }
      if (!query) return true;
      const nameMatch = (prog.name || "").toLowerCase().includes(query);
      const levelNameMatch = (prog.program_level_name || "").toLowerCase().includes(query);
      const typeMatch = (prog.type || "").toLowerCase().includes(query);
      return nameMatch || levelNameMatch || typeMatch;
    });
  }, [programs, programSearch, levelFilter]);

  const filteredLevels = useMemo(() => {
    const query = levelSearch.trim().toLowerCase();
    if (!query) return levels;
    return levels.filter((lvl) => {
      return (
        (lvl.name || "").toLowerCase().includes(query) ||
        (lvl.code || "").toLowerCase().includes(query) ||
        (lvl.heading || "").toLowerCase().includes(query)
      );
    });
  }, [levels, levelSearch]);

  const programColumns = useMemo(
    () => [
      { Header: "Sr.No", accessor: "serial", align: "center" },
      { Header: "Discipline / Program Name", accessor: "name", align: "left" },
      { Header: "Program Level", accessor: "level_name", align: "center" },
      { Header: "Actions", accessor: "actions", align: "center" },
    ],
    []
  );

  const programRows = useMemo(
    () =>
      filteredPrograms.map((prog, index) => ({
        serial: index + 1,
        name: prog.name,
        level_name: prog.program_level_name || prog.type,
        actions: (
          <>
            <IconButton onClick={() => openEditProgramModal(prog)} title="Edit">
              <EditIcon className="icon-button-edit" />
            </IconButton>
            <IconButton
              onClick={() => {
                setProgramToDelete(prog);
                setShowDeleteProgramModal(true);
              }}
              title="Delete"
            >
              <DeleteIcon className="icon-button-delete" />
            </IconButton>
          </>
        ),
      })),
    [filteredPrograms, levels]
  );

  const levelColumns = useMemo(
    () => [
      { Header: "Sr.No", accessor: "serial", align: "center" },
      { Header: "Level Name", accessor: "name", align: "left" },
      { Header: "Code", accessor: "code", align: "center" },
      { Header: "Form Heading", accessor: "heading", align: "left" },
      { Header: "Order", accessor: "sort_order", align: "center" },
      { Header: "Programs", accessor: "program_count", align: "center" },
      { Header: "Actions", accessor: "actions", align: "center" },
    ],
    []
  );

  const levelRows = useMemo(
    () =>
      filteredLevels.map((lvl, index) => ({
        serial: index + 1,
        name: lvl.name,
        code: lvl.code,
        heading: lvl.heading || lvl.name,
        sort_order: lvl.sort_order ?? 0,
        program_count: lvl.program_count ?? 0,
        actions: (
          <>
            <IconButton onClick={() => openEditLevelModal(lvl)} title="Edit">
              <EditIcon className="icon-button-edit" />
            </IconButton>
            <IconButton
              onClick={() => {
                setLevelToDelete(lvl);
                setShowDeleteLevelModal(true);
              }}
              title="Delete"
            >
              <DeleteIcon className="icon-button-delete" />
            </IconButton>
          </>
        ),
      })),
    [filteredLevels]
  );

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <ToastContainer />
      <MDBox pb={3}>
        <Grid container spacing={6}>
          <Grid item xs={12}>
            <Card sx={{ borderRadius: "5px", border: "1px solid #dadadaee", boxShadow: "none" }}>
              <MDBox px={3} pt={2.5} pb={1}>
                <Typography variant="h5" fontWeight={600}>
                  Previous Programs &amp; Program Levels
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  Manage the previous program levels and disciplines shown in the Academic Information step of the application form.
                </Typography>
              </MDBox>

              <Box sx={{ borderBottom: 1, borderColor: "divider", px: 3 }}>
                <Tabs
                  value={activeTab}
                  onChange={(_, newValue) => setActiveTab(newValue)}
                >
                  <Tab label={`Previous Programs / Disciplines (${programs.length})`} />
                  <Tab label={`Program Levels (${levels.length})`} />
                </Tabs>
              </Box>

              {activeTab === 0 && (
                <>
                  <MDBox
                    py={2}
                    px={3}
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    flexWrap="wrap"
                    gap={2}
                  >
                    <MDBox display="flex" alignItems="center" gap={2} flexWrap="wrap">
                      <Paper component="form" className="search-paper" onSubmit={(e) => e.preventDefault()}>
                        <InputBase
                          sx={{ ml: 1, flex: 1, fontSize: "16px" }}
                          placeholder="Search discipline or level..."
                          inputProps={{ "aria-label": "search previous programs" }}
                          value={programSearch}
                          onChange={(e) => setProgramSearch(e.target.value)}
                        />
                        <SearchIcon className="search-icon" />
                      </Paper>

                      <select
                        className="form-control"
                        style={{ minWidth: "240px", height: "40px" }}
                        value={levelFilter}
                        onChange={(e) => setLevelFilter(e.target.value)}
                      >
                        <option value="all">All Program Levels</option>
                        {levels.map((lvl) => (
                          <option key={lvl.id} value={lvl.code}>
                            {lvl.name}
                          </option>
                        ))}
                      </select>
                    </MDBox>

                    <Button
                      variant="contained"
                      endIcon={<AddIcon />}
                      onClick={openAddProgramModal}
                      className="add-full-button"
                      sx={{ px: 2.5 }}
                    >
                      Add Discipline / Program
                    </Button>
                  </MDBox>

                  <MDBox pt={1} pb={2}>
                    <DataTable
                      table={{ columns: programColumns, rows: programRows }}
                      isSorted={false}
                      entriesPerPage={{ defaultValue: 10, entries: [10, 25, 50, 100] }}
                      showTotalEntries
                      noEndBorder
                    />
                  </MDBox>
                </>
              )}

              {activeTab === 1 && (
                <>
                  <MDBox
                    py={2}
                    px={3}
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    flexWrap="wrap"
                    gap={2}
                  >
                    <Paper component="form" className="search-paper" onSubmit={(e) => e.preventDefault()}>
                      <InputBase
                        sx={{ ml: 1, flex: 1, fontSize: "16px" }}
                        placeholder="Search program level..."
                        inputProps={{ "aria-label": "search program levels" }}
                        value={levelSearch}
                        onChange={(e) => setLevelSearch(e.target.value)}
                      />
                      <SearchIcon className="search-icon" />
                    </Paper>

                    <Button
                      variant="contained"
                      endIcon={<AddIcon />}
                      onClick={openAddLevelModal}
                      className="add-full-button"
                      sx={{ px: 2.5 }}
                    >
                      Add Program Level
                    </Button>
                  </MDBox>

                  <MDBox pt={1} pb={2}>
                    <DataTable
                      table={{ columns: levelColumns, rows: levelRows }}
                      isSorted={false}
                      entriesPerPage={{ defaultValue: 10, entries: [10, 25, 50] }}
                      showTotalEntries
                      noEndBorder
                    />
                  </MDBox>
                </>
              )}

              {loading && (
                <MDBox px={3} pb={2}>
                  <Typography variant="caption" color="text.secondary">
                    Refreshing data...
                  </Typography>
                </MDBox>
              )}
            </Card>
          </Grid>
        </Grid>
      </MDBox>

      {/* Add / Edit Previous Program Dialog */}
      <Dialog
        open={showProgramModal}
        onClose={() => setShowProgramModal(false)}
        PaperProps={{ className: "dialog-paper" }}
      >
        <DialogTitle className="dialog-title">
          {isEditingProgram ? "Edit Discipline / Program" : "Add Discipline / Program"}
        </DialogTitle>
        <DialogContent className="dialog-content">
          <div className="form-outline mt-3" style={{ marginLeft: 0 }}>
            <label>
              Program Level <span className="text-danger">*</span>
            </label>
            <select
              className="form-control form-control-lg"
              value={programLevelId}
              onChange={(e) => {
                setProgramLevelId(e.target.value);
                if (programFormErrors.program_level_id) {
                  setProgramFormErrors((prev) => ({ ...prev, program_level_id: "" }));
                }
              }}
            >
              <option value="">Select Program Level</option>
              {levels.map((lvl) => (
                <option key={lvl.id} value={lvl.id}>
                  {lvl.name}
                </option>
              ))}
            </select>
            {programFormErrors.program_level_id && (
              <div className="error-message">{programFormErrors.program_level_id}</div>
            )}
          </div>

          <div className="form-outline mt-3" style={{ marginLeft: 0 }}>
            <label>
              Discipline / Program Name <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="e.g., BS Artificial Intelligence"
              value={programName}
              onChange={(e) => {
                setProgramName(e.target.value);
                if (programFormErrors.name) {
                  setProgramFormErrors((prev) => ({ ...prev, name: "" }));
                }
              }}
            />
            {programFormErrors.name && (
              <div className="error-message">{programFormErrors.name}</div>
            )}
          </div>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setShowProgramModal(false)}
            className="dialog-actions-button negative"
            disabled={submitting}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSaveProgram}
            className="dialog-actions-button positive"
            disabled={submitting}
          >
            {isEditingProgram ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Previous Program Dialog */}
      <Dialog
        open={showDeleteProgramModal}
        onClose={() => setShowDeleteProgramModal(false)}
        PaperProps={{
          sx: {
            width: "450px",
            borderRadius: "20px",
            overflow: "hidden",
          },
        }}
      >
        <DialogTitle className="dialog-delete">Delete Previous Program</DialogTitle>
        <DialogContent className="content-delete">
          Are you sure you want to remove{" "}
          <strong>{programToDelete?.name}</strong>?
        </DialogContent>
        <DialogActions>
          <Button
            className="dialog-actions-button negative"
            onClick={() => setShowDeleteProgramModal(false)}
            disabled={submitting}
          >
            Cancel
          </Button>
          <Button
            className="dialog-actions-button positive"
            onClick={handleDeleteProgram}
            disabled={submitting}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Add / Edit Program Level Dialog */}
      <Dialog
        open={showLevelModal}
        onClose={() => setShowLevelModal(false)}
        PaperProps={{ className: "dialog-paper" }}
      >
        <DialogTitle className="dialog-title">
          {isEditingLevel ? "Edit Program Level" : "Add Program Level"}
        </DialogTitle>
        <DialogContent className="dialog-content">
          <div className="form-outline mt-3" style={{ marginLeft: 0 }}>
            <label>
              Level Name (Dropdown Label) <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="e.g., Diploma / DAE"
              value={levelName}
              onChange={(e) => {
                setLevelName(e.target.value);
                if (levelFormErrors.name) {
                  setLevelFormErrors((prev) => ({ ...prev, name: "" }));
                }
              }}
            />
            {levelFormErrors.name && (
              <div className="error-message">{levelFormErrors.name}</div>
            )}
          </div>

          <div className="form-outline mt-3" style={{ marginLeft: 0 }}>
            <label>Form Section Heading (Optional)</label>
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="Defaults to Level Name if left blank"
              value={levelHeading}
              onChange={(e) => setLevelHeading(e.target.value)}
            />
          </div>

          <div className="form-outline mt-3" style={{ marginLeft: 0 }}>
            <label>Level Code (Optional)</label>
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="Auto-generated if left blank (e.g., diploma_dae)"
              value={levelCode}
              onChange={(e) => setLevelCode(e.target.value)}
            />
          </div>

          <div className="form-outline mt-3" style={{ marginLeft: 0 }}>
            <label>Display Order (Optional)</label>
            <input
              type="number"
              className="form-control form-control-lg"
              placeholder="e.g., 8"
              value={levelSortOrder}
              onChange={(e) => {
                setLevelSortOrder(e.target.value);
                if (levelFormErrors.sort_order) {
                  setLevelFormErrors((prev) => ({ ...prev, sort_order: "" }));
                }
              }}
            />
            {levelFormErrors.sort_order && (
              <div className="error-message">{levelFormErrors.sort_order}</div>
            )}
          </div>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setShowLevelModal(false)}
            className="dialog-actions-button negative"
            disabled={submitting}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSaveLevel}
            className="dialog-actions-button positive"
            disabled={submitting}
          >
            {isEditingLevel ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Program Level Dialog */}
      <Dialog
        open={showDeleteLevelModal}
        onClose={() => setShowDeleteLevelModal(false)}
        PaperProps={{
          sx: {
            width: "480px",
            borderRadius: "20px",
            overflow: "hidden",
          },
        }}
      >
        <DialogTitle className="dialog-delete">Delete Program Level</DialogTitle>
        <DialogContent className="content-delete">
          Are you sure you want to remove{" "}
          <strong>{levelToDelete?.name}</strong>?
          {levelToDelete?.program_count > 0 && (
            <div className="text-danger mt-2">
              This will also remove {levelToDelete.program_count} associated previous program(s) under this level.
            </div>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            className="dialog-actions-button negative"
            onClick={() => setShowDeleteLevelModal(false)}
            disabled={submitting}
          >
            Cancel
          </Button>
          <Button
            className="dialog-actions-button positive"
            onClick={handleDeleteLevel}
            disabled={submitting}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </DashboardLayout>
  );
};

export default PreviousPrograms;
