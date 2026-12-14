import React, { useState, useCallback, useMemo, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Button,
  Paper,
  InputBase,
  Checkbox,
  FormControlLabel,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Chip,
  Badge,
  Grid,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import CustomNavbar from "examples/Navbars/CustomNavbar";
import MDBox from "components/MDBox";
import { toast } from "react-toastify";

const BASE_URL = process.env.REACT_APP_BASE_URL;
const token = sessionStorage.getItem("token");

const programLevels = [
  "All",
  "Undergraduate (BS Programs)",
  "Graduate (MS, M-Phil Programs)",
  "Doctorate (PhD Programs)",
  "5th Semester"
];

const AssignPrograms = () => {
  const navigate = useNavigate();
  const { campaignId } = useParams();
  
  // States from AssignDegreesModal
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedDepartments, setSelectedDepartments] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [filteredDepartments, setFilteredDepartments] = useState([]);
  const [programLevel, setProgramLevel] = useState("All");
  const [selectedProgramsExpanded, setSelectedProgramsExpanded] = useState(false);
  const [departments, setDepartments] = useState([]);
  const [selectedDegrees, setSelectedDegrees] = useState([]);
  const [degrees, setDegrees] = useState([]);
  const [cachedDegrees, setCachedDegrees] = useState(null);

  // New state for campus and faculty filters
  const [campuses, setCampuses] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [selectedCampus, setSelectedCampus] = useState("All");
  const [selectedFaculty, setSelectedFaculty] = useState("All");
  const [isLoadingFaculties, setIsLoadingFaculties] = useState(false);

  // Search debounce refs
  const searchDebounceTimer = React.useRef(null);
  const prevSearchRef = React.useRef("");
  const prevProgramLevelRef = React.useRef("All");
  const prevCampusRef = React.useRef("All");
  const prevFacultyRef = React.useRef("All");

  // Fetch initial data
  useEffect(() => {
    fetchCampuses();
    fetchDepartments();
    if (campaignId) {
      getSelectedDegrees();
    }
  }, [campaignId]);

  // Monitor selectedDegrees changes
  useEffect(() => {
    console.log("selectedDegrees count:", selectedDegrees.length);
  }, [selectedDegrees]);

  const fetchCampuses = async () => {
    try {
      const response = await fetch(`${BASE_URL}/campus/get_campuses`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      if (data.campuses && data.campuses.length > 0) {
        setCampuses(data.campuses);
      }
    } catch (error) {
      console.error("Error fetching campuses:", error);
      toast.error("Failed to fetch campuses");
    }
  };

  const fetchFaculties = async (campusId) => {
    if (campusId === "All") return;

    setIsLoadingFaculties(true);
    try {
      const response = await fetch(
        `${BASE_URL}/faculty/get_faculties_by_campus/${campusId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();
      if (data.faculties && data.faculties.length > 0) {
        setFaculties(data.faculties);
      } else {
        setFaculties([]);
      }
    } catch (error) {
      console.error("Error fetching faculties:", error);
      toast.error("Failed to fetch faculties");
    } finally {
      setIsLoadingFaculties(false);
    }
  };

  const fetchDepartments = async () => {
    try {
      const response = await fetch(
        `${BASE_URL}/department/get_departments_with_programs?unrestricted=true`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = await response.json();
      setDepartments(data.departments);
      setFilteredDepartments(data.departments);
    } catch (error) {
      console.error("Error fetching departments:", error);
      toast.error("Failed to fetch departments");
    }
  };

  const getSelectedDegrees = async () => {
    try {
      const response = await fetch(
        `${BASE_URL}/campaign/get_degrees_in_campaign/${campaignId}`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = await response.json();
      const selectedDegrees = data.degrees.map((degree) => ({
        degree_id: degree.degree_id,
        test_required: degree.test_required,
        seats: degree.seats,
      }));
      setSelectedDegrees(selectedDegrees);
      setCachedDegrees(data.degrees);
    } catch (error) {
      console.error("Error fetching selected degrees:", error);
      toast.error("Failed to fetch selected degrees");
    }
  };

  // Save assigned programs
  const handleSaveAssignments = async () => {
    try {
      const data = {
        campaign_id: campaignId,
        degrees: selectedDegrees.map((degree) => ({
          degree_id: degree.degree_id,
          test_required: degree.test_required,
          seats: degree.seats,
        })),
      };

      const response = await fetch(`${BASE_URL}/campaign/assgin_degrees_to_campaign`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to save assignments");
      }

      toast.success("Programs assigned successfully");
      navigate("/campaign");
    } catch (error) {
      console.error("Error saving assignments:", error);
      toast.error("Failed to save program assignments");
    }
  };

  // Filter functions
  const filterDepartments = useCallback(
    (level, search, campus, faculty) => {
      const searchTerm = search.toLowerCase().trim();

      // Apply all filters
      const filtered = departments.map((dept) => {
        const deptCopy = { ...dept };
        let matchingPrograms = [...dept.programs];

        // Filter by program level
        if (level !== "All") {
          matchingPrograms = matchingPrograms.filter(
            (program) => program.program_level === level
          );
        }

        // Filter by campus
        if (campus !== "All") {
          matchingPrograms = matchingPrograms.filter(
            (program) => program.campus_id === parseInt(campus)
          );
        }

        // Filter by faculty
        if (faculty !== "All") {
          matchingPrograms = matchingPrograms.filter(
            (program) => program.faculty_id === parseInt(faculty)
          );
        }

        // If no programs match the filters, return null
        if (matchingPrograms.length === 0) {
          return null;
        }

        // Return department with filtered programs
        return {
          ...deptCopy,
          programs: matchingPrograms,
        };
      }).filter(Boolean);

      // Apply search filter if needed
      if (!searchTerm) {
        setFilteredDepartments(filtered);
      } else {
        const searchFiltered = filtered
          .map((dept) => {
            const isDepartmentMatch = dept.name
              .toLowerCase()
              .includes(searchTerm);

            const matchingPrograms = dept.programs.filter((program) =>
              program.name.toLowerCase().includes(searchTerm)
            );

            if (isDepartmentMatch || matchingPrograms.length > 0) {
              return {
                ...dept,
                programs: isDepartmentMatch ? dept.programs : matchingPrograms,
                matchesDepartment: isDepartmentMatch,
              };
            }
            return null;
          })
          .filter(Boolean);

        setFilteredDepartments(searchFiltered);
      }
    },
    [departments]
  );

  // Event handlers
  const handleSearchChange = useCallback(
    (e) => {
      const newSearchTerm = e.target.value;
      setSearchKeyword(newSearchTerm);

      if (searchDebounceTimer.current) {
        clearTimeout(searchDebounceTimer.current);
      }

      searchDebounceTimer.current = setTimeout(() => {
        if (newSearchTerm !== prevSearchRef.current) {
          filterDepartments(
            programLevel,
            newSearchTerm,
            selectedCampus,
            selectedFaculty
          );
          prevSearchRef.current = newSearchTerm;
        }
      }, 300);
    },
    [programLevel, selectedCampus, selectedFaculty, filterDepartments]
  );

  const handleProgramLevelChange = useCallback(
    (e) => {
      const newLevel = e.target.value;
      setProgramLevel(newLevel);

      if (newLevel !== prevProgramLevelRef.current) {
        filterDepartments(
          newLevel,
          searchKeyword,
          selectedCampus,
          selectedFaculty
        );
        prevProgramLevelRef.current = newLevel;
      }
    },
    [searchKeyword, selectedCampus, selectedFaculty, filterDepartments]
  );

  const handleCampusChange = useCallback(
    (e) => {
      const newCampus = e.target.value;
      setSelectedCampus(newCampus);
      setSelectedFaculty("All");

      if (newCampus !== prevCampusRef.current) {
        filterDepartments(programLevel, searchKeyword, newCampus, "All");
        prevCampusRef.current = newCampus;
        prevFacultyRef.current = "All";
        
        // Fetch faculties for selected campus
        if (newCampus !== "All") {
          fetchFaculties(newCampus);
        } else {
          setFaculties([]);
        }
      }
    },
    [programLevel, searchKeyword, filterDepartments]
  );

  const handleFacultyChange = useCallback(
    (e) => {
      const newFaculty = e.target.value;
      setSelectedFaculty(newFaculty);

      if (newFaculty !== prevFacultyRef.current) {
        filterDepartments(
          programLevel,
          searchKeyword,
          selectedCampus,
          newFaculty
        );
        prevFacultyRef.current = newFaculty;
      }
    },
    [programLevel, searchKeyword, selectedCampus, filterDepartments]
  );

  const handleSelectAll = useCallback(
    (e) => {
      const { checked } = e.target;

      if (checked) {
        const filteredDepartmentIds = filteredDepartments.map((dept) => dept.id);
        const filteredPrograms = filteredDepartments.flatMap((dept) =>
          dept.programs.map((program) => ({
            degree_id: program.id,
            test_required: 1,
            seats: 0,
          }))
        );

        setSelectedDepartments(filteredDepartmentIds);
        setSelectedDegrees(filteredPrograms);
        setSelectAll(true);
      } else {
        setSelectedDepartments([]);
        setSelectedDegrees([]);
        setSelectAll(false);
      }
    },
    [filteredDepartments]
  );

  const handleDepartmentToggle = useCallback(
    (department) => {
      const isDepartmentSelected = selectedDepartments.includes(department.id);

      if (isDepartmentSelected) {
        // Deselect entire department
        setSelectedDepartments((prev) => prev.filter((deptId) => deptId !== department.id));
        setSelectedDegrees((prevDegrees) =>
          prevDegrees.filter(
            (deg) =>
              !department.programs.some((prog) => prog.id === deg.degree_id)
          )
        );
      } else {
        // Select entire department
        setSelectedDepartments((prev) => [...prev, department.id]);
        setSelectedDegrees((prevDegrees) => {
          const existingDegreeIds = new Set(
            prevDegrees.map((d) => d.degree_id)
          );
          const newPrograms = department.programs
            .filter((prog) => !existingDegreeIds.has(prog.id))
            .map((program) => ({
              degree_id: program.id,
              test_required: 1,
              seats: 0,
            }));
          return [...prevDegrees, ...newPrograms];
        });
      }
    },
    [selectedDepartments]
  );

  const handleProgramToggle = useCallback(
    (program, department) => {
      const isProgramSelected = selectedDegrees.some(
        (deg) => deg.degree_id === program.id
      );

      if (isProgramSelected) {
        // Remove the program from selected degrees
        const newDegrees = selectedDegrees.filter(
          (deg) => deg.degree_id !== program.id
        );
        setSelectedDegrees(newDegrees);

        // Check if department still has other selected programs
        const hasOtherProgramsSelected = department.programs.some(
          (prog) =>
            prog.id !== program.id &&
            newDegrees.some((deg) => deg.degree_id === prog.id)
        );

        if (!hasOtherProgramsSelected) {
          setSelectedDepartments((prev) =>
            prev.filter((id) => id !== department.id)
          );
        }
      } else {
        // Add the program to selected degrees
        const newDegree = {
          degree_id: program.id,
          test_required: 1,
          seats: 0,
        };

        setSelectedDegrees((prev) => [...prev, newDegree]);

        // Add department if not already selected
        if (!selectedDepartments.includes(department.id)) {
          setSelectedDepartments((prev) => [...prev, department.id]);
        }
      }
    },
    [selectedDegrees, selectedDepartments]
  );

  const handleRemoveProgram = useCallback(
    (degreeId) => {
      setSelectedDegrees((prevDegrees) => {
        const newDegrees = prevDegrees.filter(
          (deg) => deg.degree_id !== degreeId
        );

        // Also update selected departments if needed
        const departmentToUpdate = departments.find((dept) =>
          dept.programs.some((prog) => prog.id === degreeId)
        );

        if (departmentToUpdate) {
          const hasOtherProgramsSelected = departmentToUpdate.programs.some(
            (prog) =>
              prog.id !== degreeId &&
              newDegrees.some((deg) => deg.degree_id === prog.id)
          );

          if (!hasOtherProgramsSelected) {
            setSelectedDepartments((prev) =>
              prev.filter((id) => id !== departmentToUpdate.id)
            );
          }
        }

        return newDegrees;
      });
    },
    [departments]
  );

  // Utility functions
  const getProgramDetails = useCallback(
    (degreeId) => {
      for (const department of departments) {
        const program = department.programs.find((prog) => prog.id === degreeId);
        if (program) {
          return {
            program,
            department,
          };
        }
      }
      return {
        program: { name: "Unknown Program" },
        department: { name: "Unknown Department" },
      };
    },
    [departments]
  );

  const getCampusName = useCallback(
    (campusId) => {
      const campus = campuses.find((c) => c.id === campusId);
      return campus ? campus.name : "Unknown Campus";
    },
    [campuses]
  );

  const getFacultyName = useCallback(
    (facultyId) => {
      const faculty = faculties.find((f) => f.id === facultyId);
      return faculty ? faculty.name : "Unknown Faculty";
    },
    [faculties]
  );

  // Memoized values
  const selectedProgramsByDepartment = useMemo(() => {
    const groupedPrograms = {};

    selectedDegrees.forEach((deg) => {
      const { program, department } = getProgramDetails(deg.degree_id);

      if (!groupedPrograms[department.id]) {
        groupedPrograms[department.id] = {
          departmentName: department.name,
          programs: [],
        };
      }

      groupedPrograms[department.id].programs.push({
        id: program.id,
        name: program.name,
        program_level: program.program_level,
        campus_id: program.campus_id,
        faculty_id: program.faculty_id,
      });
    });

    return Object.values(groupedPrograms);
  }, [selectedDegrees, getProgramDetails]);

  const renderSelectedPrograms = useMemo(() => {
    if (selectedDegrees.length === 0) {
      return (
        <Typography variant="body1" sx={{ padding: 2 }}>
          No programs selected
        </Typography>
      );
    }

    return (
      <div className="selected-programs-container">
        {selectedProgramsByDepartment.map((deptGroup) => (
          <div
            key={`selected-dept-${deptGroup.departmentName}`}
            className="department-group mb-3"
          >
            <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1 }}>
              {deptGroup.departmentName}
            </Typography>
            <div className="programs-chip-container">
              {deptGroup.programs.map((prog) => {
                const campusName = prog.campus_id
                  ? getCampusName(prog.campus_id)
                  : "";
                const facultyName = prog.faculty_id
                  ? getFacultyName(prog.faculty_id)
                  : "";

                const chipLabel = (
                  <span>
                    {prog.name}
                    <span
                      style={{
                        fontSize: "0.8em",
                        marginLeft: "4px",
                        opacity: 0.7,
                      }}
                    >
                      ({prog.program_level?.split(" ")[0]})
                    </span>
                  </span>
                );

                return (
                  <Chip
                    key={`selected-prog-${prog.id}`}
                    label={chipLabel}
                    onDelete={() => handleRemoveProgram(prog.id)}
                    sx={{ margin: "4px", maxWidth: "100%" }}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>
    );
  }, [
    selectedProgramsByDepartment,
    selectedDegrees.length,
    handleRemoveProgram,
    getCampusName,
    getFacultyName,
  ]);

  const renderDepartmentsAndPrograms = useMemo(() => {
    if (filteredDepartments.length === 0) {
      return (
        <TableRow>
          <TableCell colSpan={1} align="center">
            No matching departments or programs found
          </TableCell>
        </TableRow>
      );
    }

    return filteredDepartments.map((department) => (
      <React.Fragment key={`dept-${department.id}`}>
        <TableRow
          sx={{ backgroundColor: department.matchesDepartment ? "#f5f5f5" : "inherit" }}
        >
          <TableCell>
            <FormControlLabel
              control={
                <Checkbox
                  checked={selectedDepartments.includes(department.id)}
                  onChange={() => handleDepartmentToggle(department)}
                  id={`department-checkbox-${department.id}`}
                  className="me-2"
                />
              }
              label={<strong>{department.name}</strong>}
            />
          </TableCell>
        </TableRow>

        {department.programs.map((program) => {
          const campusName = program.campus_id
            ? getCampusName(program.campus_id)
            : "";
          const facultyName = program.faculty_id
            ? getFacultyName(program.faculty_id)
            : "";

          return (
            <TableRow key={`program-${program.id}`} className="bg-light">
              <TableCell sx={{ paddingLeft: 5 }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={selectedDegrees.some(
                        (deg) => deg.degree_id === program.id
                      )}
                      onChange={() => handleProgramToggle(program, department)}
                      id={`program-checkbox-${program.id}`}
                      className="me-2"
                    />
                  }
                  label={
                    <span>
                      {program.name}
                      <span
                        className="text-muted ms-2"
                        style={{ fontSize: "0.85em" }}
                      >
                        ({program.program_level})
                      </span>
                    </span>
                  }
                />
              </TableCell>
            </TableRow>
          );
        })}
      </React.Fragment>
    ));
  }, [
    filteredDepartments,
    selectedDepartments,
    selectedDegrees,
    handleDepartmentToggle,
    handleProgramToggle,
    getCampusName,
    getFacultyName,
  ]);

  return (
    <DashboardLayout>
      <CustomNavbar managementText="Assign Programs" />
      <MDBox pt={6} pb={3}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Button
              variant="contained"
              color="primary"
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate("/campaign")}
              sx={{ mb: 3 }}
              style={{color: "white"}}

            >
              Back to Campaigns
            </Button>
            <Grid container justifyContent="flex-end" sx={{ mt: 3 }}>
              <Button
                variant="contained"
                color="primary"
                onClick={handleSaveAssignments}
                disabled={selectedDegrees.length === 0}
                sx={{ mb: 3 }}
                style={{ color: "white" }}
              >
                Save Assignments
              </Button>
            </Grid>

            {/* Selected Programs Accordion */}
            <Accordion
              expanded={selectedProgramsExpanded}
              onChange={() => setSelectedProgramsExpanded(!selectedProgramsExpanded)}
              sx={{ mb: 3 }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="selected-programs-content"
                id="selected-programs-header"
                sx={{ backgroundColor: "#f5f5f5" }}
              >
                <Badge badgeContent={selectedDegrees.length} color="primary" sx={{ mr: 2 }}>
                  <ShoppingCartIcon color="action" />
                </Badge>
                <Typography variant="h6">
                  Selected Programs ({selectedDegrees.length})
                </Typography>
              </AccordionSummary>
              <AccordionDetails
                sx={{
                  maxHeight: "200px",
                  overflowY: "auto",
                  padding: 2,
                }}
              >
                {renderSelectedPrograms}
              </AccordionDetails>
            </Accordion>

            <Grid container spacing={2} sx={{ mb: 3 }}>
              {/* Search input */}
              <Grid item xs={12} md={6}>
                <Paper className="search-paper-assign">
                  <InputBase
                    sx={{ ml: 1, flex: 1 }}
                    placeholder="Search departments and programs..."
                    inputProps={{ "aria-label": "search departments and programs" }}
                    value={searchKeyword}
                    onChange={handleSearchChange}
                  />
                  <SearchIcon className="search-icon" />
                </Paper>
              </Grid>

              {/* Campus filter */}
              {/* <Grid item xs={12} md={3}>
                <FormControl fullWidth>
                  <InputLabel id="campus-select-label">
                    <b>Campus</b>
                  </InputLabel>
                  <Select
                    labelId="campus-select-label"
                    id="campus-select"
                    value={selectedCampus}
                    label="Campus"
                    onChange={handleCampusChange}
                    style={{ height: "40px" }}
                  >
                    <MenuItem value="All">All Campuses</MenuItem>
                    {campuses.map((campus) => (
                      <MenuItem
                        key={`campus-${campus.id}`}
                        value={campus.id.toString()}
                      >
                        {campus.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid> */}

              {/* Faculty filter */}
              <Grid item xs={12} md={3}>
                <FormControl
                  fullWidth
                  disabled={selectedCampus === "All" || isLoadingFaculties}
                >
                  <InputLabel id="faculty-select-label">
                    <b>Faculty</b>
                  </InputLabel>
                  <Select
                    labelId="faculty-select-label"
                    id="faculty-select"
                    value={selectedFaculty}
                    label="Faculty"
                    onChange={handleFacultyChange}
                    style={{ height: "40px" }}
                  >
                    <MenuItem value="All">All Faculties</MenuItem>
                    {faculties.map((faculty) => (
                      <MenuItem
                        key={`faculty-${faculty.id}`}
                        value={faculty.id.toString()}
                      >
                        {faculty.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>

            <Grid container spacing={2} sx={{ mb: 3 }}>
              {/* Program level filter */}
              <Grid item xs={12} md={9}>
                <FormControl fullWidth>
                  <InputLabel id="program-level-label">Program Level</InputLabel>
                  <Select
                    labelId="program-level-label"
                    id="program-level-select"
                    value={programLevel}
                    label="Program Level"
                    onChange={handleProgramLevelChange}
                    style={{ height: "40px" }}
                  >
                    {programLevels.map((level) => (
                      <MenuItem key={level} value={level}>
                        {level}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* Select all checkbox */}
              <Grid item xs={12} md={3}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={selectAll}
                      onChange={handleSelectAll}
                      id="selectAllCheckbox"
                    />
                  }
                  label="Select All"
                  sx={{ mt: 1 }}
                />
              </Grid>
            </Grid>

            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Department/Program</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>{renderDepartmentsAndPrograms}</TableBody>
            </Table>

            <Grid container justifyContent="flex-end" sx={{ mt: 3 }}>
              {/* <Button
                variant="contained"
                color="primary"
                onClick={handleSaveAssignments}
                disabled={selectedDegrees.length === 0}
                style={{ color: "white" }}
              >
                Save Assignments
              </Button> */}
            </Grid>
          </Grid>
        </Grid>
      </MDBox>
    </DashboardLayout>
  );
};

export default AssignPrograms;