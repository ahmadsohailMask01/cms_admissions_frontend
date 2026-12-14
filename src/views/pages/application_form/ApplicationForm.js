import React, { useState, useEffect } from "react";
import BasicLayout from "layouts/authentication/components/ApplicationFromLayout";
import CastForEducationIcon from "@mui/icons-material/CastForEducation";
import ApplicationFormStyle from "./ApplicationForm.module.css";
import { Card } from "semantic-ui-react";
import { Stepper, Step, StepLabel } from "@mui/material";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import Button from "@mui/material/Button";
import InfoIcon from "@mui/icons-material/Info";
import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import DeleteIcon from "@mui/icons-material/Delete";
import CircleIcon from '@mui/icons-material/Circle';

const BASE_URL = process.env.REACT_APP_BASE_URL;
const degreeLevel_id = 'your_degree_level_id';
const degreeCertificateTitle_id = 'degree_Certificate_Title_id';

function ApplicationForm() {
  const steps = [
    "DEGREE SELECTION1 ",
    "APPLICANT INFORMATION 2",
    "APPLICANT INFORMATION-2 3",
    "ACADEMICS 4",
    "ADDITIONAL INFORMATION 5",
    "REFERENCES 6",
    "PAYMENT 7",
    "REVIEW & SUBMIT 8",
  ];

  const [degreeLevels, setDegreeLevels] = useState([]);
  const [selectedDegree, setSelectedDegree] = useState("");
  const [previousdegreeLevels, setPreviousDegreeLevels] = useState([]);
  const [selectedPreviousDegree, setSelectedPreviousDegree] = useState("");
  const [degreeOrCertificat, setDegreeOrCertificat] = useState([]);
  const [selectedDegreeOrCertificat, setSelectedDegreeOrCertificat] = useState("");
  const [specialization, setSpecialization] = useState([]);
  const [selectedSpecialization, setSelectedSpecialization] = useState("");
  const [campuses, setCampuses] = useState([]);
  const [selectedCampus, setSelectedCampus] = useState("");
  const [departments, setDepartments] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [degrees, setDegrees] = useState([]);
  const [selectedDegrees, setSelectedDegrees] = useState("");
  const [activeStep, setActiveStep] = useState("");
  const [checked, setChecked] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  const [isChecked4, setIsChecked4] = useState(false);
  const [isChecked2, setIsChecked2] = useState(false);
  const [isChecked3, setIsChecked3] = useState(false);
  const [isChecked5, setIsChecked5] = useState(true);
  const [isChecked6, setIsChecked6] = useState(false);
  const [isChecked7, setIsChecked7] = useState(false);
  const [isChecked8, setIsChecked8] = useState(true);
  const [extraCurricularActivity, setIsCheckedExtraCurricularActivity] = useState(false);
  const [isCheckedStillWorking, setIsCheckedStillWorking] = useState(false);
  const [AdminssionTypes, setAdminssionType] = useState([]);
  const [selectedAdmissionType, setSelectedAdmissionType] = useState("");
  const [selectedTitle, setSelectedTitle] = useState("");
  const titles = [
    "Mr.",
    "Mrs.",
    "Miss",
    "Ms.",
    "Mx.",
    "Dr.",
    "Dr. MS",
    "Prof.",
    "Pr. Dr.",
  ];
  const [showDegreeSelection, setShowDegreeSelection] = useState(true);
  const [showApplicantInformation, setShowApplicantInformation] =
    useState(false);
  const [showApplicantInformation2, setShowApplicantInformation2] =
    useState(false);
  const [showAcdamic, setShowAcdamic] = useState(false);
  const [showAditionalIfno, setShowAditionalInfo] =
    useState(false);
  const [showReferance, setShowReferance] =
    useState(false);
  const [showPayment, setShowPayment] =
    useState(false);
  const [showSubmit, setShowSubmit] =
    useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [fatherName, setFatherName] = useState("");
  const [fatherAddress, setFatherAddress] = useState("");
  const [gender, setGender] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [jobCategoryDropDown, setJobCategoryDropDown] = useState("");
  const [ExtraActivityLevelDropDown, setExtraActivityLevelDropDown] = useState("");
  const [ExtraActivityTypeDropDown, setExtraActivityTypeDropDown] = useState("");
  const [religion, setReligion] = useState("");
  const [admissionCategory, setAdmissionCategory] = useState("");
  const [houseNo, setHouseNo] = useState("");
  const [streetAddress, setStreetAddress] = useState("");
  const [townMohalla, setTownMohalla] = useState("");
  const [city, setCity] = useState("");
  const [city1, setCity1] = useState("");
  const [postcode, setPostcode] = useState("");
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedCountry1, setSelectedCountry1] = useState("");
  const [selectedCountry2, setSelectedCountry2] = useState("");
  const [selectedCountry3, setSelectedCountry3] = useState("");
  const [states, setStates] = useState([]);
  const [selectedState, setSelectedState] = useState("");
  const [permanentAddress, setPermanentAddress] = useState("");
  const [currentAddress, setCurrentAddress] = useState("");
  const [stillWorking, setStillWorking] = useState("");
  const [ExtraCurricularActivity, setExtraCurricularActivity] = useState("");
  const [agreewithCondition, setAgreeWithConditions] = useState("");
  const [Disability, setDisability] = useState("");
  const [sameAsPermanent, setSameAsPermanent] = useState(false);
  const [emergencyContactFullName, setEmergencyContactFullName] = useState("");
  const [emergencyContactNo, setEmergencyContactNo] = useState("");
  const [IdType, setIdType] = useState("");
  const [cnicBFormNo, setCNICBFormNo] = useState("");
  const [FatherGuardiansCNIC, setFatherGuardiansCNIC] = useState("");
  const [ApplicantImageOrientation, setApplicantImageOrientation] =
    useState("");
  const [ApplicantImageOrientation1, setApplicantImageOrientation1] =
    useState("");
  const [selectedImage1, setSelectedImage1] = useState(null);
  const [selectedImage2, setSelectedImage2] = useState(null);
  const [selectedImage3, setSelectedImage3] = useState(null);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [regRollNo, setRegRollNo] = useState("");
  const [year, setYear] = useState("");
  const [obtainedMarks, setObtainedMarks] = useState("");
  const [totalMarks, setTotalMarks] = useState("");
  const [subjectsMajors, setSubjectsMajors] = useState("");
  const [instituteName, setInstituteName] = useState("");
  const [boardUniversity, setBoardUniversity] = useState("");
  const [RefFirstName, setRefFirstName] = useState("");
  const [RefLastName, setRefLastName] = useState("");
  const [RefEmail, setRefEmail] = useState("");
  const [RefAddress, setRefAddress] = useState("");
  const [RefContactNo, setRefContactNo] = useState("");
  const [RefComments, setRefComments] = useState("");
  const [VoucherNo, setVoucherNo] = useState("");
  const [ProspectusNo, setProspectusNo] = useState("");
  const [showMoreEntries, setShowMoreEntries] = useState(false);
  const [showVoucherPayment, setShowVoucherPayment] = useState(true);
  const [showDebitCard, setShowDebitCard] = useState(false);
  const [position, setPosition] = useState("");
  const [employer, setEmployer] = useState("");
  const [jobCity, setJobCity] = useState("");
  const [jobStart, setJobStart] = useState("");
  const [jobEnd, setjobEnd] = useState("");
  const [activity, setActivity] = useState("");
  const [Duration, setDuration] = useState("");
  const [ActivityPosition, setActivityPosition] = useState("");
  const [ExtraCurriculerYear, setExtraCurriculerYear] = useState("");
  const [showAdditionalCheckboxes, setShowAdditionalCheckboxes] = useState(false);
  const [selectedDisabilities, setSelectedDisabilities] = useState([]);
  const selectedOptions = [];

  var user = JSON.parse(sessionStorage.getItem("user"));
  if (user) {
    var organization_id = user.organization_id;
  } else {
    var organization_id = null;
  }

  const [inputFields, setInputFields] = useState([{
    degreeOrCertificat: '',
    degreeLevelDropDown: '',
    RegNoRollNo: '',
    emailAddress: '',
    salary: ''
  }]);

  const addInputField = () => {
    setInputFields([...inputFields, {
      degreeOrCertificat: '',
      degreeLevelDropDown: '',
      RegNoRollNo: '',
      emailAddress: '',
      salary: ''
    }])

  }
  const removeInputFields = (index) => {
    const rows = [...inputFields];
    rows.splice(index, 1);
    setInputFields(rows);
  }
  const handleChange = (index, evnt) => {

    const { name, value } = evnt.target;
    const list = [...inputFields];
    list[index][name] = value;
    setInputFields(list);
  }

  /**********************************************************************************************************************/

  const [inputFields1, setInputFields1] = useState([{
    degreeOrCertificat: '',
    degreeLevelDropDown: '',
    RegNoRollNo: '',
    emailAddress: '',
    salary: ''
  }]);

  const addInputField1 = () => {
    setInputFields1([...inputFields, {
      degreeOrCertificat: '',
      degreeLevelDropDown: '',
      RegNoRollNo: '',
      emailAddress: '',
      salary: ''
    }])

  }
  const removeInputFields1 = (index) => {
    const rows = [...inputFields1];
    rows.splice(index, 1);
    setInputFields1(rows);
  }
  const handleChange1 = (index, evnt) => {

    const { name, value } = evnt.target;
    const list = [...inputFields1];
    list[index][name] = value;
    setInputFields1(list);
  }

  /**********************************************************************************************************************/

  const [inputFields2, setInputFields2] = useState([{
    degreeOrCertificat: '',
    degreeLevelDropDown: '',
    RegNoRollNo: '',
    emailAddress: '',
    salary: ''
  }]);

  const addInputField2 = () => {
    setInputFields2([...inputFields2, {
      degreeOrCertificat: '',
      degreeLevelDropDown: '',
      RegNoRollNo: '',
      emailAddress: '',
      salary: ''
    }])

  }
  const removeInputFields2 = (index) => {
    const rows = [...inputFields2];
    rows.splice(index, 1);
    setInputFields2(rows);
  }
  const handleChange2 = (index, evnt) => {

    const { name, value } = evnt.target;
    const list = [...inputFields2];
    list[index][name] = value;
    setInputFields2(list);
  }

  const handleCheckboxDisability = (event) => {
    setIsChecked4(event.target.checked);
    if (event.target.checked) {
      setShowAdditionalCheckboxes(true);
    } else {
      setShowAdditionalCheckboxes(false);
    }
  };

  const handleDisabilityOptionChange = (option) => {
    const newSelectedDisabilities = selectedDisabilities.includes(option)
      ? selectedDisabilities.filter((item) => item !== option)
      : [...selectedDisabilities, option];

    setSelectedDisabilities(newSelectedDisabilities);
  };

  function handleOptionChange(event) {

  }



  /*******************************************************Years DropDown*****************************************************/

  const [yearList, setYearList] = useState([]);
  const generateYearList = () => {
    const currentYear = new Date().getFullYear();
    const startYear = 2000;
    const years = [];

    for (let year = startYear; year <= currentYear; year++) {
      years.push(year.toString());
    }

    setYearList(years);
  };


  /***********************************************Application image orientation*********************************************/
  const handleApplicantImageOrientation = (event) => {
    setApplicantImageOrientation(event.target.value);
  };

  const handleApplicantImageOrientation1 = (event) => {
    setApplicantImageOrientation1(event.target.value);
  };
  /*******************************************************CNIC And Form*****************************************************/
  const handleCNICBFormNoChange = (event) => {
    setCNICBFormNo(event.target.value);
  };

  const handleFatherGuardiansCNICChange = (event) => {
    setFatherGuardiansCNIC(event.target.value);
  };

  /**********************************************************Id Type*********************************************************/
  const handleIdTypeChange = (event) => {
    setIdType(event.target.value);
  };

  /******************************************************Emergency Contact****************************************************/

  const handleEmergencyContactNoChange = (event) => {
    setEmergencyContactNo(event.target.value);
  };

  const handleEmergencyContactFullNameChange = (event) => {
    setEmergencyContactFullName(event.target.value);
  };

  /*****************************************Handle Parmanent Address as Current Address****************************************/
  const handlePermanentAddressChange = (event) => {
    setPermanentAddress(event.target.value);

    if (sameAsPermanent) {
      setCurrentAddress(event.target.value);
    }
  };

  const handleCurrentAddressChange = (event) => {
    setCurrentAddress(event.target.value);
  };

  const handleSameAsPermanentChange = (event) => {
    const isChecked = event.target.checked;
    setSameAsPermanent(isChecked);

    if (isChecked) {
      setCurrentAddress(permanentAddress);
    } else {
      setCurrentAddress("");
    }
  };
  /*******************************************************States and Province***************************************************/

  const handleStateChange = (event) => {
    setSelectedState(event.target.value);
  };

  useEffect(() => {
    if (selectedCountry) {
      fetch(`https://api.example.com/countries/${selectedCountry}/states`)
        .then((response) => response.json())
        .then((data) => {
          setStates(data);
        })
        .catch((error) => {
          console.error("Error fetching states/provinces:", error);
        });
    } else {
      setStates([]);
      setSelectedState("");
    }
  }, [selectedCountry]);
  /***********************************************************Countries*********************************************************/
  const getsetCountries = async () => {
    const requestOptions = {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    };
    try {
      const response = await fetch(`${BASE_URL}/get_countries`, requestOptions);
      const data = await response.json();
      setCountries(data.countries);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getsetCountries();
    generateYearList();
  }, []);

  const handleCountryChange = (event) => {
    setSelectedCountry(event.target.value);
  };

  const handleNationality1 = (event) => {
    setSelectedCountry1(event.target.value);
  };

  const handleNationality2 = (event) => {
    setSelectedCountry2(event.target.value);
  };

  const handleNationality3 = (event) => {
    setSelectedCountry3(event.target.value);
  };
  /***********************************************************postcode*********************************************************/

  const handlePostcodeChange = (event) => {
    setPostcode(event.target.value);
  };
  /***********************************************************City selection***************************************************/

  const handleCityChange = (event) => {
    setCity(event.target.value);
  };

  const handleCityChange1 = (event) => {
    setCity1(event.target.value);
  };
  /***********************************************************Town selection***************************************************/

  const handleTownMohallaChange = (event) => {
    setTownMohalla(event.target.value);
  };
  /***********************************************************Street Address***************************************************/

  const handleStreetAddressChange = (event) => {
    setStreetAddress(event.target.value);
  };
  /*************************************************************House No*******************************************************/
  const handleHouseNoChange = (event) => {
    setHouseNo(event.target.value);
  };

  /*******************************************************Admission Category***************************************************/
  const handleAdmissionCategoryChange = (event) => {
    setAdmissionCategory(event.target.value);
  };

  /*******************************************************Religion selection***************************************************/
  const handleReligionChange = (event) => {
    setReligion(event.target.value);
  };
  /**********************************************************Blood groups******************************************************/
  const handleBloodGroupChange = (event) => {
    setBloodGroup(event.target.value);
  };
  const handleJobCategoryDropDown = (event) => {
    setJobCategoryDropDown(event.target.value);
  };

  const handleExtraActivityLevelDropDown = (event) => {
    setExtraActivityLevelDropDown(event.target.value);
  };

  const handleExtraActivityTypeDropDown = (event) => {
    setExtraActivityTypeDropDown(event.target.value);
  };
  /*********************************************************marital Status*****************************************************/
  const handleMaritalStatusChange = (event) => {
    setMaritalStatus(event.target.value);
  };
  /*******************************************************Gander selection***************************************************/

  const handleDateOfBirthChange = (event) => {
    setDateOfBirth(event.target.value);
  };
  /***********************************************************Gander Dr*******************************************************/

  const handleGenderChange = (event) => {
    setGender(event.target.value);
  };

  /*************************************************Father/ Gardian Name Inputs**********************************************/

  const handleFatherName = (event) => {
    setFatherName(event.target.value);
  };

  const handleFatherAddress = (event) => {
    setFatherAddress(event.target.value);
  };
  /*******************************************************Image selector***************************************************/

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    setSelectedImage(file);
  };

  const handleImageChange1 = (event) => {
    const file = event.target.files[0];
    setSelectedImage1(file);
  };

  const handleImageChange2 = (event) => {
    const file = event.target.files[0];
    setSelectedImage2(file);
  };


  const handleImageChange3 = (event) => {
    const file = event.target.files[0];
    setSelectedImage3(file);
  };

  /*************************************************First And Last Name Inputs**************************************************/

  const handleFirstNameChange = (event) => {
    setFirstName(event.target.value);
  };

  const handleLastNameChange = (event) => {
    setLastName(event.target.value);
  };

  /**********************************************************get title***********************************************************/

  const handleTitleChange = (event) => {
    setSelectedTitle(event.target.value);
    console.log(`Selected Title: ${event.target.value}`);
  };

  /*****************************************************get Admission Type*******************************************************/

  const getAdmissionTypes = async () => {
    const requestOptions = {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    };
    try {
      const response = await fetch(
        `${BASE_URL}/get_admission_types`,
        requestOptions
      );
      const data = await response.json();
      setAdminssionType(data.admission_types);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getAdmissionTypes();
  }, []);

  const handleAdmissionType = (event) => {
    setSelectedAdmissionType(event.target.value);
  };

  /******************************************************get degree Levels *****************************************************/

  const getDegreeLevels = async () => {
    const requestOptions = {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    };
    await fetch(`${BASE_URL}/get_degree_levels`, requestOptions)
      .then((response) => response.json())
      .then((data) => {
        setDegreeLevels(data.degree_levels);
      })
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    getDegreeLevels();
  }, []);

  const handleDegreeChange = (event) => {
    setSelectedDegree(event.target.value);
  };
  /****************************************************get previous degree Levels *********************************************/


  const getPreviousDegreeLevels = async () => {
    const requestOptions = {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    };
    await fetch(`${BASE_URL}/get_Previous_Degree_Levels`, requestOptions)
      .then((response) => response.json())
      .then((data) => {
        setPreviousDegreeLevels(data.previous_degree_levels);
      })
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    getPreviousDegreeLevels();
  }, []);

  const handlePreviousDegreeChange = (event) => {
    setSelectedPreviousDegree(event.target.value);
    getDegreeOrCertificat(event.target.value);
  };

  /*******************************************************get Specialization *************************************************/

  const getSpecialization = async (value) => {
    const requestOptions = {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    };

    try {
      const response = await fetch(`${BASE_URL}/getSpecialization/${value}`, requestOptions);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      setSpecialization(data.Specializations);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    getSpecialization();
  }, []);

  const handleSpecialization = (event) => {
    setSelectedSpecialization(event.target.value);
  };

  /**************************************************get Degree Or Certificate Title*********************************************/

  const getDegreeOrCertificat = async (value) => {
    const requestOptions = {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    };

    try {
      const response = await fetch(`${BASE_URL}/getDegreeOrCertificateTitle/${value}`, requestOptions);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      setDegreeOrCertificat(data.degree_certificate_title);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    getDegreeOrCertificat();
  }, []);

  const handleDegreeOrCertificat = (event) => {
    setSelectedDegreeOrCertificat(event.target.value);
    getSpecialization(event.target.value);
  };

  /***********************************************************get Campuses *****************************************************/

  const getCampuses = async () => {
    const requestOptions = {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    };
    await fetch(`${BASE_URL}/get_campuses/${organization_id}/`, requestOptions)
      .then((response) => response.json())
      .then((data) => {
        setCampuses(data.campuses);
      })
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    getCampuses();
  }, []);

  const handleCampusChange = (event) => {
    setSelectedCampus(event.target.value);
  };

  /***********************************************************get departments *************************************************/

  const getDepartments = async () => {
    const requestOptions = {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    };
    await fetch(
      `${BASE_URL}/get_departments/${organization_id}/`,
      requestOptions
    )
      .then((response) => response.json())
      .then((data) => {
        setDepartments(data.departments);
      })
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    getDepartments();
  }, []);

  const handleDepartmentChange = (event) => {
    setSelectedDepartment(event.target.value);
  };

  /***********************************************************Clear All Filters *************************************************/

  const clearAllFilters = () => {
    setSelectedDegree("");
    setSelectedCampus("");
    setSelectedDepartment("");
    setSelectedDegrees("");
  };

  /***************************************************************Next Button *****************************************************/

  const next = () => {
    if (activeStep < steps.length + 1) {
      setActiveStep((prevStep) => prevStep + 1);
    }
  };

  /***************************************************************get Degrees ****************************************************/
  const getDegrees = async () => {
    const requestOptions = {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    };
    await fetch(`${BASE_URL}/get_degrees/${organization_id}/`, requestOptions)
      .then((response) => response.json())
      .then((data) => {
        setDegrees(data.degrees);
      })
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    getDegrees();
  }, []);

  const handleDegreesChange = (event) => {
    setSelectedDegrees(event.target.value);
  };

  /***************************************************************Next Button ********************************************************/

  const nextButton = () => {
    setShowDegreeSelection(false);
    setShowApplicantInformation(true);
  };

  const nextButtonstep2 = () => {
    setShowApplicantInformation(false);
    setShowApplicantInformation2(true);
  };

  const nextButtonstep3 = () => {
    setShowApplicantInformation2(false);
    setShowAcdamic(true);
  };


  const nextButtonstep4 = () => {
    setShowAcdamic(false);
    setShowAditionalInfo(true);
  };

  const nextButtonstep5 = () => {
    setShowAditionalInfo(false);
    setShowReferance(true);
  };

  const nextButtonstep6 = () => {
    setShowReferance(false);
    setShowPayment(true);
  };

  const nextButtonstep7 = () => {
    setShowPayment(false);
    setShowSubmit(true);
  };

  /*************************************************************Check Button ******************************************************/

  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
    if (isChecked) {
      setCurrentAddress(currentAddress);
    } else {
      setCurrentAddress("");
    }
  };
  const handleCheckboxWorkExpireance = (event) => {
    setIsChecked2(event.target.checked);
    if (event.target.checked) {
      setShowMoreEntries(true);
    } else {
      setShowMoreEntries(false);
    }
  };

  const handleCheckboxExtraCurricularActivity = (event) => {
    setIsChecked3(event.target.checked);
    if (event.target.checked) {
      setExtraCurricularActivity(true);
    } else {
      setExtraCurricularActivity(false);
    }
  };

  const handleCheckboxVoucherPayment = (event) => {
    setIsChecked5(event.target.checked);
    setShowVoucherPayment(true);
    setShowDebitCard(false);
    setIsChecked6(false);
    setIsChecked(false);
  };

  const handleCheckboxDebitCard = (event) => {
    setIsChecked6(event.target.checked);
    setShowDebitCard(true);
    setShowVoucherPayment(false);
    setIsChecked5(false);
  };

  const handleCheckboxAgreeWithConditions = (event) => {
    setIsChecked7(event.target.checked);
    if (event.target.checked) {
      setAgreeWithConditions(true);
    } else {
      setAgreeWithConditions(false);
    }
  };
  /********************************************************Search Button***********************************************************/
  const filteredDegrees = degrees.filter((deg) =>
    deg.program_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearchInputChange = (event) => {
    setSearchQuery(event.target.value);
  };

  /***********************************************************###########**********************************************************/

  return (
    <div>
      <div className={ApplicationFormStyle.container}>
        <img
          src="temp_logo.png"
          alt="Temporary Logo"
          className={ApplicationFormStyle.logo}
        />
        <BasicLayout>
          <Card style={{ width: "190%", height: "190%", marginTop: "9%" }}>
            <Stepper activeStep={next} alternativeLabel>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>
          </Card>
          {showDegreeSelection && (
            <>
              <Card style={{ width: "190%", height: "180%" }}>
                <Card.Content
                  style={{
                    overflowY: "scroll",
                    maxHeight: "calc(100vh - 250px)",
                  }}
                >
                  <div style={{ marginTop: "10px", marginLeft: "10px" }}>
                    <b>Your Selected Programs in Order of Preference</b>
                  </div>
                  <div
                    style={{

                      border: "1px solid #000",
                      marginTop: "10px",
                      position: "relative",
                      borderRadius: "5px",
                    }}
                  >
                    <p style={{ marginTop: "10px" }}>
                      {" "}
                      <InfoIcon
                        style={{
                          marginBottom: "5px",
                          marginLeft: "7px",
                        }}
                      />
                      You can change your &apos;Order of Degree Preference&apos;
                      by clicking up & down arrows next to degree name.
                    </p>
                  </div>
                  <div style={{ marginTop: "10px", marginLeft: "10px" }}>
                    <b>Select Degrees you are applying for</b>
                  </div>
                  <div
                    style={{
                      border: "1px solid #000",
                      marginTop: "10px",
                      position: "relative",
                      borderRadius: "5px",
                    }}
                  >
                    <p style={{ marginTop: "10px" }}>
                      {" "}
                      <InfoIcon
                        style={{
                          marginBottom: "5px",
                          marginLeft: "2px",
                          marginLeft: "5px",
                        }}
                      />
                      Search Degree by typing in keywords for Name or
                      Description or use drop-down filters below. Select a
                      program by clicking the checkbox in the leftmost column,
                      selected programs will be added to &apos;Your Selected
                      Programs in Order of Preference&apos; above. You can
                      select a maximum of 3 degree programs.
                    </p>
                  </div>
                  <div style={{ marginTop: "10px", marginLeft: "10px" }}>
                    <b>Program Name Search</b>
                  </div>
                  <input
                    type="text"
                    style={{
                      marginTop: "10px",
                      marginLeft: "10px",
                      width: "50%",
                      height: "40px",
                    }}
                    placeholder=" Search Program Name"
                    value={searchQuery}
                    onChange={handleSearchInputChange}
                  />
                  <div className="row" style={{ marginTop: "1%" }}>
                    <div className="col-md-3">
                      <h2 style={{ marginLeft: "2%" }}>DEGREE SELECTION</h2>
                      <div style={{ marginTop: "10px", marginLeft: "10px" }}>
                        Degree Level
                      </div>
                      <InputLabel
                        style={{ marginTop: "10px", marginLeft: "10px" }}
                      ></InputLabel>
                      <Select
                        value={selectedDegree}
                        onChange={handleDegreeChange}
                        style={{
                          marginTop: "10px",
                          marginLeft: "10px",
                          width: "80%",
                          height: "40px",
                        }}
                        displayEmpty
                        inputProps={{ "aria-label": "Select Degree Level" }}
                      >
                        <MenuItem value="" disabled>
                          <p>
                            <b>
                              Select Degree Level{" "}
                              <ArrowDropDownIcon
                                style={{ fontSize: "60%", marginLeft: "60%" }}
                              />
                            </b>
                          </p>
                        </MenuItem>
                        {degreeLevels.map((level) => (
                          <MenuItem key={level.id} value={level.id}>
                            {level.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </div>
                    <div className="col-md-3">
                      <h2 style={{ marginLeft: "2%" }}>CAMPUS SELECTION</h2>
                      <div style={{ marginTop: "10px", marginLeft: "10px" }}>
                        Campuses
                      </div>
                      <InputLabel
                        style={{ marginTop: "10px", marginLeft: "10px" }}
                      ></InputLabel>
                      <Select
                        value={selectedCampus}
                        onChange={handleCampusChange}
                        style={{
                          marginTop: "10px",
                          marginLeft: "10px",
                          width: "80%",
                          height: "40px",
                        }}
                        displayEmpty
                        inputProps={{ "aria-label": "Select Campus" }}
                      >
                        <MenuItem value="" disabled>
                          <p>
                            <b>
                              Select Campus{" "}
                              <ArrowDropDownIcon
                                style={{ fontSize: "60%", marginLeft: "68%" }}
                              />
                            </b>
                          </p>
                        </MenuItem>
                        {campuses.map((campus) => (
                          <MenuItem key={campus.id} value={campus.id}>
                            {campus.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </div>
                    <div className="col-md-3">
                      <h2 style={{ marginLeft: "2%" }}>DEPARTMENT SELECTION</h2>
                      <div style={{ marginTop: "10px", marginLeft: "10px" }}>
                        Department
                      </div>
                      <InputLabel
                        style={{ marginTop: "10px", marginLeft: "10px" }}
                      ></InputLabel>
                      <Select
                        value={selectedDepartment}
                        onChange={handleDepartmentChange}
                        style={{
                          marginTop: "10px",
                          marginLeft: "10px",
                          width: "80%",
                          height: "40px",
                        }}
                        displayEmpty
                        inputProps={{ "aria-label": "Select Department" }}
                      >
                        <MenuItem value="" disabled>
                          <p>
                            <b>
                              Select Department{" "}
                              <ArrowDropDownIcon
                                style={{ fontSize: "60%", marginLeft: "62%" }}
                              />
                            </b>
                          </p>
                        </MenuItem>
                        {departments.map((department) => (
                          <MenuItem key={department.id} value={department.id}>
                            {department.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </div>
                    <div className="col-md-1"></div>
                    <div className="col-md-2">
                      <Button
                        variant="contained"
                        style={{ color: "white" }}
                        onClick={clearAllFilters}
                      >
                        Clear All Filters
                      </Button>
                    </div>
                  </div>
                </Card.Content>
              </Card>
              <div
                className="degrees"
                style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Card style={{ width: "100%", height: "100px", flex: "1" }}>
                  <div
                    className="row"
                    style={{
                      marginTop: "3px",
                      marginLeft: "1px",
                      marginRight: "1px",
                      border: "2px solid #000",
                    }}
                  >
                    <div className="col-md-1" style={{ marginTop: "5px" }}>
                      <h6>
                        <b> </b>
                      </h6>
                    </div>
                    <div className="col-md-2" style={{ marginTop: "5px" }}>
                      <h6>
                        <b>Program Names</b>
                      </h6>
                    </div>
                    <div className="col-md-2" style={{ marginTop: "5px" }}>
                      <h6>
                        <b>Departments</b>
                      </h6>
                    </div>
                    <div className="col-md-5" style={{ marginTop: "5px" }}>
                      <h6>
                        <b>Eligibilty</b>
                      </h6>
                    </div>
                    <div className="col-md-1" style={{ marginTop: "5px" }}>
                      <h6>
                        <b>Campuses</b>
                      </h6>
                    </div>
                    <div className="col-md-1" style={{ marginTop: "5px" }}>
                      <h6>
                        <b>Duration</b>
                      </h6>
                    </div>
                  </div>
                  <div
                    className="my-scrollable-container"
                    style={{ height: "130px", overflow: "auto" }}
                  >
                    {degrees.map((deg, index) => (
                      <div
                        className="row"
                        key={deg.id}
                        style={{
                          marginLeft: "1px",
                          marginRight: "1px",
                          border: "2px solid #000",
                        }}
                      >
                        <div className="col-md-1" style={{ marginTop: "5px" }}>
                          <Checkbox
                            checked={isChecked}
                            onChange={handleCheckboxChange}
                            color="primary"
                          />
                        </div>
                        <div className="col-md-2" style={{ marginTop: "5px" }}>
                          {deg.program_name}
                        </div>
                        <div className="col-md-2" style={{ marginTop: "5px" }}>
                          {deg.department_name}
                        </div>
                        <div className="col-md-5" style={{ marginTop: "5px" }}>
                          <p>
                            12 years of education / HSSC / Intermediate Min. 50%
                          </p>
                        </div>
                        <div className="col-md-1" style={{ marginTop: "5px" }}>
                          {deg.campus_name}
                        </div>
                        <div className="col-md-1" style={{ marginTop: "5px" }}>
                          {deg.duration} Years
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="row" style={{ marginTop: "5px" }}>
                    <div className="col-md-11"></div>
                    <div className="col-md-1">
                      <Button
                        variant="contained"
                        style={{ color: "white", marginBottom: "10px" }}
                        onClick={() => nextButton()}
                      >
                        Next
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            </>
          )}
          {showApplicantInformation && (
            <>
              <Card style={{ width: "190%", height: "180%" }}>
                <Card.Content
                  style={{
                    overflowY: "scroll",
                    maxHeight: "calc(100vh - 250px)",
                  }}
                >
                  <div style={{ marginTop: "10px", marginLeft: "8px" }}>
                    <b>APPLICANT INFORMATION</b>
                  </div>
                  <h6 style={{ marginLeft: "10px" }}>
                    {" "}
                    Type of Admission & Admission Category
                  </h6>

                  <div
                    style={{
                      border: "1px solid #000",
                      marginTop: "10px",
                      position: "relative",
                      borderRadius: "5px",
                    }}
                  >
                    <div className="row">
                      <div
                        className="col-md-4"
                        style={{
                          marginTop: "10px",
                          marginLeft: "10px",
                          marginRight: "10px",
                        }}
                      >
                        <h3 style={{ marginLeft: "10px" }}>
                          Type of Admission*
                        </h3>

                        <InputLabel style={{ marginLeft: "10px" }}></InputLabel>
                        <Select
                          value={selectedAdmissionType}
                          onChange={handleAdmissionType}
                          style={{
                            marginTop: "10px",
                            marginLeft: "10px",
                            width: "60%",
                            height: "40px",
                            marginBottom: "10px",
                          }}
                          displayEmpty
                          inputProps={{ "aria-label": "Select Admission Type" }}
                        >
                          <MenuItem value="" disabled>
                            <p>
                              <b>
                                Select Admission Type{" "}
                                <ArrowDropDownIcon
                                  style={{ fontSize: "60%", marginLeft: "50%" }}
                                />
                              </b>
                            </p>
                          </MenuItem>
                          {AdminssionTypes.map((AdmissionType) => (
                            <MenuItem
                              key={AdmissionType.id}
                              value={AdmissionType.id}
                            >
                              {AdmissionType.name}
                            </MenuItem>
                          ))}
                        </Select>
                      </div>
                      <div className="col-md-4">
                        <h3 style={{ marginTop: "10px" }}>
                          Admission Category
                        </h3>

                        <InputLabel style={{ marginLeft: "10px" }}></InputLabel>
                        <Select
                          id="admissionCategory"
                          name="admissionCategory"
                          value={admissionCategory}
                          onChange={handleAdmissionCategoryChange}
                          style={{
                            marginTop: "10px",
                            width: "60%",
                            height: "40px",
                            marginBottom: "10px",
                          }}
                          displayEmpty
                          inputProps={{
                            "aria-label": "Select Admission Category",
                          }}
                        >
                          <MenuItem value="">
                            <p>
                              <b>
                                Select Admission Category{" "}
                                <ArrowDropDownIcon
                                  style={{
                                    fontSize: "60%",
                                    marginLeft: "45%",
                                  }}
                                />
                              </b>
                            </p>
                          </MenuItem>
                          <MenuItem value="General">General</MenuItem>
                          <MenuItem value="Sports">Sports</MenuItem>
                          <MenuItem value="Disability">Disability</MenuItem>
                          <MenuItem value="Scholarship">Scholarship</MenuItem>
                        </Select>
                      </div>
                    </div>
                  </div>

                  <div style={{ marginTop: "10px", marginLeft: "10px" }}>
                    <b>Personal Information</b>
                  </div>

                  <div
                    style={{
                      border: "1px solid #000",
                      marginTop: "10px",
                      position: "relative",
                      borderRadius: "5px",
                    }}
                  >
                    <div
                      className="row"
                      style={{ marginTop: "10px", marginLeft: "1px" }}
                    >
                      <div
                        className="row"
                        style={{ marginTop: "10px", marginLeft: "10px" }}
                      >
                        <div className="col-md-3">
                          <div
                            style={{
                              marginTop: "10px",
                              marginLeft: "10px",
                              marginRight: "10%",
                            }}
                          >
                            Title
                          </div>
                          <InputLabel
                            style={{ marginLeft: "10px" }}
                          ></InputLabel>
                          <Select
                            value={selectedAdmissionType}
                            onChange={handleTitleChange}
                            style={{
                              marginTop: "10px",
                              marginLeft: "10px",
                              width: "80%",
                              height: "40px",
                              marginBottom: "10px",
                            }}
                            displayEmpty
                            inputProps={{ "aria-label": "Select Title" }}
                          >
                            <MenuItem value="" disabled>
                              <p>
                                <b>
                                  Select Title{" "}
                                  <ArrowDropDownIcon
                                    style={{
                                      fontSize: "60%",
                                      marginLeft: "70%",
                                    }}
                                  />
                                </b>
                              </p>
                            </MenuItem>
                            {titles.map((title, index) => (
                              <MenuItem key={index} value={title}>
                                {title}
                              </MenuItem>
                            ))}
                          </Select>
                        </div>
                        <div className="col-md-3"></div>
                        <div className="col-md-3"></div>

                        <div
                          className="col-md-3"
                          style={{ fontSize: "60%", marginLeft: "62%" }}
                        >
                          <div
                            style={{
                              marginTop: "10px",
                              marginLeft: "5px",
                              marginRight: "10px",
                              boxSizing: "border-box",
                            }}
                          >
                            <h4>Image</h4>
                          </div>
                          <input
                            type="file"
                            accept="image/*"
                            value={selectedImage}
                            onChange={handleImageChange}
                            style={{
                              width: "200px",
                              height: "40px",
                            }}
                          />
                          {selectedImage && (
                            <div>
                              Selected Image: {selectedImage.name}
                            </div>
                          )}
                        </div>
                      </div>

                      <div
                        className="row"
                        style={{
                          marginTop: "-60px",
                          marginLeft: "10px",
                          marginRight: "10px",
                        }}
                      >
                        <div className="col-md-4">
                          <h4>First Name*</h4>
                          <input
                            type="text"
                            placeholder=" First Name"
                            value={firstName}
                            onChange={handleFirstNameChange}
                            style={{ width: "70%", height: "30px" }}
                          />
                        </div>

                        <div className="col-md-4">
                          <h4>Last Name*</h4>
                          <input
                            type="text"
                            placeholder=" Last Name"
                            value={lastName}
                            onChange={handleLastNameChange}
                            style={{ width: "70%", height: "30px" }}
                          />
                        </div>
                      </div>
                      <div
                        className="row"
                        style={{
                          marginTop: "10px",
                          marginLeft: "10px",
                          marginRight: "10px",
                        }}
                      >
                        <div className="col-md-4">
                          <h4>Father/Gardian Name*</h4>
                          <input
                            type="text"
                            placeholder=" Father/Gardian Name"
                            value={fatherName}
                            onChange={handleFatherName}
                            style={{ width: "70%", height: "30px" }}
                          />
                        </div>
                      </div>
                      <div className="row" style={{ marginTop: "20px" }}>
                        <div className="col-md-4">
                          <h3 style={{ marginLeft: "20px" }}>Gender:*</h3>
                          <InputLabel
                            style={{ marginLeft: "20px" }}
                          ></InputLabel>
                          <Select
                            id="gender"
                            name="gender"
                            value={gender}
                            onChange={handleGenderChange}
                            style={{
                              marginTop: "10px",
                              marginLeft: "10px",
                              width: "60%",
                              height: "40px",
                              marginBottom: "10px",
                            }}
                            displayEmpty
                            inputProps={{ "aria-label": "Select Gender" }}
                          >
                            <MenuItem value="">
                              <p>
                                <b>
                                  Select Gender{" "}
                                  <ArrowDropDownIcon
                                    style={{
                                      fontSize: "60%",
                                      marginLeft: "65%",
                                    }}
                                  />
                                </b>
                              </p>
                            </MenuItem>
                            <MenuItem value="male">Male</MenuItem>
                            <MenuItem value="female">Female</MenuItem>
                            <MenuItem value="other">Rafay</MenuItem>
                          </Select>
                        </div>
                        <div className="col-md-4">
                          <h3 style={{ marginLeft: "10px" }}>Date of Birth:</h3>
                          <InputLabel
                            style={{ marginLeft: "10px" }}
                          ></InputLabel>
                          <input
                            type="date"
                            id="dateOfBirth"
                            name="dateOfBirth"
                            value={dateOfBirth}
                            onChange={handleDateOfBirthChange}
                            style={{
                              marginTop: "10px",
                              width: "60%",
                              height: "40px",
                              marginBottom: "10px",
                              marginLeft: "1%",
                            }}
                          />
                        </div>
                        <div className="col-md-4">
                          <h3 style={{ marginLeft: "10px" }}>
                            Marital Status:
                          </h3>
                          <InputLabel
                            style={{ marginLeft: "10px" }}
                          ></InputLabel>
                          <Select
                            id="maritalStatus"
                            name="maritalStatus"
                            value={maritalStatus}
                            onChange={handleMaritalStatusChange}
                            style={{
                              marginTop: "10px",
                              width: "60%",
                              height: "40px",
                              marginBottom: "10px",
                            }}
                            displayEmpty
                            inputProps={{
                              "aria-label": "Select Marital Status",
                            }}
                          >
                            <MenuItem value="">
                              <p>
                                <b>
                                  Select Marital Status{" "}
                                  <ArrowDropDownIcon
                                    style={{
                                      fontSize: "60%",
                                      marginLeft: "55%",
                                    }}
                                  />
                                </b>
                              </p>
                            </MenuItem>
                            <MenuItem value="single">Single</MenuItem>
                            <MenuItem value="married">Married</MenuItem>
                            <MenuItem value="divorced">Divorced</MenuItem>
                            <MenuItem value="widowed">Widowed</MenuItem>
                          </Select>
                        </div>
                        <div
                          className="row"
                          style={{ marginTop: "10px", marginLeft: "1px" }}
                        >
                          <div className="col-md-4">
                            <h3 style={{ marginLeft: "10px" }}>Blood Group:</h3>
                            <InputLabel
                              style={{ marginLeft: "10px" }}
                            ></InputLabel>
                            <Select
                              id="bloodGroup"
                              name="bloodGroup"
                              value={bloodGroup}
                              onChange={handleBloodGroupChange}
                              style={{
                                marginTop: "10px",
                                width: "60%",
                                height: "40px",
                                marginBottom: "10px",
                              }}
                              displayEmpty
                              inputProps={{
                                "aria-label": "Select Blood Group",
                              }}
                            >
                              <MenuItem value="">
                                <p>
                                  <b>
                                    Select Blood Group{" "}
                                    <ArrowDropDownIcon
                                      style={{
                                        fontSize: "60%",
                                        marginLeft: "55%",
                                      }}
                                    />
                                  </b>
                                </p>
                              </MenuItem>
                              <MenuItem value="A+">A+</MenuItem>
                              <MenuItem value="A-">A-</MenuItem>
                              <MenuItem value="B+">B+</MenuItem>
                              <MenuItem value="B-">B-</MenuItem>
                              <MenuItem value="AB+">AB+</MenuItem>
                              <MenuItem value="AB-">AB-</MenuItem>
                              <MenuItem value="O+">O+</MenuItem>
                              <MenuItem value="O-">O-</MenuItem>
                            </Select>
                          </div>
                          <div className="col-md-4">
                            <h3 style={{ marginLeft: "10px" }}>Religion:</h3>
                            <InputLabel
                              style={{ marginLeft: "10px" }}
                            ></InputLabel>
                            <Select
                              id="religion"
                              name="religion"
                              value={religion}
                              onChange={handleReligionChange}
                              style={{
                                marginTop: "10px",
                                width: "60%",
                                height: "40px",
                                marginBottom: "10px",
                              }}
                              displayEmpty
                              inputProps={{
                                "aria-label": "Select Religion",
                              }}
                            >
                              <MenuItem value="">
                                <p>
                                  <b>
                                    Select Religion{" "}
                                    <ArrowDropDownIcon
                                      style={{
                                        fontSize: "60%",
                                        marginLeft: "65%",
                                      }}
                                    />
                                  </b>
                                </p>
                              </MenuItem>
                              <MenuItem value="Christianity">
                                Christianity
                              </MenuItem>
                              <MenuItem value="Islam">Islam</MenuItem>
                              <MenuItem value="Hinduism">Hinduism</MenuItem>
                              <MenuItem value="Buddhism">Buddhism</MenuItem>
                            </Select>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div style={{ marginTop: "10px", marginLeft: "10px" }}>
                    <b>Contact Information</b>
                  </div>
                  <div
                    style={{
                      border: "1px solid #000",
                      marginTop: "10px",
                      position: "relative",
                      borderRadius: "5px",
                    }}
                  >
                    <div
                      className="row"
                      style={{ marginTop: "10px", marginLeft: "1px" }}
                    >
                      <div className="col-md-4">
                        <h3 style={{ marginLeft: "10px" }}>House No:</h3>
                        <InputLabel style={{ marginLeft: "10px" }}></InputLabel>
                        <input
                          type="text"
                          id="houseNo"
                          name="houseNo"
                          value={houseNo}
                          onChange={handleHouseNoChange}
                          style={{
                            marginTop: "10px",
                            width: "90%",
                            height: "40px",
                            marginBottom: "10px",
                            padding: "5px",
                          }}
                          placeholder="Enter House No"
                        />
                      </div>
                      <div className="col-md-4">
                        <h3 style={{ marginLeft: "10px" }}>Street Adress:</h3>
                        <InputLabel style={{ marginLeft: "10px" }}></InputLabel>
                        <input
                          type="text"
                          id="streetAddress"
                          name="streetAddress"
                          value={streetAddress}
                          onChange={handleStreetAddressChange}
                          style={{
                            marginTop: "10px",
                            width: "90%",
                            height: "40px",
                            marginBottom: "10px",
                            padding: "5px",
                          }}
                          placeholder="Enter Street Address"
                        />
                      </div>
                      <div className="col-md-4">
                        <h3 style={{ marginLeft: "10px" }}>Town/Mohalla:</h3>
                        <InputLabel style={{ marginLeft: "10px" }}></InputLabel>
                        <input
                          type="text"
                          id="townMohalla"
                          name="townMohalla"
                          value={townMohalla}
                          onChange={handleTownMohallaChange}
                          style={{
                            marginTop: "10px",
                            width: "60%",
                            height: "40px",
                            marginBottom: "10px",
                            padding: "5px",
                          }}
                          placeholder="Enter Town/Mohalla"
                        />
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-4">
                        <h3 style={{ marginLeft: "20px" }}>City:</h3>
                        <InputLabel style={{ marginLeft: "20px" }}></InputLabel>
                        <input
                          type="text"
                          id="city"
                          name="city"
                          value={city}
                          onChange={handleCityChange}
                          style={{
                            marginTop: "10px",
                            marginLeft: "10px",
                            width: "90%",
                            height: "40px",
                            marginBottom: "10px",
                            padding: "5px",
                          }}
                          placeholder="Enter City"
                        />
                      </div>
                      <div className="col-md-6">
                        <h3 style={{ marginLeft: "20px" }}>PostCode:</h3>
                        <InputLabel style={{ marginLeft: "20px" }}></InputLabel>
                        <input
                          type="text"
                          id="postcode"
                          name="postcode"
                          value={postcode}
                          onChange={handlePostcodeChange}
                          style={{
                            marginTop: "10px",
                            width: "60%",
                            height: "40px",
                            marginBottom: "10px",
                            padding: "5px",
                          }}
                          placeholder="Enter Postcode"
                        />
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-6">
                        <h3 style={{ marginLeft: "10px" }}>Country:</h3>
                        <FormControl
                          style={{
                            marginLeft: "10px",
                            marginTop: "2px",
                            width: "90%",
                          }}
                        >
                          <InputLabel htmlFor="country"></InputLabel>
                          <Select
                            id="country"
                            name="country"
                            value={selectedCountry}
                            onChange={handleCountryChange}
                            displayEmpty
                            inputProps={{
                              "aria-label": "Select Country",
                            }}
                            style={{
                              marginTop: "1px",
                              width: "100%",
                              height: "40px",
                              marginBottom: "10px",
                            }}
                          >
                            <MenuItem value="">
                              <p>
                                <b>
                                  Select Country{" "}
                                  <ArrowDropDownIcon
                                    style={{
                                      fontSize: "60%",
                                      marginLeft: "85%",
                                    }}
                                  />
                                </b>
                              </p>
                            </MenuItem>
                            {countries.map((country) => (
                              <MenuItem key={country.id} value={country.id}>
                                {country.name}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </div>
                      <div className="col-md-6">
                        <h3 style={{ marginLeft: "10px" }}>Province/State:</h3>
                        <FormControl
                          style={{
                            marginLeft: "10px",
                            marginTop: "-8px",
                            width: "90%",
                          }}
                        >
                          <InputLabel htmlFor="state"></InputLabel>
                          <Select
                            id="state"
                            name="state"
                            value={selectedState}
                            onChange={handleStateChange}
                            displayEmpty
                            inputProps={{
                              "aria-label": "Select Province/State",
                            }}
                            style={{
                              marginTop: "10px",
                              width: "100%",
                              height: "40px",
                              marginBottom: "10px",
                            }}
                          >
                            <MenuItem value="">
                              <p>
                                <b>
                                  Select Province/State{" "}
                                  <ArrowDropDownIcon
                                    style={{
                                      fontSize: "60%",
                                      marginLeft: "80%",
                                    }}
                                  />
                                </b>
                              </p>
                            </MenuItem>
                            {states.map((state) => (
                              <MenuItem key={state.id} value={state.id}>
                                {state.name}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </div>
                    </div>
                  </div>
                  <div style={{ marginTop: "10px", marginLeft: "10px" }}>
                    <b>Current Address</b>
                  </div>
                  <div
                    style={{
                      border: "1px solid #000",
                      marginTop: "10px",
                      position: "relative",
                      borderRadius: "5px",
                    }}
                  >
                    <div
                      className="row"
                      style={{ marginTop: "10px", marginLeft: "1px" }}
                    >
                      <div>
                        <label>
                          <input
                            type="checkbox"
                            checked={sameAsPermanent}
                            onChange={handleSameAsPermanentChange}
                          />{" "}
                          Same as Permanent Address
                        </label>
                      </div>
                      <div className="col-md-4">
                        <h3 style={{ marginLeft: "10px" }}>House No:</h3>
                        <InputLabel style={{ marginLeft: "10px" }}></InputLabel>
                        <input
                          type="text"
                          id="houseNo"
                          name="houseNo"
                          value={houseNo}
                          onChange={handleHouseNoChange}
                          style={{
                            marginTop: "10px",
                            width: "90%",
                            height: "40px",
                            marginBottom: "10px",
                            padding: "5px",
                          }}
                          placeholder="Enter House No"
                        />
                      </div>
                      <div className="col-md-4">
                        <h3 style={{ marginLeft: "10px" }}>Street Adress:</h3>
                        <InputLabel style={{ marginLeft: "10px" }}></InputLabel>
                        <input
                          type="text"
                          id="streetAddress"
                          name="streetAddress"
                          value={streetAddress}
                          onChange={handleStreetAddressChange}
                          style={{
                            marginTop: "10px",
                            width: "90%",
                            height: "40px",
                            marginBottom: "10px",
                            padding: "5px",
                          }}
                          placeholder="Enter Street Address"
                        />
                      </div>
                      <div className="col-md-4">
                        <h3 style={{ marginLeft: "10px" }}>Town/Mohalla:</h3>
                        <InputLabel style={{ marginLeft: "10px" }}></InputLabel>
                        <input
                          type="text"
                          id="townMohalla"
                          name="townMohalla"
                          value={townMohalla}
                          onChange={handleTownMohallaChange}
                          style={{
                            marginTop: "10px",
                            width: "60%",
                            height: "40px",
                            marginBottom: "10px",
                            padding: "5px",
                          }}
                          placeholder="Enter Town/Mohalla"
                        />
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-4">
                        <h3 style={{ marginLeft: "20px" }}>City:</h3>
                        <InputLabel style={{ marginLeft: "20px" }}></InputLabel>
                        <input
                          type="text"
                          id="city"
                          name="city"
                          value={city}
                          onChange={handleCityChange}
                          style={{
                            marginTop: "10px",
                            marginLeft: "10px",
                            width: "90%",
                            height: "40px",
                            marginBottom: "10px",
                            padding: "5px",
                          }}
                          placeholder="Enter City"
                        />
                      </div>
                      <div className="col-md-6">
                        <h3 style={{ marginLeft: "20px" }}>PostCode:</h3>
                        <InputLabel style={{ marginLeft: "20px" }}></InputLabel>
                        <input
                          type="text"
                          id="postcode"
                          name="postcode"
                          value={postcode}
                          onChange={handlePostcodeChange}
                          style={{
                            marginTop: "10px",
                            width: "60%",
                            height: "40px",
                            marginBottom: "10px",
                            padding: "5px",
                          }}
                          placeholder="Enter Postcode"
                        />
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-6">
                        <h3 style={{ marginLeft: "10px" }}>Country:</h3>
                        <FormControl
                          style={{
                            marginLeft: "10px",
                            marginTop: "2px",
                            width: "90%",
                          }}
                        >
                          <InputLabel htmlFor="country"></InputLabel>
                          <Select
                            id="country"
                            name="country"
                            value={selectedCountry}
                            onChange={handleCountryChange}
                            displayEmpty
                            inputProps={{
                              "aria-label": "Select Country",
                            }}
                            style={{
                              marginTop: "1px",
                              width: "100%",
                              height: "40px",
                              marginBottom: "10px",
                            }}
                          >
                            <MenuItem value="">
                              <p>
                                <b>
                                  Select Current Country{" "}
                                  <ArrowDropDownIcon
                                    style={{
                                      fontSize: "60%",
                                      marginLeft: "85%",
                                    }}
                                  />
                                </b>
                              </p>
                            </MenuItem>
                            {countries.map((country) => (
                              <MenuItem key={country.id} value={country.id}>
                                {country.name}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </div>
                      <div className="col-md-6">
                        <h3 style={{ marginLeft: "10px" }}>Province/State:</h3>
                        <FormControl
                          style={{
                            marginLeft: "10px",
                            marginTop: "-8px",
                            width: "90%",
                          }}
                        >
                          <InputLabel htmlFor="state"></InputLabel>
                          <Select
                            id="state"
                            name="state"
                            value={selectedState}
                            onChange={handleStateChange}
                            displayEmpty
                            inputProps={{
                              "aria-label": "Select Province/State",
                            }}
                            style={{
                              marginTop: "10px",
                              width: "100%",
                              height: "40px",
                              marginBottom: "10px",
                            }}
                          >
                            <MenuItem value="">
                              <p>
                                <b>
                                  Select Province/State{" "}
                                  <ArrowDropDownIcon
                                    style={{
                                      fontSize: "60%",
                                      marginLeft: "80%",
                                    }}
                                  />
                                </b>
                              </p>
                            </MenuItem>
                            {states.map((state) => (
                              <MenuItem key={state.id} value={state.id}>
                                {state.name}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </div>
                    </div>
                  </div>
                  <div style={{ marginTop: "10px", marginLeft: "10px" }}>
                    <b>Emergency Contact Information</b>
                  </div>
                  <div
                    style={{
                      border: "1px solid #000",
                      marginTop: "10px",
                      position: "relative",
                      borderRadius: "5px",
                    }}
                  >
                    <div className="row">
                      <div className="col-md-6">
                        <h3 style={{ marginLeft: "20px", marginTop: "10px" }}>
                          Emergency Contact Full Name:
                        </h3>
                        <InputLabel style={{ marginLeft: "20px" }}></InputLabel>
                        <input
                          type="text"
                          id="emergencyContactFullName"
                          name="emergencyContactFullName"
                          value={emergencyContactFullName}
                          onChange={handleEmergencyContactFullNameChange}
                          placeholder="Enter Full Name"
                          style={{
                            marginTop: "10px",
                            marginLeft: "10px",
                            width: "90%",
                            height: "40px",
                            marginBottom: "10px",
                            padding: "5px",
                          }}
                        />
                      </div>
                      <div className="col-md-6">
                        <h3 style={{ marginLeft: "10px", marginTop: "10px" }}>
                          Emergency Contact No:
                        </h3>
                        <InputLabel style={{ marginLeft: "20px" }}></InputLabel>
                        <input
                          type="tel"
                          id="emergencyContactNo"
                          name="emergencyContactNo"
                          value={emergencyContactNo}
                          onChange={handleEmergencyContactNoChange}
                          placeholder="Enter Contact Number"
                          style={{
                            marginTop: "10px",
                            marginLeft: "10px",
                            width: "90%",
                            height: "40px",
                            marginBottom: "10px",
                            padding: "5px",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="contained"
                    style={{
                      color: "white",
                      marginLeft: "95%",
                      marginTop: "10px",
                    }}
                    onClick={() => nextButtonstep2()}
                  >
                    Next
                  </Button>
                </Card.Content>
              </Card>
            </>
          )}
          {showApplicantInformation2 && (
            <>
              <Card style={{ width: "190%", height: "180%" }}>
                <Card.Content
                  style={{
                    overflowY: "scroll",
                    maxHeight: "calc(100vh - 250px)",
                  }}
                >
                  <div style={{ marginTop: "10px", marginLeft: "8px" }}>
                    <b>APPLICANT INFORMATION - PAGE 2</b>
                  </div>
                  <h4 style={{ marginLeft: "10px" }}>
                    {" "}
                    Nationality & Residence Information
                  </h4>

                  <div
                    style={{
                      border: "1px solid #000",
                      marginTop: "10px",
                      position: "relative",
                      borderRadius: "5px",
                    }}
                  >
                    <div className="row">
                      <div className="col-md-6">
                        <h4 style={{ marginLeft: "10px", marginTop: "10px " }}>
                          Id Type:
                        </h4>
                        <InputLabel style={{ marginLeft: "10px" }}></InputLabel>
                        <Select
                          id="IdType"
                          name="IdType"
                          value={IdType}
                          onChange={handleIdTypeChange}
                          style={{
                            marginTop: "-8px",
                            marginLeft: "10px",
                            width: "60%",
                            height: "40px",
                            marginBottom: "10px",
                          }}
                          displayEmpty
                          inputProps={{
                            "aria-label": "Select Id Type",
                          }}
                        >
                          <MenuItem value="">
                            <p>
                              <b>
                                Select Id Type{" "}
                                <ArrowDropDownIcon
                                  style={{
                                    fontSize: "60%",
                                    marginLeft: "75%",
                                  }}
                                />
                              </b>
                            </p>
                          </MenuItem>
                          <MenuItem value="B-Form">B-Form</MenuItem>
                          <MenuItem value="CNIC">CNIC</MenuItem>
                        </Select>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-6">
                        <h4 style={{ marginLeft: "10px", marginTop: "10px " }}>
                          Applicant’s CNIC / B-Form No. (NIC):*
                        </h4>
                        <InputLabel style={{ marginLeft: "10px" }}></InputLabel>
                        <input
                          type="text"
                          id="cnicBFormNo"
                          name="cnicBFormNo"
                          value={cnicBFormNo}
                          onChange={handleCNICBFormNoChange}
                          placeholder="Enter CNIC or B-Form No"
                          style={{
                            marginTop: "-8px",
                            marginLeft: "10px",
                            width: "60%",
                            height: "40px",
                            marginBottom: "10px",
                            padding: "5px",
                          }}
                        />
                      </div>
                      <div className="col-md-6">
                        <h4 style={{ marginLeft: "10px", marginTop: "10px " }}>
                          Father/Guardians CNIC No (NIC):*
                        </h4>
                        <InputLabel style={{ marginLeft: "10px" }}></InputLabel>
                        <input
                          type="text"
                          id="cnic"
                          name="cnic"
                          value={FatherGuardiansCNIC}
                          onChange={handleFatherGuardiansCNICChange}
                          placeholder="Enter Father/Guardians CNIC"
                          style={{
                            marginTop: "-8px",
                            marginLeft: "10px",
                            width: "60%",
                            height: "40px",
                            marginBottom: "10px",
                            padding: "5px",
                          }}
                        />
                      </div>
                      <div className="row">
                        <div className="col-md-6">
                          <h4
                            style={{ marginLeft: "10px", marginTop: "10px " }}
                          >
                            Image Orientation
                          </h4>
                          <InputLabel
                            style={{ marginLeft: "10px" }}
                          ></InputLabel>
                          <Select
                            id="ApplicantImageOrientation"
                            name="ApplicantImageOrientation"
                            value={ApplicantImageOrientation}
                            onChange={handleApplicantImageOrientation}
                            style={{
                              marginTop: "-8px",
                              marginLeft: "10px",
                              width: "60%",
                              height: "40px",
                              marginBottom: "10px",
                            }}
                            displayEmpty
                            inputProps={{
                              "aria-label": "Select Id Type",
                            }}
                          >
                            <MenuItem value="">
                              <p>
                                <b>
                                  Landscape{" "}
                                  <ArrowDropDownIcon
                                    style={{
                                      fontSize: "60%",
                                      marginLeft: "80%",
                                    }}
                                  />
                                </b>
                              </p>
                            </MenuItem>
                            <MenuItem value="Portrait">Portrait</MenuItem>
                            <MenuItem value="Landscape">Landscape</MenuItem>
                            {/* You can add more religions as needed */}
                          </Select>
                        </div>
                        <div className="col-md-6">
                          <h4
                            style={{ marginLeft: "10px", marginTop: "10px " }}
                          >
                            Image Orientation
                          </h4>
                          <InputLabel
                            style={{ marginLeft: "10px" }}
                          ></InputLabel>
                          <Select
                            id="ApplicantImageOrientation"
                            name="ApplicantImageOrientation"
                            value={ApplicantImageOrientation1}
                            onChange={handleApplicantImageOrientation1}
                            style={{
                              marginTop: "-8px",
                              marginLeft: "10px",
                              width: "60%",
                              height: "40px",
                              marginBottom: "10px",
                            }}
                            displayEmpty
                            inputProps={{
                              "aria-label": "Select Id Type",
                            }}
                          >
                            <MenuItem value="">
                              <p>
                                <b>
                                  Landscape{" "}
                                  <ArrowDropDownIcon
                                    style={{
                                      fontSize: "60%",
                                      marginLeft: "80%",
                                    }}
                                  />
                                </b>
                              </p>
                            </MenuItem>
                            <MenuItem value="Portrait">Portrait</MenuItem>
                            <MenuItem value="Landscape">Landscape</MenuItem>
                            {/* You can add more religions as needed */}
                          </Select>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-md-6">
                          <div>
                            <h6 style={{ marginTop: "10px" }}>
                              {" "}
                              <InfoIcon
                                style={{
                                  marginBottom: "5px",
                                  marginLeft: "5px",
                                  fontSize: "2px",
                                }}
                              />
                              Select Image Orientation before selecting image.
                              Changing Orientatoin after selecting image will
                              remove picture.
                            </h6>
                          </div>
                          <div
                            className="col-md-3"
                            style={{ fontSize: "60%", marginLeft: "10%" }}
                          >
                            <div
                              style={{
                                marginTop: "10px",
                                marginLeft: "5px",
                                marginRight: "10px",
                                boxSizing: "border-box",
                              }}
                            >
                              <h4>CNIC/B-Form&apos;s Image*</h4>
                            </div>
                            <input
                              type="file"
                              accept="image/*"
                              value={selectedImage1}
                              onChange={handleImageChange1}
                              style={{
                                width: "200px", // Set the desired width
                                height: "40px", // Set the desired height
                              }}
                            />
                            {selectedImage1 && (
                              <div>
                                Selected Image: {selectedImage1.name}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div>
                            <h6 style={{ marginTop: "10px" }}>
                              {" "}
                              <InfoIcon
                                style={{
                                  marginBottom: "5px",
                                  marginLeft: "5px",
                                  fontSize: "2px",
                                }}
                              />
                              Select Image Orientation before selecting image.
                              Changing Orientatoin after selecting image will
                              remove picture.
                            </h6>
                          </div>
                          <div
                            className="col-md-3"
                            style={{ fontSize: "60%", marginLeft: "10%" }}
                          >
                            <div
                              style={{
                                marginTop: "10px",
                                marginLeft: "5px",
                                marginRight: "10px",
                                boxSizing: "border-box",
                              }}
                            >
                              <h4>Guardian CNIC Image</h4>
                            </div>
                            <input
                              type="file"
                              accept="image/*"
                              value={selectedImage2}
                              onChange={handleImageChange2}
                              style={{
                                width: "200px", // Set the desired width
                                height: "40px", // Set the desired height
                              }}
                            />
                            {selectedImage2 && (
                              <div>
                                Selected Image: {selectedImage2.name}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="row" style={{ marginTop: "5%" }}>
                        <div className="col-md-4">
                          <h3 style={{ marginLeft: "10px" }}>
                            Country of permanent residence*
                          </h3>
                          <FormControl
                            style={{
                              marginLeft: "10px",
                              marginTop: "2px",
                              width: "90%",
                            }}
                          >
                            <InputLabel htmlFor="country"></InputLabel>
                            <Select
                              id="country"
                              name="country"
                              value={selectedCountry}
                              onChange={handleCountryChange}
                              displayEmpty
                              inputProps={{
                                "aria-label": "Select Country",
                              }}
                              style={{
                                marginTop: "1px",
                                width: "100%",
                                height: "40px",
                                marginBottom: "10px",
                              }}
                            >
                              <MenuItem value="">
                                <p>
                                  <b>
                                    Select Country{" "}
                                    <ArrowDropDownIcon
                                      style={{
                                        fontSize: "60%",
                                        marginLeft: "75%",
                                      }}
                                    />
                                  </b>
                                </p>
                              </MenuItem>
                              {countries.map((country) => (
                                <MenuItem key={country.id} value={country.id}>
                                  {country.name}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </div>
                        <div className="col-md-4">
                          <h4
                            style={{ marginLeft: "10px", marginTop: "10px " }}
                          >
                            Applicant’s CNIC / B-Form No. (NIC):*
                          </h4>
                          <InputLabel
                            style={{ marginLeft: "10px" }}
                          ></InputLabel>
                          <input
                            type="text"
                            id="cnicBFormNo"
                            name="cnicBFormNo"
                            value={cnicBFormNo}
                            onChange={handleCNICBFormNoChange}
                            placeholder="Enter CNIC or B-Form No"
                            style={{
                              marginTop: "-5px",
                              marginLeft: "10px",
                              width: "90%",
                              height: "40px",
                              marginBottom: "10px",
                              padding: "5px",
                            }}
                          />
                        </div>
                        <div className="col-md-4">
                          <h3 style={{ marginLeft: "20px" }}>City of Birth:</h3>
                          <InputLabel
                            style={{ marginLeft: "20px" }}
                          ></InputLabel>
                          <input
                            type="text"
                            id="city"
                            name="city"
                            value={city1}
                            onChange={handleCityChange1}
                            style={{
                              marginTop: "-5px",
                              marginLeft: "10px",
                              width: "90%",
                              height: "40px",
                              marginBottom: "10px",
                              padding: "5px",
                            }}
                            placeholder="Enter City"
                          />
                        </div>
                      </div>
                      <div className="row" style={{ marginTop: "20px" }}>
                        <div className="col-md-4">
                          <h3 style={{ marginLeft: "10px" }}>
                            Other Nationality 1
                          </h3>
                          <FormControl
                            style={{
                              marginLeft: "10px",
                              marginTop: "2px",
                              width: "90%",
                            }}
                          >
                            <InputLabel htmlFor="country"></InputLabel>
                            <Select
                              id="country"
                              name="country"
                              value={selectedCountry1}
                              onChange={handleNationality1}
                              displayEmpty
                              inputProps={{
                                "aria-label": "Select Country",
                              }}
                              style={{
                                marginTop: "1px",
                                width: "100%",
                                height: "40px",
                                marginBottom: "10px",
                              }}
                            >
                              <MenuItem value="">
                                <p>
                                  <b>
                                    Select Country{" "}
                                    <ArrowDropDownIcon
                                      style={{
                                        fontSize: "60%",
                                        marginLeft: "75%",
                                      }}
                                    />
                                  </b>
                                </p>
                              </MenuItem>
                              {countries.map((country) => (
                                <MenuItem key={country.id} value={country.id}>
                                  {country.name}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </div>
                        <div className="col-md-4">
                          <h3 style={{ marginLeft: "10px" }}>
                            Other Nationality 2
                          </h3>
                          <FormControl
                            style={{
                              marginLeft: "10px",
                              marginTop: "2px",
                              width: "90%",
                            }}
                          >
                            <InputLabel htmlFor="country"></InputLabel>
                            <Select
                              id="country"
                              name="country"
                              value={selectedCountry2}
                              onChange={handleNationality2}
                              displayEmpty
                              inputProps={{
                                "aria-label": "Select Country",
                              }}
                              style={{
                                marginTop: "1px",
                                width: "100%",
                                height: "40px",
                                marginBottom: "10px",
                              }}
                            >
                              <MenuItem value="">
                                <p>
                                  <b>
                                    Select Country{" "}
                                    <ArrowDropDownIcon
                                      style={{
                                        fontSize: "60%",
                                        marginLeft: "75%",
                                      }}
                                    />
                                  </b>
                                </p>
                              </MenuItem>
                              {countries.map((country) => (
                                <MenuItem key={country.id} value={country.id}>
                                  {country.name}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </div>
                        <div className="col-md-4">
                          <h3 style={{ marginLeft: "10px" }}>
                            Other Nationality 3
                          </h3>
                          <FormControl
                            style={{
                              marginLeft: "10px",
                              marginTop: "2px",
                              width: "90%",
                            }}
                          >
                            <InputLabel htmlFor="country"></InputLabel>
                            <Select
                              id="country"
                              name="country"
                              value={selectedCountry3}
                              onChange={handleNationality3}
                              displayEmpty
                              inputProps={{
                                "aria-label": "Select Country",
                              }}
                              style={{
                                marginTop: "1px",
                                width: "100%",
                                height: "40px",
                                marginBottom: "10px",
                              }}
                            >
                              <MenuItem value="">
                                <p>
                                  <b>
                                    Select Country{" "}
                                    <ArrowDropDownIcon
                                      style={{
                                        fontSize: "60%",
                                        marginLeft: "75%",
                                      }}
                                    />
                                  </b>
                                </p>
                              </MenuItem>
                              {countries.map((country) => (
                                <MenuItem key={country.id} value={country.id}>
                                  {country.name}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="contained"
                    style={{
                      color: "white",
                      marginLeft: "95%",
                      marginTop: "10px",
                    }}
                    onClick={() => nextButtonstep3()}
                  >
                    Next
                  </Button>
                </Card.Content>
                {/* Rest of your content */}
              </Card>
            </>
          )}
          {showAcdamic && (
            <>
              <Card style={{ width: "190%", height: "100%" }}>
                <Card.Content
                  style={{
                    overflowY: "scroll",
                    maxHeight: "calc(100vh - 250px)",
                  }}
                >
                  <div style={{ marginTop: "10px", marginLeft: "8px" }}>
                    <b>ACADEMICS </b>
                  </div>
                  <h4 style={{ marginLeft: "10px" }}>
                    {" "}
                    Previous Education (If your result is awaited, please check
                    &apos;Awaiting result&apos; checbox.)
                  </h4>
                  <div
                    style={{
                      border: "1px solid #000",
                      marginTop: "10px",
                      position: "relative",
                      borderRadius: "5px",
                    }}
                  >
                    <div className="row">
                      <div className="col-sm-24">
                        {
                          inputFields.map((data, index) => {
                            const { fullName, emailAddress, salary } = data;
                            return (
                              <div className="row my-3" key={index}>
                                <div className="col-sm-1">
                                  <div style={{ marginTop: '47%', marginLeft: '5%' }}>{(inputFields.length !== 1) ? <button className="btn btn-outline-danger" onChange={handleChange1} onClick={removeInputFields}>Remove</button> : ''}</div>
                                </div>
                                <div className="col-sm-1" style={{ marginLeft: '-2%' }}>
                                  <h4 style={{ marginLeft: '20%' }}>Degree Level*</h4>
                                  <Select
                                    value={selectedPreviousDegree}
                                    onChange={handlePreviousDegreeChange}
                                    name="degreeLevelDropDown"
                                    style={{
                                      marginLeft: "20%",
                                      width: "90%",
                                      height: "35px",
                                    }}
                                    displayEmpty
                                  >
                                    <MenuItem value="">

                                    </MenuItem>
                                    {previousdegreeLevels.map((level) => (
                                      <MenuItem key={level.id} value={level.id}>
                                        {level.name}
                                      </MenuItem>
                                    ))}
                                  </Select>
                                </div>
                                <div className="col-sm-1" >
                                  <h4>Degree/Certificate Title*</h4>
                                  <Select
                                    value={selectedDegreeOrCertificat}
                                    onChange={handleDegreeOrCertificat}
                                    name="degreeOrCertificate"
                                    style={{
                                      marginTop: "-5px",
                                      width: "100%",
                                      height: "35px",
                                    }}
                                    displayEmpty
                                  >
                                    <MenuItem value="" disabled>

                                    </MenuItem>
                                    {degreeOrCertificat.map((level) => (
                                      <MenuItem key={level.id} value={level.id}>
                                        {level.degree_certificate_title}
                                      </MenuItem>
                                    ))}
                                  </Select>
                                </div>
                                <div className="col" >
                                  <h4>Study Group/Specialization*</h4>
                                  <Select
                                    value={selectedSpecialization}
                                    onChange={handleSpecialization}
                                    name="specialization"
                                    style={{
                                      marginTop: "-5px",
                                      width: "100%",
                                      height: "35px",
                                    }}
                                    displayEmpty
                                  >
                                    <MenuItem value="" disabled>

                                    </MenuItem>
                                    {specialization.map((level) => (
                                      <MenuItem key={level.id} value={level.id}>
                                        {level.specialization}
                                      </MenuItem>
                                    ))}
                                  </Select>
                                </div>
                                <div className="col">
                                  <h4 style={{ marginTop: '20%' }}>Reg./RollNo.*</h4>
                                  <input type="text" onChange={(e) => setRegRollNo(e.target.value)} value={regRollNo} name="RegNoRollNo" className="form-control" />
                                </div>
                                <div className="col">
                                  <h4 style={{ marginTop: '15%' }}>Year*</h4>
                                  <Select
                                    value={year}
                                    onChange={(e) => setYear(e.target.value)}
                                    name="Year"
                                    style={{
                                      marginTop: '5px',
                                      width: '100%',
                                      height: '35px',
                                    }}
                                    displayEmpty
                                  >
                                    <MenuItem value="" disabled>

                                    </MenuItem>
                                    {yearList.map((year) => (
                                      <MenuItem key={year} value={year}>
                                        {year}
                                      </MenuItem>
                                    ))}
                                  </Select>
                                </div>
                                <div className="col">
                                  <h4 style={{ marginTop: '-3%' }}>Obtained Marks/CGPA*</h4>
                                  <input type="text" onChange={(e) => setObtainedMarks(e.target.value)} value={obtainedMarks} name="ObtainedMarksCGPA" className="form-control" />
                                </div>
                                <div className="col">
                                  <h4 style={{ marginTop: '-3%' }}>Total Marks/CGPA*</h4>
                                  <input type="text" onChange={(e) => setTotalMarks(e.target.value)} value={totalMarks} name="TotalMarksCGPA" className="form-control" />
                                </div>
                                <div className="col">
                                  <h4 style={{ marginTop: '15%' }}>Subjects/Majors</h4>
                                  <input type="text" onChange={(e) => setSubjectsMajors(e.target.value)} value={subjectsMajors} name="SubjectsMajors" className="form-control" />
                                </div>
                                <div className="col">
                                  <h4 style={{ marginTop: '-5%' }}>Institute Name</h4>
                                  <input type="text" onChange={(e) => setInstituteName(e.target.value)} value={instituteName} name="InstituteName" className="form-control" />
                                </div>
                                <div className="col">
                                  <h4 style={{ marginTop: '10%' }}>Board/University*</h4>
                                  <input type="text" onChange={(e) => setBoardUniversity(e.target.value)} value={boardUniversity} name="BoardUniversity" className="form-control" />
                                </div>
                                <div className="col">
                                  <h4>Awaiting Result</h4>
                                  <Checkbox
                                    style={{ marginTop: '-10%' }}
                                    checked={isChecked}
                                    onChange={handleCheckboxChange}
                                    color="primary"
                                  />
                                </div>
                                <div className="col">
                                  <div style={{
                                    marginTop: "10%",
                                  }}>
                                    <input
                                      type="file"
                                      accept="image/*"
                                      onChange={handleImageChange3}
                                      style={{
                                        width: "200px",
                                        height: "40px",
                                      }}
                                    />
                                    {selectedImage3 && (
                                      <div>
                                        Selected Image: {selectedImage3.name}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            )
                          })
                        }

                        <div className="row">
                          <div className="col-sm-12">
                            <div className="col" style={{ marginLeft: '1%', marginBottom: '10px' }}>
                              <button className="btn btn-outline-success " onClick={addInputField}>Add New</button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-4">
                    </div>
                  </div>
                  <Button
                    variant="contained"
                    style={{
                      color: "white",
                      marginLeft: "95%",
                      marginTop: "10px",
                    }}
                    onClick={() => nextButtonstep4()}
                  >
                    Next
                  </Button>
                </Card.Content>
              </Card>
            </>
          )}
          {showAditionalIfno && (
            <>
              <Card style={{ width: "190%", height: "180%" }}>
                <Card.Content
                  style={{
                    overflowY: "scroll",
                    maxHeight: "calc(100vh - 250px)",
                  }}
                >
                  <div style={{ marginTop: "10px", marginLeft: "8px" }}>
                    <b>ADDITIONAL INFORMATION</b>
                  </div>
                  <div
                    style={{
                      border: "1px solid #000",
                      marginTop: "10px",
                      position: "relative",
                      borderRadius: "5px",
                    }}
                  >
                    <div className="row">
                      <div className="col-md-12" style={{ display: "flex", alignItems: "center", marginTop: "1%" }}>
                        <Checkbox
                          checked={isChecked2}
                          onChange={handleCheckboxWorkExpireance}
                          color="primary"
                        />
                        <h2 style={{ marginLeft: "10px", marginTop: "0.5%" }}>Work Experience</h2>
                        {showMoreEntries && (
                          <div className="col-md-10" style={{
                            border: "1px solid #000",
                            position: "relative",
                            borderRadius: "5px",
                          }}>
                            {
                              inputFields1.map((data, index) => {
                                const { fullName, emailAddress, salary } = data;
                                return (
                                  <div className="row my-12" key={index} style={{ marginTop: '3%' }}>
                                    <div className="col-sm-1" style={{ marginTop: '2%' }}>

                                      <div style={{ marginLeft: '5%', marginTop: '15%' }}>{(inputFields1.length !== 1) ? <button className="btn btn-outline-danger"
                                        onChange={handleChange1} onClick={removeInputFields1}>Remove</button> : ''}

                                      </div>

                                    </div>
                                    <div className="col">
                                      <h4 style={{ marginTop: '5%' }}>Position/ Job Title*</h4>
                                      <input type="text" onChange={(e) => setPosition(e.target.value)} value={position} name="InstituteName" className="form-control" />
                                    </div>
                                    <div className="col">
                                      <h4 style={{ marginTop: '5%' }}>Job Category*</h4>
                                      <Select
                                        id="jobCategoryDropDown"
                                        name="jobCategoryDropDown"
                                        value={jobCategoryDropDown}
                                        onChange={handleJobCategoryDropDown}
                                        style={{
                                          width: "100%",
                                          height: "35px",
                                          marginBottom: "10px",
                                        }}
                                        displayEmpty
                                        inputProps={{
                                          "aria-label": "Select job Category",
                                        }}
                                      >
                                        <MenuItem value="">

                                        </MenuItem>
                                        <MenuItem value="Commercial">Commercial</MenuItem>
                                        <MenuItem value="Construction Mangement Engineering & Designing">Construction Mangement Engineering & Designing</MenuItem>
                                        <MenuItem value="Finance & Accounts General Mangement">Finance & Accounts General Mangement</MenuItem>
                                        <MenuItem value="Medical">Medical</MenuItem>
                                        <MenuItem value="Health/Safety">Health/Safety</MenuItem>
                                        <MenuItem value="Information Technology Law/Legal">Information Technology Law/Legal</MenuItem>
                                        <MenuItem value="Maintenance Services">Maintenance Services</MenuItem>
                                        <MenuItem value="Material Mangement">Material Mangement</MenuItem>
                                        <MenuItem value="Marketing">Marketing</MenuItem>
                                        <MenuItem value="Production/Manufactuing Production/Maintenance">Production/Manufactuing Production/Maintenance</MenuItem>
                                        <MenuItem value="Planning/Devlopment Project Mangement">Planning/Devlopment Project Mangement</MenuItem>
                                        <MenuItem value="Public Relations/Media Education Sector">Public Relations/Media Education Sector</MenuItem>
                                      </Select>
                                    </div>
                                    <div className="col">
                                      <h4 style={{ marginTop: '5%' }}>Employer*</h4>
                                      <input type="text" onChange={(e) => setEmployer(e.target.value)} value={employer} name="InstituteName" className="form-control" />
                                    </div>
                                    <div className="col">
                                      <h4 style={{ marginTop: '5%' }}>City*</h4>
                                      <input type="text" onChange={(e) => setJobCity(e.target.value)} value={jobCity} name="InstituteName" className="form-control" />
                                    </div>
                                    <div className="col">
                                      <h4 style={{ marginTop: '5%' }}>Start Date*</h4>
                                      <input type="text" onChange={(e) => setJobStart(e.target.value)} value={jobStart} name="InstituteName" className="form-control" />
                                    </div>
                                    <div className="col">
                                      <h4 style={{ marginTop: '5%' }}>End Date*</h4>
                                      <input type="text" onChange={(e) => setjobEnd(e.target.value)} value={jobEnd} name="InstituteName" className="form-control" />
                                    </div>
                                    <div className="col">
                                      <h4 style={{ marginTop: '5%' }}>Still Working</h4>
                                      <Checkbox

                                        checked={isCheckedStillWorking}
                                        onChange={handleChange}
                                        color="primary"
                                      />
                                    </div>
                                  </div>
                                )
                              })
                            }
                            <div className="row">
                              <div className="col-sm-12">
                                <div className="col" style={{ marginLeft: '0.5%', marginBottom: '5px', marginTop: '10px' }}>
                                  <button className="btn btn-outline-success " onClick={addInputField1}>Add New</button>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-11" style={{ display: "flex", alignItems: "center", marginTop: "1%" }}>
                        <Checkbox
                          checked={isChecked3}
                          onChange={handleCheckboxExtraCurricularActivity}
                          color="primary"
                        />
                        <h2 style={{ marginLeft: "11px", marginTop: "0.5%", marginRight: "1%" }}>ExtraCurriculer Activity</h2>
                        {ExtraCurricularActivity && (
                          <div className="col-md-11" style={{
                            border: "1px solid #000",
                            position: "relative",
                            borderRadius: "5px",
                          }}>
                            {
                              inputFields2.map((data, index) => {
                                const { fullName, emailAddress, salary } = data;
                                return (
                                  <div className="row my-12" key={index} style={{ marginTop: '3%' }}>
                                    <div className="col-sm-1" style={{ marginTop: '2%' }}>

                                      <div style={{ marginLeft: '5%', marginTop: '15%' }}>{(inputFields2.length !== 1) ? <button className="btn btn-outline-danger" onChange={handleChange2} onClick={removeInputFields2}>Remove</button> : ''}

                                      </div>

                                    </div>
                                    <div className="col">
                                      <h4 style={{ marginTop: '5%' }}>Activity/Position*</h4>
                                      <input type="text" onChange={(e) => setActivity(e.target.value)} value={activity} name="InstituteName" className="form-control" />
                                    </div>

                                    <div className="col">
                                      <h4 style={{ marginTop: '5%' }}>Duration (months)*</h4>
                                      <input type="text" onChange={(e) => setDuration(e.target.value)} value={Duration} name="InstituteName" className="form-control" />
                                    </div>
                                    <div className="col">
                                      <h4 style={{ marginTop: '5%' }}>	Position*</h4>
                                      <input type="text" onChange={(e) => setActivityPosition(e.target.value)} value={ActivityPosition} name="InstituteName" className="form-control" />
                                    </div>
                                    <div className="col">
                                      <h4 style={{ marginTop: '5%' }}>Level*</h4>
                                      <Select
                                        id="ExtraActivityLevelDropDown"
                                        name="ExtraActivityLevelDropDown"
                                        value={ExtraActivityLevelDropDown}
                                        onChange={handleExtraActivityLevelDropDown}
                                        style={{
                                          width: "100%",
                                          height: "35px",
                                          marginBottom: "10px",
                                        }}
                                        displayEmpty
                                        inputProps={{
                                          "aria-label": "Select ExtraActivity Level",
                                        }}
                                      >
                                        <MenuItem value="">

                                        </MenuItem>
                                        <MenuItem value="school">School</MenuItem>
                                        <MenuItem value="intermadiate">intermadiate</MenuItem>
                                        <MenuItem value="bachelors">bachelors</MenuItem>
                                        <MenuItem value="masters">masters</MenuItem>
                                        <MenuItem value="Post/Graduate">Post/Graduate</MenuItem>

                                      </Select>
                                    </div>
                                    <div className="col">
                                      <h4 style={{ marginTop: '5%' }}>Type*</h4>
                                      <Select
                                        id="ExtraActivityTypeDropDown"
                                        name="ExtraActivityTypeDropDown"
                                        value={ExtraActivityTypeDropDown}
                                        onChange={handleExtraActivityTypeDropDown}
                                        style={{
                                          width: "100%",
                                          height: "35px",
                                          marginBottom: "10px",
                                        }}
                                        displayEmpty
                                        inputProps={{
                                          "aria-label": "Select ExtraActivity Type",
                                        }}
                                      >
                                        <MenuItem value="">
                                        </MenuItem>
                                        <MenuItem value="school year">School Year</MenuItem>
                                        <MenuItem value="summer break">Summer Break</MenuItem>
                                        <MenuItem value="full time">Full Time</MenuItem>
                                        <MenuItem value="part time">Part Time</MenuItem>
                                      </Select>
                                    </div>
                                    <div className="col">
                                      <h4 style={{ marginTop: '5%' }}>Year*</h4>
                                      <input type="text" onChange={(e) => setExtraCurriculerYear(e.target.value)} value={ExtraCurriculerYear} name="InstituteName" className="form-control" />
                                    </div>

                                  </div>
                                )
                              })
                            }

                            <div className="row">
                              <div className="col-sm-12">
                                <div className="col" style={{ marginLeft: '0.5%', marginBottom: '5px', marginTop: '10px' }}>
                                  <button className="btn btn-outline-success " onClick={addInputField2}>Add New</button>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-3" style={{ display: "flex", alignItems: "center", marginTop: "5px" }}>
                        <Checkbox
                          checked={isChecked4}
                          onChange={handleCheckboxDisability}
                          color="primary"
                        />
                        <h2 style={{ marginLeft: "10px", marginTop: "-1%", marginRight: "20%" }}>Disability</h2>

                        {showAdditionalCheckboxes && (
                          <div className="col-md-12">
                            <div style={{
                              width: '350%',
                              border: "1px solid #000",
                              display: "flex",
                              alignItems: "center",
                              position: "relative",
                              borderRadius: "5px",

                            }}>
                              <Checkbox
                                label="Need Personal Care"
                                checked={selectedOptions.includes("Need Personal Care")}
                                onChange={() => handleOptionChange("Need Personal Care")}
                              />
                              <h4>Need Personal Care</h4>

                              <Checkbox
                                label="Blind/Visual Impairments"
                                checked={selectedOptions.includes("Blind/Visual Impairments")}
                                onChange={() => handleOptionChange("Blind/Visual Impairments")}
                              />
                              <h4>Blind/Visual Impairments</h4>

                              <Checkbox
                                label="Have Mental Health Difficulties"
                                checked={selectedOptions.includes("Have Mental Health Difficulties")}
                                onChange={() => handleOptionChange("Have Mental Health Difficulties")}
                              />
                              <h4>Have Mental Health Difficulties</h4>

                              <Checkbox
                                label="Deaf/Hearing Impairments"
                                checked={selectedOptions.includes("Deaf/Hearing Impairments")}
                                onChange={() => handleOptionChange("Deaf/Hearing Impairments")}
                              />
                              <h4>Deaf/Hearing Impairments</h4>

                              <Checkbox
                                label="Unseen Disability (e.g., Diabetes, Asthma, etc.)"
                                checked={selectedOptions.includes("Unseen Disability (e.g., Diabetes, Asthma, etc.)")}
                                onChange={() => handleOptionChange("Unseen Disability (e.g., Diabetes, Asthma, etc.)")}
                              />
                              <h4>Unseen Disability (e.g., Diabetes, Asthma, etc.)</h4>

                              <Checkbox
                                label="Other Disability"
                                checked={selectedOptions.includes("Other Disability")}
                                onChange={() => handleOptionChange("Other Disability")}
                              />
                              <h4>Other Disability</h4>

                              <Checkbox
                                label="Wheelchair User/Mobility Difficulties"
                                checked={selectedOptions.includes("Wheelchair User/Mobility Difficulties")}
                                onChange={() => handleOptionChange("Wheelchair User/Mobility Difficulties")}
                              />
                              <h4>Wheelchair User/Mobility Difficulties</h4>
                            </div>
                          </div>

                        )}
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="contained"
                    style={{
                      color: "white",
                      marginLeft: "95%",
                      marginTop: "10px",
                    }}
                    onClick={() => nextButtonstep5()}
                  >
                    Next
                  </Button>
                </Card.Content>
              </Card>
            </>
          )}
          {showReferance && (
            <>
              <Card style={{ width: "190%", height: "180%" }}>
                <Card.Content
                  style={{
                    overflowY: "scroll",
                    maxHeight: "calc(100vh - 250px)",
                  }}
                >
                  <div style={{ marginTop: "10px", marginLeft: "8px" }}>
                    <b>Referance</b>
                  </div>
                  <div
                    style={{
                      border: "1px solid #000",
                      marginTop: "10px",
                      position: "relative",
                      borderRadius: "5px",
                    }}
                  >
                    <div className="row">
                      <div className="col-sm-24">
                        {
                          inputFields.map((data, index) => {
                            const { fullName, emailAddress, salary } = data;
                            return (
                              <div className="row my-3" key={index}>
                                <div className="col-sm-1">
                                  <div style={{ marginTop: '30%', marginLeft: '5%' }}>{(inputFields.length !== 1) ? <button className="btn btn-outline-danger" onChange={handleChange1} onClick={removeInputFields}>Remove</button> : ''}</div>
                                </div>

                                <div className="col">
                                  <h4 style={{ marginTop: '2%' }}>First Name</h4>
                                  <input type="text" onChange={(e) => setRefFirstName(e.target.value)} placeholder="First Name" value={RefFirstName} name="RegNoRollNo" className="form-control" />
                                </div>
                                <div className="col">
                                  <h4 style={{ marginTop: '2%' }}>Last Name</h4>
                                  <input type="text" onChange={(e) => setRefLastName(e.target.value)} placeholder="Last Name" value={RefLastName} name="ObtainedMarksCGPA" className="form-control" />
                                </div>
                                <div className="col">
                                  <h4 style={{ marginTop: '2%' }}>Contact No.</h4>
                                  <input type="text" onChange={(e) => setRefContactNo(e.target.value)} placeholder="Contact No." value={RefContactNo} name="TotalMarksCGPA" className="form-control" />
                                </div>
                                <div className="col">
                                  <h4 style={{ marginTop: '2%' }}>Email</h4>
                                  <input type="text" onChange={(e) => setRefEmail(e.target.value)} placeholder="Email" value={RefEmail} name="SubjectsMajors" className="form-control" />
                                </div>
                                <div className="col">
                                  <h4 style={{ marginTop: '2%' }}>	Address</h4>
                                  <input type="text" onChange={(e) => setRefAddress(e.target.value)} placeholder="Address" value={RefAddress} name="InstituteName" className="form-control" />
                                </div>
                                <div className="col">
                                  <h4 style={{ marginTop: '2%' }}>Comments</h4>
                                  <input type="text" onChange={(e) => setRefComments(e.target.value)} placeholder="Comments" value={RefComments} name="BoardUniversity" className="form-control" />
                                </div>

                              </div>
                            )
                          })
                        }

                        <div className="row">
                          <div className="col-sm-12">
                            <div className="col" style={{ marginLeft: '1%', marginBottom: '10px' }}>
                              <button className="btn btn-outline-success " onClick={addInputField}>Add New</button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                  <Button
                    variant="contained"
                    style={{
                      color: "white",
                      marginLeft: "95%",
                      marginTop: "10px",
                    }}
                    onClick={() => nextButtonstep6()}
                  >
                    Next
                  </Button>
                </Card.Content>
              </Card>
            </>
          )}
          {showPayment && (
            <>
              <Card style={{ width: "190%", height: "180%" }}>
                <Card.Content
                  style={{
                    overflowY: "scroll",
                    maxHeight: "calc(100vh - 250px)",
                  }}
                >
                  <div style={{ marginTop: "10px", marginLeft: "8px" }}>
                    <b>UNDERTAKING & PAYMENT</b>
                  </div>
                  <h6>Select your preferred payment method and provide required payment information</h6>
                  <div
                    style={{
                      border: "1px solid #000",
                      marginTop: "10px",
                      position: "relative",
                      borderRadius: "5px",
                    }}
                  >
                    <div className="row">
                      <div className="col">
                        <div className="d-flex align-items-center">
                          <Checkbox
                            checked={isChecked5}
                            onChange={handleCheckboxVoucherPayment}
                            color="primary"
                          />
                          <h2 style={{ marginLeft: "10px", marginTop: "0.5%" }}>Voucher Payment</h2>
                        </div>
                      </div>
                    </div>
                    {showVoucherPayment && (
                      <div className="col-md-10" style={{
                        width: '90%',
                        marginLeft: '3%',
                        border: "1px solid #000",
                        position: "relative",
                        borderRadius: "5px",
                      }}>
                        {
                          inputFields1.map((data, index) => {
                            const { fullName, emailAddress, salary } = data;
                            return (
                              <div className="row my-12" key={index} style={{ marginTop: '3%', marginRight: '2%' }}>
                                <div className="col">
                                  <h4 style={{ marginLeft: '2%' }}>Voucher No</h4>
                                  <input type="text" onChange={(e) => setVoucherNo(e.target.value)} style={{ marginLeft: '2%', marginBottom: '2%' }} value={VoucherNo} name="ObtainedMarksCGPA" className="form-control" />
                                </div>
                                <div className="col">
                                  <h4 >Prospectus No/ Form No</h4>
                                  <input type="text" onChange={(e) => setProspectusNo(e.target.value)} style={{ marginBottom: '2%' }} value={ProspectusNo} name="TotalMarksCGPA" className="form-control" />
                                </div>
                              </div>
                            )
                          })
                        }

                      </div>
                    )}

                    <div className="row">
                      <div className="col">
                        <div className="d-flex align-items-center">
                          <Checkbox
                            checked={isChecked6}
                            onChange={handleCheckboxDebitCard}
                            color="primary"
                          />
                          <h2 style={{ marginLeft: "10px", marginTop: "0.5%" }}>Debit/Card Payment</h2>
                        </div>
                      </div>
                    </div>
                    {showDebitCard && (
                      <div className="col-md-10" style={{
                        width: '90%',
                        marginLeft: '3%',
                        border: "1px solid #000",
                        position: "relative",
                        borderRadius: "5px",
                      }}>
                        {
                          inputFields1.map((data, index) => {
                            const { fullName, emailAddress, salary } = data;
                            return (
                              <div className="row my-12" key={index} style={{ marginTop: '3%', marginRight: '1%', marginBottom: '1%' }}>
                                <div className="col">
                                  <h4 style={{ marginTop: '-2%', marginLeft: '2%' }}>Rs : 2036</h4>
                                  <Button
                                    variant="contained"
                                    style={{
                                      color: "white",
                                      marginLeft: "85%",
                                      marginTop: "10px",
                                    }}
                                    onClick={() => nextButtonstep6()}
                                  >
                                    Pay Via Debit/Credit Card
                                  </Button>
                                </div>

                              </div>
                            )
                          })
                        }

                      </div>
                    )}

                  </div>
                  <div style={{ marginTop: "10px", marginLeft: "8px" }}>
                    <b>UNDERTAKING</b>
                  </div>
                  <div
                    style={{
                      border: "1px solid #000",
                      marginTop: "10px",
                      position: "relative",
                      borderRadius: "5px",
                      marginBottom: '2%',
                    }}
                  >
                    <div className="col">
                      <h6 style={{ marginLeft: "10px", marginTop: '1%' }}>Candidates awaiting results are required to sign the following undertaking:</h6>
                      <CircleIcon style={{ widows: '10px', height: '10px' }}></CircleIcon><h6 style={{ marginLeft: "2%", marginTop: '-20px' }}>
                        I undertake to submit attested photocopies of my all previous academic results as soon as it is declared.
                        In case, if the result is declared, I will submit it within 3 weeks from the date of classes start.
                        At the time on documents verification, If I fail to fulfill the minimum eligibility criteria for admission,
                        The University of Lahore has the right to cancel my admission.</h6>
                    </div>


                    <div className="col">
                      <CircleIcon style={{ widows: '10px', height: '10px' }}></CircleIcon><h6 style={{ marginLeft: "2%", marginTop: '-20px' }}>
                        I have read the prospectus of the University and understood the contents thereof. The particulars given above are correct to the best of my knowledge.
                        If found otherwise, I shall be liable to any action as per policy of the University. If admitted, I will observe the rules and regulations
                        of the University as prescribed in the prospectus</h6>
                    </div>
                    <div className="col">
                      <CircleIcon style={{ widows: '10px', height: '10px' }}></CircleIcon><h6 style={{ marginLeft: "2%", marginTop: '-20px' }}>
                        I shall sincerely devote myself to my studies and uphold the dignity and prestige of the University and shall be liable to penalty
                        imposed by the University authorities in case of violation on my part.
                      </h6>
                    </div>
                    <div style={{ paddingLeft: '90%' }}>
                      <div className="col" style={{
                        display: "flex", // Use flexbox
                        alignItems: "center", // Vertically align items
                        border: "1px solid #000",
                        marginTop: "10px",
                        position: "relative",
                        borderRadius: "5px",
                        marginBottom: '2%',
                        width: '60%',
                        backgroundColor: 'red',
                        color: 'white',
                      }}>
                        <Checkbox
                          checked={isChecked7}
                          onChange={handleCheckboxAgreeWithConditions}
                        />
                        <h6 style={{ marginLeft: "1%", marginTop: "1%", paddingTop: '10%' }}>I Agree</h6>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="contained"
                    style={{
                      color: "white",
                      marginLeft: "95%",
                      marginTop: "10px",
                    }}
                    onClick={() => nextButtonstep6()}
                  >
                    Next
                  </Button>
                </Card.Content>
              </Card>
            </>
          )}
          {showSubmit && (
            <>
              <Card style={{ width: "190%", height: "180%" }}>
                <Card.Content
                  style={{
                    overflowY: "scroll",
                    maxHeight: "calc(100vh - 250px)",
                  }}
                >
                  <div style={{ marginTop: "10px", marginLeft: "8px" }}>
                    <b>UNDERTAKING & PAYMENT</b>
                  </div>
                  <h6>Select your preferred payment method and provide required payment information</h6>
                  <div
                    style={{
                      border: "1px solid #000",
                      marginTop: "10px",
                      position: "relative",
                      borderRadius: "5px",
                    }}
                  >
                    <div className="row">
                      <div className="col">
                        <div className="d-flex align-items-center">
                          <Checkbox
                            checked={isChecked5}
                            onChange={handleCheckboxVoucherPayment}
                            color="primary"
                          />
                          <h2 style={{ marginLeft: "10px", marginTop: "0.5%" }}>Voucher Payment</h2>
                        </div>
                      </div>
                    </div>

                  </div>
                  <Button
                    variant="contained"
                    style={{
                      color: "white",
                      marginLeft: "95%",
                      marginTop: "10px",
                    }}
                    onClick={() => nextButtonstep7()}
                  >
                    Next
                  </Button>
                </Card.Content>
              </Card>
            </>
          )}
        </BasicLayout>
      </div>
    </div >
  );
}

export default ApplicationForm;
