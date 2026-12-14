import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Box,
  Stepper,
  Step,
  StepLabel,
  Button,
  Typography,
  Divider,
} from "@mui/material";
import Cropper from "react-cropper";
import Select from "react-select";
import CircularProgress from "@mui/material/CircularProgress";
import "cropperjs/dist/cropper.css";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import VoucherDialog from "./VoucherDialog";
import PageLayout from "examples/LayoutContainers/PageLayout";
import useQuery from "hooks/useQuery";
import { ToastContainer, toast } from "react-toastify";
import BottomBar from "examples/Navbars/BottomBar";
import ApplicationBar from "examples/Navbars/ApplicationBar";
import { ContactlessOutlined, SelectAllTwoTone } from "@mui/icons-material";
import is from "date-fns/esm/locale/is/index.js";
import { get } from "lodash";
import { quartersToYears } from "date-fns";
import Voucher from "./Voucher";
import { de } from "date-fns/locale";
import { IconButton } from "@mui/material";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import Switch from "@mui/material/Switch";
import DeleteIcon from "@mui/icons-material/Delete";
import GetApplications from "./GetApplications";
import CreatableSelect from "react-select/creatable";
import InputMask from "react-input-mask";
import ApplicationFormPrint from "./ApplicationFormPrint";
import placeholder from "assets/images/placeholder.jpg";
import image_picker from "assets/images/image_picker.png";
import {
  pakistanProvinces,
  getDistrictsByProvince,
  getCitiesByDistrict,
} from "utils/pakistanDistrictsData";
import { calculateExactAge, formatExactAge } from "utils/ageUtils";
const steps = [
  "Personal Information",
  "Academics Information",
  "Apply Programs",
  "Test Details",
  "Payment & Undertaking",
  "Review & Submit",
];

const isMeritQuota = (quotaName) => {
  if (!quotaName) return false;
  const name = quotaName.toLowerCase().trim();
  return (
    name === "open merit" ||
    name === "merit quota" ||
    name === "merit" ||
    name === "open merit quota"
  );
};

const isSelfFinanceQuota = (quotaName) => {
  if (!quotaName) return false;
  const name = quotaName.toLowerCase().trim();
  return name.includes("self finance") || name.includes("self-finance");
};

const BZUApplicationForm = () => {
  const navigate = useNavigate();
  const BASE_URL = process.env.REACT_APP_BASE_URL;
  const token = sessionStorage.getItem("token");
  const query = useQuery();
  const application_id = query.get("a");
  var application_type = query.get("type");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [age, setAge] = useState("");
  const [exactAge, setExactAge] = useState("");
  const [needMess, setNeedMess] = useState("No");
  const [cnic, setCnic] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [applicationReferences, setApplicationReferences] = useState([]);
  const [name, setName] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [fatherOccupation, setFatherOccupation] = useState("");
  const [quotaNames, setQuotaNames] = useState(["PCSIR Employee Quota"]);
  const [applicationCampusId, setApplicationCampusId] = useState(null);
  const [applicantSignature, setApplicantSignature] = useState(null);
  const [fatherIncome, setFatherIncome] = useState("");
  const [motherName, setMotherName] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [files, setFiles] = useState([]);
  const [postalAddress, setPostalAddress] = useState("");
  const [fatherCnic, setFatherCnic] = useState("");
  const [bzuRegistration, setBzuRegistration] = useState("");
  const [gender, setGender] = useState("");
  const [nationality, setNationality] = useState("");
  const [province, setProvince] = useState("");
  const [provincesList, setProvincesList] = useState([]);
  const [domicile, setDomicile] = useState("");
  const [districtProvince, setDistrictProvince] = useState("");
  const [domicileDistrict, setDomicileDistrict] = useState("");
  const [districtCity, setDistrictCity] = useState("");
  const [citiesList, setCitiesList] = useState([]);
  const [religion, setReligion] = useState("");
  const [currentAddress, setCurrentAddress] = useState("");
  const [permanentAddress, setPermanentAddress] = useState("");
  const [telNo, setTelNo] = useState("");
  const [fatherCellNo, setFatherCellNo] = useState("");
  const [applicantCellNo, setApplicantCellNo] = useState("");
  const [placeOfStay, setPlaceOfStay] = useState("");
  const [hafizQuran, setHafizQuran] = useState(""); // Boolean default
  const [needTransport, setNeedTransport] = useState("");
  const [disability, setDisability] = useState("");
  const [documentType, setDocumentType] = useState("cnic");
  const [applicantImage, setApplicantImage] = useState("");
  const [applicantCnicFront, setApplicantCnicFront] = useState("");
  const [applicantCnicBack, setApplicantCnicBack] = useState("");
  const [fatherCnicFront, setFatherCnicFront] = useState("");
  const [fatherCnicBack, setFatherCnicBack] = useState("");
  const [emergencyContactName, setEmergencyContactName] = useState("");
  const [emergencyContactCellNo, setEmergencyContactCellNo] = useState("");
  const [emergencyContactAddress, setEmergencyContactAddress] = useState("");
  const [maxPreferences, setMaxPreferences] = useState("");
  const [includedPreferences, setIncludedPreferences] = useState("");
  const [onlinePrice, setOnlinePrice] = useState("");
  const [extraPricePerPreference, setExtraPricePerPreference] = useState("");
  const [activeStep, setActiveStep] = useState(0);
  const [formErrors, setFormErrors] = useState({});
  const [academicErrors, setAcademicErrors] = useState([]);
  const [tempImage, setTempImage] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [cropper, setCropper] = useState(null);
  const [currentField, setCurrentField] = useState("");
  const [instructors, setInstructors] = useState([]);
  const [supervisor, setSupervisor] = useState("");
  const [proposalTitle, setProposalTitle] = useState("");
  const [proposalAttachment, setProposalAttachment] = useState("");
  const [allTests, setAllTests] = useState([]);
  const [barTitle, setBarTitle] = useState("Admission Application Form");
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const [touchStartY, setTouchStartY] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRefs = {
    applicantImage: useRef(null),
    applicantCnicFront: useRef(null),
    applicantCnicBack: useRef(null),
    fatherCnicFront: useRef(null),
    fatherCnicBack: useRef(null),
  };
  const [degrees, setDegrees] = useState([]);
  const [selectedDegrees, setSelectedDegrees] = useState([]);
  const [domicileFiles, setDomicileFiles] = useState([]);
  const [cachedDegree, setCachedDegrees] = useState([]);
  const [tests, setTests] = useState([]);
  const [showAllQuotas, setShowAllQuotas] = useState({});
  const [testErrors, setTestErrors] = useState([]);
  const [phdFormErrors, setPhdFormErrors] = useState({});
  const [paymentMethod, setPaymentMethod] = useState("online");
  const [voucher_no, setVoucher_no] = useState("");
  const [form_no, setForm_no] = useState("");
  const [paymentErors, setPaymentErrors] = useState({});
  const [markOfIdentification, setMarkOfIdentification] = useState("");
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isAgreed, setIsAgreed] = useState(false);
  const [isPaid, setIsPaid] = useState(false);
  const [paidVouchers, setPaidVouchers] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [universities, setUniversities] = useState([]);
  const [previousPrograms, setPreviousPrograms] = useState([]);
  const [previousProgramLevels, setPreviousProgramLevels] = useState([]);
  const [admissionVoucher, setAdmissionVoucher] = useState({});
  const [programLoading, setProgramLoading] = useState(false);
  const [maritalStatus, setMaritalStatus] = useState("");
  const [isDisabled, setIsDisabled] = useState("no");
  const [tempSelectedQuotas, setTempSelectedQuotas] = useState({});
  const [selectedTests, setSelectedTests] = useState([]);
  const [publications, setPublications] = useState([]);
  const [publicationErrors, setPublicationErrors] = useState([]);
  const mandatorySubjects = [
    {
      id: 29,
      name: "Mathematics",
    },
    {
      id: 40,
      name: "English",
    },
    {
      id: 33,
      name: "Physics",
    },
  ];

  // Handle input changes
  const handlePublicationChange = (index, field, value) => {
    if (value.startsWith(" ")) return;
    const updatedPublications = [...publications];
    updatedPublications[index][field] = value;
    setPublications(updatedPublications);

    // Reset error for that field
    const updatedErrors = [...publicationErrors];
    if (updatedErrors[index]) {
      updatedErrors[index][field] = "";
      setPublicationErrors(updatedErrors);
    }
  };

  // Add a new blank publication
  const handleAddPublication = () => {
    const newPublication = {
      id: Date.now(),
      title: "",
      name_of_journal: "",
      year: "",
      volume: "",
      page_nos: "",
      issue: "",
      hec_recognized: false,
    };
    setPublications([...publications, newPublication]);
    setPublicationErrors([...publicationErrors, {}]);
  };
  // State variables for filters
  const [campuses, setCampuses] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [programLevels, setProgramLevels] = useState([
    { value: "All", label: "All" },
    {
      value: "Undergraduate (BS Programs)",
      label: "Undergraduate (BS Programs)",
    },
    {
      value: "Graduate (MS, M-Phil Programs)",
      label: "Graduate (MS, M-Phil Programs)",
    },
    { value: "Doctorate (PhD Programs)", label: "Doctorate (PhD Programs)" },
  ]);

  // State variables for selected filters
  const [selectedCampus, setSelectedCampus] = useState(null);
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [selectedProgramLevel, setSelectedProgramLevel] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProgramTypes, setSelectedProgramTypes] = useState({});
  // Fetch campuses on component mount
  useEffect(() => {
    fetchCampuses();
  }, []);

  // Fetch campuses on component mount
  const fetchCampuses = async () => {
    try {
      const response = await fetch(`${BASE_URL}/campus/get_campuses`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch campuses");
      }

      const data = await response.json();

      // Transform data for react-select
      const formattedCampuses = [
        { value: "All", label: "All" },
        ...data.campuses.map((campus) => ({
          value: campus.id,
          label: campus.name,
        })),
      ];
      console.log("Formatted Campuses: ", formattedCampuses);
      setCampuses(formattedCampuses);
    } catch (error) {
      console.error("Error fetching campuses:", error);
    }
  };

  // Fetch faculties based on selected campus
  const fetchFaculties = async (campusId) => {
    if (campusId === "All") {
      setFaculties([{ value: "All", label: "All" }]);
      return;
    }

    try {
      const response = await fetch(
        `${BASE_URL}/faculty/get_faculties_by_campus/${campusId}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      );

      if (!response.ok) {
        throw new Error("Failed to fetch faculties");
      }

      const data = await response.json();

      // Transform data for react-select
      const formattedFaculties = [
        { value: "All", label: "All" },
        ...data.faculties.map((faculty) => ({
          value: faculty.id,
          label: faculty.name,
        })),
      ];

      setFaculties(formattedFaculties);
      setSelectedFaculty(null);
      setDepartments([{ value: "All", label: "All" }]);
      setSelectedDepartment(null);
    } catch (error) {
      console.error("Error fetching faculties:", error);
    }
  };

  // Fetch departments based on selected faculty
  const fetchDepartments = async (facultyId) => {
    if (facultyId === "All") {
      setDepartments([{ value: "All", label: "All" }]);
      return;
    }

    try {
      const response = await fetch(
        `${BASE_URL}/department/get_departments_by_faculty/${facultyId}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      );

      if (!response.ok) {
        throw new Error("Failed to fetch departments");
      }

      const data = await response.json();

      // Transform data for react-select
      const formattedDepartments = [
        { value: "All", label: "All" },
        ...data.departments.map((department) => ({
          value: department.id,
          label: department.name,
        })),
      ];

      setDepartments(formattedDepartments);
      setSelectedDepartment(null);
    } catch (error) {
      console.error("Error fetching departments:", error);
    }
  };
  // Handle campus change
  // const handleCampusChange = (selectedOption) => {
  //   console.log('Selected option: ', selectedOption)
  //   setSelectedCampus(selectedOption);
  //   if (selectedOption) {
  //     fetchFaculties(selectedOption.value);
  //   } else {
  //     setFaculties([]);
  //     setDepartments([]);
  //   }
  // };

  useEffect(() => {
    if (applicationCampusId) {
      fetchFaculties(applicationCampusId.value);
    }
  }, [applicationCampusId]);

  // Handle faculty change
  const handleFacultyChange = (selectedOption) => {
    setSelectedFaculty(selectedOption);
    if (selectedOption) {
      fetchDepartments(selectedOption.value);
    } else {
      setDepartments([]);
    }
  };

  // Handle department change
  const handleDepartmentChange = (selectedOption) => {
    setSelectedDepartment(selectedOption);
  };

  // Handle program level change
  const handleProgramLevelChange = (selectedOption) => {
    setSelectedProgramLevel(selectedOption);
  };

  // Handle search input change
  const handleSearchChange = (e) => {
    if (e.target.value.startsWith(" ")) return;
    setSearchQuery(e.target.value);
  };
  // Function to filter degrees based on selected filters
  const filterDegrees = () => {
    // Start with the original degrees list
    let filteredDegrees = [...cachedDegree];

    // Apply campus filter
    if (selectedCampus && selectedCampus.value !== "All") {
      filteredDegrees = filteredDegrees.filter(
        (degree) => degree.campus_id === selectedCampus.value,
      );
    }

    // Apply faculty filter
    if (selectedFaculty && selectedFaculty.value !== "All") {
      filteredDegrees = filteredDegrees.filter(
        (degree) => degree.faculty_id === selectedFaculty.value,
      );
    }

    // Apply department filter
    if (selectedDepartment && selectedDepartment.value !== "All") {
      filteredDegrees = filteredDegrees.filter(
        (degree) => degree.department_id === selectedDepartment.value,
      );
    }

    // Apply program level filter
    if (selectedProgramLevel && selectedProgramLevel.value !== "All") {
      filteredDegrees = filteredDegrees.filter(
        (degree) => degree.program_level === selectedProgramLevel.value,
      );
    }

    // Apply search query
    if (searchQuery) {
      filteredDegrees = filteredDegrees.filter((degree) =>
        degree.program_name.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    setDegrees(filteredDegrees);
  };

  const academicTypeOrder = [
    "matric",
    "inter",
    "bsc",
    "bs",
    "ma",
    "mphil",
    "phd",
  ];

  // Function to reset filters
  const resetFilters = async () => {
    setSelectedCampus(null);
    setSelectedFaculty(null);
    setSelectedDepartment(null);
    setSelectedProgramLevel(null);
    setSearchQuery("");

    // Reload degrees from API
    // await getDegreesInCampaign();
    setDegrees(cachedDegree);
  };

  // Apply filters when any filter changes
  useEffect(() => {
    // Only apply filters if we already have degrees loaded
    if (degrees.length > 0 && !programLoading) {
      filterDegrees();
    }
  }, [
    selectedCampus,
    selectedFaculty,
    selectedDepartment,
    selectedProgramLevel,
    searchQuery,
  ]);
  const validatePayment = () => {
    const safeValue = (value) => (value || "").toString();
    let errors = {};
    if (!safeValue(voucher_no)) {
      errors.voucher_no = "Voucher No is required";
    }
    if (!safeValue(form_no)) {
      errors.form_no = "Form No is required";
    }
    setPaymentErrors(errors);
    return Object.keys(errors).length === 0;
  };
  const handleVerify = async () => {
    setPaymentLoading(true);
    if (!validatePayment()) {
      setPaymentLoading(false);
      return;
    }
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        voucher_no,
        form_no,
      }),
    };
    const res = await fetch(
      `${BASE_URL}/admission_voucher/validate_voucher`,
      requestOptions,
    );
    const data = await res.json();
    if (data.success) {
      setIsVerified(true);
      setPaymentLoading(false);
      toast.success(data.success);
    }
    if (data.error) {
      setPaymentLoading(false);
      toast.error(data.error);
    }
  };
  const handleIsAgree = () => {
    if (!isVerified) {
      toast.error("Please verify your voucher first");
      return;
    } else {
      setIsAgreed(!isAgreed);
    }
  };
  const [academics, setAcademics] = useState([
    {
      type: "",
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

  const handleAddAcademic = () => {
    setAcademics([
      ...academics,
      {
        type: "",
        degree: "",
        board: "",
        year: "",
        roll_no: "",
        exam_system: "Annual",
        division: "",
        total_marks: "",
        obtain_marks: "",
        result: "",
        subjects: [],
        is_result_awaitng: false, // ✅ add this
      },
    ]);
  };

  function calculatePersonAge(birthDateString) {
    const exact = calculateExactAge(birthDateString);
    return exact ? exact.years : "";
  }

  useEffect(() => {
    if (dateOfBirth) {
      const exact = calculateExactAge(dateOfBirth);
      if (exact) {
        setAge(String(exact.years));
        setExactAge(formatExactAge(dateOfBirth));
      } else {
        setAge("");
        setExactAge("");
      }
    } else {
      setAge("");
      setExactAge("");
    }
  }, [dateOfBirth]);
  useEffect(() => {
    if (activeStep === 1) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [activeStep]);
  useEffect(() => {
    const fetchCities = async () => {
      try {
        const response = await fetch(
          `${BASE_URL}/submit_application/get_cities_by_state/${province}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          },
        );
        const data = await response.json();
        if (data && data.cities) {
          setCitiesList(data.cities);
        }
      } catch (error) {
        console.error("Error fetching cities:", error);
      }
    };

    if (province) {
      fetchCities();
    }
  }, [province, BASE_URL, token]);

  useEffect(() => {
    const fetchProvinces = async () => {
      try {
        const response = await fetch(
          `${BASE_URL}/submit_application/get_states`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          },
        );
        const data = await response.json();
        if (data && data.states) {
          setProvincesList(data.states);
        }
      } catch (error) {
        console.error("Error fetching provinces:", error);
      }
    };

    fetchProvinces();
  }, [BASE_URL, token]);

  const getSixteenYearsBack = () => {
    const today = new Date();
    today.setFullYear(today.getFullYear() - 16);
    return today.toISOString().split("T")[0]; // Format as YYYY-MM-DD
  };
  const [voucherModal, setVoucherModal] = useState(false);

  const handleFileUpload = (index, e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowed = ["image/png", "image/jpeg", "application/pdf"];
    const maxSize = 2 * 1024 * 1024;

    if (!allowed.includes(file.type)) {
      alert("Invalid file type");
      return;
    }

    if (file.size > maxSize) {
      alert("File too large");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setAcademics((prev) => {
        const updated = [...prev];
        updated[index].result = reader.result;
        return updated;
      });
    };

    reader.readAsDataURL(file);
  };

  const handleMultipleFileUploads = (e, setState) => {
    console.log("🔥 handleFileUpload triggered");

    console.log("Event:", e);
    console.log("setState received:", setState);

    if (typeof setState !== "function") {
      console.error("❌ setState is NOT a function:", setState);
      return;
    }

    const files = Array.from(e.target.files);

    console.log("Selected files:", files);

    if (!files || files.length === 0) {
      console.warn("⚠️ No files selected");
      return;
    }

    const allowed = ["image/png", "image/jpeg", "application/pdf"];
    const maxSize = 2 * 1024 * 1024;

    files.forEach((file, index) => {
      console.log(`\n📂 Processing file #${index + 1}`);
      console.log("File object:", file);
      console.log("Name:", file.name);
      console.log("Type:", file.type);
      console.log("Size:", file.size);

      // 🔴 Type validation
      if (!allowed.includes(file.type)) {
        console.error("❌ Invalid file type:", file.type);
        alert(`${file.name}: Only PNG, JPEG, JPG, and PDF are allowed.`);
        return;
      } else {
        console.log("✅ File type valid");
      }

      // 🔴 Size validation
      if (file.size > maxSize) {
        console.error("❌ File too large:", file.size);
        alert(`${file.name}: File size must be ≤ 2MB.`);
        return;
      } else {
        console.log("✅ File size valid");
      }

      const reader = new FileReader();

      reader.onload = () => {
        console.log("📥 FileReader loaded:", file.name);

        const newFile = {
          name: file.name,
          base64: reader.result,
        };

        console.log("📦 New file object:", newFile);

        setState((prev) => {
          console.log("🧠 Previous state:", prev);

          const updated = [...prev, newFile];

          console.log("✅ Updated state:", updated);

          return updated;
        });
      };

      reader.onerror = (err) => {
        console.error("❌ FileReader error:", err);
      };

      console.log("⏳ Reading file...");
      reader.readAsDataURL(file);
    });

    console.log("🔄 Resetting input value");
    //e.target.value = "";
  };

  useEffect(() => {
    if (applicationReferences?.domicile_documents) {
      const mappedFiles = applicationReferences.domicile_documents.map(
        (doc) => ({
          name: doc.name,
          base64: doc.file, // 👈 use URL as base64 substitute
          isExisting: true, // optional flag (VERY useful)
        }),
      );

      setDomicileFiles(mappedFiles);
    }
  }, [applicationReferences]);

  useEffect(() => {
    console.log("Academics: ", academics);

    const requiredSubjects = ["Mathematics", "English", "Physics"];

    if (academics[0]?.degree === "Matric") {
      // Get the names of existing subjects in lower case
      const existingSubjectNames =
        academics[0]?.subjects?.map((sub) => sub.name?.trim().toLowerCase()) ||
        [];

      // Determine which required subjects are missing
      const missingSubjects = requiredSubjects.filter(
        (req) => !existingSubjectNames.includes(req.toLowerCase()),
      );

      if (missingSubjects.length > 0) {
        console.log("Adding missing subjects: ", missingSubjects);

        const updatedAcademics = academics.map((acad, index) => {
          if (index === 0) {
            return {
              ...acad,
              subjects: [
                ...acad.subjects, // keep existing subjects
                ...missingSubjects.map((subName) => ({
                  name: subName,
                  total_marks: "",
                  obtain_marks: "",
                })),
              ],
            };
          }
          return acad;
        });

        setAcademics(updatedAcademics); // ✅ triggers re-render
      }
    }
  }, [academics]);

  const generateVoucher = async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/fee_voucher/generate_application_form_voucher/${application_id}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!response.ok) {
        throw new Error(`Error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data.admission_voucher;
    } catch (error) {
      console.error("Error generating voucher:", error);
      throw error;
    }
  };

  const handleOpenVoucherModal = async () => {
    try {
      const voucher = await generateVoucher();
      setAdmissionVoucher(voucher);
      setVoucherModal(true);
    } catch (error) {
      console.error("Error generating voucher:", error);
      alert("Error generating voucher");
    }
  };

  const handleCloseVoucherModal = () => {
    setVoucherModal(false);
  };
  // const handleAcademicChange = (index, field, value) => {
  //   const updatedAcademics = [...academics];
  //   updatedAcademics[index][field] = value;
  //   setAcademics(updatedAcademics);
  // };
  // const handleAcademicChange = (index, field, value) => {
  //   const updatedAcademics = [...academics];
  //   let newValue = value;

  //   // Convert value to number for numeric fields
  //   if (
  //     field === "total_marks" ||
  //     field === "obtain_marks" ||
  //     field === "percentage" ||
  //     field.includes("_total_marks") ||
  //     field.includes("_obtain_marks")
  //   ) {
  //     newValue = parseFloat(value);
  //   }

  //   const academic = updatedAcademics[index];

  //   // Default total values to 0 if null or empty
  //   const totalMarks = parseFloat(academic.total_marks) || 0;
  //   const elective1Total =
  //     parseFloat(academic.elective_subject_one_total_marks) || 0;
  //   const elective2Total =
  //     parseFloat(academic.elective_subject_two_total_marks) || 0;
  //   const elective3Total =
  //     parseFloat(academic.elective_subject_three_total_marks) || 0;

  //   // Validation for Total Marks in Semester system
  //   if (
  //     field === "total_marks" &&
  //     academic.exam_system === "Semester" &&
  //     newValue > 5.0
  //   ) {
  //     toast.error("Total CGPA cannot exceed 5.0");
  //     return;
  //   }

  //   if (field === "percentage" && newValue > 100) {
  //     toast.error("Percentage cannot exceed 100%");
  //     return;
  //   }

  //   // Validation for Obtain Marks being less than Total Marks
  //   if (field === "obtain_marks" && newValue > totalMarks) {
  //     toast.error(
  //       "Obtained Marks / CGPA cannot be greater than Total Marks / CGPA"
  //     );
  //     return;
  //   }

  //   // Validation for elective subjects
  //   if (
  //     field === "elective_subject_one_obtain_marks" &&
  //     newValue > elective1Total
  //   ) {
  //     toast.error(
  //       "Elective Subject One Obtained Marks cannot be greater than Total Marks"
  //     );
  //     return;
  //   }

  //   if (
  //     field === "elective_subject_two_obtain_marks" &&
  //     newValue > elective2Total
  //   ) {
  //     toast.error(
  //       "Elective Subject Two Obtained Marks cannot be greater than Total Marks"
  //     );
  //     return;
  //   }

  //   if (
  //     field === "elective_subject_three_obtain_marks" &&
  //     newValue > elective3Total
  //   ) {
  //     toast.error(
  //       "Elective Subject Three Obtained Marks cannot be greater than Total Marks"
  //     );
  //     return;
  //   }

  //   updatedAcademics[index][field] = newValue;
  //   setAcademics(updatedAcademics);
  // };

  const handleAcademicChange = (index, field, value) => {
    if (value.startsWith(" ")) return;
    const updated = [...academics];
    console.log("Before Update: ", updated);
    console.log("Field to change: ", field);
    if (field == "type") {
      updated[index]["degree"] = "";
    }
    updated[index][field] = value;
    console.log("After Update: ", updated);
    setAcademics(updated);
  };

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles((prev) => [...prev, ...selectedFiles]);
  };

  const handleRemoveFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleTestChange = (index, field, value) => {
    if (value.startsWith(" ")) return;
    const updatedTests = [...tests];
    let newValue = value;
    if (field === "total_marks" || field === "obtain_marks") {
      newValue = parseFloat(newValue);
    }
    if (
      field === "obtain_marks" &&
      newValue > updatedTests[index].total_marks
    ) {
      toast.error("Obtained Marks cannot be greater than Total Marks");
      return;
    }
    updatedTests[index][field] = newValue;
    setTests(updatedTests);
  };
  // Handle image selection
  const handleImageChange = (e, field) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setTempImage(reader.result);
        setCurrentField(field);
        setOpenDialog(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePlaceholderClick = (field) => {
    fileInputRefs[field].current.click();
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
    if (value.startsWith(" ")) return;
    const updated = [...academics];
    console.log("updated academics before change: ", updated);
    updated[academicIndex].subjects[subjectIndex][field] = value;
    console.log("updated academics after change: ", updated);
    setAcademics(updated);
  };

  const cropImage = () => {
    if (cropper) {
      const croppedImage = cropper.getCroppedCanvas().toDataURL();
      switch (currentField) {
        case "applicantImage":
          setApplicantImage(croppedImage);
          break;
        case "applicantCnicFront":
          setApplicantCnicFront(croppedImage);
          break;
        case "applicantCnicBack":
          setApplicantCnicBack(croppedImage);
          break;
        case "fatherCnicFront":
          setFatherCnicFront(croppedImage);
          break;
        case "fatherCnicBack":
          setFatherCnicBack(croppedImage);
          break;
        default:
          break;
      }
      setOpenDialog(false);
    }
  };
  const validateStep1 = () => {
    let errors = {};

    // Helper to safely handle undefined values
    const safeValue = (value) => (value || "").toString();

    // Validate CNIC
    if (!safeValue(cnic)) {
      errors.cnic = "CNIC Number is required.";
    }

    // Validate Name
    if (!safeValue(name)) {
      errors.name = "Name is required.";
    }

    // Validate Date of Birth
    if (!safeValue(dateOfBirth)) {
      errors.dateOfBirth = "Date of Birth is required.";
    }

    // Validate Father Name
    if (!safeValue(fatherName)) {
      errors.fatherName = "Father Name is required.";
    }

    // Validate Father Occupation
    if (!safeValue(fatherOccupation)) {
      errors.fatherOccupation = "Father/Guardian Occupation is required.";
    }
    // Validate Father CNIC
    if (!safeValue(fatherCnic)) {
      errors.fatherCnic = "Father/Guardian CNIC Number is required.";
    }

    // Validate Father Income
    if (!safeValue(fatherIncome)) {
      errors.fatherIncome = "Father/Guardian Income is required.";
    }

    // Validate Gender
    if (!safeValue(gender)) {
      errors.gender = "Gender is required.";
    }

    // Validate Nationality
    if (!safeValue(nationality)) {
      errors.nationality = "Nationality is required.";
    }

    // Validate Province
    if (!safeValue(province)) {
      errors.province = "Province is required.";
    }

    // Validate Domicile / Place of Birth
    if (!safeValue(domicile)) {
      errors.domicile = "Place of Birth is required.";
    }

    // Validate District Province
    if (!safeValue(districtProvince)) {
      errors.districtProvince = "District Province is required.";
    }

    // Validate Domicile District
    if (!safeValue(domicileDistrict)) {
      errors.domicileDistrict = "Domicile District is required.";
    }

    // Validate District City
    if (!safeValue(districtCity)) {
      errors.districtCity = "District City is required.";
    }

    // Validate Religion
    if (!safeValue(religion)) {
      errors.religion = "Religion is required.";
    }

    // Validate Current Address
    if (!safeValue(currentAddress)) {
      errors.currentAddress = "Current Address is required.";
    }

    // Validate Permanent Address
    if (!safeValue(permanentAddress)) {
      errors.permanentAddress = "Permanent Address is required.";
    }

    if (!safeValue(postalAddress)) {
      errors.postalAddress = "Postal Address is required.";
    }

    // Validate Father Cell Number
    if (!safeValue(fatherCellNo)) {
      errors.fatherCellNo = "Father/Guardian Cell Number is required.";
    }

    // Validate Applicant Cell Number
    if (!safeValue(applicantCellNo)) {
      errors.applicantCellNo = "Applicant Cell Number is required.";
    }

    // Validate Place of Stay
    if (!safeValue(placeOfStay)) {
      errors.placeOfStay = "Place of Stay is required.";
    }

    // Validate Hafiz Quran
    if (!safeValue(hafizQuran)) {
      errors.hafizQuran = "Hafiz e Quran selection is required.";
    }

    // Validate Emergency Contact Name
    // if (!safeValue(emergencyContactName)) {
    //   errors.emergencyContactName = "Emergency Contact Name is required.";
    // }

    // Validate Emergency Contact Cell Number
    if (!safeValue(emergencyContactCellNo)) {
      errors.emergencyContactCellNo = "Landline Number is required.";
    }

    // Validate Emergency Contact Address
    // if (!safeValue(emergencyContactAddress)) {
    //   errors.emergencyContactAddress = "Emergency Contact Address is required.";
    // }

    // Validate Applicant Image
    if (!safeValue(applicantImage)) {
      errors.applicantImage = "Applicant Image is required.";
    }
    if (!safeValue(applicantCnicFront)) {
      errors.applicantCnicFront = "Applicant CNIC Front is required.";
    }
    if (!safeValue(fatherCnicFront)) {
      errors.fatherCnicFront = "Father/Guardian CNIC Image is required.";
    }
    if (!safeValue(markOfIdentification)) {
      errors.markOfIdentification = "Mark of Identification is required.";
    }
    if (!safeValue(age)) {
      errors.age = "Age is required.";
    }
    if (!safeValue(bloodGroup)) {
      errors.bloodGroup = "Blood Group is required.";
    }
    if (!safeValue(motherName)) {
      errors.motherName = "Mother Name is required.";
    }
    if (documentType == "cnic") {
      if (!safeValue(applicantCnicBack)) {
        errors.applicantCnicBack = "Applicant CNIC Back is required.";
      }
    }
    if (needMess == "") {
      errors.needMess = "Mess Info must be required from Applicant!";
    }

    setFormErrors(errors);

    return Object.keys(errors).length === 0; // Return true if no errors
  };
  const submitStep1 = async () => {
    let data = {
      step: 1,
      application_id: application_id,
      cnic,
      date_of_birth: dateOfBirth,
      age: age,
      name,
      father_name: fatherName,
      father_occupation: fatherOccupation,
      father_income: fatherIncome,
      father_cnic: fatherCnic,
      // bzu_registration: bzuRegistration,
      gender,
      nationality,
      province,
      domicile,
      district_province: districtProvince,
      domicile_district: domicileDistrict,
      district_city: districtCity,
      city_of_birth: domicile,
      religion,
      current_address: currentAddress,
      permanent_address: permanentAddress,
      tel_no: telNo,
      father_cell_no: fatherCellNo,
      applicant_cell_no: applicantCellNo,
      place_of_stay: placeOfStay,
      hafiz_quran: hafizQuran === "Yes", // Convert to boolean
      need_transport: needTransport,
      disability: disability,
      applicant_image: applicantImage,
      applicant_cnic_front: applicantCnicFront,
      applicant_cnic_back: applicantCnicBack,
      father_cnic_front: fatherCnicFront,
      father_cnic_back: fatherCnicBack,
      emergency_contact_name: emergencyContactName,
      emergency_contact_cell_no: emergencyContactCellNo,
      emergency_contact_address: emergencyContactAddress,
      document_type: documentType,
      signature: applicantSignature,
      exact_age: exactAge,
      marital_status: maritalStatus,
      postal_address: postalAddress,
      blood_group: bloodGroup,
      mark_of_identification: markOfIdentification,
      mother_name: motherName,

      // ✅ Include multiple domicile documents
      domicile_documents: domicileFiles, // <-- This should be your state array
    };
    if (
      quotaNames.length > 0 &&
      quotaNames.some((name) =>
        ["Rural Sindh", "PCSIR Employee Quota"].includes(name),
      ) &&
      domicileFiles.length == 0
    ) {
      toast.error("Please upload Domicile Documents!");
      return;
    }
    console.log("📤 Payload being sent:", data);

    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    };

    try {
      const response = await fetch(
        `${BASE_URL}/submit_application/submit_v2`,
        requestOptions,
      );
      const result = await response.json();
      console.log("📥 Response:", result);

      if (result.success) {
        // toast.success(result.success);
        return true;
      } else {
        toast.error(result.error);
        return false;
      }
    } catch (err) {
      console.error("❌ Submission failed:", err);
      toast.error("Something went wrong while submitting the form.");
      return false;
    }
  };
  const getSubjects = async () => {
    const requestOptions = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    const response = await fetch(
      `${BASE_URL}/submit_application/get_previous_subjects`,
      requestOptions,
    );
    const result = await response.json();
    if (result.previous_subjects) {
      setSubjects(result.previous_subjects);
    }
  };

  const parseTestNames = (testNameStr) => {
    if (!testNameStr) return [];
    if (Array.isArray(testNameStr)) return testNameStr;
    try {
      const testArray = JSON.parse(testNameStr.replace(/'/g, '"'));
      if (Array.isArray(testArray)) return testArray;
      if (typeof testArray === "string") return [testArray];
      return [String(testArray)];
    } catch (e) {
      if (typeof testNameStr === "string") {
        const cleaned = testNameStr.trim().replace(/^[\[\]'"]+|[\[\]'"]+$/g, "");
        if (!cleaned) return [];
        if (cleaned.includes(",")) {
          return cleaned
            .split(",")
            .map((s) => s.trim().replace(/^['"]|['"]$/g, ""))
            .filter(Boolean);
        }
        return [cleaned];
      }
      return [];
    }
  };

  const applyProgram = (
    programId,
    programName,
    programGroup,
    enableCourseWorkOption = 0,
  ) => {
    const programQuotas = tempSelectedQuotas[programId] || [];

    if (programQuotas.length === 0) {
      toast.error("Please select at least one quota for this program");
      return;
    }

    // Get the selected program type for this program (default to 'research' if not selected)
    const selectedProgramType = selectedProgramTypes[programId] || "research";

    // Extract base program name
    const { baseName } = extractProgramDetails(programName, programGroup);

    // Check if we already have this base program in our preferences
    const programBaseNameExists = Object.keys(groupedSelectedDegrees).includes(
      baseName,
    );

    // If this exact program exists, remove it first (to update its quotas)
    setSelectedDegrees((prev) =>
      prev.filter((degree) => degree.program_name !== programName),
    );

    // Check if we've reached the maximum number of different base programs
    if (!programBaseNameExists) {
      const currentUniqueBasePrograms = Object.keys(
        groupedSelectedDegrees,
      ).length;
      if (currentUniqueBasePrograms >= maxPreferences) {
        toast.error(`You can only select ${maxPreferences} program groups`);
        return;
      }
    }

    // Add the program with selected quotas, program type, and enable_course_work_option
    const programQuotasWithType = programQuotas.map((quota) => ({
      ...quota,
      program_type: selectedProgramType, // Add program type to each quota
      enable_course_work_option: enableCourseWorkOption, // Add enable_course_work_option
    }));

    setSelectedDegrees((prev) => [
      ...prev.filter((d) => d.program_name !== programName),
      ...programQuotasWithType,
    ]);

    // Rest of the function remains the same...
    const newTests = new Set();
    programQuotas.forEach((quota) => {
      if (quota.test_required === "yes" && quota.test_name) {
        const testNames = parseTestNames(quota.test_name);
        testNames.forEach((testName) => newTests.add(testName));
      }
    });

    setTests((prevTests) => {
      const existingTestTypes = new Set(prevTests.map((test) => test.type));
      const testsToAdd = Array.from(newTests)
        .filter((testName) => !existingTestTypes.has(testName))
        .map((testName) => ({
          type: testName,
          roll_no: "",
          total_marks: "",
          obtain_marks: "",
          test_date: "",
          isRequired: true,
        }));
      return [...prevTests, ...testsToAdd];
    });

    setAllTests((prev) => {
      const existingTestTypes = new Set(prev.map((test) => test.type));
      const testsToAdd = Array.from(newTests)
        .filter((testName) => !existingTestTypes.has(testName))
        .map((testName) => ({
          type: testName,
          roll_no: "",
          total_marks: "",
          obtain_marks: "",
          test_date: "",
          isRequired: true,
        }));
      return [...prev, ...testsToAdd];
    });

    const successMessage = programBaseNameExists
      ? `Updated quotas for ${programName}`
      : `${programName} has been added to your preferences`;

    toast.success(successMessage);
  };
  const handleProgramTypeChange = (programId, programType) => {
    setSelectedProgramTypes((prev) => ({
      ...prev,
      [programId]: programType,
    }));
  };
  // Helper function to extract base program name and session

  // Helper function to extract base program name and session
  const extractProgramDetails = (programName, group) => {
    const sessionPatterns = [
      "Morning",
      "Evening",
      "Weekend",
      "Afternoon",
      "Day",
      "Weekend",
    ];
    let session = group;
    let baseName = programName;

    // Match the last parentheses at the end and check if it contains a known session
    const match = programName.match(/\(([^)]+)\)\s*$/);

    if (match && sessionPatterns.includes(match[1])) {
      session = match[1];
      // Remove the session part from the end to get the base name
      baseName = programName.slice(0, match.index).trim();
    }

    return { baseName, session };
  };

  // Modified groupedSelectedDegrees to group by base program name
  const groupedSelectedDegrees = selectedDegrees.reduce((acc, degree) => {
    // console.log(degree);
    const { baseName, session } = extractProgramDetails(
      degree.program_name,
      degree.program_group,
    );

    if (!acc[baseName]) {
      acc[baseName] = {
        sessions: new Set(),
        quotas: new Set(),
        programIds: new Set(),
        originalProgramNames: new Set(),
        degrees: [], // Store all degree objects
        program_type: null, // Store program type
        enable_course_work_option: 0, // Store enable_course_work_option
      };
    }

    // Add session
    acc[baseName].sessions.add(session);

    // Add quota
    acc[baseName].quotas.add(degree.quota_name);

    // Store program ID for future reference
    acc[baseName].programIds.add(degree.program_id);

    // Store original program name for reference
    acc[baseName].originalProgramNames.add(degree.program_name);

    // Store the complete degree object
    acc[baseName].degrees.push(degree);

    // Store program_type (all degrees in same group should have same type)
    if (degree.program_type) {
      acc[baseName].program_type = degree.program_type;
    }

    // Store enable_course_work_option (all degrees in same group should have same value)
    if (degree.enable_course_work_option !== undefined) {
      acc[baseName].enable_course_work_option =
        degree.enable_course_work_option;
    }

    return acc;
  }, {});

  // Drag and drop handlers
  // Drag and drop handlers
  const handleDragStart = (e, index) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/html", e.target.outerHTML);
    e.dataTransfer.setDragImage(e.target, 0, 0);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";

    // Find the closest draggable element
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const index = parseInt(
      target.getAttribute("data-index") ||
        target.parentElement.getAttribute("data-index"),
    );

    if (!isNaN(index)) {
      setDragOverIndex(index);
    }
  };

  // Touch handlers for mobile
  const handleTouchStart = (e, index) => {
    setTouchStartY(e.touches[0].clientY);
    setDraggedIndex(index);
    setIsDragging(false);

    // Prevent scrolling while dragging
    e.preventDefault();
  };

  const handleTouchMove = (e) => {
    if (draggedIndex === null || touchStartY === null) return;

    e.preventDefault();
    const currentY = e.touches[0].clientY;
    const deltaY = currentY - touchStartY;

    // Start dragging if moved more than 10px
    if (Math.abs(deltaY) > 10) {
      setIsDragging(true);
    }

    if (!isDragging) return;

    // Find which item we're hovering over
    const elements = document.querySelectorAll("[data-drag-item]");
    let targetIndex = draggedIndex;

    elements.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      if (currentY >= rect.top && currentY <= rect.bottom) {
        targetIndex = idx;
      }
    });

    setDragOverIndex(targetIndex);
  };

  const handleTouchEnd = (e) => {
    if (!isDragging) {
      // If not dragging, reset everything
      setDraggedIndex(null);
      setDragOverIndex(null);
      setTouchStartY(null);
      setIsDragging(false);
      return;
    }

    // Perform the drop
    if (
      draggedIndex !== null &&
      dragOverIndex !== null &&
      draggedIndex !== dragOverIndex
    ) {
      moveItemToPosition(draggedIndex, dragOverIndex);
    }

    // Reset all drag states
    setDraggedIndex(null);
    setDragOverIndex(null);
    setTouchStartY(null);
    setIsDragging(false);
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();

    if (draggedIndex === null || draggedIndex === dropIndex) {
      return;
    }

    moveItemToPosition(draggedIndex, dropIndex);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  // Helper function to move items
  const moveItemToPosition = (fromIndex, toIndex) => {
    // Get array of base program names in order
    const groupedPrograms = Object.keys(groupedSelectedDegrees);

    // Create a new array with the item moved
    const newOrder = [...groupedPrograms];
    const draggedItem = newOrder[fromIndex];

    // Remove the dragged item and insert it at the new position
    newOrder.splice(fromIndex, 1);
    newOrder.splice(toIndex, 0, draggedItem);

    // Create a new order mapping for all programs
    const orderMapping = {};
    newOrder.forEach((baseName, idx) => {
      // Get all original program names that belong to this base name
      groupedSelectedDegrees[baseName].originalProgramNames.forEach(
        (originalName) => {
          orderMapping[originalName] = idx;
        },
      );
    });

    // Sort selectedDegrees based on the new order
    const sortedDegrees = [...selectedDegrees].sort((a, b) => {
      return orderMapping[a.program_name] - orderMapping[b.program_name];
    });
    console.log("Selected Degrees: ", selectedDegrees);
    // Update state
    setSelectedDegrees(sortedDegrees);
  };

  // Modified handleDeleteProgram to delete all programs with the same base name
  const handleDeleteProgram = (baseProgramName) => {
    // Get all original program names that belong to this base program
    const originalProgramNames =
      groupedSelectedDegrees[baseProgramName].originalProgramNames;

    // Get all programs that are being deleted
    const programsToDelete = selectedDegrees.filter((degree) =>
      originalProgramNames.has(degree.program_name),
    );

    // Get the remaining programs after deletion
    const remainingPrograms = selectedDegrees.filter(
      (degree) => !originalProgramNames.has(degree.program_name),
    );

    // Keep track of all test names required by deleted programs
    const deletedProgramTests = programsToDelete
      .filter((degree) => degree.test_required === "yes" && degree.test_name)
      .flatMap((degree) => parseTestNames(degree.test_name));

    // Remove duplicates from test names
    const uniqueDeletedTests = [...new Set(deletedProgramTests)];

    // Check each test if it's still needed by any remaining program
    uniqueDeletedTests.forEach((testName) => {
      const testStillNeeded = remainingPrograms.some(
        (degree) =>
          degree.test_required === "yes" &&
          degree.test_name &&
          parseTestNames(degree.test_name).includes(testName),
      );

      if (!testStillNeeded) {
        // Remove the test since no remaining program requires it
        setTests((prevTests) =>
          prevTests.filter((test) => test.type !== testName),
        );
        setSelectedTests((prevSelected) =>
          prevSelected.filter((name) => name !== testName),
        );
        setAllTests((prevAll) =>
          prevAll.filter((test) => test.type !== testName),
        );
      }
    });

    // Remove the programs
    setSelectedDegrees(remainingPrograms);

    toast.info(`${baseProgramName} removed from preferences`);
  };
  const getPreviousPrograms = async () => {
    const requestOptions = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    const response = await fetch(
      `${BASE_URL}/submit_application/get_previous_programs`,
      requestOptions,
    );
    const result = await response.json();
    if (result.previous_programs) {
      console.log("Previous Programs: ", result.previous_programs);
      setPreviousPrograms(result.previous_programs);
    }
    if (result.previous_program_levels) {
      setPreviousProgramLevels(result.previous_program_levels);
    }
  };
  const getUniversities = async () => {
    const requestOptions = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    const response = await fetch(
      `${BASE_URL}/submit_application/get_previous_universities`,
      requestOptions,
    );
    const result = await response.json();
    if (result.previous_universities) {
      setUniversities(result.previous_universities);
    }
  };
  const getInstructors = async () => {
    const requestOptions = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    const response = await fetch(
      `${BASE_URL}/submit_application/get_instructors`,
      requestOptions,
    );
    const result = await response.json();
    if (result.instructors) {
      setInstructors(result.instructors);
    }
  };
  const validateTests = (tests) => {
    const errors = [];
    const requiredTests = selectedTests.filter(
      (test) => test !== "Campus Test",
    );
    // if(allTests.length !== 0)
    // {
    //   return;
    // }

    tests.forEach((test, index) => {
      // Skip validation for Campus Test
      if (test.type === "Campus Test" || test.type === "ECAT") {
        return;
      }

      // Only validate if the test is selected
      if (!selectedTests.includes(test.type)) {
        return;
      }

      const error = {};
      if (!test.roll_no) {
        error.roll_no = "Roll number is required";
      }
      if (!test.total_marks) {
        error.total_marks = "Total marks are required";
      }
      if (!test.obtain_marks) {
        error.obtain_marks = "Obtained marks are required";
      }
      if (!test.test_date) {
        error.test_date = "Test date is required";
      }
      if (Object.keys(error).length > 0) {
        errors[index] = error;
      }
    });
    return errors;
  };

  const handleTestValidation = (tests) => {
    // console.log(tests);
    // If tests are expected (allTests is not empty), ensure at least one is selected
    if (allTests.length > 0 && (!selectedTests || selectedTests.length === 0)) {
      toast.error("Please select at least one test");
      return false;
    }

    // Run validation logic
    const errors = validateTests(tests);
    console.log("Test validation errors:", errors);
    if (errors.length > 0) {
      console.log("Test validation errors:", errors);
      setTestErrors(errors);
      return false;
    }

    return true;
  };
  const validateAcademics = (academics) => {
    const errors = [];

    academics.forEach((academic, index) => {
      const error = {};

      // --- Basic required fields ---
      if (!academic.type) error.type = "Education type is required.";
      if (!academic.degree) error.degree = "Degree is required.";
      if (!academic.board) error.board = "Board / Institute is required.";
      if (!academic.year) error.year = "Year is required.";
      if (!academic.roll_no)
        error.roll_no = "Roll / Registration number is required.";
      if (!academic.exam_system) error.exam_system = "Exam system is required.";
      if (!academic.division) error.division = "Division is required.";

      // --- Total Marks ---
      if (!academic.total_marks) {
        error.total_marks = "Total marks are required.";
      } else if (isNaN(Number(academic.total_marks))) {
        error.total_marks = "Total marks must be numeric.";
      }

      // --- Obtained Marks (only if result not awaiting) ---
      if (!academic.is_result_awaitng) {
        if (!academic.obtain_marks) {
          error.obtain_marks = "Obtained marks are required.";
        } else if (isNaN(Number(academic.obtain_marks))) {
          error.obtain_marks = "Obtained marks must be numeric.";
        }
      }

      // =========================
      // ✅ Subjects Validation
      // =========================
      if (academic.subjects && academic.subjects.length > 0) {
        const subjectErrors = [];

        academic.subjects.forEach((sub, sIndex) => {
          const sError = {};

          console.log("Full Subject Object:", sub);

          // --- Subject Name ---
          if (!sub.name || sub.name.trim() === "") {
            sError.name = "Subject name is required.";
          }

          // --- Total Marks ---
          if (!sub.total_marks) {
            sError.total_marks = "Total marks are required.";
          } else if (isNaN(Number(sub.total_marks))) {
            sError.total_marks = "Total marks must be numeric.";
          }

          // --- Obtained Marks ---
          if (!sub.obtain_marks) {
            sError.obtain_marks = "Obtained marks are required.";
          } else if (isNaN(Number(sub.obtain_marks))) {
            sError.obtain_marks = "Obtained marks must be numeric.";
          }

          if (Object.keys(sError).length > 0) {
            subjectErrors[sIndex] = sError;
          }
        });

        if (subjectErrors.length > 0) {
          error.subjects = subjectErrors;
        }
      }

      // --- File attachment ---
      if (!academic.result) {
        error.result = "Result attachment is required.";
      }

      errors[index] = error;
    });

    return errors;
  };

  const handleRemoveAcademic = (index) => {
    const updated = academics.filter((_, i) => i !== index);
    setAcademics(updated);
  };

  const handleValidation = () => {
    let phdErrors = {};

    if (application_type === "Phd-5" || application_type === "PH.D") {
      if (proposalTitle === "") {
        phdErrors.proposalTitle = "Proposal Title is required";
      }
      if (supervisor === "") {
        phdErrors.supervisor = "Supervisor is required";
      }
      if (proposalAttachment === "") {
        phdErrors.proposalAttachment = "Proposal Attachment is required";
      }

      setPhdFormErrors(phdErrors); // Set all PhD errors together
    }

    // const validationErrors = validateAcademics(academics); // Validate academics
    // setAcademicErrors(validationErrors); // Update academic errors

    // Return false if either PhD form has errors OR academic validation errors exist
    return Object.keys(phdErrors).length === 0 && validationErrors.length === 0;
  };

  const handleAcademicsValidation = () => {
    const validationErrors = validateAcademics(academics);
    setAcademicErrors(validationErrors);

    let firstErrorMessage = "";

    validationErrors.forEach((err, index) => {
      if (!err || Object.keys(err).length === 0 || firstErrorMessage) return;

      // --- Academic level errors ---
      for (const key in err) {
        if (key !== "subjects") {
          firstErrorMessage = `Academic #${index + 1}: ${err[key]}`;
          break;
        }
      }

      // --- Subject level errors ---
      if (!firstErrorMessage && err.subjects) {
        err.subjects.forEach((subErr, sIndex) => {
          if (!subErr || firstErrorMessage) return;

          for (const subKey in subErr) {
            firstErrorMessage = `Academic #${index + 1}, Subject #${sIndex + 1}: ${subErr[subKey]}`;
            break;
          }
        });
      }
    });

    const hasErrors = validationErrors.some(
      (err) => err && Object.keys(err).length > 0,
    );

    if (hasErrors) {
      toast.error(firstErrorMessage || "Validation error occurred.");
      return false;
    }

    return true;
  };

  const submitAcademics = async () => {
    setProgramLoading(true);
    let data = {
      step: 2,
      application_id: application_id,
      academics: academics,
      proposal_title: proposalTitle,
      supervisor: supervisor,
      proposal_attachment: proposalAttachment,
      publications: publications,
    };
    console.log("academics save: ", data.academics);

    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    };

    const response = await fetch(
      `${BASE_URL}/submit_application/submit_v2`,
      requestOptions,
    );

    const result = await response.json();
    toast.success(result.error);
    if (result.success) {
      setSelectedDegrees([]);
      await getDegreesInCampaign();
      return true;
    }

    return false;
  };
  const submitTests = async () => {
    const filteredTests = tests.filter((test) =>
      selectedTests.includes(test.type),
    );
    let data = {
      step: 4,
      application_id: application_id,
      tests: filteredTests,
    };

    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    };

    const response = await fetch(
      `${BASE_URL}/submit_application/submit_v2`,
      requestOptions,
    );

    const result = await response.json();
    toast.success(result.error);
    if (result.success) {
      return true;
    } else {
      return false;
    }
  };
  const validateDegreeSelection = () => {
    if (selectedDegrees.length <= 0) {
      toast.error("Please Select at Least One Degree");
      return false;
    } else {
      return true;
    }
  };
  const submitStep3 = async () => {
    let data = {
      step: 3,
      application_id: application_id,
      programs: selectedDegrees,
    };

    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    };

    const response = await fetch(
      `${BASE_URL}/submit_application/submit_v2`,
      requestOptions,
    );

    const result = await response.json();
    toast.success(result.error);
    if (result.success) {
      return true;
    }

    return false;
  };
  const submitPayment = async () => {
    let data = {
      step: 5,
      application_id: application_id,
      form_no: form_no,
      voucher_no: voucher_no,
      payment_method: paymentMethod,
      is_agreed: isAgreed,
      is_paid: isVerified,
    };

    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    };

    const response = await fetch(
      `${BASE_URL}/submit_application/submit_v2`,
      requestOptions,
    );

    const result = await response.json();
    toast.success(result.error);
    if (result.success) {
      return true;
    }

    return false;
  };
  const handleNext = async () => {
    setIsSubmitting(true);

    try {
      if (activeStep === 0) {
        if (!validateStep1()) {
          setIsSubmitting(false);
          return;
        }
        const success = await submitStep1();
        if (success) {
          setActiveStep((prevActiveStep) => prevActiveStep + 1);
        }
      } else if (activeStep === 1) {
        if (!handleAcademicsValidation()) {
          setIsSubmitting(false);
          return;
        }
        const success = await submitAcademics();
        if (success) {
          setActiveStep((prevActiveStep) => prevActiveStep + 1);
        }
      } else if (activeStep === 2) {
        if (!validateDegreeSelection()) {
          setIsSubmitting(false);
          return;
        }
        const success = await submitStep3();
        if (success) {
          await getApplication(false);
          setActiveStep((prevActiveStep) => prevActiveStep + 1);
        }
      } else if (activeStep === 3) {
        // console.log("Tests", tests);
        if (!handleTestValidation(tests)) {
          console.log("Test validation failed");
          setIsSubmitting(false);
          return;
        }
        const success = await submitTests();
        if (success) {
          let isStep = false;
          await getApplication(isStep);
          setActiveStep((prevActiveStep) => prevActiveStep + 1);
        }
      } else if (activeStep === 4) {
        if (isAgreed) {
          const success = await submitPayment();
          if (success) {
            setActiveStep((prevActiveStep) => prevActiveStep + 1);
          }
        } else {
          toast.error("Please agree to the terms and conditions");
          setIsSubmitting(false);
          return;
        }
      } else if (activeStep === 5) {
        navigate(`/loader?a=${application_id}`);
      }
    } catch (error) {
      console.error("Error in step submission:", error);
      toast.error(
        "Server not Responing Please check your Internet Connection. and Try Again",
      );
    } finally {
      setIsSubmitting(false);
    }
    // setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    if (activeStep === 3) {
      getDegreesInCampaign();
    }
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };
  const getDegreesInCampaign = async () => {
    setProgramLoading(true);
    try {
      const response = await fetch(
        `${BASE_URL}/submit_application/get_degrees_in_campaign/${application_id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const jsonData = await response.json();
      const degrees = jsonData.degrees;
      console.log("Degrees: ", degrees);
      // Custom sort: prioritize 'Morning' before 'Evening'
      degrees.sort((a, b) => {
        // Compare base names (ignoring "Morning"/"Evening")
        const baseA = a.program_name
          .replace(/\s*\((Morning|Evening)\)/i, "")
          .trim();
        const baseB = b.program_name
          .replace(/\s*\((Morning|Evening)\)/i, "")
          .trim();

        if (baseA !== baseB) {
          return baseA.localeCompare(baseB, undefined, { sensitivity: "base" });
        }

        // Now compare Morning/Evening
        const isMorningA = /morning/i.test(a.program_name);
        const isMorningB = /morning/i.test(b.program_name);

        if (isMorningA && !isMorningB) return -1;
        if (!isMorningA && isMorningB) return 1;
        return 0;
      });
      setCachedDegrees(degrees);
      setDegrees(degrees);
      const initialTempQuotas = {};
      const quota_names = degrees.criterias?.map((quota) => quota.quota_name);
      //setQuotaNames(quota_names);
      degrees.forEach((degree) => {
        const meritQuotaObj = degree.criterias.find(
          (quota) => isMeritQuota(quota.quota_name) && quota.eligible,
        );

        const selfFinanceQuotaObj = degree.criterias.find(
          (quota) => isSelfFinanceQuota(quota.quota_name) && quota.eligible,
        );

        if (meritQuotaObj) {
          initialTempQuotas[degree.program_id] = [
            {
              program_id: degree.program_id,
              program_name: degree.program_name,
              program_group: degree.program_group,
              quota_name: meritQuotaObj.quota_name,
              quota_id: meritQuotaObj.quota_id,
              test_required: meritQuotaObj.test_required || "no",
              test_name: meritQuotaObj.test_name || "",
            },
          ];
        } else if (selfFinanceQuotaObj) {
          initialTempQuotas[degree.program_id] = [
            {
              program_id: degree.program_id,
              program_name: degree.program_name,
              program_group: degree.program_group,
              quota_name: selfFinanceQuotaObj.quota_name,
              quota_id: selfFinanceQuotaObj.quota_id,
              test_required: selfFinanceQuotaObj.test_required || "no",
              test_name: selfFinanceQuotaObj.test_name || "",
            },
          ];
        }
      });

      setTempSelectedQuotas(initialTempQuotas);
      setProgramLoading(false);
    } catch (error) {
      console.error(error);
    }
  };
  const getApplication = async (isStep = true) => {
    try {
      const response = await fetch(
        `${BASE_URL}/submit_application/get_application/${application_id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const jsonData = await response.json();
      console.log(
        "JSON Data Returned from Response of Get Application: ",
        jsonData,
      );
      if (jsonData.error) {
        toast.error(jsonData.error);
        navigate("/");
        return;
      }
      const application = jsonData.application;
      const payment = jsonData.payment;
      if (application.step != 0) {
        if (isStep) {
          setActiveStep(application.step - 1);
        }
      }
      if (application.step == 3) {
        getDegreesInCampaign();
      }
      setCnic(application.applicant_cnic);
      setApplicationReferences(jsonData?.application_references ?? []);
      setApplicationCampusId(application.campus_id);
      setSelectedCampus(application.campus_id);
      console.log("Application Campus ID: ", application.campus_id);
      setName(application.name);
      setApplicantSignature(application?.signature);
      setApplicantImage(application.applicant_image);
      setApplicantCnicFront(application.applicant_cnic_front);
      setApplicantCnicBack(application.applicant_cnic_back);
      const computedExact = calculateExactAge(application.dob);
      setAge(computedExact ? String(computedExact.years) : (application.age || ""));
      setExactAge(
        formatExactAge(application.dob) || application.exact_age || ""
      );
      setBloodGroup(application.blood_group);
      setPostalAddress(application.postal_address);
      setMotherName(application.mother_name);
      setMarkOfIdentification(application.mark_of_identification);
      if (
        application.applicant_cnic_back == null ||
        application.applicant_cnic_back == ""
      ) {
        setDocumentType("bform");
      }
      setDateOfBirth(application.dob);
      setFatherName(application.father_name);
      setFatherOccupation(application.father_occupation);
      setFatherIncome(application.father_income);
      setFatherCnic(application.father_cnic);
      setFatherCnicFront(application.father_cnic_front);
      setFatherCnicBack(application.father_cnic_back);
      setBzuRegistration(application.bzu_registration);
      setGender(application.gender);
      setNationality(application.nationality);
      setProvince(application.province);
      setDomicile(application.domicile || application.city_of_birth || "");
      if (application.district_province) {
        setDistrictProvince(application.district_province);
      } else if (application.province) {
        setDistrictProvince(application.province);
      }
      if (application.domicile_district) {
        setDomicileDistrict(application.domicile_district);
      }
      if (application.district_city) {
        setDistrictCity(application.district_city);
      }
      setReligion(application.religion);
      setCurrentAddress(application.current_address);
      setPermanentAddress(application.permanent_address);
      setTelNo(application.tel_no);
      setFatherCellNo(application.father_phone);
      setApplicantCellNo(application.applicant_phone);
      setPlaceOfStay(application.place_of_stay);
      setHafizQuran(application.hafiz_quran ? "No" : "Yes");
      setNeedTransport(application.need_transport);
      setDisability(application.disability);
      setEmergencyContactName(application.emergency_contact_name);
      setEmergencyContactCellNo(application.emergency_contact_no);
      setEmergencyContactAddress(application.emergency_contact_address);
      setMaxPreferences(application.max_preferences);
      setIncludedPreferences(application.included_preferences);
      setOnlinePrice(application.online_price);
      setExtraPricePerPreference(application.extra_price_per_preference);
      setProposalTitle(application.proposal_title);
      setSupervisor(application.instructor_name);
      console.log(application.proposal_attachment);
      setProposalAttachment(application.proposal_attachment);
      let bar_title =
        "Admission Application Form" + " - " + application.batch_name;
      setBarTitle(bar_title);
      if (jsonData.paid_vouchers.length > 0) {
        setPaidVouchers(jsonData.paid_vouchers);
      } else {
        setPaidVouchers([]);
      }
      if (jsonData.academics && jsonData.academics.length > 0) {
        // ✅ Map backend data directly — clean initialization
        const mappedAcademics = jsonData.academics.map((a) => ({
          type: a.type || "",
          degree: a.degree || "",
          board: a.board || "",
          year: a.year || "",
          roll_no: a.roll_no || "",
          exam_system: a.exam_pass_in || "Annual",
          division: a.division || "",
          total_marks: a.total_marks || "",
          obtain_marks: a.obtain_marks || "",
          result: a.result || "",
          subjects: Array.isArray(a.subjects) ? a.subjects : [],
          is_result_awaitng: !!a.is_result_awaitng,
        }));

        // ✅ Replace the entire academics array — don’t merge with old ones
        setAcademics(mappedAcademics);
      } else {
        // ❗ No data found → fallback to default template
        setAcademics([
          {
            type: "",
            degree: "",
            board: "",
            year: "",
            roll_no: "",
            exam_system: "Annual",
            division: "",
            total_marks: "",
            obtain_marks: "",
            result: "",
            subjects: [],
            is_result_awaitng: false,
          },
        ]);
      }

      setPublications(jsonData.publications || []);
      const newTests = new Set();
      if (jsonData.programs.length > 0) {
        setSelectedDegrees(jsonData.programs);

        // Extract and set tests from programs

        jsonData.programs.forEach((program) => {
          if (program.test_required === "yes" && program.test_name) {
            const testNames = parseTestNames(program.test_name);
            testNames.forEach((testName) => newTests.add(testName));
          }
        });

        // Set to `allTests`
        setAllTests((prev) => {
          const existingTestTypes = new Set(prev.map((test) => test.type));
          const testsToAdd = Array.from(newTests)
            .filter((testName) => !existingTestTypes.has(testName))
            .map((testName) => ({
              type: testName,
              roll_no: "",
              total_marks: "",
              obtain_marks: "",
              test_date: "",
              isRequired: true,
            }));

          return [...prev, ...testsToAdd];
        });
      }

      if (jsonData.tests && jsonData.tests.length > 0) {
        setTests(jsonData.tests);

        // Filter and set selectedTests
        const selectedTypes = jsonData.tests
          .filter((test) => {
            const isInNewTests = newTests.has(test.type);
            return isInNewTests;
          })
          .map((test) => test.type);

        console.log("Selected Tests:", selectedTypes);
        setSelectedTests(selectedTypes);
      }

      setForm_no(payment.form_no);
      setVoucher_no(payment.voucher_no);
      if (payment.payment_method) {
        setPaymentMethod(payment.payment_method);
      }
      if (
        application.is_paid == 1 &&
        application.is_amount_greater_or_less == 0
      ) {
        setIsVerified(true);
      } else {
        setIsVerified(false);
      }
      if (application.is_paid == 1) {
        setIsPaid(true);
      } else {
        setIsPaid(false);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleDegreeSelection = (
    programId,
    programName,
    quotaName,
    quotaId,
    test_required,
    test_name,
  ) => {
    // Group the selected degrees by program_name
    const groupedPrograms = Object.entries(
      selectedDegrees.reduce((acc, degree) => {
        if (!acc[degree.program_name]) {
          acc[degree.program_name] = [];
        }
        acc[degree.program_name].push(degree);
        return acc;
      }, {}),
    );

    const isSelected = selectedDegrees.find(
      (item) => item.program_id === programId && item.quota_id === quotaId,
    );

    if (isSelected) {
      // Remove the selected degree
      setSelectedDegrees((prev) =>
        prev.filter(
          (item) =>
            !(item.program_id === programId && item.quota_id === quotaId),
        ),
      );

      // Remove the associated test if it exists
      if (test_required === "yes" && test_name !== "Campus Test") {
        setTests((prev) => prev.filter((test) => test.type !== test_name));
      }
    } else {
      // Check if adding the new program would exceed the group limit
      const selectedProgramNames = groupedPrograms.map(
        ([programName]) => programName,
      );

      if (
        !selectedProgramNames.includes(programName) &&
        groupedPrograms.length >= maxPreferences
      ) {
        toast.error("You can only select " + maxPreferences + " programs");
        return;
      }

      // Add the new program
      setSelectedDegrees((prev) => [
        ...prev,
        {
          program_id: programId,
          program_name: programName,
          quota_name: quotaName,
          quota_id: quotaId,
          test_required: test_required,
          test_name: test_name,
        },
      ]);

      // Add the associated test if it doesn't already exist
      if (test_required === "yes" && test_name !== "Campus Test") {
        const existingTest = tests.find((test) => test.type === test_name);
        if (!existingTest) {
          setTests((prev) => [
            ...prev,
            {
              type: test_name,
              roll_no: "",
              total_marks: "",
              obtain_marks: "",
              test_date: "",
            },
          ]);
        }
      }
    }
  };
  const handleQuotaSelection = (
    programId,
    programName,
    quotaName,
    quotaId,
    test_required,
    test_name,
    eligible,
  ) => {
    // Skip toggle selection if it's Merit Quota (always pre-selected) or ineligible
    if (isMeritQuota(quotaName) || !eligible) {
      return;
    }

    // Check if the quota is already temporarily selected
    const programQuotas = tempSelectedQuotas[programId] || [];
    const isSelected = programQuotas.some(
      (quota) => quota.quota_id === quotaId,
    );

    if (isSelected) {
      // Remove the quota from temporary selection
      const updatedProgramQuotas = programQuotas.filter(
        (quota) => quota.quota_id !== quotaId,
      );

      setTempSelectedQuotas({
        ...tempSelectedQuotas,
        [programId]: updatedProgramQuotas,
      });
    } else {
      // Add the quota to temporary selection
      const updatedProgramQuotas = [
        ...programQuotas,
        {
          program_id: programId,
          program_name: programName,
          quota_name: quotaName,
          quota_id: quotaId,
          test_required: test_required || "no",
          test_name: test_name || "",
        },
      ];

      setTempSelectedQuotas({
        ...tempSelectedQuotas,
        [programId]: updatedProgramQuotas,
      });
    }
  };
  useEffect(() => {
    getApplication();
    getSubjects();
    getUniversities();
    getInstructors();
    getPreviousPrograms();
  }, [application_id]);
  useEffect(() => {
    if (!token) {
      navigate("/");
    }
  }, [token, navigate]);
  return (
    <PageLayout>
      <ToastContainer />
      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        <ApplicationBar title={barTitle} />
        <Box>
          <Stepper
            activeStep={activeStep}
            style={{ padding: "30px", overflowX: "auto" }}
          >
            {steps.map((label, index) => (
              <Step key={index}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {activeStep === steps.length ? (
            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" align="center">
                All steps completed – you are finished!
              </Typography>
              <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
                <Button onClick={handleReset}>Reset</Button>
              </Box>
            </Box>
          ) : (
            <Box sx={{ mt: 4 }}>
              <Typography variant="h4" fontWeight="bold" color="primary" gutterBottom>
                {steps[activeStep]}
              </Typography>
              <Box sx={{ mt: 2 }}>
                {activeStep === 0 && (
                  <>
                    <Typography variant="h5" sx={{ mt: 3, mb: 1, color: "text.secondary" }}>
                      Particulars of Applicant
                    </Typography>
                    <div className="row">
                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            CNIC Number
                            <span className="text-danger"> *</span>
                          </label>
                          <InputMask
                            mask="99999-9999999-9"
                            name="cnic"
                            placeholder="CNIC Number"
                            value={cnic}
                            onChange={(e) => setCnic(e.target.value)}
                            className="form-control form-control-lg"
                            // readOnly
                            required
                          />
                        </div>
                        <div className="error-message1">{formErrors.cnic}</div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Applicant Name
                            <span className="text-danger"> *</span>
                          </label>
                          <input
                            type="text"
                            name="name"
                            placeholder="Applicant Name"
                            pattern="[A-Za-z\s]+"
                            value={name}
                            onChange={(e) => {
                              if (e.target.value.startsWith(" ")) return;
                              const onlyLetters = e.target.value.replace(
                                /[^A-Za-z\s]/g,
                                "",
                              ); // remove non-letters
                              setName(onlyLetters.toUpperCase()); // convert to uppercase
                            }}
                            className="form-control form-control-lg"
                            // style={{ textTransform: "uppercase" }} // ensure visual consistency
                            required
                          />
                        </div>
                        <div className="error-message1">{formErrors.name}</div>
                      </div>
                      <div className="col-md-4">
                        <label
                          style={{ marginTop: "17px", marginLeft: "20px" }}
                        >
                          Applicant Image<span className="text-danger"> *</span>
                        </label>
                        <div className="form-outline mt-3">
                          <img
                            src={applicantImage || placeholder}
                            alt="Applicant"
                            onClick={() =>
                              handlePlaceholderClick("applicantImage")
                            }
                            style={{
                              width: "120px",
                              height: "120px",
                              objectFit: "cover",
                              cursor: "pointer",
                              border: "2px dashed #4570ea",
                              borderRadius: "12px",
                              padding: "4px",
                              transition: "all 0.3s ease",
                            }}
                            onMouseOver={(e) => (e.currentTarget.style.borderColor = "#28166f")}
                            onMouseOut={(e) => (e.currentTarget.style.borderColor = "#4570ea")}
                          />
                          <input
                            type="file"
                            ref={fileInputRefs.applicantImage}
                            accept="image/*"
                            onChange={(e) =>
                              handleImageChange(e, "applicantImage")
                            }
                            style={{ display: "none" }}
                          />
                        </div>
                        <div className="error-message1">
                          {formErrors.applicantImage}
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Document Type
                            <span className="text-danger"> *</span>
                          </label>
                          <select
                            name="documentType"
                            value={documentType}
                            onChange={(e) => setDocumentType(e.target.value)}
                            className="form-control form-control-lg"
                            required
                          >
                            <option value="cnic">CNIC</option>
                            <option value="bform">B-Form</option>
                          </select>
                        </div>
                        <div className="error-message1">
                          {formErrors.documentType}
                        </div>
                      </div>

                      <div className="col-md-4">
                        <label
                          style={{ marginTop: "17px", marginLeft: "20px" }}
                        >
                          {documentType === "cnic"
                            ? "Applicant CNIC Front"
                            : "Applicant B-Form"}
                          <span className="text-danger"> *</span>
                        </label>
                        <div className="form-outline mt-3">
                          <img
                            src={applicantCnicFront || image_picker}
                            alt="CNIC Front"
                            onClick={() =>
                              handlePlaceholderClick("applicantCnicFront")
                            }
                            style={{
                              width: "90%",
                              height: "auto",
                              cursor: "pointer",
                              borderRadius: "8px",
                              border: "2px dashed #ccc",
                            }}
                          />
                          <input
                            type="file"
                            ref={fileInputRefs.applicantCnicFront}
                            accept="image/*"
                            onChange={(e) =>
                              handleImageChange(e, "applicantCnicFront")
                            }
                            style={{ display: "none" }}
                          />
                        </div>
                        <div className="error-message1">
                          {formErrors.applicantCnicFront}
                        </div>
                      </div>
                      {documentType === "cnic" && (
                        <div className="col-md-4">
                          <label
                            style={{ marginTop: "17px", marginLeft: "20px" }}
                          >
                            Applicant CNIC Back
                            <span className="text-danger"> *</span>
                          </label>
                          <div className="form-outline mt-3">
                            <img
                              src={applicantCnicBack || image_picker}
                              alt="CNIC Back"
                              onClick={() =>
                                handlePlaceholderClick("applicantCnicBack")
                              }
                              style={{
                                width: "90%",
                                height: "auto",
                                cursor: "pointer",
                                border: "2px dashed #ccc",
                                borderRadius: "8px",
                              }}
                            />
                            <input
                              type="file"
                              ref={fileInputRefs.applicantCnicBack}
                              accept="image/*"
                              onChange={(e) =>
                                handleImageChange(e, "applicantCnicBack")
                              }
                              style={{ display: "none" }}
                            />
                          </div>
                          <div className="error-message1">
                            {formErrors.applicantCnicBack}
                          </div>
                        </div>
                      )}

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Date of Birth
                            <span className="text-danger"> *</span>
                          </label>
                          <input
                            type="date"
                            name="dateOfBirth"
                            value={dateOfBirth}
                            max={new Date().toISOString().split("T")[0]} // 👈 restricts to today or earlier
                            onChange={(e) => setDateOfBirth(e.target.value)}
                            className="form-control form-control-lg"
                            required
                          />
                        </div>
                        <div className="error-message1">
                          {formErrors.dateOfBirth}
                        </div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Age
                            <span className="text-danger"> *</span>
                          </label>
                          <input
                            type="text"
                            name="age"
                            placeholder="Age (Years)"
                            value={age}
                            readOnly
                            className="form-control form-control-lg"
                            required
                          />
                        </div>
                        <div className="error-message1">{formErrors.age}</div>
                      </div>
                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>Exact Age (Years, Months, Days)</label>
                          <input
                            type="text"
                            name="exactAge"
                            placeholder="Years, Months, Days"
                            value={exactAge}
                            readOnly
                            className="form-control form-control-lg"
                          />
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Gender
                            <span className="text-danger"> *</span>
                          </label>
                          <select
                            name="gender"
                            value={gender}
                            onChange={(e) => setGender(e.target.value)}
                            className="form-control form-control-lg"
                            required
                          >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                        <div className="error-message1">
                          {formErrors.gender}
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Marital Status
                            <span className="text-danger"> *</span>
                          </label>
                          <select
                            name="marital_status"
                            value={maritalStatus}
                            onChange={(e) => setMaritalStatus(e.target.value)}
                            className="form-control form-control-lg"
                            required
                          >
                            <option value="">Select Marital Status</option>
                            <option value="Male">Unmarried</option>
                            <option value="Female">Married</option>
                            <option value="Other">Divorced</option>
                          </select>
                        </div>
                        <div className="error-message1">
                          {formErrors.gender}
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Nationality
                            <span className="text-danger"> *</span>
                          </label>
                          <select
                            name="nationality"
                            value={nationality}
                            onChange={(e) => setNationality(e.target.value)}
                            className="form-control form-control-lg"
                            required
                          >
                            <option value="">Select Nationality</option>
                            <option value="Pakistani">Pakistani</option>
                            <option value="Overseas">Overseas</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                        <div className="error-message1">
                          {formErrors.nationality}
                        </div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>Applicant Signature</label>
                          <input
                            type="text"
                            name="name"
                            placeholder="Applicant Signature"
                            pattern="^[A-Za-z\s.'-]{2,100}$"
                            value={applicantSignature}
                            onChange={(e) => {
                              if (e.target.value.startsWith(" ")) return;
                              const cleaned = e.target.value.replace(
                                /[^A-Za-z\s.'-]/g,
                                "",
                              );
                              setApplicantSignature(cleaned.toUpperCase());
                            }}
                            className="form-control form-control-lg"
                          />
                        </div>
                        <div className="error-message1">{formErrors.name}</div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Blood Group
                            <span className="text-danger"> *</span>
                          </label>
                          <input
                            type="text"
                            name="bloodGroup"
                            placeholder="e.g. A+"
                            pattern="^(A|B|AB|O)[+-]$"
                            value={bloodGroup}
                            onChange={(e) => {
                              if (e.target.value.startsWith(" ")) return;
                              const value = e.target.value.toUpperCase();
                              if (
                                value === "" ||
                                /^(A|B|AB|O)[+-]?$/.test(value)
                              ) {
                                setBloodGroup(value);
                              }
                            }}
                            className="form-control form-control-lg"
                            required
                          />
                        </div>
                        <div className="error-message1">
                          {formErrors.bloodGroup}
                        </div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Province
                            <span className="text-danger"> *</span>
                          </label>
                          <select
                            name="province"
                            value={province}
                            onChange={(e) => setProvince(e.target.value)}
                            className="form-control form-control-lg"
                            required
                          >
                            <option value="">Select Province</option>
                            {provincesList.map((prov) => (
                              <option key={prov.id} value={prov.name}>
                                {prov.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="error-message1">
                          {formErrors.province}
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Place of Birth
                            <span className="text-danger"> *</span>
                          </label>
                          <select
                            name="domicile"
                            value={domicile}
                            onChange={(e) => setDomicile(e.target.value)}
                            className="form-control form-control-lg"
                            required
                          >
                            <option value="">Select Place of Birth</option>
                            {citiesList.map((city) => (
                              <option key={city.id} value={city.name}>
                                {city.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="error-message1">
                          {formErrors.domicile}
                        </div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Religion
                            <span className="text-danger"> *</span>
                          </label>
                          <select
                            name="religion"
                            value={religion}
                            onChange={(e) => setReligion(e.target.value)}
                            className="form-control form-control-lg"
                            required
                          >
                            <option value="">Select Religion</option>
                            <option value="Muslim">Muslim</option>
                            <option value="Non-Muslim">Non-Muslim</option>
                          </select>
                        </div>
                        <div className="error-message1">
                          {formErrors.religion}
                        </div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            District Province
                            <span className="text-danger"> *</span>
                          </label>
                          <select
                            name="districtProvince"
                            value={districtProvince}
                            onChange={(e) => {
                              const selectedProv = e.target.value;
                              setDistrictProvince(selectedProv);
                              setDomicileDistrict("");
                              setDistrictCity("");
                            }}
                            className="form-control form-control-lg"
                            required
                          >
                            <option value="">Select District Province</option>
                            {pakistanProvinces.map((prov) => (
                              <option key={prov} value={prov}>
                                {prov}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="error-message1">
                          {formErrors.districtProvince}
                        </div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Domicile District
                            <span className="text-danger"> *</span>
                          </label>
                          <select
                            name="domicileDistrict"
                            value={domicileDistrict}
                            onChange={(e) => {
                              const selectedDist = e.target.value;
                              setDomicileDistrict(selectedDist);
                              setDistrictCity("");
                            }}
                            className="form-control form-control-lg"
                            required
                            disabled={!districtProvince}
                          >
                            <option value="">
                              {districtProvince
                                ? "Select Domicile District"
                                : "Select Province First"}
                            </option>
                            {getDistrictsByProvince(districtProvince).map(
                              (dist) => (
                                <option key={dist} value={dist}>
                                  {dist}
                                </option>
                              ),
                            )}
                          </select>
                        </div>
                        <div className="error-message1">
                          {formErrors.domicileDistrict}
                        </div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            District City
                            <span className="text-danger"> *</span>
                          </label>
                          <select
                            name="districtCity"
                            value={districtCity}
                            onChange={(e) => setDistrictCity(e.target.value)}
                            className="form-control form-control-lg"
                            required
                            disabled={!domicileDistrict}
                          >
                            <option value="">
                              {domicileDistrict
                                ? "Select District City"
                                : "Select District First"}
                            </option>
                            {getCitiesByDistrict(
                              districtProvince,
                              domicileDistrict,
                            ).map((city) => (
                              <option key={city} value={city}>
                                {city}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="error-message1">
                          {formErrors.districtCity}
                        </div>
                      </div>
                    </div>
                    <Typography variant="h4" className="mt-3">
                      Particulars of Father/Guardian
                    </Typography>
                    <div className="row">
                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Father/Guardian Name
                            <span className="text-danger"> *</span>
                          </label>
                          <input
                            type="text"
                            name="fatherName"
                            placeholder="Father Name"
                            value={fatherName}
                            onChange={(e) => {
                              if (e.target.value.startsWith(" ")) return;
                              const onlyLetters = e.target.value.replace(
                                /[^A-Za-z\s]/g,
                                "",
                              );
                              setFatherName(onlyLetters.toUpperCase());
                            }}
                            className="form-control form-control-lg"
                            required
                          />
                        </div>
                        <div className="error-message1">
                          {formErrors.fatherName}
                        </div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Mother Name
                            <span className="text-danger"> *</span>
                          </label>
                          <input
                            type="text"
                            name="motherName"
                            placeholder="Mother Name"
                            value={motherName}
                            onChange={(e) => {
                              if (e.target.value.startsWith(" ")) return;
                              const onlyLetters = e.target.value.replace(
                                /[^A-Za-z\s]/g,
                                "",
                              ); // allow only letters & spaces
                              setMotherName(onlyLetters.toUpperCase()); // convert to uppercase
                            }}
                            className="form-control form-control-lg"
                            required
                          />
                        </div>
                        <div className="error-message1">
                          {formErrors.motherName}
                        </div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Father/Guardian Occupation
                            <span className="text-danger"> *</span>
                          </label>
                          <input
                            type="text"
                            name="fatherOccupation"
                            placeholder="Father/Guardian Occupation"
                            value={fatherOccupation}
                            onChange={(e) => {
                              if (e.target.value.startsWith(" ")) return;
                              const onlyLetters = e.target.value.replace(
                                /[^A-Za-z\s]/g,
                                "",
                              );
                              setFatherOccupation(onlyLetters);
                            }}
                            className="form-control form-control-lg"
                            required
                          />
                        </div>
                        <div className="error-message1">
                          {formErrors.fatherOccupation}
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Father/Guardian CNIC Number
                            <span className="text-danger"> *</span>
                          </label>
                          <InputMask
                            mask="99999-9999999-9"
                            name="fatherCnic"
                            placeholder="Father/Guardian CNIC Number"
                            value={fatherCnic}
                            onChange={(e) => setFatherCnic(e.target.value)}
                            className="form-control form-control-lg"
                            required
                          />
                        </div>
                        <div className="error-message1">
                          {formErrors.fatherCnic}
                        </div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Father/Guardian Income
                            <span className="text-danger"> *</span>
                          </label>
                          <input
                            type="text"
                            name="fatherIncome"
                            placeholder="Father/Guardian Income"
                            value={fatherIncome}
                            onChange={(e) => {
                              const onlyNumbers = e.target.value.replace(
                                /[^0-9]/g,
                                "",
                              );
                              setFatherIncome(onlyNumbers);
                            }}
                            className="form-control form-control-lg"
                            required
                          />
                        </div>
                        <div className="error-message1">
                          {formErrors.fatherIncome}
                        </div>
                      </div>

                      <div className="col-md-4">
                        <label
                          style={{ marginTop: "17px", marginLeft: "20px" }}
                        >
                          Father/Guardian CNIC Front
                          <span className="text-danger"> *</span>
                        </label>
                        <div className="form-outline mt-3">
                          <img
                            src={fatherCnicFront || image_picker}
                            alt="Father CNIC Front"
                            onClick={() =>
                              handlePlaceholderClick("fatherCnicFront")
                            }
                            style={{
                              width: "90%",
                              height: "auto",
                              cursor: "pointer",
                              borderRadius: "8px",
                              border: "2px dashed #ccc",
                            }}
                          />
                          <input
                            type="file"
                            ref={fileInputRefs.fatherCnicFront}
                            accept="image/*"
                            onChange={(e) =>
                              handleImageChange(e, "fatherCnicFront")
                            }
                            style={{ display: "none" }}
                          />
                        </div>
                        <div className="error-message1">
                          {formErrors.fatherCnicFront}
                        </div>
                      </div>

                      <div className="col-md-4">
                        <label
                          style={{ marginTop: "17px", marginLeft: "20px" }}
                        >
                          Father/Guardian CNIC Back
                        </label>
                        <div className="form-outline mt-3">
                          <img
                            src={fatherCnicBack || image_picker}
                            alt="Father CNIC Back"
                            onClick={() =>
                              handlePlaceholderClick("fatherCnicBack")
                            }
                            style={{
                              width: "90%",
                              height: "auto",
                              cursor: "pointer",
                              borderRadius: "8px",
                              border: "2px dashed #ccc",
                            }}
                          />
                          <input
                            type="file"
                            ref={fileInputRefs.fatherCnicBack}
                            accept="image/*"
                            onChange={(e) =>
                              handleImageChange(e, "fatherCnicBack")
                            }
                            style={{ display: "none" }}
                          />
                        </div>
                        <div className="error-message1">
                          {formErrors.fatherCnicBack}
                        </div>
                      </div>
                      {/* {application_type != "Undergraduate" && (
                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>BZU Registration</label>
                          <input
                            type="text"
                            name="bzuRegistration"
                            placeholder="BZU Registration"
                            value={bzuRegistration}
                            onChange={(e) => setBzuRegistration(e.target.value)}
                            className="form-control form-control-lg"
                            required
                          />
                        </div>
                        <div className="error-message1">
                          {formErrors.bzuRegistration}
                        </div>
                      </div>
                    )} */}
                    </div>
                    <Typography variant="h4" className="mt-3">
                      Contact Details
                    </Typography>
                    <div className="row">
                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Present Address
                            <span className="text-danger"> *</span>
                          </label>
                          <input
                            type="text"
                            name="currentAddress"
                            placeholder="Current Address"
                            value={currentAddress}
                            onChange={(e) => {
                              if (e.target.value.startsWith(" ")) return;
                              setCurrentAddress(e.target.value);
                            }}
                            className="form-control form-control-lg"
                            required
                          />
                        </div>
                        <div className="error-message1">
                          {formErrors.currentAddress}
                        </div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Permanent Address
                            <span className="text-danger"> *</span>
                          </label>
                          <input
                            type="text"
                            name="permanentAddress"
                            placeholder="Permanent Address"
                            value={permanentAddress}
                            onChange={(e) => {
                              if (e.target.value.startsWith(" ")) return;
                              setPermanentAddress(e.target.value);
                            }}
                            className="form-control form-control-lg"
                            required
                          />
                        </div>
                        <div className="error-message1">
                          {formErrors.permanentAddress}
                        </div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Postal Address
                            <span className="text-danger"> *</span>
                          </label>
                          <input
                            type="text"
                            name="postalAddress"
                            placeholder="Postal Address"
                            value={postalAddress}
                            onChange={(e) => {
                              if (e.target.value.startsWith(" ")) return;
                              setPostalAddress(e.target.value);
                            }}
                            className="form-control form-control-lg"
                            required
                          />
                        </div>
                        <div className="error-message1">
                          {formErrors.postalAddress}
                        </div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>Telephone Number</label>
                          <InputMask
                            mask="(999) 999-9999"
                            name="telNo"
                            placeholder="(123) 456-7890"
                            value={telNo}
                            onChange={(e) => setTelNo(e.target.value)}
                            className="form-control form-control-lg"
                            required
                          />
                        </div>
                        <div className="error-message1">{formErrors.telNo}</div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Father/Guardian Cell Number
                            <span className="text-danger"> *</span>
                          </label>
                          <InputMask
                            mask="9999-9999999"
                            name="fatherCellNo"
                            placeholder="Father/Guardian Cell Number"
                            value={fatherCellNo}
                            onChange={(e) => setFatherCellNo(e.target.value)}
                            className="form-control form-control-lg"
                            required
                          />
                        </div>
                        <div className="error-message1">
                          {formErrors.fatherCellNo}
                        </div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Mobile Number
                            <span className="text-danger"> *</span>
                          </label>
                          <InputMask
                            mask="9999-9999999"
                            name="applicantCellNo"
                            placeholder="Applicant Mobile Number"
                            value={applicantCellNo}
                            onChange={(e) => setApplicantCellNo(e.target.value)}
                            className="form-control form-control-lg"
                            required
                          />
                        </div>
                        <div className="error-message1">
                          {formErrors.applicantCellNo}
                        </div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Do you need Hostel?
                            <span className="text-danger"> *</span>
                          </label>
                          <select
                            name="placeOfStay"
                            value={placeOfStay}
                            onChange={(e) => setPlaceOfStay(e.target.value)}
                            className="form-control form-control-lg"
                            required
                          >
                            <option value="">Select Option</option>
                            <option value="Own Hostel">No</option>
                            <option value="University Hostel">Yes</option>
                          </select>
                        </div>
                        <div className="error-message1">
                          {formErrors.placeOfStay}
                        </div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Do you need a Mess?
                            <span className="text-danger"> *</span>
                          </label>
                          <select
                            name="needMess"
                            value={needMess}
                            onChange={(e) => setNeedMess(e.target.value)}
                            className="form-control form-control-lg"
                            required
                          >
                            <option value="">Select Option</option>
                            <option value="No">No</option>
                            <option value="Yes">Yes</option>
                          </select>
                        </div>
                        <div className="error-message1">
                          {formErrors.needMess}
                        </div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Hafiz e Quran
                            <span className="text-danger"> *</span>
                          </label>
                          <select
                            name="hafizQuran"
                            value={hafizQuran}
                            onChange={(e) => setHafizQuran(e.target.value)}
                            className="form-control form-control-lg"
                            required
                          >
                            <option value="">Select Hafiz e Quran</option>
                            <option value="Yes">Yes</option>
                            <option value="No">No</option>
                          </select>
                        </div>
                        <div className="error-message1">
                          {formErrors.hafizQuran}
                        </div>
                      </div>
                      {/* <div className="col-md-4">
                      <div className="form-outline mt-3">
                        <label>Do you claim any disability?</label>
                        <div className="d-flex gap-3">
                          <label>
                            <input
                              type="radio"
                              name="disabled"
                              value="yes"
                              checked={isDisabled === "yes"}
                              onChange={() => setIsDisabled("yes")}
                            />{" "}
                            Yes
                          </label>
                          <label>
                            <input
                              type="radio"
                              name="disabled"
                              value="no"
                              checked={isDisabled === "no"}
                              onChange={() => setIsDisabled("no")}
                            />{" "}
                            No
                          </label>
                        </div>
                      </div>
                    </div> */}

                      {isDisabled === "yes" && (
                        <div className="col-md-4">
                          <div className="form-outline mt-3">
                            <label>Enter Your Disability</label>
                            <input
                              type="text"
                              name="disability"
                              placeholder="Disability"
                              value={disability}
                              onChange={(e) => {
                                if (e.target.value.startsWith(" ")) return;
                                setDisability(e.target.value);
                              }}
                              className="form-control form-control-lg"
                            />
                          </div>
                        </div>
                      )}
                      {/* <div className="col-md-12 mt-3 mb-3">
                      <Typography variant="h4">
                        Emergency Contact Information
                      </Typography>
                    </div>
                    <div className="col-md-4">
                      <div className="form-outline mt-3">
                        <label>
                          Emergency Contact Name
                          <span className="text-danger"> *</span>
                        </label>
                        <input
                          type="text"
                          name="emergencyContactName"
                          placeholder="Emergency Contact Name"
                          value={emergencyContactName}
                          onChange={(e) => {
                            const onlyLetters = e.target.value.replace(
                              /[^A-Za-z\s]/g,
                              ""
                            );
                            setEmergencyContactName(onlyLetters);
                          }}
                          className="form-control form-control-lg"
                          required
                        />
                      </div>
                      <div className="error-message1">
                        {formErrors.emergencyContactName}
                      </div>
                    </div> */}

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Landline Number
                            <span className="text-danger"> *</span>
                          </label>
                          <InputMask
                            mask="9999-9999999"
                            name="emergencyContactCellNo"
                            placeholder="Landline Number"
                            value={emergencyContactCellNo}
                            onChange={(e) =>
                              setEmergencyContactCellNo(e.target.value)
                            }
                            className="form-control form-control-lg"
                            required
                          />
                        </div>
                        <div className="error-message1">
                          {formErrors.emergencyContactCellNo}
                        </div>
                      </div>

                      <div className="col-md-4">
                        <div className="form-outline mt-3">
                          <label>
                            Mark of Identification
                            <span className="text-danger"> *</span>
                          </label>
                          <input
                            name="markOfIdentification"
                            placeholder="Mark of Identification"
                            value={markOfIdentification}
                            onChange={(e) => {
                              if (e.target.value.startsWith(" ")) return;
                              setMarkOfIdentification(e.target.value);
                            }}
                            className="form-control form-control-lg"
                            required
                          />
                        </div>
                        <div className="error-message1">
                          {formErrors.markOfIdentification}
                        </div>
                      </div>
                      {quotaNames.length > 0 &&
                        quotaNames.some((name) =>
                          ["Rural Sindh", "PCSIR Employee Quota"].includes(
                            name,
                          ),
                        ) && (
                          <div className="mt-4 p-4 border rounded shadow-sm bg-light">
                            {/* Heading */}
                            <h5 className="mb-3 fw-bold text-primary">
                              Domicile Documents
                            </h5>

                            {/* File Input */}
                            <div className="mb-3">
                              <label className="form-label">
                                Upload Supporting Documents (PDF / Images)
                              </label>

                              <input
                                type="file"
                                multiple
                                onChange={(e) => {
                                  console.log("🎯 Input onChange triggered");
                                  handleMultipleFileUploads(
                                    e,
                                    setDomicileFiles,
                                  );
                                }}
                              />
                            </div>
                            {domicileFiles.length > 0 && (
                              <div className="mt-3">
                                <h6>
                                  📂 Domicile Documents ({domicileFiles.length})
                                </h6>

                                <ul className="list-group">
                                  {domicileFiles.map((file, index) => (
                                    <li
                                      key={index}
                                      className="list-group-item d-flex justify-content-between align-items-center"
                                    >
                                      <span>{file.name}</span>

                                      <button
                                        type="button"
                                        className="btn btn-sm btn-danger"
                                        onClick={() =>
                                          setDomicileFiles((prev) =>
                                            prev.filter((_, i) => i !== index),
                                          )
                                        }
                                      >
                                        Remove
                                      </button>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        )}
                      <div style={{ padding: "20px" }}>
                        {applicationReferences?.domicile_documents?.length ===
                        0 ? (
                          <p style={{ textAlign: "center", color: "#777" }}>
                            No documents found
                          </p>
                        ) : (
                          <div
                            style={{
                              display: "grid",
                              gridTemplateColumns:
                                "repeat(auto-fill, minmax(220px, 1fr))",
                              gap: "20px",
                            }}
                          >
                            {applicationReferences?.domicile_documents?.map(
                              (doc, index) => {
                                const isImage = /\.(jpeg|jpg|png|gif)$/i.test(
                                  doc.file,
                                );
                                const isPDF = /\.pdf$/i.test(doc.file);

                                return (
                                  <div
                                    key={index}
                                    style={{
                                      border: "1px solid #eee",
                                      borderRadius: "12px",
                                      padding: "12px",
                                      boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
                                      background: "#fff",
                                      transition: "0.2s",
                                    }}
                                  >
                                    {/* Preview */}
                                    <div
                                      style={{
                                        marginBottom: "10px",
                                        textAlign: "center",
                                      }}
                                    >
                                      {isImage ? (
                                        <img
                                          src={doc.file}
                                          alt={doc.name}
                                          style={{
                                            width: "100%",
                                            height: "150px",
                                            objectFit: "cover",
                                            borderRadius: "8px",
                                          }}
                                        />
                                      ) : (
                                        <div
                                          style={{
                                            height: "150px",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            background: "#f5f5f5",
                                            borderRadius: "8px",
                                            fontSize: "40px",
                                          }}
                                        >
                                          📄
                                        </div>
                                      )}
                                    </div>

                                    {/* File Name */}
                                    <p
                                      style={{
                                        fontSize: "14px",
                                        fontWeight: "500",
                                        marginBottom: "10px",
                                        whiteSpace: "nowrap",
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                      }}
                                      title={doc.name}
                                    >
                                      {doc.name}
                                    </p>

                                    {/* Actions */}
                                    <div
                                      style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                      }}
                                    >
                                      <a
                                        href={doc.file}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                          fontSize: "13px",
                                          color: "#007bff",
                                          textDecoration: "none",
                                        }}
                                      >
                                        View
                                      </a>
                                    </div>
                                  </div>
                                );
                              },
                            )}
                          </div>
                        )}
                      </div>
                      {/* <div className="col-md-4">
                      <div className="form-outline mt-3">
                        <label>
                          Emergency Contact Address
                          <span className="text-danger"> *</span>
                        </label>
                        <input
                          type="text"
                          name="emergencyContactAddress"
                          placeholder="Emergency Contact Address"
                          value={emergencyContactAddress}
                          onChange={(e) =>
                            setEmergencyContactAddress(e.target.value)
                          }
                          className="form-control form-control-lg"
                          required
                        />
                      </div>
                      <div className="error-message1">
                        {formErrors.emergencyContactAddress}
                      </div>
                    </div> */}
                    </div>
                  </>
                )}
                {activeStep === 1 && (
                  <div className="row">
                    {academics.map((academic, index) => (
                      <div key={index} className="col-md-12 box mt-3 mb-3 p-3">
                        {/* -------------- Dynamic Heading based on Selected Type -------------- */}
                        <div className="text-center">
                          {(() => {
                            if (!academic.type) return null;
                            const matchedLevel = previousProgramLevels.find(
                              (lvl) => lvl.code === academic.type,
                            );
                            const headingText =
                              matchedLevel?.heading ||
                              matchedLevel?.name ||
                              academic.type;
                            return (
                              <>
                                <Typography variant="h5">
                                  {headingText}{" "}
                                  {academic.type === "inter" &&
                                    application_type === "Undergraduate" && (
                                      <b className="text-danger">
                                        (Kindly Enter Details for 1st Part Only)
                                      </b>
                                    )}
                                </Typography>
                                <Divider />
                              </>
                            );
                          })()}
                        </div>

                        {/* ---------------- Row 0 - Select Type ---------------- */}
                        <div className="row mb-3">
                          <div className="col-md-4">
                            <label>
                              Degree Level
                              <span className="text-danger"> *</span>
                            </label>
                            <select
                              className="form-control"
                              value={academic.type}
                              onChange={(e) =>
                                handleAcademicChange(
                                  index,
                                  "type",
                                  e.target.value,
                                )
                              }
                            >
                              <option value="">Select Type</option>
                              {previousProgramLevels.map((lvl) => (
                                <option key={lvl.id || lvl.code} value={lvl.code}>
                                  {lvl.name}
                                </option>
                              ))}
                              {academic.type &&
                                !previousProgramLevels.some(
                                  (lvl) => lvl.code === academic.type,
                                ) && (
                                  <option value={academic.type}>
                                    {academic.type}
                                  </option>
                                )}
                            </select>
                          </div>
                        </div>

                        {/* ---------------- Row 1 ---------------- */}
                        <div className="row">
                          <div className="col-md-4">
                            <label>
                              Degree<span className="text-danger"> *</span>
                            </label>
                            <select
                              value={academic.degree}
                              onChange={(e) =>
                                handleAcademicChange(
                                  index,
                                  "degree",
                                  e.target.value,
                                )
                              }
                              className="form-control"
                              disabled={!academic.type}
                            >
                              <option value="">Select Degree</option>
                              {previousPrograms
                                .filter((p) => p.type === academic.type)
                                .map((p) => (
                                  <option key={p.id} value={p.name}>
                                    {p.name}
                                  </option>
                                ))}
                              {academic.degree &&
                                !previousPrograms.some(
                                  (p) =>
                                    p.type === academic.type &&
                                    p.name === academic.degree,
                                ) && (
                                  <option value={academic.degree}>
                                    {academic.degree}
                                  </option>
                                )}
                            </select>
                          </div>

                          <div className="col-md-4">
                            <label>
                              Board / Institute
                              <span className="text-danger"> *</span>
                            </label>
                            <select
                              value={academic.board}
                              onChange={(e) =>
                                handleAcademicChange(
                                  index,
                                  "board",
                                  e.target.value,
                                )
                              }
                              className="form-control"
                            >
                              <option value="">Select Board / Institute</option>
                              {universities.map((u) => (
                                <option key={u.id} value={u.name}>
                                  {u.name}
                                </option>
                              ))}
                              {!universities.some(
                                (u) => u.name === academic.board,
                              ) &&
                                academic.board && (
                                  <option value={academic.board}>
                                    {academic.board}
                                  </option>
                                )}
                            </select>
                          </div>

                          <div className="col-md-4">
                            <label>
                              Year<span className="text-danger"> *</span>
                            </label>
                            <select
                              className="form-control"
                              value={academic.year}
                              onChange={(e) =>
                                handleAcademicChange(
                                  index,
                                  "year",
                                  e.target.value,
                                )
                              }
                            >
                              <option value="">Select Year</option>
                              {Array.from(
                                { length: new Date().getFullYear() - 1980 + 1 },
                                (_, i) => new Date().getFullYear() - i,
                              ).map((year) => (
                                <option key={year} value={year}>
                                  {year}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* ---------------- Row 2 ---------------- */}
                        <div className="row mt-2">
                          <div className="col-md-4">
                            <label>
                              Roll / Reg. No
                              <span className="text-danger"> *</span>
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              value={academic.roll_no}
                              onChange={(e) =>
                                handleAcademicChange(
                                  index,
                                  "roll_no",
                                  e.target.value,
                                )
                              }
                              placeholder="Enter Roll / Reg. No"
                            />
                          </div>

                          <div className="col-md-4">
                            <label>
                              Exam System<span className="text-danger"> *</span>
                            </label>
                            <select
                              className="form-control"
                              value={academic.exam_system}
                              onChange={(e) =>
                                handleAcademicChange(
                                  index,
                                  "exam_system",
                                  e.target.value,
                                )
                              }
                            >
                              <option value="Annual">Annual</option>
                              <option value="Semester">Semester</option>
                            </select>
                          </div>

                          <div className="col-md-4">
                            <label>
                              Division<span className="text-danger"> *</span>
                            </label>
                            <select
                              className="form-control"
                              value={academic.division}
                              onChange={(e) =>
                                handleAcademicChange(
                                  index,
                                  "division",
                                  e.target.value,
                                )
                              }
                            >
                              <option value="">Select Division</option>
                              <option value="1st">1st</option>
                              <option value="2nd">2nd</option>
                              <option value="3rd">3rd</option>
                            </select>
                          </div>
                        </div>

                        <div className="col-md-4 d-flex align-items-center mt-4">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              checked={academic.is_result_awaitng || false}
                              onChange={(e) =>
                                handleAcademicChange(
                                  index,
                                  "is_result_awaitng",
                                  e.target.checked,
                                )
                              }
                              id={`awaiting-${index}`}
                            />
                            <label
                              className="form-check-label ms-2"
                              htmlFor={`awaiting-${index}`}
                            >
                              Result Awaiting?
                            </label>
                          </div>
                        </div>

                        {/* ---------------- Row 3 ---------------- */}
                        <div className="row mt-2">
                          <div className="col-md-4">
                            <label>
                              {academic.exam_system === "Semester"
                                ? "Total CGPA"
                                : "Total Marks"}
                              <span className="text-danger"> *</span>
                            </label>
                            <input
                              type="number"
                              className="form-control"
                              placeholder={
                                academic.exam_system === "Semester"
                                  ? "Total CGPA"
                                  : "Total Marks"
                              }
                              value={academic.total_marks}
                              onChange={(e) =>
                                handleAcademicChange(
                                  index,
                                  "total_marks",
                                  e.target.value,
                                )
                              }
                            />
                          </div>

                          <div className="col-md-4">
                            <label>
                              {academic.exam_system === "Semester"
                                ? "Obtained CGPA"
                                : "Obtained Marks"}
                              {!academic.is_result_awaitng && (
                                <span className="text-danger"> *</span>
                              )}
                            </label>
                            <input
                              type="number"
                              className="form-control"
                              placeholder={
                                academic.exam_system === "Semester"
                                  ? "Obtained CGPA"
                                  : "Obtained Marks"
                              }
                              value={
                                academic.is_result_awaitng
                                  ? ""
                                  : academic.obtain_marks
                              }
                              onChange={(e) =>
                                handleAcademicChange(
                                  index,
                                  "obtain_marks",
                                  e.target.value,
                                )
                              }
                              disabled={academic.is_result_awaitng}
                            />
                          </div>

                          <div className="col-md-4">
                            <label>
                              Result Attachment
                              <span className="text-danger"> *</span>
                            </label>
                            <input
                              type="file"
                              accept=".png,.jpeg,.jpg,.pdf"
                              className="form-control"
                              onChange={(e) => handleFileUpload(index, e)}
                            />
                            {academic.result && (
                              <small>
                                <a
                                  href={academic.result}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  View Uploaded File
                                </a>
                              </small>
                            )}
                          </div>
                        </div>

                        {/* ---------------- Subjects Section ---------------- */}
                        <div className="mt-3 mb-2">
                          <h6 className="text-primary">Subjects</h6>
                        </div>
                        {/* {academic.type === "matric" ? (
                          mandatorySubjects?.map((mandatory, sIndex) => {
                            const subForFilter = academic.subjects ? academic.subjects : subjects;
                            const subject = subForFilter.find((s) => s.id === mandatory.id) || {};
                            console.log("Subject: ", subject)
                            return (
                              <div key={sIndex} className="row mb-2">
                                <div className="col-md-4">
                                  <label>Subject</label>
                                  <select
                                    className="form-control"
                                    value={mandatory.name || ""}
                                    disabled={true}
                                  >
                                    <option value="">Select Subject</option>
                                    {subjects?.map((sub) => (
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
                                    value={subject.total_marks || ""}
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
                                    value={subject.obtain_marks || ""}
                                    onChange={(e) =>
                                      handleSubjectChange(index, sIndex, "obtain_marks", e.target.value)
                                    }
                                  />
                                </div>

                                <div className="col-md-2 d-flex align-items-end">
                                  <button
                                    type="button"
                                    className="btn btn-danger btn-sm"
                                    disabled={true}
                                  >
                                    ×
                                  </button>
                                </div>
                              </div>
                            );
                          })
                        ) : null} */}
                        {academic.subjects.map((subject, sIndex) => (
                          <div key={sIndex} className="row mb-2">
                            <div className="col-md-4">
                              <label>Subject</label>
                              <select
                                className="form-control"
                                value={subject.name}
                                disabled={
                                  academic.degree == "Matric" &&
                                  [
                                    "Mathematics",
                                    "English",
                                    "Physics",
                                  ].includes(subject.name)
                                }
                                onChange={(e) =>
                                  handleSubjectChange(
                                    index,
                                    sIndex,
                                    "name",
                                    e.target.value,
                                  )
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
                                  handleSubjectChange(
                                    index,
                                    sIndex,
                                    "total_marks",
                                    e.target.value,
                                  )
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
                                  handleSubjectChange(
                                    index,
                                    sIndex,
                                    "obtain_marks",
                                    e.target.value,
                                  )
                                }
                              />
                            </div>
                            <div className="col-md-2 d-flex align-items-end">
                              <button
                                type="button"
                                className="btn btn-danger btn-sm"
                                disabled={
                                  academic.degree == "Matric" &&
                                  [
                                    "Mathematics",
                                    "English",
                                    "Physics",
                                  ].includes(subject.name)
                                }
                                onClick={() =>
                                  handleRemoveSubject(index, sIndex)
                                }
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

                        {index > 0 && (
                          <div className="text-end mt-2">
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              onClick={() => handleRemoveAcademic(index)}
                            >
                              Remove Record
                            </button>
                          </div>
                        )}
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
                  </div>
                )}

                {activeStep === 2 &&
                  (programLoading ? (
                    <div className="text-center">
                      <CircularProgress />
                      <Typography variant="h6" className="mt-3">
                        Please Wait Eligibility Criteria Checking ...
                      </Typography>
                    </div>
                  ) : (
                    <div className="mt-3">
                      {/* Preferences Section */}
                      <div className="row mb-5">
                        <div className="col-md-12">
                          {/* <Typography variant="h5" className="text-danger mb-3">
                            Note: You can select up to {maxPreferences} program
                            preferences. The fee is {onlinePrice} PKR for the
                            first {includedPreferences} preferences, and{" "}
                            {extraPricePerPreference} PKR for each additional
                            preference beyond the first {includedPreferences}.
                          </Typography>
                          <Typography variant="h5" className="text-danger mb-3">
                            Eligibility: You can apply to any program (Faculty
                            of Arts & Social Sciences / Science / Engineering /
                            Agriculture) if you have completed F.Sc (Pre-Medical
                            / Pre-Engineering), A-Level (Pre-Medical /
                            Pre-Engineering), or ICS.
                          </Typography> */}
                        </div>
                        <div className="col-md-12 mb-2 box p-3 bg-light">
                          <Typography variant="h5" className="mb-3">
                            Program Preferences
                          </Typography>

                          {Object.entries(groupedSelectedDegrees).length > 0 ? (
                            Object.entries(groupedSelectedDegrees).map(
                              ([baseProgramName, details], index) => {
                                // Get program type and enable_course_work_option from the first degree in this group
                                const programType =
                                  details.degrees && details.degrees.length > 0
                                    ? details.degrees[0].program_type
                                    : null;

                                const enableCourseWorkOption =
                                  details.degrees && details.degrees.length > 0
                                    ? details.degrees[0]
                                        .enable_course_work_option
                                    : 0;

                                const getProgramTypeDisplay = (type) => {
                                  if (!type) return "";
                                  switch (type) {
                                    case "research":
                                      return "Research Work";
                                    case "course":
                                      return "Course Work";
                                    default:
                                      return type;
                                  }
                                };

                                return (
                                  <div key={index}>
                                    <div>
                                      <div className="row mb-3 align-items-center bg-white p-2 rounded shadow-sm">
                                        {/* ... drag and drop handlers ... */}
                                        <div className="col-md-1 d-flex align-items-center justify-content-center">
                                          <div
                                            style={{
                                              cursor: "grab",
                                              padding: "5px",
                                              color: "#666",
                                              fontSize: "18px",
                                            }}
                                            title="Drag to reorder"
                                          >
                                            ⋮⋮
                                          </div>
                                        </div>
                                        <div className="col-md-8">
                                          <li>
                                            {index + 1}. {baseProgramName}{" "}
                                            {/* Display program type only if enable_course_work_option is 1 */}
                                            {programType &&
                                              enableCourseWorkOption === 1 && (
                                                <span
                                                  className="badge bg-info text-white me-2"
                                                  style={{ fontSize: "12px" }}
                                                >
                                                  {getProgramTypeDisplay(
                                                    programType,
                                                  )}
                                                </span>
                                              )}
                                            {/* Display sessions if there are multiple */}
                                            {details.sessions.size > 1 ? (
                                              <span className="text-secondary">
                                                (
                                                {Array.from(
                                                  details.sessions,
                                                ).join(", ")}
                                                )
                                              </span>
                                            ) : details.sessions.size === 1 &&
                                              Array.from(
                                                details.sessions,
                                              )[0] !== "Default" ? (
                                              <span className="text-secondary">
                                                (
                                                {
                                                  Array.from(
                                                    details.sessions,
                                                  )[0]
                                                }
                                                )
                                              </span>
                                            ) : null}
                                            {" - "}
                                            {Array.from(details.quotas).join(
                                              ", ",
                                            )}
                                          </li>
                                        </div>
                                        <div className="col-md-3 d-flex justify-content-end">
                                          <IconButton
                                            onClick={() =>
                                              handleDeleteProgram(
                                                baseProgramName,
                                              )
                                            }
                                            color="error"
                                            size="small"
                                            title="Delete"
                                          >
                                            <DeleteIcon />
                                          </IconButton>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                );
                              },
                            )
                          ) : (
                            <div className="alert alert-info">
                              Please Scroll Down to select your program. and
                              then click on Apply Program. After that, you can
                              come back here to set your preferences.
                            </div>
                          )}
                        </div>
                      </div>
                      {Object.entries(groupedSelectedDegrees).length > 0 && (
                        <div className="box text-center mb-3">
                          <Typography
                            variant="h4"
                            className="ms-3 text-success"
                          >
                            Reorder the programs by dragging them up or down to
                            set your preferences.
                          </Typography>
                        </div>
                      )}

                      {/* Filter Section */}
                      <div className="row mb-4">
                        <div className="col-md-4 mb-2">
                          <label className="form-label">Campus</label>
                          <Select
                            value={applicationCampusId}
                            // onChange={handleCampusChange}
                            options={campuses}
                            isClearable
                            placeholder="Select Campus"
                            className="basic-select"
                            classNamePrefix="select"
                            isDisabled="true"
                          />
                        </div>

                        <div className="col-md-4 mb-2">
                          <label className="form-label">Faculty</label>
                          <Select
                            value={selectedFaculty}
                            onChange={handleFacultyChange}
                            options={faculties}
                            isClearable
                            placeholder="Select Faculty"
                            className="basic-select"
                            classNamePrefix="select"
                            isDisabled={!selectedCampus}
                          />
                        </div>

                        <div className="col-md-4 mb-2">
                          <label className="form-label">Department</label>
                          <Select
                            value={selectedDepartment}
                            onChange={handleDepartmentChange}
                            options={departments}
                            isClearable
                            placeholder="Select Department"
                            className="basic-select"
                            classNamePrefix="select"
                            isDisabled={!selectedFaculty}
                          />
                        </div>
                      </div>

                      <div className="row mb-3">
                        <div className="col-md-9">
                          <input
                            type="text"
                            className="form-control form-control-lg"
                            placeholder="Search Program"
                            value={searchQuery}
                            onChange={handleSearchChange}
                          />
                        </div>
                        <div className="col-md-3">
                          <button
                            className="btn btn-secondary btn-lg w-100"
                            onClick={resetFilters}
                          >
                            Reset Filters
                          </button>
                        </div>
                      </div>

                      {/* Programs Section */}
                      {degrees.map((degree) => {
                        // Get the temporary selected quotas for this program
                        const programQuotas =
                          tempSelectedQuotas[degree.program_id] || [];
                        const selectedQuotaNames = programQuotas.map(
                          (q) => q.quota_name,
                        );

                        // Separate quotas into priority and other categories
                        const priorityQuotas = degree.criterias.filter(
                          (quota) =>
                            isMeritQuota(quota.quota_name) ||
                            isSelfFinanceQuota(quota.quota_name),
                        );
                        const otherQuotas = degree.criterias.filter(
                          (quota) =>
                            !isMeritQuota(quota.quota_name) &&
                            !isSelfFinanceQuota(quota.quota_name),
                        );

                        // State to control visibility of other quotas (you'll need to add this state in your component)
                        // const [showAllQuotas, setShowAllQuotas] = useState({});
                        const showAllForThisProgram =
                          showAllQuotas[degree.program_id] || false;

                        return (
                          <div
                            key={degree.program_id}
                            className="row box mt-3 p-3 bg-light rounded shadow-sm"
                          >
                            {/* Degree Name and Apply Button */}
                            <div className="col-md-8">
                              <Typography variant="h5">
                                {degree.program_name}
                              </Typography>
                              <Typography
                                variant="body"
                                style={{ fontSize: "16px" }}
                              >
                                {degree.faculty_name}
                              </Typography>
                              <br />
                              <Typography
                                variant="body"
                                style={{ fontSize: "16px" }}
                              >
                                {degree.department_name}
                              </Typography>
                            </div>
                            <div className="col-md-4 text-end">
                              <button
                                className="btn btn-primary"
                                onClick={() =>
                                  applyProgram(
                                    degree.program_id,
                                    degree.program_name,
                                    degree.program_group,
                                    degree.enable_course_work_option,
                                  )
                                }
                              >
                                Apply Program
                              </button>
                            </div>
                            {degree.enable_course_work_option == 1 && (
                              <div className="col-md-12">
                                <Typography variant="body1" className="fw-bold">
                                  Select Program Type Option:
                                </Typography>
                                <div className="row">
                                  <div className="col-md-2">
                                    <div className="form-check">
                                      <input
                                        className="form-check-input"
                                        type="radio"
                                        name={`workOption-${degree.program_id}`} // Make name unique per program
                                        id={`researchWork-${degree.program_id}`}
                                        value="research"
                                        checked={
                                          selectedProgramTypes[
                                            degree.program_id
                                          ] === "research" ||
                                          !selectedProgramTypes[
                                            degree.program_id
                                          ]
                                        }
                                        onChange={() =>
                                          handleProgramTypeChange(
                                            degree.program_id,
                                            "research",
                                          )
                                        }
                                      />
                                      <label
                                        className="form-check-label"
                                        htmlFor={`researchWork-${degree.program_id}`}
                                      >
                                        Research Work
                                      </label>
                                    </div>
                                  </div>
                                  <div className="col-md-10">
                                    <div className="form-check">
                                      <input
                                        className="form-check-input"
                                        type="radio"
                                        name={`workOption-${degree.program_id}`} // Make name unique per program
                                        id={`courseWork-${degree.program_id}`}
                                        value="course"
                                        checked={
                                          selectedProgramTypes[
                                            degree.program_id
                                          ] === "course"
                                        }
                                        onChange={() =>
                                          handleProgramTypeChange(
                                            degree.program_id,
                                            "course",
                                          )
                                        }
                                      />
                                      <label
                                        className="form-check-label"
                                        htmlFor={`courseWork-${degree.program_id}`}
                                      >
                                        Course Work
                                      </label>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}
                            {/* Selected Quotas Display */}
                            <div className="col-md-12 mb-2 mt-2">
                              <Typography
                                variant="subtitle1"
                                className="fw-bold"
                              >
                                Selected Quotas: {selectedQuotaNames.join(", ")}
                              </Typography>
                            </div>

                            {/* Priority Quotas (Open Merit and Self Finance) */}
                            {priorityQuotas.map((quota) => (
                              <div
                                key={quota.quota_id}
                                className="col-md-4 d-flex align-items-center ms-4 mb-2"
                              >
                                <div className="form-check">
                                  <input
                                    type="checkbox"
                                    className="form-check-input"
                                    id={`quota-${degree.program_id}-${quota.quota_id}`}
                                    disabled={
                                      !quota.eligible ||
                                      isMeritQuota(quota.quota_name)
                                    }
                                    checked={programQuotas.some(
                                      (q) => q.quota_id === quota.quota_id,
                                    )}
                                    onChange={() =>
                                      handleQuotaSelection(
                                        degree.program_id,
                                        degree.program_name,
                                        quota.quota_name,
                                        quota.quota_id,
                                        quota.test_required,
                                        quota.test_name,
                                        quota.eligible,
                                      )
                                    }
                                  />
                                </div>
                                <Typography variant="body1" className="ms-2">
                                  {quota.quota_name}{" "}
                                  {programQuotas.some((q) => q.quota_id === quota.quota_id) && quota.eligible && (() => {
                                    const hasEligibleMerit = degree.criterias.some(
                                      (q) => isMeritQuota(q.quota_name) && q.eligible,
                                    );
                                    const isPreselected =
                                      isMeritQuota(quota.quota_name) ||
                                      (isSelfFinanceQuota(quota.quota_name) && !hasEligibleMerit);
                                    return (
                                      <span
                                        className="text-success"
                                        style={{ fontSize: "12px" }}
                                      >
                                        {isPreselected ? "(Pre-selected)" : "(Selected)"}
                                      </span>
                                    );
                                  })()}
                                  {!quota.eligible && (
                                    <span
                                      className="text-danger"
                                      style={{ fontSize: "12px" }}
                                    >
                                      (You are Not Eligible) {quota.reason}
                                    </span>
                                  )}
                                </Typography>
                              </div>
                            ))}

                            {/* Toggle Switch for Other Quotas */}
                            {otherQuotas.length > 0 && (
                              <div className="col-md-12 ms-4 mb-2 d-flex align-items-center">
                                <Typography variant="body2" className="me-2">
                                  Any other quota applies to you?
                                </Typography>
                                <Switch
                                  checked={showAllForThisProgram}
                                  onChange={() =>
                                    setShowAllQuotas((prev) => ({
                                      ...prev,
                                      [degree.program_id]:
                                        !prev[degree.program_id],
                                    }))
                                  }
                                  color="primary"
                                  size="medium"
                                />
                              </div>
                            )}

                            {/* Other Quotas (conditionally rendered) */}
                            {showAllForThisProgram &&
                              otherQuotas.map((quota) => (
                                <div
                                  key={quota.quota_id}
                                  className="col-md-4 d-flex align-items-center ms-4 mb-2"
                                >
                                  <div className="form-check">
                                    <input
                                      type="checkbox"
                                      className="form-check-input"
                                      id={`quota-${degree.program_id}-${quota.quota_id}`}
                                      disabled={!quota.eligible}
                                      checked={programQuotas.some(
                                        (q) => q.quota_id === quota.quota_id,
                                      )}
                                      onChange={() =>
                                        handleQuotaSelection(
                                          degree.program_id,
                                          degree.program_name,
                                          quota.quota_name,
                                          quota.quota_id,
                                          quota.test_required,
                                          quota.test_name,
                                          quota.eligible,
                                        )
                                      }
                                    />
                                  </div>
                                  <Typography variant="body1" className="ms-2">
                                    {quota.quota_name}{" "}
                                    {!quota.eligible && (
                                      <span
                                        className="text-danger"
                                        style={{ fontSize: "12px" }}
                                      >
                                        (You are Not Eligible) {quota.reason}
                                      </span>
                                    )}
                                  </Typography>
                                </div>
                              ))}

                            <Typography
                              variant="body1"
                              className="ms-4 mt-2 mb-3"
                            >
                              {degree.description}
                            </Typography>
                            <Divider />
                          </div>
                        );
                      })}
                    </div>
                  ))}
                {activeStep === 3 && (
                  <div>
                    {allTests.length > 0 ? (
                      <div>
                        <div className="row mb-4">
                          <div className="col-md-12">
                            <Typography variant="h5" className="mb-3">
                              Based on your selected program, the following
                              tests require details. Please select at least one
                              test and provide the necessary information.
                            </Typography>
                            <Typography
                              variant="h6"
                              className="text-danger mb-3"
                            >
                              Note: The test fee is non-refundable. If you are
                              awaiting your ECAT result, do not enter your ECAT
                              marks yet—please leave it as it is. The ECAT Marks
                              will remain empty until the official result is
                              announced. You can update your marks any time
                              before the final submission deadline.
                            </Typography>
                            {allTests.map((test, index) => (
                              <div key={index} className="form-check mb-2">
                                <input
                                  type="checkbox"
                                  className="form-check-input"
                                  id={`test-${index}`}
                                  checked={selectedTests.includes(test.type)}
                                  onChange={(e) => {
                                    if (e.target.checked) {
                                      setSelectedTests((prev) => [
                                        ...prev,
                                        test.type,
                                      ]);

                                      // Add to `tests` only if it's not "Campus Test"
                                      if (
                                        !tests.some((t) => t.type === test.type)
                                      ) {
                                        console.log("Adding test:", test.type);
                                        setTests((prev) => [
                                          ...prev,
                                          {
                                            ...test,
                                            roll_no: test.roll_no || "", // Initialize fields if missing
                                            test_date: test.test_date || "",
                                            total_marks: test.total_marks || "",
                                            obtain_marks:
                                              test.obtain_marks || "",
                                          },
                                        ]);
                                      }
                                    } else {
                                      setSelectedTests((prev) =>
                                        prev.filter((t) => t !== test.type),
                                      );
                                      setTests((prev) =>
                                        prev.filter(
                                          (t) => t.type !== test.type,
                                        ),
                                      );
                                    }
                                  }}
                                />

                                <label
                                  className="form-check-label"
                                  htmlFor={`test-${index}`}
                                >
                                  {test.type}{" "}
                                  {test.type === "Campus Test" &&
                                    "(No details required)"}
                                </label>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Render form fields for selected tests (excluding Campus Test) */}
                        {tests.map((test, index) =>
                          selectedTests.includes(test.type) &&
                          test.type !== "Campus Test" ? (
                            <div
                              className="row mb-4"
                              key={test.test_id || test.type}
                            >
                              <div className="col-md-12 text-center mb-3">
                                <Typography variant="h5">
                                  Enter your {test.type} Details
                                </Typography>
                              </div>

                              <div className="col-md-6">
                                <div className="form-outline mt-3">
                                  <label>Roll No</label>
                                  <input
                                    type="text"
                                    name="roll_no"
                                    placeholder="Roll No"
                                    value={test.roll_no || ""}
                                    onChange={(e) =>
                                      handleTestChange(
                                        index,
                                        "roll_no",
                                        e.target.value,
                                      )
                                    }
                                    className="form-control form-control-lg"
                                    required
                                  />
                                </div>
                                <div className="error-message1">
                                  {testErrors?.[index]?.roll_no || ""}
                                </div>
                              </div>

                              <div className="col-md-6">
                                <div className="form-outline mt-3">
                                  <label>Test Date</label>
                                  <input
                                    type="date"
                                    name="test_date"
                                    placeholder="Test Date"
                                    value={test.test_date || ""}
                                    onChange={(e) =>
                                      handleTestChange(
                                        index,
                                        "test_date",
                                        e.target.value,
                                      )
                                    }
                                    className="form-control form-control-lg"
                                    required
                                  />
                                </div>
                                <div className="error-message1">
                                  {testErrors?.[index]?.test_date || ""}
                                </div>
                              </div>

                              <div className="col-md-6">
                                <div className="form-outline mt-3">
                                  <label>Total Marks</label>
                                  <input
                                    type="number"
                                    name="total_marks"
                                    placeholder="Total Marks"
                                    value={test.total_marks || ""}
                                    onChange={(e) =>
                                      handleTestChange(
                                        index,
                                        "total_marks",
                                        e.target.value,
                                      )
                                    }
                                    className="form-control form-control-lg"
                                    required
                                  />
                                </div>
                                <div className="error-message1">
                                  {testErrors?.[index]?.total_marks || ""}
                                </div>
                              </div>

                              <div className="col-md-6">
                                <div className="form-outline mt-3">
                                  <label>Obtained Marks</label>
                                  <input
                                    type="number"
                                    name="obtain_marks"
                                    placeholder="Obtained Marks"
                                    value={test.obtain_marks || ""}
                                    onChange={(e) =>
                                      handleTestChange(
                                        index,
                                        "obtain_marks",
                                        e.target.value,
                                      )
                                    }
                                    className="form-control form-control-lg"
                                    required
                                  />
                                </div>
                                <div className="error-message1">
                                  {testErrors?.[index]?.obtain_marks || ""}
                                </div>
                              </div>
                            </div>
                          ) : null,
                        )}
                      </div>
                    ) : (
                      <div className="text-center">
                        <Typography variant="h5">
                          You do not have to enter any test details
                        </Typography>
                      </div>
                    )}
                  </div>
                )}

                {activeStep === 4 && (
                  <div>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="form-outline mt-3">
                          <label>
                            Payment Method{" "}
                            <span className="text-danger"> *</span>
                          </label>
                          <select
                            name="payment_method"
                            value={paymentMethod}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="form-control form-control-lg"
                            required
                            disabled={true}
                          >
                            <option value="online">Voucher / Online</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-md-6"></div>
                      <div className="col-md-12 text-center mt-3 mb-3">
                        <Typography variant="h5" className="text-danger ms-3">
                          Note: If you pay through Mobile App. Refresh the page
                          Thank you.
                        </Typography>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-12">
                        {paidVouchers.length > 0 ? (
                          <>
                            <div className="alert alert-info mt-2">
                              <strong>Paid Vouchers:</strong> You have already
                              paid for the following vouchers.
                            </div>
                            <table
                              className="table table-hover mt-3"
                              style={{ fontSize: "14px" }}
                            >
                              <thead>
                                <tr>
                                  <th>Voucher Code</th>
                                  <th>Amount</th>
                                  <th>Due Date</th>
                                  <th>Payment Date</th>
                                </tr>
                              </thead>
                              <tbody>
                                {paidVouchers.map((voucher, index) => (
                                  <tr key={index}>
                                    <td>{voucher.voucher_code}</td>
                                    <td>{voucher.amount}</td>
                                    <td>
                                      {new Date(
                                        voucher.due_date,
                                      ).toLocaleDateString()}
                                    </td>
                                    <td>
                                      {voucher.payment_date
                                        ? new Date(
                                            voucher.payment_date,
                                          ).toLocaleDateString()
                                        : "N/A"}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </>
                        ) : null}
                      </div>
                    </div>

                    {paymentMethod === "form" && (
                      <div className="row">
                        <div className="col-md-6">
                          <div className="form-outline mt-3">
                            <label>
                              Voucher No <span className="text-danger"> *</span>
                            </label>
                            <input
                              type="text"
                              name="voucher_no"
                              placeholder="Voucher No"
                              value={voucher_no}
                              onChange={(e) => {
                                if (e.target.value.startsWith(" ")) return;
                                setVoucher_no(e.target.value);
                              }}
                              className="form-control form-control-lg"
                              required
                            />
                          </div>
                          <div className="error-message1">
                            {paymentErors?.voucher_no || ""}
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="form-outline mt-3">
                            <label>
                              Form No <span className="text-danger"> *</span>
                            </label>
                            <input
                              type="text"
                              name="form_no"
                              placeholder="Form No"
                              value={form_no}
                              onChange={(e) => {
                                if (e.target.value.startsWith(" ")) return;
                                setForm_no(e.target.value);
                              }}
                              className="form-control form-control-lg"
                              required
                            />
                          </div>
                          <div className="error-message1">
                            {paymentErors?.form_no || ""}
                          </div>
                        </div>
                        <div className="col-md-6 mt-3">
                          {isVerified ? (
                            <Button
                              className="dialog-actions-button positive"
                              disabled={true}
                              style={{
                                marginLeft: "20px",
                              }}
                            >
                              {paymentLoading ? (
                                <CircularProgress size={20} color="inherit" />
                              ) : (
                                "Verified"
                              )}
                            </Button>
                          ) : (
                            <Button
                              style={{
                                marginLeft: "20px",
                              }}
                              className="dialog-actions-button positive"
                              onClick={handleVerify}
                              disabled={paymentLoading}
                            >
                              {paymentLoading ? (
                                <CircularProgress size={20} color="inherit" />
                              ) : (
                                "Verify"
                              )}
                            </Button>
                          )}
                        </div>
                      </div>
                    )}
                    {paymentMethod === "online" && (
                      <div className="row">
                        <div className="col-md-12 mt-3 d-flex justify-content-center">
                          {isVerified ? (
                            <Typography variant="h5" className="text-success">
                              Payment Verified
                            </Typography>
                          ) : (
                            <Button
                              className="dialog-actions-button"
                              onClick={handleOpenVoucherModal}
                              style={{
                                border: "1px solid #28166F",
                                color: "#28166F",
                              }}
                            >
                              Generate Voucher
                            </Button>
                          )}
                        </div>
                      </div>
                    )}
                    <div className="box mt-3">
                      <Typography variant="h4">Undertaking</Typography>
                      <Typography variant="body1" style={{ marginTop: "1rem" }}>
                        I, <strong>{name}</strong>, son/daughter of{" "}
                        <strong>{fatherName}</strong>, bearing CNIC No.{" "}
                        <strong>{cnic}</strong>, hereby solemnly affirm and
                        declare that:
                      </Typography>
                      <ul>
                        <li>
                          All the information provided by me in this admission
                          form is true and correct to the best of my knowledge
                          and belief.
                        </li>
                        <li>
                          I understand that providing any false, incorrect, or
                          misleading information may result in the cancellation
                          of my admission at any stage.
                        </li>
                        <li>
                          I agree to abide by the rules, regulations, and
                          policies of PCSIR during my tenure as a student.
                        </li>
                        <li>
                          I undertake to respect and uphold the academic and
                          disciplinary standards set by the university.
                        </li>
                        <li>
                          I will pay all dues and fees as required by the
                          university within the stipulated time.
                        </li>
                        <li>
                          I am aware that my admission is provisional and
                          subject to verification of my academic documents and
                          eligibility criteria.
                        </li>
                      </ul>
                      <input
                        type="checkbox"
                        name="undertaking"
                        checked={isAgreed}
                        onChange={handleIsAgree}
                        className="form-check-input"
                        required
                      />
                      {"    "}
                      <label className="form-check-label">
                        I agree to the terms and conditions.
                      </label>
                    </div>
                  </div>
                )}
                {activeStep === 5 && (
                  <div className="box-scroll">
                    <ApplicationFormPrint id={application_id} />
                  </div>
                )}
              </Box>
              <Box
                sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}
              >
                <Button
                  disabled={activeStep === 0}
                  onClick={handleBack}
                  className="dialog-actions-button positive"
                >
                  PREVIOUS Step
                </Button>
                <Button
                  className="dialog-actions-button positive"
                  onClick={handleNext}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <CircularProgress size={16} color="inherit" />
                      Submitting...
                    </div>
                  ) : activeStep === steps.length - 1 ? (
                    "Finish"
                  ) : (
                    "NEXT Step"
                  )}
                </Button>
              </Box>
            </Box>
          )}
        </Box>
      </Container>
      {/* Cropper Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Crop Image</DialogTitle>
        <DialogContent>
          <div style={{ width: "100%", height: "400px" }}>
            {tempImage && (
              <Cropper
                src={tempImage}
                style={{ height: 400, width: "100%" }}
                aspectRatio={currentField === "applicantImage" ? 1 : NaN}
                guides={true}
                onInitialized={(instance) => setCropper(instance)}
              />
            )}
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={cropImage}>Crop & Save</Button>
        </DialogActions>
      </Dialog>

      {/* Voucher Modal */}
      {/* <Dialog
        open={voucherModal}
        onClose={handleCloseVoucherModal}
        fullWidth
        maxWidth="xl"
      >
        <DialogTitle>Voucher</DialogTitle>
        <DialogContent>
          <Voucher admissionVoucher={admissionVoucher} />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseVoucherModal} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog> */}
      <VoucherDialog
        voucherModal={voucherModal}
        handleCloseVoucherModal={handleCloseVoucherModal}
        admissionVoucher={admissionVoucher}
      />
    </PageLayout>
  );
};

export default BZUApplicationForm;
