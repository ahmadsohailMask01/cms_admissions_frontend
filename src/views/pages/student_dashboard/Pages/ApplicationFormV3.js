import React, { useState, useEffect, useRef } from "react";
import { Container, Menu, Icon, Card, Grid } from "semantic-ui-react";
import { Button } from "@mui/material";
import PageLayout from "examples/LayoutContainers/PageLayout";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import useQuery from "hooks/useQuery";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Cropper from "react-cropper";
import "cropperjs/dist/cropper.css";
import QRCode from "react-qr-code";
import { debounce } from "lodash";
import * as Icons from "react-bootstrap-icons";
import "../student_dashboard.css";

const ApplicationFormV3 = () => {
  const query = useQuery();
  const navigate = useNavigate();
  const user = JSON.parse(sessionStorage.getItem("user"));
  const [steps, setSteps] = useState([]);
  const { organization_id } = useParams();
  const application_id = query.get("a");
  const [loading, setLoading] = useState(true);
  const step_id = query.get("s");
  const [stepName, setStepName] = useState("");
  const token = sessionStorage.getItem("token");
  const BASE_URL = process.env.REACT_APP_BASE_URL;
  const [stepFields, setStepFields] = useState([]);
  const [degreeLevel, setDegreeLevel] = useState([]);
  const [application, setApplication] = useState({});
  const [departments, setDepartments] = useState([]);
  const [campuses, setCampuses] = useState([]);
  const [degrees, setDegrees] = useState([]);
  const [degreeSelection, setDegreeSelection] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [degreeLevelFilter, setDegreeLevelFilter] = useState("");
  const [campusFilter, setCampusFilter] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [admission_types, setAdmissionTypes] = useState([]);
  const [admission_type, setAdmissionType] = useState(""); //admission_type_id
  const [admission_type_categories, setAdmissionTypeCategories] = useState([]);
  const [admission_type_category, setAdmissionTypeCategory] = useState(""); //admission_type_category_id
  const [admission_sub_category, setAdmissionSubCategory] = useState([]);
  const [admission_sub_category_id, setAdmissionSubCategoryId] = useState(""); //admission_sub_category_id
  const [title, setTitle] = useState(""); //title
  const [first_name, setFirstName] = useState(user.first_name); //first_name
  const [last_name, setLastName] = useState(user.last_name); //last_name
  const [applicant_image, setApplicantImage] = useState(""); // Store the cropped image
  const [uploadSrc, setUploadSrc] = useState(null); // Store the uploaded image before cropping
  const [showCropDialog, setShowCropDialog] = useState(false); // Control the visibility of the cropper dialog box
  const cropperRef = useRef(null);
  const [father_name, setFatherName] = useState(""); //father_name
  const [gender, setGender] = useState("");
  const [dob, setDob] = useState("");
  const [marital_status, setMaritalStatus] = useState("");
  const [blood_group, setBloodGroup] = useState("");
  const [religion, setReligion] = useState("");
  const [pHouseNo, setPHouseNo] = useState("");
  const [pStreetNo, setPStreetNo] = useState("");
  const [pCity, setPCity] = useState("");
  const [pProvince, setPProvince] = useState("");
  const [pCountry, setPCountry] = useState("");
  const [pPostalCode, setPPostalCode] = useState("");
  const [cHouseNo, setCHouseNo] = useState("");
  const [cStreetNo, setCStreetNo] = useState("");
  const [cCity, setCCity] = useState("");
  const [cProvince, setCProvince] = useState("");
  const [cCountry, setCCountry] = useState("");
  const [cPostalCode, setCPostalCode] = useState("");
  const [emergency_contact_name, setEmergencyContactName] = useState("");
  const [emergency_contact_no, setEmergencyContactNo] = useState("");
  const [applicant_cnic, setApplicantCnic] = useState("");
  const [father_cnic, setFatherCnic] = useState("");
  const [applicantCnicImage, setApplicantCnicImage] = useState("");
  const [uploadSrcApplicantCnic, setUploadSrcApplicantCnic] = useState(null); // Store the uploaded image before cropping
  const [showCropDialogApplicantCnic, setShowCropDialogApplicantCnic] =
    useState(false); // Control the visibility of the cropper dialog box
  const cropperRefApplicantCnic = useRef(null);
  const [fatherCnicImage, setFatherCnicImage] = useState("");
  const [uploadSrcFatherCnic, setUploadSrcFatherCnic] = useState(null); // Store the uploaded image before cropping
  const [showCropDialogFatherCnic, setShowCropDialogFatherCnic] =
    useState(false); // Control the visibility of the cropper dialog box
  const cropperRefFatherCnic = useRef(null);
  const [country_of_permanent_residence, setCountryOfPermanentResidence] =
    useState("");
  const [city_of_birth, setCityOfBirth] = useState("");
  const [nationality, setNationality] = useState("");
  const [other_nationality, setOtherNationality] = useState("");
  const [research_area, setResearchArea] = useState("");
  const [research_year, setResearchYear] = useState("");
  const [previous_degree_levels, setPreviousDegreeLevels] = useState([]);
  const [previous_degree_titles, setPreviousDegreeTitles] = useState([]);
  const [degree_specializations, setDegreeSpecializations] = useState([]);
  const [previous_degree_level, setPreviousDegreeLevel] = useState("");
  const [previous_degree_title, setPreviousDegreeTitle] = useState("");
  const [degree_specialization, setDegreeSpecialization] = useState("");
  const [roll_no, setRollNo] = useState("");
  const [year, setYear] = useState("");
  const [obtained_marks, setObtainedMarks] = useState("");
  const [total_marks, setTotalMarks] = useState("");
  const [subjects, setSubjects] = useState("");
  const [institute_name, setInstituteName] = useState("");
  const [board_university, setBoardUniversity] = useState("");
  const [awaiting_result, setAwaitingResult] = useState(false);
  const [result_attactments, setResultAttachment] = useState([]);
  const [educationRows, setEducationRows] = useState([
    {
      previous_degree_level: "",
      previous_degree_title: "",
      degree_specialization: "",
      roll_no: "",
      year: "",
      obtained_marks: "",
      total_marks: "",
      subjects: "",
      institute_name: "",
      board_university: "",
      awaiting_result: false,
      result_attactments: "",
      previous_degree_levels: [],
      previous_degree_titles: [],
      degree_specializations: [],
    },
  ]);
  const [work_experience, setWorkExperience] = useState([
    {
      position: "",
      job_category: "",
      employer: "",
      city: "",
      start_date: "",
      end_date: "",
    },
  ]);
  const [extracurricular_activities, setExtracurricularActivities] = useState([
    {
      activity: "",
      duration: "",
      position: "",
      level: "",
      type: "",
      year: "",
    },
  ]);
  const [disability, setDisability] = useState("");
  const [references, setReferences] = useState([
    {
      first_name: "",
      last_name: "",
      contact_no: "",
      email: "",
      address: "",
      comments: "",
    },
  ]);
  const [paymentRadio, setPaymentRadio] = useState("voucher");
  const [voucher_no, setVoucherNo] = useState("");
  const [form_no, setFormNo] = useState("");
  const [card_number, setCardNumber] = useState("");
  const [ccv_no, setCcvNo] = useState("");
  const [expiry_date, setExpiryDate] = useState("");
  const [undertaking, setUndertaking] = useState(false);
  const [additionalcheckboxWork, setAdditionalCheckboxWork] = useState(false);
  const [additionalcheckboxExtra, setAdditionalCheckboxExtra] = useState(false);
  const [additionalcheckboxDisiability, setAdditionalCheckboxDisiability] =
    useState(false);
  const [showQrCodeModal, setShowQrCodeModal] = useState(false);
  const [is_completed, setIsCompleted] = useState(0);
  const [is_paid, setIsPaid] = useState(0);
  const [mobileUploadType, setMobileUploadType] = useState("");
  const [formErrors, setFormErrors] = useState([]);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];

    // Size check: if greater than 2MB, show toast and return
    const maxSizeInBytes = 2 * 1024 * 1024; // 2MB
    if (file.size > maxSizeInBytes) {
      // You can replace this with your actual toast notification logic
      alert("File size exceeds 2MB. Please choose a smaller file.");
      return;
    }
    const reader = new FileReader();

    reader.onload = (e) => {
      setUploadSrc(e.target.result);
      setShowCropDialog(true);
    };
    reader.readAsDataURL(file);
  };
  const handleApplicantCnicImageUpload = (event) => {
    const file = event.target.files[0];

    // Size check: if greater than 2MB, show toast and return
    const maxSizeInBytes = 2 * 1024 * 1024; // 2MB
    if (file.size > maxSizeInBytes) {
      // You can replace this with your actual toast notification logic
      alert("File size exceeds 2MB. Please choose a smaller file.");
      return;
    }
    const reader = new FileReader();

    reader.onload = (e) => {
      setUploadSrcApplicantCnic(e.target.result);
      setShowCropDialogApplicantCnic(true);
    };
    reader.readAsDataURL(file);
  };

  const handleUndertakingChange = (e) => {
    if (is_paid === 0) {
      toast.error("Please Verify your Payment Voucher");
      return;
    } else {
      setUndertaking(e.target.checked);
    }
  };

  const handleFatherCnicImageUpload = (event) => {
    const file = event.target.files[0];

    // Size check: if greater than 2MB, show toast and return
    const maxSizeInBytes = 2 * 1024 * 1024; // 2MB
    if (file.size > maxSizeInBytes) {
      // You can replace this with your actual toast notification logic
      alert("File size exceeds 2MB. Please choose a smaller file.");
      return;
    }
    const reader = new FileReader();

    reader.onload = (e) => {
      setUploadSrcFatherCnic(e.target.result);
      setShowCropDialogFatherCnic(true);
    };
    reader.readAsDataURL(file);
  };

  const handleCropApplicantCnic = () => {
    const imageElement = cropperRefApplicantCnic?.current;
    const cropper = imageElement?.cropper;
    setApplicantCnicImage(cropper.getCroppedCanvas().toDataURL());
    setShowCropDialogApplicantCnic(false);
  };
  const handleCropFatherCnic = () => {
    const imageElement = cropperRefFatherCnic?.current;
    const cropper = imageElement?.cropper;
    setFatherCnicImage(cropper.getCroppedCanvas().toDataURL());
    setShowCropDialogFatherCnic(false);
  };

  const handleCrop = () => {
    const imageElement = cropperRef?.current;
    const cropper = imageElement?.cropper;
    setApplicantImage(cropper.getCroppedCanvas().toDataURL());
    setShowCropDialog(false);
  };
  const handleSearchKeywordChange = (e) => {
    setSearchKeyword(e.target.value);
    if (e.target.value === "") {
      getDegrees(application[0].campaign_id);
    }
    let filteredDegrees = degrees.filter((degree) => {
      return (
        degree.degree_name
          .toLowerCase()
          .indexOf(e.target.value.toLowerCase()) !== -1
      );
    });
    setDegrees(filteredDegrees);
  };

  const handleSubmit = () => {
    let data;
    let errors = [];
    let temp_is_completed = 0;
    stepFields.map((field) => {
      if (field.name === "Degree Selection") {
        if (field.mandatory && degreeSelection.length === 0) {
          errors.push("Please Select Degree.");
          return;
        }
      }else if (field.name === "Admission Type") {
        if (field.mandatory && (admission_type === "" || admission_type === null)) {
          errors.push("Please Select Admission Type.");
          return;
        }
      } else if (field.name === "Admission Category") {
        if (field.mandatory && (admission_type_category === "" || admission_type_category === null)) {
          errors.push("Please Select Applicant Category.");
          return;
        }
      } else if (field.name === "Admission Sub-Category") {
        if (field.mandatory && (admission_sub_category_id === "" || admission_sub_category_id === null)) {
          errors.push("Please Select Applicant Sub-Category.");
          return;
        }
      } else if (field.name === "Title") {
        if (field.mandatory && (title === "" || title === null)) {
          errors.push("Please Select Title.");
          return;
        }
      } else if (field.name === "First Name") {
        if (field.mandatory && (first_name === "" || first_name === null)) {
          errors.push("Please Enter First Name.");
          return;
        }
      } else if (field.name === "Last Name") {
        if (field.mandatory && (last_name === "" || last_name === null)) {
          errors.push("Please Enter Last Name.");
          return;
        }
      } else if (field.name === "Applicant Image") {
        if (field.mandatory && (applicant_image === "" || applicant_image === null)) {
          errors.push("Please Upload Applicant Image.");
          return;
        }
      } else if (field.name === "Father / Guardian Name") {
        if (field.mandatory && (father_name === "" || father_name === null)) {
          errors.push("Please Enter Father / Guardian Name.");
          return;
        }
      } else if (field.name === "Gender") {
        if (field.mandatory && (gender === "" || gender === null)) {
          errors.push("Please Select Gender.");
          return;
        }
      } else if (field.name === "Date of Birth") {
        if (field.mandatory && (dob === "" || dob === null)) {
          errors.push("Please Select Date of Birth.");
          return;
        }
      } else if (field.name === "Marital Status") {
        if (field.mandatory && (marital_status === "" || marital_status === null)) {
          errors.push("Please Select Marital Status.");
          return;
        }
      } else if (field.name === "Blood Group") {
        if (field.mandatory && (blood_group === "" || blood_group === null)) {
          errors.push("Please Select Blood Group.");
          return;
        }
      } else if (field.name === "Religion") {
        if (field.mandatory && (religion === "" || religion === null)) {
          errors.push("Please Select Religion.");
          return;
        }
      } else if (field.name === "Permanent House No") {
        if (field.mandatory && (pHouseNo === "" || pHouseNo === null)) {
          errors.push("Please Enter Permanent House No.");
          return;
        }
      } else if (field.name === "Permanent Street No") {
        if (field.mandatory && (pStreetNo === "" || pStreetNo === null)) {
          errors.push("Please Enter Permanent Street No.");
          return;
        }
      } else if (field.name === "Permanent City") {
        if (field.mandatory && (pCity === "" || pCity === null)) {
          errors.push("Please Enter Permanent City.");
          return;
        }
      } else if (field.name === "Permanent Province") {
        if (field.mandatory && (pProvince === "" || pProvince === null)) {
          errors.push("Please Enter Permanent Province.");
          return;
        }
      } else if (field.name === "Permanent Country") {
        if (field.mandatory && (pCountry === "" || pCountry === null)) {
          errors.push("Please Enter Permanent Country.");
          return;
        }
      } else if (field.name === "Permanent Postal Code") {
        if (field.mandatory && (pPostalCode === "" || pPostalCode === null)) {
          errors.push("Please Enter Permanent Postal Code.");
          return;
        }
      } else if (field.name === "Current House No") {
        if (field.mandatory && (cHouseNo === "" || cHouseNo === null)) {
          errors.push("Please Enter Current House No.");
          return;
        }
      } else if (field.name === "Current Street No") {
        if (field.mandatory && (cStreetNo === "" || cStreetNo === null)) {
          errors.push("Please Enter Current Street No.");
          return;
        }
      } else if (field.name === "Current City") {
        if (field.mandatory && (cCity === "" || cCity === null)) {
          errors.push("Please Enter Current City.");
          return;
        }
      } else if (field.name === "Current Province") {
        if (field.mandatory && (cProvince === "" || cProvince === null)) {
          errors.push("Please Enter Current Province.");
          return;
        }
      } else if (field.name === "Current Country") {
        if (field.mandatory && (cCountry === "" || cCountry === null)) {
          errors.push("Please Enter Current Country.");
          return;
        }
      } else if (field.name === "Current Postal Code") {
        if (field.mandatory && (cPostalCode === "" || cPostalCode === null)) {
          errors.push("Please Enter Current Postal Code.");
          return;
        }
      } else if (field.name === "Emergency Contact Name") {
        if (field.mandatory && (emergency_contact_name === "" || emergency_contact_name === null)) {
          errors.push("Please Enter Emergency Contact Name.");
          return;
        }
      } else if (field.name === "Emergency Contact No") {
        if (field.mandatory && (emergency_contact_no === "" || emergency_contact_no === null)) {
          errors.push("Please Enter Emergency Contact No.");
          return;
        }
      } else if (field.name === "Applicant CNIC / B-Form No. (NIC)") {
        if (field.mandatory && (applicant_cnic === "" || applicant_cnic === null)) {
          errors.push("Please Enter Applicant CNIC / B-Form No. (NIC).");
          return;
        }
      } else if (field.name === "Father/Guardian CNIC") {
        if (field.mandatory && (father_cnic === "" || father_cnic === null)) {
          errors.push("Please Enter Father/Guardian CNIC.");
          return;
        }
      } else if (field.name === "City of Birth") {
        if (field.mandatory && (city_of_birth === "" || city_of_birth === null)) {
          errors.push("Please Enter City of Birth.");
          return;
        }
      } else if (field.name === "Country of Permanent Residence") {
        if (field.mandatory && (country_of_permanent_residence === "" || country_of_permanent_residence === null)) {
          errors.push("Please Enter Country of Permanent Residence.");
          return;
        }
      } else if (field.name === "Applicant CNIC / B-Form No. Image") {
        if (field.mandatory && (applicantCnicImage === "" || applicantCnicImage === null)) {
          errors.push("Please Upload Applicant CNIC / B-Form No. Image.");
          return;
        }
      } else if (field.name === "Father/Guardian CNIC Image") {
        if (field.mandatory && (fatherCnicImage === "" || fatherCnicImage === null)) {
          errors.push("Please Upload Father/Guardian CNIC Image.");
          return;
        }
      } else if (field.name === "Nationality") {
        if (field.mandatory && (nationality === "" || nationality === null)) {
          errors.push("Please Enter Nationality.");
          return;
        }
      } else if (field.name === "Other Nationality") {
        if (field.mandatory && (other_nationality === "" || other_nationality === null)) {
          errors.push("Please Enter Other Nationality.");
          return;
        }
      }
       else if (field.name === "ACADEMICS") {
        if (field.mandatory) {
          if (educationRows.length === 0) {
            errors.push("Please Enter Academics.");
          }
          educationRows.forEach((row, index) => {
            for (const key in row) {
              // Exclude 'awaiting_result' from required field check
              if (
                row.hasOwnProperty(key) &&
                key !== "awaiting_result" &&
                !row[key]
              ) {
                errors.push(`Field '${key}' in row ${index + 1} is required.`);
              }
            }
          });
        }
      } else if (field.name === "ADDITIONAL INFORMATION") {
        if (field.mandatory) {
          if (additionalcheckboxWork === true) {
            if (work_experience.length === 0) {
              errors.push("Please Enter Work Experience.");
            }
          }
          if (additionalcheckboxExtra === true) {
            if (extracurricular_activities.length === 0) {
              errors.push("Please Enter Extracurricular Activities.");
            }
          }
          if (additionalcheckboxDisiability === true) {
            if (disability === "") {
              errors.push("Please Select Disability.");
            }
          }
        }
      } else if (field.name === "References") {
        if (field.mandatory) {
          if (references.length === 0) {
            errors.push("Please Enter References.");
          }
          if (references.length > 0) {
            references.forEach((row, index) => {
              for (const key in row) {
                if (row.hasOwnProperty(key) && !row[key]) {
                  errors.push(
                    `Field '${key}' in row ${index + 1} is required.`
                  );
                }
              }
            });
          }
        }
      } else if ((field.name = "Payment")) {
        if (field.mandatory) {
          if (paymentRadio === "voucher") {
            if (voucher_no === "" || voucher_no === null) {
              errors.push("Please Enter Voucher No.");
            }
            if (form_no === "" || form_no === null) {
              errors.push("Please Enter Form No.");
            }
          }
          if (paymentRadio === "card") {
            if (card_number === "" || card_number === null) {
              errors.push("Please Enter Card No.");
            }
            if (ccv_no === "" || ccv_no === null) {
              errors.push("Please Enter CCV No.");
            }
            if (expiry_date === "" || expiry_date === null) {
              errors.push("Please Enter Expiry Date.");
            }
          }
          if (paymentRadio === "card" || paymentRadio === "voucher") {
            if (undertaking === false) {
              errors.push("Please Accept Undertaking.");
            }
          }
        }
      }
    });
    if (errors.length > 0) {
      for (let i = 0; i < errors.length; i++) {
        toast.error(errors[i]);
      }
      return;
    } else {
      data = {
        application_id: application_id,
        first_preference: degreeSelection[0],
        second_preference: degreeSelection[1],
        third_preference: degreeSelection[2],
        admission_type: admission_type,
        admission_category: admission_type_category,
        admission_sub_category: admission_sub_category_id,
        step_id : step_id,
        title: title,
        first_name: first_name,
        last_name: last_name,
        applicant_image: applicant_image,
        father_name: father_name,
        gender: gender,
        dob: dob,
        marital_status: marital_status,
        blood_group: blood_group,
        religion: religion,
        p_house_no: pHouseNo,
        p_street_no: pStreetNo,
        p_city: pCity,
        p_province: pProvince,
        p_country: pCountry,
        p_postal_code: pPostalCode,
        c_house_no: cHouseNo,
        c_street_no: cStreetNo,
        c_city: cCity,
        c_province: cProvince,
        c_country: cCountry,
        c_postal_code: cPostalCode,
        emergency_contact_name: emergency_contact_name,
        emergency_contact_no: emergency_contact_no,
        applicant_cnic: applicant_cnic,
        father_cnic: father_cnic,
        applicant_cnic_image: applicantCnicImage,
        father_cnic_image: fatherCnicImage,
        country_of_permanent_residence: country_of_permanent_residence,
        nationality: nationality,
        other_nationality: other_nationality,
        city_of_birth: city_of_birth,
        research_area: research_area,
        research_year: research_year,
        academics:
          educationRows[0].previous_degree_level === "" ? null : educationRows,
        work_experience:
          work_experience[0].position === "" ? null : work_experience,
        extracurricular_activities:
          extracurricular_activities[0].activity === ""
            ? null
            : extracurricular_activities,
        disability: disability,
        references: references[0].first_name === "" ? null : references,
        payment_method: paymentRadio,
        voucher_no: voucher_no,
        form_no: form_no,
        card_number: card_number,
        ccv_no: ccv_no,
        expiry_date: expiry_date,
        agree: undertaking,
        is_completed: temp_is_completed,
        is_paid: is_paid,
      };
      //submit data
      fetch(`${BASE_URL}/api/submit_application/submit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
              toast.success(`${stepName} submitted successfully`);
              if(data.is_completed == 1)
              {
                navigate(`/student-dashboard-applications/${organization_id}`);
              }
            
          } else {
            toast.error(data.message);
          }
        })
        .catch((err) => {
          console.log(err);
          toast.error("Something went wrong");
        });
      // setActiveStep((prevActiveStep) => prevActiveStep + 1);
      // getStepFields(steps[activeStep + 1]);
    }
  };
  const handleDegreeSelectionUp = (degree) => {
    //TODO: move the degree up in the list
    setDegreeSelection((prevDegreeSelection) => {
      const newDegreeSelection = [...prevDegreeSelection];
      const index = newDegreeSelection.indexOf(degree);
      if (index > 0) {
        const temp = newDegreeSelection[index - 1];
        newDegreeSelection[index - 1] = newDegreeSelection[index];
        newDegreeSelection[index] = temp;
      }
      return newDegreeSelection;
    });
  };
  const handleDegreeSelectionDown = (degree) => {
    setDegreeSelection((prevDegreeSelection) => {
      const newDegreeSelection = [...prevDegreeSelection];
      const index = newDegreeSelection.indexOf(degree);
      if (index < newDegreeSelection.length - 1) {
        const temp = newDegreeSelection[index + 1];
        newDegreeSelection[index + 1] = newDegreeSelection[index];
        newDegreeSelection[index] = temp;
      }
      return newDegreeSelection;
    });
  };
  const handleDegreeSelectionDelete = (degree) => {
    setDegreeSelection((prevDegreeSelection) => {
      const newDegreeSelection = [...prevDegreeSelection];
      const index = newDegreeSelection.indexOf(degree);
      if (index > -1) {
        newDegreeSelection.splice(index, 1);
      }
      return newDegreeSelection;
    });
  };
  const handleClearFilter = () => {
    setSearchKeyword("");
    setDegreeLevelFilter("");
    setCampusFilter("");
    setDepartmentFilter("");
    getDegrees(application[0].campaign_id);
  };

  const degreeSelectionLayout = (
    <>
      <div className="row">
        <div className="box">
          <h4>Your Selected Programs / Courses in order of Prefrence</h4>
          <p style={{ fontSize: "12px" }}>
            <i className="exclamation circle icon"></i> You can change your{" "}
            <q>Order of Degree / Course Preference</q> by clicking up & down
            arrows next to degree name.
          </p>
          {degreeSelection.map((degree, index) => (
            <div key={degree.id} className="row">
              <div className="col-md-4">
                <p style={{ fontSize: "15px", fontWeight: "bold" }}>
                  {index + 1}. {degree.degree_name}
                </p>
              </div>
              <div className="col-md-2">
                <i
                  className="arrow circle up icon text-primary"
                  onClick={() => handleDegreeSelectionUp(degree)}
                ></i>
                <i
                  className="arrow circle down icon text-primary"
                  onClick={() => handleDegreeSelectionDown(degree)}
                ></i>
                <i
                  className="close circle icon text-danger"
                  onClick={() => handleDegreeSelectionDelete(degree)}
                ></i>
              </div>
            </div>
          ))}
        </div>
        <div className="box mt-3">
          <h4>Select Degrees / Courses you are applying for</h4>
          <p style={{ fontSize: "12px" }}>
            <i className="exclamation circle icon"></i> Search Degree by typing
            in keywords for Name or Description or use drop-down filters below.
            Select a program by clicking the checbox in left most column,
            selected programs will be added to{" "}
            <q>Your Selected Programs in Order of Preference</q> above. You can
            select maximum of 3 degree programs.
          </p>
          <div className="row">
            <div className="col-md-3">
              <div className="form-group">
                <input
                  type="text"
                  className="form-control"
                  name="searchKeyword"
                  id="searchInput"
                  value={searchKeyword}
                  placeholder="Search by Program Name"
                  onChange={handleSearchKeywordChange}
                />
              </div>
            </div>
            <div className="col-md-3">
              <div className="form-group">
                <select
                  className="form-control"
                  name="degreeLevelFilter"
                  id="degreeLevelFilter"
                  value={degreeLevelFilter}
                  onChange={(e) => {
                    setDegreeLevelFilter(e.target.value);
                    if (e.target.value === "") {
                      getDegrees(application[0].campaign_id);
                    }
                    let filteredDegrees = degrees.filter((degree) => {
                      return (
                        degree.degree_level
                          .toLowerCase()
                          .indexOf(e.target.value.toLowerCase()) !== -1
                      );
                    });
                    setDegrees(filteredDegrees);
                  }}
                  style={{ width: "100%" }}
                >
                  <option value="">Select Degree Level</option>
                  {degreeLevel.map((degree) => (
                    <option key={degree.id} value={degree.name}>
                      {degree.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="col-md-3">
              <div className="form-group">
                <select
                  className="form-control"
                  name="departmentFilter"
                  id="departmentFilter"
                  value={departmentFilter}
                  onChange={(e) => {
                    setDepartmentFilter(e.target.value);
                    if (e.target.value === "") {
                      getDegrees(application[0].campaign_id);
                    }
                    let filteredDegrees = degrees.filter((degree) => {
                      return (
                        degree.degree_department
                          .toLowerCase()
                          .indexOf(e.target.value.toLowerCase()) !== -1
                      );
                    });
                    setDegrees(filteredDegrees);
                  }}
                  style={{ width: "100%" }}
                >
                  <option value="">Select Department</option>
                  {departments.map((department) => (
                    <option key={department.id} value={department.name}>
                      {department.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="col-md-3">
              <button
                className="btn btn-primary right floated"
                onClick={handleClearFilter}
              >
                <i className="undo icon"></i> Clear Filter
              </button>
            </div>
          </div>
          <div
            className="col-md-12 mt-4"
            style={{
              overflowX: "auto",
              overflowY: "auto",
              width: "100%",
              height: "300px",
              fontSize: "16px",
            }}
          >
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Select</th>
                  <th>Degree Name</th>
                  <th>Department</th>
                </tr>
              </thead>
              <tbody>
                {degrees.map((degree) => (
                  <tr key={degree.degree_id}>
                    <td>
                      <input
                        type="checkbox"
                        name=""
                        id=""
                        checked={degreeSelection.includes(degree)}
                        onChange={() => {
                          //if geater than 3 then show toast
                          setDegreeSelection((prevDegreeSelection) => {
                            const newDegreeSelection = [...prevDegreeSelection];
                            const index = newDegreeSelection.indexOf(degree);
                            if (index === -1) {
                              newDegreeSelection.push(degree);
                              if (newDegreeSelection.length > 3) {
                                toast.error(
                                  "You can select maximum of 3 degree programs."
                                );
                                newDegreeSelection.splice(index, 1);
                              }
                            } else {
                              newDegreeSelection.splice(index, 1);
                            }
                            return newDegreeSelection;
                          });
                        }}
                        aria-describedby="helpId"
                      />
                    </td>
                    <td>{degree.degree_name}</td>
                    <td>{degree.degree_department}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
  //Applicant Image Layout
  const applicantImageLayout = (
    <>
      <h5>Applicant Image</h5>
      <img
        src={applicant_image || "/placeholder.jpg"}
        alt="Applicant Image"
        style={{
          width: "150px",
          height: "150px",
          objectFit: "contain",
          cursor: "pointer",
        }}
        onClick={() => document.getElementById("imageInput").click()}
      />
      <input
        id="imageInput"
        type="file"
        style={{ display: "none" }}
        accept="image/*"
        onChange={handleImageUpload}
      />
      <button
        className="btn btn-primary"
        onClick={() => {
          setShowQrCodeModal(true);
          setMobileUploadType("applicant_image");
        }}
        style={{
          marginTop: "100px",
          marginLeft: "10px",
        }}
      >
        Upload from Mobile
      </button>
      <Dialog
        open={showCropDialog}
        onClose={() => setShowCropDialog(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        fullWidth
      >
        <DialogTitle id="alert-dialog-title">Crop Image</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            <Cropper
              src={uploadSrc}
              style={{ height: 400, width: "100%" }}
              initialAspectRatio={1}
              aspectRatio={1}
              guides={true}
              ref={cropperRef}
            />
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowCropDialog(false)}>Cancel</Button>
          <Button onClick={handleCrop} autoFocus>
            Crop
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
  //Applicant Cnic Layout
  const applicantCnicLayout = (
    <>
      <h5>Applicant CNIC</h5>
      <img
        src={applicantCnicImage || "/image_picker.png"}
        alt="Applicant CNIC / B-Form No. Image"
        style={{
          width: "100%",
          // height: "150px",
          // objectFit: "contain",
          cursor: "pointer",
        }}
        onClick={() => document.getElementById("applicantCnicInput").click()}
      />
      <input
        id="applicantCnicInput"
        type="file"
        style={{ display: "none" }}
        accept="image/*"
        onChange={handleApplicantCnicImageUpload}
      />
      <button
        className="btn btn-primary"
        onClick={() => {
          setShowQrCodeModal(true);
          setMobileUploadType("applicant_cnic");
        }}
        style={{
          marginTop: "20px",
          marginLeft: "10px",
        }}
      >
        Upload from Mobile
      </button>
      <Dialog
        open={showCropDialogApplicantCnic}
        onClose={() => setShowCropDialogApplicantCnic(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        fullWidth
      >
        <DialogTitle id="alert-dialog-title">Crop Image</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            <Cropper
              src={uploadSrcApplicantCnic}
              style={{ height: 400, width: "100%" }}
              initialAspectRatio={16 / 9}
              // aspectRatio={1}
              guides={true}
              ref={cropperRefApplicantCnic}
            />
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowCropDialogApplicantCnic(false)}>
            Cancel
          </Button>
          <Button onClick={handleCropApplicantCnic} autoFocus>
            Crop
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
  //father Cnic Layout
  const fatherCnicLayout = (
    <>
      <h5>Father CNIC</h5>
      <img
        src={fatherCnicImage || "/image_picker.png"}
        alt="Father CNIC Image"
        style={{
          width: "100%",
          // height: "150px",
          // objectFit: "contain",
          cursor: "pointer",
        }}
        onClick={() => document.getElementById("fatherCnicInput").click()}
      />
      <input
        id="fatherCnicInput"
        type="file"
        style={{ display: "none" }}
        accept="image/*"
        onChange={handleFatherCnicImageUpload}
      />
      <button
        className="btn btn-primary"
        onClick={() => {
          setShowQrCodeModal(true);
          setMobileUploadType("father_cnic");
        }}
        style={{
          marginTop: "20px",
          marginLeft: "10px",
        }}
      >
        Upload from Mobile
      </button>
      <Dialog
        open={showCropDialogFatherCnic}
        onClose={() => setShowCropDialogFatherCnic(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        fullWidth
      >
        <DialogTitle id="alert-dialog-title">Crop Image</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            <Cropper
              src={uploadSrcFatherCnic}
              style={{ height: 400, width: "100%" }}
              initialAspectRatio={16 / 9}
              // aspectRatio={1}
              guides={true}
              ref={cropperRefFatherCnic}
            />
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowCropDialogFatherCnic(false)}>
            Cancel
          </Button>
          <Button onClick={handleCropFatherCnic} autoFocus>
            Crop
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
  //acadmeic record layout
  const academicRecordLayout = (
    <>
      <div className="row">
        <div className="col-md-12">
          <div className="box">
            <h4>
              Research Area Information &#40;Fill when applying for Ph.D. or
              M.Phil.&#41;
            </h4>
            <div className="row">
              <div className="col-md-6">
                <div className="form-group">
                  <h5>Research Area &#40;Topic&#41;</h5>
                  <input
                    type="text"
                    className="form-control"
                    id="research_area"
                    placeholder="Enter Research Area"
                    value={research_area}
                    onChange={(e) => setResearchArea(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <h5>Research Year / Month</h5>
                  <input
                    type="text"
                    className="form-control"
                    id="research_year"
                    placeholder="Enter Research Year"
                    value={research_year}
                    onChange={(e) => setResearchYear(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="box mt-3">
            <h4>
              Previous Education{" "}
              <span style={{ color: "red", fontSize: "12px" }}>
                &#40;If your result is awaited, please check &apos;Awaiting
                result&apos; checbox.&#41;
              </span>
            </h4>
            {educationRows.map((row, index) => (
              <div key={index} className="row mb-3">
                <div className="col-md-5"></div>
                <div className="col-md-5"></div>
                <div className="col-md-2 mb-3">
                  <button
                    className="btn btn-danger"
                    onClick={() => removeRow(index)}
                  >
                    <Icons.Trash /> Remove
                  </button>
                </div>
                <div className="col-md-4">
                  <div className="form-group">
                    <label htmlFor={`previous_degree_level_${index}`}>
                      Degree Level
                    </label>
                    <select
                      className="form-control"
                      id={`previous_degree_level_${index}`}
                      value={row.previous_degree_level}
                      onChange={(e) =>
                        handlePreviousDegreeLevelChange(e, index)
                      }
                    >
                      <option value="">Select</option>
                      {previous_degree_levels.map((degree) => (
                        <option key={degree.id} value={degree.id}>
                          {degree.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="form-group">
                    <label htmlFor={`previous_degree_title_${index}`}>
                      Degree/Certificate Title
                    </label>
                    <select
                      className="form-control"
                      id={`previous_degree_title_${index}`}
                      value={row.previous_degree_title}
                      onChange={(e) =>
                        handlePreviousDegreeTitleChange(e, index)
                      }
                    >
                      <option value="">Select</option>
                      {row.previous_degree_titles.map((degree) => (
                        <option key={degree.id} value={degree.id}>
                          {degree.degree_certificate_title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="form-group">
                    <label htmlFor={`degree_specialization_${index}`}>
                      Study Group/Specialization
                    </label>
                    <select
                      className="form-control"
                      id={`degree_specialization_${index}`}
                      value={row.degree_specialization}
                      onChange={(e) =>
                        handleDegreeSpecializationChange(e, index)
                      }
                    >
                      <option value="">Select</option>
                      {row.degree_specializations.map((degree) => (
                        <option key={degree.id} value={degree.id}>
                          {degree.specialization}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="form-group">
                    <label htmlFor={`roll_no_${index}`}>Reg./Roll No.</label>
                    <input
                      type="text"
                      className="form-control"
                      id={`roll_no_${index}`}
                      placeholder="Enter Roll No."
                      value={row.roll_no}
                      onChange={(e) => {
                        const updatedRows = [...educationRows];
                        updatedRows[index].roll_no = e.target.value;
                        setEducationRows(updatedRows);
                      }}
                    />
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="form-group">
                    <label htmlFor={`year_${index}`}>Year</label>
                    <input
                      type="text"
                      className="form-control"
                      id={`year_${index}`}
                      placeholder="Enter Year"
                      value={row.year}
                      onChange={(e) => {
                        const updatedRows = [...educationRows];
                        updatedRows[index].year = e.target.value;
                        setEducationRows(updatedRows);
                      }}
                    />
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="form-group">
                    <label htmlFor={`obtained_marks_${index}`}>
                      Obtained Marks/CGPA
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id={`obtained_marks_${index}`}
                      placeholder="Enter Obtained Marks"
                      value={row.obtained_marks}
                      onChange={(e) => {
                        const updatedRows = [...educationRows];
                        updatedRows[index].obtained_marks = e.target.value;
                        setEducationRows(updatedRows);
                      }}
                    />
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="form-group">
                    <label htmlFor={`total_marks_${index}`}>
                      Total Marks/CGPA
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id={`total_marks_${index}`}
                      placeholder="Enter Total Marks"
                      value={row.total_marks}
                      onChange={(e) => {
                        const updatedRows = [...educationRows];
                        updatedRows[index].total_marks = e.target.value;
                        setEducationRows(updatedRows);
                      }}
                    />
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="form-group">
                    <label htmlFor={`subjects_${index}`}>Subjects/Majors</label>
                    <input
                      type="text"
                      className="form-control"
                      id={`subjects_${index}`}
                      placeholder="Enter Subjects"
                      value={row.subjects}
                      onChange={(e) => {
                        const updatedRows = [...educationRows];
                        updatedRows[index].subjects = e.target.value;
                        setEducationRows(updatedRows);
                      }}
                    />
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="form-group">
                    <label htmlFor={`institute_name_${index}`}>
                      Institute Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id={`institute_name_${index}`}
                      placeholder="Enter Institute Name"
                      value={row.institute_name}
                      onChange={(e) => {
                        const updatedRows = [...educationRows];
                        updatedRows[index].institute_name = e.target.value;
                        setEducationRows(updatedRows);
                      }}
                    />
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="form-group">
                    <label htmlFor={`board_university_${index}`}>
                      Board/University
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id={`board_university_${index}`}
                      placeholder="Enter Board/University"
                      value={row.board_university}
                      onChange={(e) => {
                        const updatedRows = [...educationRows];
                        updatedRows[index].board_university = e.target.value;
                        setEducationRows(updatedRows);
                      }}
                    />
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="form-group">
                    <label htmlFor={`awaiting_result_${index}`}>
                      Awaiting Result
                    </label>
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id={`awaiting_result_${index}`}
                      checked={row.awaiting_result}
                      onChange={(e) => {
                        const updatedRows = [...educationRows];
                        updatedRows[index].awaiting_result = e.target.checked;
                        setEducationRows(updatedRows);
                      }}
                    />
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="form-group">
                    <label htmlFor={`result_attactments_${index}`}>
                      Attachments (PNG,JPEG,PDF Only)
                    </label>
                    <input
                      type="file"
                      className="form-control"
                      id={`result_attactments_${index}`}
                      onChange={(e) => {
                        const file = e.target.files[0];
                        const maxSizeInBytes = 2 * 1024 * 1024; // 2MB
                        if (file.size > maxSizeInBytes) {
                          alert(
                            "File size exceeds 2MB. Please choose a smaller file."
                          );
                          return;
                        }
                        const reader = new FileReader();
                        reader.readAsDataURL(file);
                        reader.onloadend = () => {
                          const updatedRows = [...educationRows];
                          updatedRows[index].result_attactments = reader.result;
                          setEducationRows(updatedRows);
                        };
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
            <button className="btn btn-primary" onClick={() => addRow()}>
              <i className="plus icon"></i> Add More
            </button>
          </div>
        </div>
      </div>
    </>
  );

  //Additional_iNformation Layout
  const additionalInformationLayout = (
    <>
      <div className="row">
        <div className="col-md-1">
          <input
            type="checkbox"
            checked={additionalcheckboxWork}
            onChange={(e) => setAdditionalCheckboxWork(e.target.checked)}
          />
        </div>
        <div className="col-md-10 mt-1">
          <h4>Work Expericence</h4>
        </div>
      </div>
      {additionalcheckboxWork && (
        <div className="row">
          <div className="col-md-12">
            <div className="box">
              <h4>Work Expericence</h4>
              <div
                style={{
                  overflowX: "auto",
                }}
              >
                <table
                  className="table table-bordered"
                  style={{
                    fontSize: "9px",
                  }}
                >
                  <thead>
                    <tr>
                      <th></th>
                      <th>Position</th>
                      <th>Job Category</th>
                      <th>Employer</th>
                      <th>City</th>
                      <th>Start Date</th>
                      <th>End Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {work_experience.map((row, index) => (
                      <tr key={index}>
                        <td>
                          <Icons.Trash
                            onClick={() => {
                              const temp = [...work_experience];
                              temp.splice(index, 1);
                              setWorkExperience(temp);
                            }}
                            style={{ fontSize: "12px", color: "red" }}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            className="form-control"
                            id="position"
                            placeholder="Enter Position"
                            value={work_experience[index].position}
                            onChange={(e) => {
                              const updatedRows = [...work_experience];
                              updatedRows[index].position = e.target.value;
                              setWorkExperience(updatedRows);
                            }}
                            style={{ fontSize: "9px" }}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            className="form-control"
                            id="job_category"
                            placeholder="Enter Job Category"
                            value={work_experience[index].job_category}
                            onChange={(e) => {
                              const updatedRows = [...work_experience];
                              updatedRows[index].job_category = e.target.value;
                              setWorkExperience(updatedRows);
                            }}
                            style={{ fontSize: "9px" }}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            className="form-control"
                            id="employer"
                            placeholder="Enter Employer"
                            value={work_experience[index].employer}
                            onChange={(e) => {
                              const updatedRows = [...work_experience];
                              updatedRows[index].employer = e.target.value;
                              setWorkExperience(updatedRows);
                            }}
                            style={{ fontSize: "9px" }}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            className="form-control"
                            id="city"
                            placeholder="Enter City"
                            value={work_experience[index].city}
                            onChange={(e) => {
                              const updatedRows = [...work_experience];
                              updatedRows[index].city = e.target.value;
                              setWorkExperience(updatedRows);
                            }}
                            style={{ fontSize: "9px" }}
                          />
                        </td>
                        <td>
                          <input
                            type="date"
                            className="form-control"
                            id="start_date"
                            placeholder="Enter Start Date"
                            value={work_experience[index].start_date}
                            onChange={(e) => {
                              const updatedRows = [...work_experience];
                              updatedRows[index].start_date = e.target.value;
                              setWorkExperience(updatedRows);
                            }}
                            style={{ fontSize: "9px" }}
                          />
                        </td>
                        <td>
                          <input
                            type="date"
                            className="form-control"
                            id="end_date"
                            placeholder="Enter End Date"
                            value={work_experience[index].end_date}
                            onChange={(e) => {
                              const updatedRows = [...work_experience];
                              updatedRows[index].end_date = e.target.value;
                              setWorkExperience(updatedRows);
                            }}
                            style={{ fontSize: "9px" }}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button
                className="btn btn-primary right floated"
                style={{ fontSize: "9px" }}
                onClick={() => {
                  const temp = [...work_experience];
                  temp.push({
                    position: "",
                    job_category: "",
                    employer: "",
                    city: "",
                    start_date: "",
                    end_date: "",
                  });
                  setWorkExperience(temp);
                }}
              >
                <i className="plus icon"></i> Add More
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="row">
        <div className="col-md-1">
          <input
            type="checkbox"
            checked={additionalcheckboxExtra}
            onChange={(e) => setAdditionalCheckboxExtra(e.target.checked)}
          />
        </div>
        <div className="col-md-10 mt-1">
          <h4>Extracurricullar Activities</h4>
        </div>
      </div>
      {additionalcheckboxExtra && (
        <div className="row mt-3">
          <div className="col-md-12">
            <div className="box">
              <h4>Extracurricullar Activities</h4>
              <div
                style={{
                  overflowX: "auto",
                }}
              >
                <table
                  className="table table-bordered"
                  style={{
                    fontSize: "9px",
                  }}
                >
                  <thead>
                    <tr>
                      <th></th>
                      <th>Activity</th>
                      <th>Duration (months)</th>
                      <th>Position Held</th>
                      <th>Level</th>
                      <th>Type</th>
                      <th>Year</th>
                    </tr>
                  </thead>
                  <tbody>
                    {extracurricular_activities.map((row, index) => (
                      <tr key={index}>
                        <td>
                          <Icons.Trash
                            onClick={() => {
                              const temp = [...extracurricular_activities];
                              temp.splice(index, 1);
                              setExtracurricularActivities(temp);
                            }}
                            style={{ fontSize: "12px", color: "red" }}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            className="form-control"
                            id="activity"
                            placeholder="Enter Activity"
                            value={extracurricular_activities[index].activity}
                            onChange={(e) => {
                              const updatedRows = [
                                ...extracurricular_activities,
                              ];
                              updatedRows[index].activity = e.target.value;
                              setExtracurricularActivities(updatedRows);
                            }}
                            style={{ fontSize: "9px" }}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            className="form-control"
                            id="duration"
                            placeholder="Enter Duration"
                            value={extracurricular_activities[index].duration}
                            onChange={(e) => {
                              const updatedRows = [
                                ...extracurricular_activities,
                              ];
                              updatedRows[index].duration = e.target.value;
                              setExtracurricularActivities(updatedRows);
                            }}
                            style={{ fontSize: "9px" }}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            className="form-control"
                            id="position_held"
                            placeholder="Enter Position Held"
                            value={
                              extracurricular_activities[index].position_held
                            }
                            onChange={(e) => {
                              const updatedRows = [
                                ...extracurricular_activities,
                              ];
                              updatedRows[index].position_held = e.target.value;
                              setExtracurricularActivities(updatedRows);
                            }}
                            style={{ fontSize: "9px" }}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            className="form-control"
                            id="level"
                            placeholder="Enter Level"
                            value={extracurricular_activities[index].level}
                            onChange={(e) => {
                              const updatedRows = [
                                ...extracurricular_activities,
                              ];
                              updatedRows[index].level = e.target.value;
                              setExtracurricularActivities(updatedRows);
                            }}
                            style={{ fontSize: "9px" }}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            className="form-control"
                            id="type"
                            placeholder="Enter Type"
                            value={extracurricular_activities[index].type}
                            onChange={(e) => {
                              const updatedRows = [
                                ...extracurricular_activities,
                              ];
                              updatedRows[index].type = e.target.value;
                              setExtracurricularActivities(updatedRows);
                            }}
                            style={{ fontSize: "9px" }}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            className="form-control"
                            id="year"
                            placeholder="Enter Year"
                            value={extracurricular_activities[index].year}
                            onChange={(e) => {
                              const updatedRows = [
                                ...extracurricular_activities,
                              ];
                              updatedRows[index].year = e.target.value;
                              setExtracurricularActivities(updatedRows);
                            }}
                            style={{ fontSize: "9px" }}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button
                className="btn btn-primary right floated"
                style={{ fontSize: "9px" }}
                onClick={() => {
                  const temp = [...extracurricular_activities];
                  temp.push({
                    activity: "",
                    duration: "",
                    position_held: "",
                    level: "",
                    type: "",
                    year: "",
                  });
                  setExtracurricularActivities(temp);
                }}
              >
                <i className="plus icon"></i> Add More
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="row">
        <div className="col-md-1">
          <input
            type="checkbox"
            checked={additionalcheckboxDisiability}
            onChange={(e) => setAdditionalCheckboxDisiability(e.target.checked)}
          />
        </div>
        <div className="col-md-10 mt-1">
          <h4>Disability</h4>
        </div>
      </div>
      {additionalcheckboxDisiability && (
        <div className="row mt-3">
          <div className="col-md-12">
            <div className="box">
              <h4>Disability</h4>
              <div className="form-group">
                <h5>If you have enter Your Disability Enter Here</h5>
                <input
                  type="text"
                  className="form-control"
                  id="disability"
                  placeholder="Enter Disability"
                  value={disability}
                  onChange={(e) => setDisability(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
  //refrences layout
  const referencesLayout = (
    <>
      <div className="row">
        <div className="col-md-12">
          <div className="box">
            <h4>Enter your References If you Have</h4>
            <div
              style={{
                overflowX: "auto",
              }}
            >
              <table
                className="table table-bordered"
                style={{
                  fontSize: "9px",
                }}
              >
                <thead>
                  <tr>
                    <th></th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Contact No</th>
                    <th>Email</th>
                    <th>Address</th>
                    <th>Comments</th>
                  </tr>
                </thead>
                <tbody>
                  {references.map((row, index) => (
                    <tr key={index}>
                      <td>
                        <Icons.Trash
                          onClick={() => {
                            const temp = [...references];
                            temp.splice(index, 1);
                            setReferences(temp);
                          }}
                          style={{ fontSize: "12px", color: "red" }}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          className="form-control"
                          id="first_name"
                          placeholder="Enter First Name"
                          value={references[index].first_name}
                          onChange={(e) => {
                            const updatedRows = [...references];
                            updatedRows[index].first_name = e.target.value;
                            setReferences(updatedRows);
                          }}
                          style={{ fontSize: "9px" }}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          className="form-control"
                          id="last_name"
                          placeholder="Enter Last Name"
                          value={references[index].last_name}
                          onChange={(e) => {
                            const updatedRows = [...references];
                            updatedRows[index].last_name = e.target.value;
                            setReferences(updatedRows);
                          }}
                          style={{ fontSize: "9px" }}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          className="form-control"
                          id="contact_no"
                          placeholder="Enter Contact No"
                          value={references[index].contact_no}
                          onChange={(e) => {
                            const updatedRows = [...references];
                            updatedRows[index].contact_no = e.target.value;
                            setReferences(updatedRows);
                          }}
                          style={{ fontSize: "9px" }}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          className="form-control"
                          id="email"
                          placeholder="Enter Email"
                          value={references[index].email}
                          onChange={(e) => {
                            const updatedRows = [...references];
                            updatedRows[index].email = e.target.value;
                            setReferences(updatedRows);
                          }}
                          style={{ fontSize: "9px" }}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          className="form-control"
                          id="address"
                          placeholder="Enter Address"
                          value={references[index].address}
                          onChange={(e) => {
                            const updatedRows = [...references];
                            updatedRows[index].address = e.target.value;
                            setReferences(updatedRows);
                          }}
                          style={{ fontSize: "9px" }}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          className="form-control"
                          id="comments"
                          placeholder="Enter Comments"
                          value={references[index].comments}
                          onChange={(e) => {
                            const updatedRows = [...references];
                            updatedRows[index].comments = e.target.value;
                            setReferences(updatedRows);
                          }}
                          style={{ fontSize: "9px" }}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button
              className="btn btn-primary right floated"
              style={{ fontSize: "9px" }}
              onClick={() => {
                const temp = [...references];
                temp.push({
                  first_name: "",
                  last_name: "",
                  contact_no: "",
                  email: "",
                  address: "",
                  comments: "",
                });
                setReferences(temp);
              }}
            >
              <i className="plus icon"></i> Add More
            </button>
          </div>
        </div>
      </div>
    </>
  );
  //payment layout
  const paymentLayout = (
    <>
      <div className="row">
        <div className="col-md-12">
          <h4>Payment & Undertaking</h4>
          <div className="form-check">
            <input
              className="form-check-input"
              type="radio"
              name="payment_radio"
              id="payment_radio"
              checked={paymentRadio === "voucher"}
              onChange={(e) => setPaymentRadio("voucher")}
            />
            <h5 className="mt-2">Voucher Payment (Purchased from campus)</h5>
          </div>
          {paymentRadio === "voucher" && (
            <div className="box mt-3">
              <h5>Voucher Payment</h5>
              <div className="row">
                <div className="col-md-6">
                  <div className="form-group">
                    <h5>Voucher No.</h5>
                    {is_paid === 0 ? (
                      <input
                        type="text"
                        className="form-control"
                        id="voucher_no"
                        placeholder="Enter Voucher No."
                        value={voucher_no}
                        onChange={(e) => setVoucherNo(e.target.value)}
                      />
                    ) : (
                      <input
                        type="text"
                        className="form-control"
                        id="voucher_no"
                        placeholder="Enter Voucher No."
                        value={voucher_no}
                        onChange={(e) => setVoucherNo(e.target.value)}
                        disabled={true}
                      />
                    )}

                    <small id="helpId" className="text-muted">
                      Voucher No. is written on the voucher.
                    </small>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <h5>Form No</h5>
                    {is_paid === 0 ? (
                      <input
                        type="text"
                        className="form-control"
                        id="form_no"
                        placeholder="Enter Form No."
                        value={form_no}
                        onChange={(e) => setFormNo(e.target.value)}
                      />
                    ) : (
                      <input
                        type="text"
                        className="form-control"
                        id="form_no"
                        placeholder="Enter Form No."
                        value={form_no}
                        onChange={(e) => setFormNo(e.target.value)}
                        disabled={true}
                      />
                    )}
                    <small id="helpId" className="text-muted">
                      Form No. is written on the voucher.
                    </small>
                  </div>
                </div>
              </div>

              {is_paid === 0 ? (
                <div className="col-md-6">
                  <button
                    className="ui primary button mt-3"
                    onClick={() => callValidateApi()}
                  >
                    Verify
                  </button>
                </div>
              ) : null}
            </div>
          )}
          <div className="form-check">
            <input
              className="form-check-input"
              type="radio"
              name="payment_radio"
              id="payment_radio"
              checked={paymentRadio === "card"}
              onChange={(e) => setPaymentRadio("card")}
            />
            <h5 className="mt-3">Debit/Credit Card Payment</h5>
          </div>
          {paymentRadio === "card" && (
            <div className="box mt-3">
              <div className="row">
                <div className="col-md-4">
                  <div className="form-group">
                    <h5>Card Number</h5>
                    <input
                      type="text"
                      className="form-control"
                      id="card_number"
                      placeholder="Enter Card Number"
                      value={card_number}
                      onChange={(e) => setCardNumber(e.target.value)}
                    />
                    <small id="helpId" className="text-muted">
                      Card Number is written on the card.
                    </small>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="form-group">
                    <h5>CCV No</h5>
                    <input
                      type="text"
                      className="form-control"
                      id="ccv_no"
                      placeholder="Enter CCV No."
                      value={ccv_no}
                      onChange={(e) => setCcvNo(e.target.value)}
                    />
                    <small id="helpId" className="text-muted">
                      Card Holder Name is written on the card.
                    </small>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="form-group">
                    <h5>Expiry Date</h5>
                    <input
                      type="date"
                      className="form-control"
                      id="expiry_date"
                      placeholder="Enter Expiry Date"
                      value={expiry_date}
                      onChange={(e) => setExpiryDate(e.target.value)}
                    />
                    <small id="helpId" className="text-muted">
                      Expiry Date is written on the card.
                    </small>
                  </div>
                </div>
              </div>
              <div className="row mt-4">
                <div className="col-md-3">
                  <img
                    src="/jaazcash.png"
                    alt="Card"
                    style={{ width: "100%" }}
                  />
                </div>
                <div className="col-md-3 mt-5">
                  <img
                    src="/easypaisa.png"
                    alt="Card"
                    style={{ width: "100%" }}
                  />
                </div>
                <div className="col-md-3">
                  <img src="/visa.jpg" alt="Card" style={{ width: "100%" }} />
                </div>
                <div className="col-md-3 mt-1">
                  <img
                    src="/mastercard.png"
                    alt="Card"
                    style={{ width: "60%" }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="row mt-3">
        <div className="col-md-12">
          <div className="box">
            <h4>Undertaking</h4>
            <h6>
              Candidates awaiting results are required to sign the following
              undertaking:{" "}
              <ul>
                <li>
                  I undertake to submit attested photocopies of my all previous
                  academic results as soon as it is declared. In case, if the
                  result is declared, I will submit it within 3 weeks from the
                  date of classes start. At the time on documents verification,
                  If I fail to fulfill the minimum eligibility criteria for
                  admission, The University has the right to cancel my
                  admission.
                </li>{" "}
                <li>
                  {" "}
                  I have read the prospectus of the University and understood
                  the contents thereof. The particulars given above are correct
                  to the best of my knowledge. If found otherwise, I shall be
                  liable to any action as per policy of the University. If
                  admitted, I will observe the rules and regulations of the
                  University as prescribed in the prospectus.{" "}
                </li>
                <li>
                  I shall sincerely devote myself to my studies and uphold the
                  dignity and prestige of the University and shall be liable to
                  penalty imposed by the University authorities in case of
                  violation on my part.
                </li>
              </ul>
            </h6>
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                value=""
                id="undertaking_check"
                checked={undertaking}
                onChange={handleUndertakingChange}
              />
              <label className="form-check-label" htmlFor="undertaking_check">
                I Agree
              </label>
            </div>
          </div>
        </div>
      </div>
    </>
  );
  //handle change functions
  const handleAdmissionTypeChange = (e) => {
    setAdmissionType(e.target.value);
    console.log(e.target.value);
    getAdmissionTypeCategories(e.target.value);
  };
  const handleAdmissionTypeCategoryChange = (e) => {
    setAdmissionTypeCategory(e.target.value);
    getAdmissionSubCategory(e.target.value);
  };
  const handleAdmissionSubCategoryChange = (e) => {
    setAdmissionSubCategoryId(e.target.value);
  };
  const handlePreviousDegreeLevelChange = (e, index) => {
    const updatedRows = [...educationRows];
    updatedRows[index].previous_degree_level = e.target.value;
    setEducationRows(updatedRows);
    getPreviousDegreeTitles(index);
  };
  const handlePreviousDegreeTitleChange = (e, index) => {
    const updatedRows = [...educationRows];
    updatedRows[index].previous_degree_title = e.target.value;
    setEducationRows(updatedRows);
    getDegreeSpecializations(index);
  };
  const handleDegreeSpecializationChange = (e, index) => {
    const updatedRows = [...educationRows];
    updatedRows[index].degree_specialization = e.target.value;
    setEducationRows(updatedRows);
  };
  const addRow = () => {
    setEducationRows((prevRows) => [
      ...prevRows,
      {
        previous_degree_level: "",
        previous_degree_title: "",
        degree_specialization: "",
        roll_no: "",
        year: "",
        obtained_marks: "",
        total_marks: "",
        subjects: "",
        institute_name: "",
        board_university: "",
        awaiting_result: false,
        result_attactments: "",
        previous_degree_levels: [],
        previous_degree_titles: [],
        degree_specializations: [],
      },
    ]);
  };
  const removeRow = (index) => {
    const temp = [...educationRows];
    temp.splice(index, 1);
    setEducationRows(temp);
  };
  const getDegreeLevel = async () => {
    try {
      const response = await fetch(`${BASE_URL}/api/degree/get_degree_levels`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const jsonData = await response.json();
      setDegreeLevel(jsonData.degree_levels);
    } catch (err) {
      console.error(err.message);
    }
  };
  const getStepFields = async () => {
    try {
      // console.log(`STEPS:${step.step_name}`);
      // Check if steps[activeStep] is defined before accessing its 'id' property
      const response = await fetch(
        `${BASE_URL}/api/form/get_fields_in_step/${step_id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const jsonData = await response.json();
      setStepFields(jsonData.step_fields);
      console.log(jsonData);
    } catch (err) {
      console.error(err.message);
    }
  };
  const getDepartments = async () => {
    try {
      const response = await fetch(
        `${BASE_URL}/api/department/get_departments`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const jsonData = await response.json();
      setDepartments(jsonData.departments);
    } catch (err) {
      console.error(err.message);
    }
  };
  const getCampuses = async () => {
    try {
      const response = await fetch(`${BASE_URL}/api/campus/get_campuses`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const jsonData = await response.json();
      setCampuses(jsonData.campuses);
    } catch (err) {
      console.error(err.message);
    }
  };
  const getApplication = async () => {
    try {
      const response = await fetch(
        `${BASE_URL}/api/application/get_application/${application_id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const jsonData = await response.json();
      setApplication(jsonData.application);
      let first_preference_id = jsonData.application[0].first_preference_id;
      let second_preference_id = jsonData.application[0].second_preference_id;
      let third_preference_id = jsonData.application[0].third_preference_id;
      getDegrees(
        jsonData.application[0].campaign_id,
        first_preference_id,
        second_preference_id,
        third_preference_id
      );
      setAdmissionType(jsonData.application[0].admission_type_id);
      getAdmissionTypeCategories(jsonData.application[0].admission_type_id);
      setAdmissionTypeCategory(jsonData.application[0].admission_category_id);
      getAdmissionSubCategory(jsonData.application[0].admission_category_id);
      setAdmissionSubCategoryId(
        jsonData.application[0].admission_subcategory_id
      );
      setTitle(jsonData.application[0].title);
      if (
        jsonData.application[0].first_name == null ||
        jsonData.application[0].first_name == ""
      ) {
        setFirstName(user.first_name);
      } else {
        setFirstName(jsonData.application[0].first_name);
      }
      // console.log("getapplication",jsonData.application);
      if (
        jsonData.application[0].last_name == null ||
        jsonData.application[0].middle_name == ""
      ) {
        setLastName(user.last_name);
      } else {
        setLastName(jsonData.application[0].last_name);
      }
      setFatherName(jsonData.application[0].father_name);
      if (
        jsonData.application[0].applicant_image == null ||
        jsonData.application[0].applicant_image == ""
      ) {
        setApplicantImage("");
      } else {
        setApplicantImage(jsonData.application[0].applicant_image);
      }
      setGender(jsonData.application[0].gender);
      setDob(jsonData.application[0].dob);
      setMaritalStatus(jsonData.application[0].marital_status);
      setBloodGroup(jsonData.application[0].blood_group);
      setReligion(jsonData.application[0].religion);
      setPHouseNo(jsonData.application[0].p_house_no);
      setPStreetNo(jsonData.application[0].p_street_no);
      setPCity(jsonData.application[0].p_city);
      setPCountry(jsonData.application[0].p_country);
      setPProvince(jsonData.application[0].p_province);
      setPPostalCode(jsonData.application[0].p_postal_code);
      setCHouseNo(jsonData.application[0].c_house_no);
      setCStreetNo(jsonData.application[0].c_street_no);
      setCCity(jsonData.application[0].c_city);
      setCCountry(jsonData.application[0].c_country);
      setCProvince(jsonData.application[0].c_province);
      setCPostalCode(jsonData.application[0].c_postal_code);
      setEmergencyContactName(jsonData.application[0].emergency_contact_name);
      setEmergencyContactNo(jsonData.application[0].emergency_contact_no);
      setApplicantCnic(jsonData.application[0].applicant_cnic);
      setFatherCnic(jsonData.application[0].father_cnic);
      if (
        jsonData.application[0].applicant_cnic_image == null ||
        jsonData.application[0].applicant_cnic_image == ""
      ) {
        setApplicantCnic("");
      } else {
        setApplicantCnicImage(jsonData.application[0].applicant_cnic_image);
      }
      if (
        jsonData.application[0].father_cnic_image == null ||
        jsonData.application[0].father_cnic_image == ""
      ) {
        setFatherCnicImage("");
      } else {
        setFatherCnicImage(jsonData.application[0].father_cnic_image);
      }
      setCountryOfPermanentResidence(
        jsonData.application[0].country_of_permanent_residence
      );
      setCityOfBirth(jsonData.application[0].city_of_birth);
      setNationality(jsonData.application[0].nationality);
      setOtherNationality(jsonData.application[0].other_nationality);
      setResearchArea(jsonData.application[0].research_area);
      setResearchYear(jsonData.application[0].research_year);
      setDisability(jsonData.application[0].disability);
      setIsCompleted(jsonData.application[0].is_completed);
      if (jsonData.academics.length > 0) {
        let leteducationRows = [];
        jsonData.academics.map((education) => {
          let temp_previous_degree_titles =
            education.previous_degree_titles.replace(/'/g, '"');
          let temp_degree_specializations =
            education.degree_specializations.replace(/'/g, '"');
          let temp_result_attactments = education.result_attactments;
          //convert to base64
          // temp_result_attactments= btoa(temp_result_attactments);
          leteducationRows.push({
            previous_degree_level: education.previous_degree_level_id,
            previous_degree_title: education.degree_certificate_title_id,
            degree_specialization: education.specialization_id,
            roll_no: education.roll_no,
            year: education.year,
            obtained_marks: education.obtained_marks,
            total_marks: education.total_marks,
            subjects: education.subjects,
            institute_name: education.institute_name,
            board_university: education.board_university,
            awaiting_result: education.awaiting_result,
            result_attactments: education.result_attactments,
            previous_degree_levels: [],
            previous_degree_titles: JSON.parse(temp_previous_degree_titles),
            degree_specializations: JSON.parse(temp_degree_specializations),
          });
        });
        // console.log("educationRows",leteducationRows);
        setEducationRows(leteducationRows);
      }
      if (jsonData.work_experience.length > 0) {
        setWorkExperience(jsonData.work_experience);
      }
      if (jsonData.extra_curricular.length > 0) {
        setExtracurricularActivities(jsonData.extra_curricular);
      }
      if (jsonData.references.length > 0) {
        setReferences(jsonData.references);
      }
      setPaymentRadio(jsonData.payment[0].payment_method);
      setVoucherNo(jsonData.payment[0].voucher_no);
      setFormNo(jsonData.payment[0].form_no);
      setCardNumber(jsonData.payment[0].card_number);
      setCcvNo(jsonData.payment[0].ccv_no);
      setExpiryDate(jsonData.payment[0].expiry_date);
      setIsPaid(jsonData.payment[0].is_paid);
    } catch (err) {
      console.error(err.message);
    }
  };
  const getDegrees = async (
    campaign_id,
    first_preference,
    second_preference,
    third_preference
  ) => {
    console.log(
      "getDegrees",
      campaign_id,
      first_preference,
      second_preference,
      third_preference
    );
    try {
      const sessionDegreeId = sessionStorage.getItem("degree_id");
      const response = await fetch(
        `${BASE_URL}/api/campaign/get_degrees_in_campaign/${campaign_id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const jsonData = await response.json();
      console.log("degrees", jsonData.degrees);
      setDegrees(jsonData.degrees);
      let temp_SelectedDegree = [];
      jsonData.degrees.map((degree) => {
        if (degree.degree_id === first_preference) {
          temp_SelectedDegree.push(degree);
        }
        if (degree.degree_id === second_preference) {
          temp_SelectedDegree.push(degree);
        }
        if (degree.degree_id === third_preference) {
          temp_SelectedDegree.push(degree);
        }
        if (degree.degree_id === sessionDegreeId) {
          temp_SelectedDegree.push(degree);
        }
      });
      console.log("tempDegree", temp_SelectedDegree);
      setDegreeSelection(temp_SelectedDegree);

      // console.log(jsonData);
      // console.log(application);
    } catch (err) {
      console.error(err.message);
    }
  };
  const getAdmissionTypes = async () => {
    try {
      const response = await fetch(
        `${BASE_URL}/api/application/get_admission_types`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const jsonData = await response.json();
      setAdmissionTypes(jsonData.admission_types);
    } catch (err) {
      console.error(err.message);
    }
  };
  const getAdmissionTypeCategories = async (admission_type_id) => {
    try {
      const response = await fetch(
        `${BASE_URL}/api/application/get_admission_type_categories/${admission_type_id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const jsonData = await response.json();
      setAdmissionTypeCategories(jsonData.categories);
    } catch (err) {
      console.error(err.message);
    }
  };
  const getAdmissionSubCategory = async (admission_type_category_id) => {
    try {
      const response = await fetch(
        `${BASE_URL}/api/application/get_sub_categories/${admission_type_category_id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const jsonData = await response.json();
      setAdmissionSubCategory(jsonData.sub_categories);
    } catch (err) {
      console.error(err.message);
    }
  };
  const getPreviousDegreeLevel = async () => {
    try {
      const response = await fetch(
        `${BASE_URL}/api/degree/get_Previous_Degree_Levels`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const jsonData = await response.json();
      setPreviousDegreeLevels(jsonData.previous_degree_levels);
    } catch (err) {
      console.error(err.message);
    }
  };
  const getPreviousDegreeTitles = async (index) => {
    let degree_level_id = educationRows[index].previous_degree_level;
    try {
      const response = await fetch(
        `${BASE_URL}/api/degree/getDegreeOrCertificateTitle/${degree_level_id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const jsonData = await response.json();
      const updatedRows = [...educationRows];
      updatedRows[index].previous_degree_titles =
        jsonData.degree_certificate_title;
      setEducationRows(updatedRows);
    } catch (err) {
      console.error(err.message);
    }
  };
  const getDegreeSpecializations = async (index) => {
    let degree_title_id = educationRows[index].previous_degree_title;
    try {
      const response = await fetch(
        `${BASE_URL}/api/degree/getSpecialization/${degree_title_id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const jsonData = await response.json();
      const updatedRows = [...educationRows];
      updatedRows[index].degree_specializations = jsonData.Specializations;
      setEducationRows(updatedRows);
    } catch (err) {
      console.error(err.message);
    }
  };

  const callValidateApi = async () => {
    let data = {
      form_no,
      voucher_no,
    };

    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    };

    await fetch(
      `${BASE_URL}/api/admission_voucher/validate_voucher`,
      requestOptions
    )
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          toast.success(data.success);
          setIsPaid(1);
        } else {
          toast.error(data.error);
        }
      })
      .catch((error) => console.log(error))
      .finally(() => {});
  };
  const getMobileUploadImage = async () => {
    let data = {
      user_id: user.id,
      application_id: application_id,
      type: mobileUploadType,
    };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    };
    try {
      await fetch(`${BASE_URL}/api/mobile_upload/get_image`, requestOptions)
        .then((response) => response.json())
        .then((data) => {
          if (data.image) {
            if (mobileUploadType == "applicant_image") {
              setApplicantImage(data.image);
            } else if (mobileUploadType == "applicant_cnic") {
              setApplicantCnicImage(data.image);
            } else if (mobileUploadType == "father_cnic") {
              setFatherCnicImage(data.image);
            }
            setMobileUploadType("");
            setShowQrCodeModal(false);
          } else {
            setShowQrCodeModal(true);
          }
        });
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    const interval = setInterval(() => {
      if (showQrCodeModal) {
        getMobileUploadImage();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [showQrCodeModal]);
  const getSteps = async () => {
    const requestOptions = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };

    try {
      const response = await fetch(
        `${BASE_URL}/api/form/get-steps-by-application/${application_id}`,
        requestOptions
      );
      const data = await response.json();
      setSteps(data.steps);
      //filter out data.steps with step_id = 1
      const filteredSteps = data.steps.filter(
        (step) => step.id == step_id
      )
      setStepName(filteredSteps[0].step_name);
    } catch (error) {
      console.error("Error fetching applications:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getSteps();
    getStepFields();
    getDegreeLevel();
    getDepartments();
    getCampuses();
    getApplication();
    getAdmissionTypes();
    getPreviousDegreeLevel();
  }, [step_id]);

  return (
    <PageLayout>
      <div>
        {/* Navbar */}
        <Menu style={{ backgroundColor: "#3a93ee" }} inverted>
          <Container>
            <Menu.Item header>
              <Icon name="university" size="large" />
              Admissions
            </Menu.Item>
            <Menu.Menu position="right">
              <Menu.Item>
                <Button
                  variant="contained"
                  color="primary"
                  startIcon={<Icon name="sign-out" />}
                  style={{ backgroundColor: "white", color: "#3a93ee" }}
                  onClick={() => navigate(`/student-login/${organization_id}`)}
                >
                  Logout
                </Button>
              </Menu.Item>
            </Menu.Menu>
          </Container>
        </Menu>
        <ToastContainer />
        {/* Content */}
        <Container style={{ marginTop: "2em" }}>
          <Icons.ArrowLeft style={{ cursor: "pointer", color: "#3a93ee", fontSize: "1.5em", marginBottom: "1em" }} onClick={() => navigate(`/student-dashboard-view-application/${organization_id}?a=${application_id}`)}/>
          <h2
            style={{
              fontFamily: "Helvetica, Arial, sans-serif",
              marginBottom: "1em",
            }}
          >
            👋 Hi, {user.first_name + " " + user.last_name}!
          </h2>
          <div className="row align-items-center">
            <div className="col">
              <h5
                style={{
                  fontFamily: "Helvetica, Arial, sans-serif",
                  marginBottom: "1em",
                }}
              >
                Welcome to your Admission Form.
              </h5>
            </div>
            <div className="col text-end">
              <button className="btn btn-primary" onClick={handleSubmit}>
                Submit {stepName}
              </button>
            </div>
          </div>
          <div
            style={{ borderBottom: "1px solid #ccc", marginBottom: "1em" }}
          ></div>
          <div className="row">
            <div className="col-md-3">
              {/* here the go back to view application */}

              {/* Form Steps as Sidebar Tiles */}
              {steps &&
                steps.map((step) => (
                  <Card
                    key={step.id}
                    style={{
                      marginBottom: "1em",
                      backgroundColor: step.id == step_id ? "#3a93ee" : "#fff",
                      cursor: "pointer",
                      borderRadius: "8px",
                      boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                    }}
                    onClick={() =>
                      navigate(
                        `/student-application-form/${organization_id}?a=${application_id}&s=${step.id}`
                      )
                    }
                  >
                    <Card.Content>
                      <Card.Header
                        style={{
                          fontSize: "1.1em",
                          fontWeight: "bold",
                          color: step.id == step_id ? "#fff" : "#3a93ee",
                        }}
                      >
                        {step.step_name}
                      </Card.Header>
                    </Card.Content>
                  </Card>
                ))}
            </div>
            <div className="col-md-9">
              {/* Form Comes Here */}
              <Dialog
                open={showQrCodeModal}
                onClose={() => setShowQrCodeModal(false)}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
                fullWidth
              >
                <DialogTitle id="alert-dialog-title">QR Code</DialogTitle>
                <DialogContent>
                  <DialogContentText id="alert-dialog-description"></DialogContentText>
                  <QRCode
                    size={256}
                    style={{
                      height: "auto",
                      maxWidth: "100%",
                      width: "100%",
                      padding: "1rem",
                    }}
                    value={`https://dakhla.uol.edu.pk/upload-from-mobile/${application_id}/${user.id}/${mobileUploadType}`}
                    viewBox={`0 0 256 256`}
                  />
                </DialogContent>
                <DialogActions>
                  <Button onClick={() => setShowQrCodeModal(false)}>
                    Cancel
                  </Button>
                </DialogActions>
              </Dialog>
              <Card style={{ width: "100%" }}>
                <div style={{ padding: "2rem" }}>
                  <div className="row">
                    {stepFields.map((stepField) =>
                      stepField.name === "Degree Selection" ? (
                        <div key={stepField.id} className="col-md-12">
                          {degreeSelectionLayout}
                        </div>
                      ) : stepField.name === "Admission Type" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Admission Type
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <select
                              className="form-control"
                              id="admission_type"
                              value={admission_type}
                              onChange={handleAdmissionTypeChange}
                            >
                              <option value="">Select....</option>
                              {admission_types.map((admission_type) => (
                                <option
                                  key={admission_type.id}
                                  value={admission_type.id}
                                >
                                  {admission_type.name}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      ) : stepField.name === "Admission Category" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Admission Category
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <select
                              className="form-control"
                              id="admission_type_category"
                              value={admission_type_category}
                              onChange={handleAdmissionTypeCategoryChange}
                            >
                              <option value="">Select....</option>
                              {admission_type_categories.map(
                                (admission_type_category) => (
                                  <option
                                    key={admission_type_category.id}
                                    value={
                                      admission_type_category.admission_category_id
                                    }
                                  >
                                    {
                                      admission_type_category.admission_category_name
                                    }
                                  </option>
                                )
                              )}
                            </select>
                          </div>
                        </div>
                      ) : stepField.name === "Admission Sub-Category" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Admission Sub Category
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <select
                              className="form-control"
                              id="admission_sub_category"
                              value={admission_sub_category_id}
                              onChange={handleAdmissionSubCategoryChange}
                            >
                              <option value="">Select....</option>
                              {admission_sub_category.map(
                                (admission_sub_category) => (
                                  <option
                                    key={admission_sub_category.id}
                                    value={admission_sub_category.id}
                                  >
                                    {admission_sub_category.name}
                                  </option>
                                )
                              )}
                            </select>
                          </div>
                        </div>
                      ) : stepField.name === "Title" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Title
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <select
                              className="form-control"
                              id="title"
                              value={title}
                              onChange={(e) => setTitle(e.target.value)}
                            >
                              <option value="">Select....</option>
                              <option value="Mr">Mr</option>
                              <option value="Mrs">Mrs</option>
                              <option value="Ms">Ms</option>
                              <option value="Dr">Dr</option>
                            </select>
                          </div>
                        </div>
                      ) : stepField.name === "First Name" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              First Name
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="first_name"
                              placeholder="Enter First Name"
                              value={first_name}
                              onChange={(e) => setFirstName(e.target.value)}
                            />
                          </div>
                        </div>
                      ) : stepField.name === "Line Break" ? (
                        <div
                          key={stepField.id}
                          className="col-md-12 mt-3"
                        ></div>
                      ) : stepField.name === "Last Name" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Last Name
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="last_name"
                              placeholder="Enter Last Name"
                              value={last_name}
                              onChange={(e) => setLastName(e.target.value)}
                            />
                          </div>
                        </div>
                      ) : stepField.name === "Applicant Image" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          {applicantImageLayout}
                        </div>
                      ) : stepField.name === "Father / Guardian Name" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Father / Guardian Name
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="father_guardian_name"
                              placeholder="Enter Father / Guardian Name"
                              value={father_name}
                              onChange={(e) => setFatherName(e.target.value)}
                            />
                          </div>
                        </div>
                      ) : stepField.name === "Gender" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Gender
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <select
                              className="form-control"
                              id="gender"
                              onChange={(e) => setGender(e.target.value)}
                              value={gender}
                            >
                              <option value="">Select....</option>
                              <option value="Male">Male</option>
                              <option value="Female">Female</option>
                              <option value="Other">Other</option>
                            </select>
                          </div>
                        </div>
                      ) : stepField.name === "Date of Birth" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Date of Birth
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="date"
                              className="form-control"
                              id="date_of_birth"
                              value={dob}
                              onChange={(e) => setDob(e.target.value)}
                            />
                          </div>
                        </div>
                      ) : stepField.name === "Marital Status" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Marital Status
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <select
                              id="marital_status"
                              className="form-control"
                              value={marital_status}
                              onChange={(e) => setMaritalStatus(e.target.value)}
                            >
                              <option value="">Select....</option>
                              <option value="Single">Single</option>
                              <option value="Married">Married</option>
                            </select>
                          </div>
                        </div>
                      ) : stepField.name === "Blood Group" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Blood Group
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <select
                              id="blood_group"
                              className="form-control"
                              value={blood_group}
                              onChange={(e) => setBloodGroup(e.target.value)}
                            >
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
                          </div>
                        </div>
                      ) : stepField.name === "Religion" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Religion
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <select
                              id="religion"
                              className="form-control"
                              value={religion}
                              onChange={(e) => setReligion(e.target.value)}
                            >
                              <option value="">Select....</option>
                              <option value="Islam">Islam</option>
                              <option value="Christianity">Christianity</option>
                              <option value="Hinduism">Hinduism</option>
                              <option value="Buddhism">Buddhism</option>
                              <option value="Sikhism">Sikhism</option>
                              <option value="Judaism">Judaism</option>
                              <option value="Other">Other</option>
                            </select>
                          </div>
                        </div>
                      ) : stepField.name === "Permanent House No" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Permanent House No
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="permanent_house_no"
                              placeholder="Enter Permanent House No"
                              value={pHouseNo}
                              onChange={(e) => setPHouseNo(e.target.value)}
                            />
                          </div>
                        </div>
                      ) : stepField.name === "Permanent Street No" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Permanent Street No
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="permanent_street_no"
                              placeholder="Enter Permanent Street No"
                              value={pStreetNo}
                              onChange={(e) => setPStreetNo(e.target.value)}
                            />
                          </div>
                        </div>
                      ) : stepField.name === "Permanent City" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Permanent City
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="permanent_city"
                              placeholder="Enter Permanent City"
                              value={pCity}
                              onChange={(e) => setPCity(e.target.value)}
                            />
                          </div>
                        </div>
                      ) : stepField.name === "Permanent Province" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Permanent Province
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="permanent_province"
                              placeholder="Enter Permanent Province"
                              value={pProvince}
                              onChange={(e) => setPProvince(e.target.value)}
                            />
                          </div>
                        </div>
                      ) : stepField.name === "Permanent Country" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Permanent Country
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="permanent_country"
                              placeholder="Enter Permanent Country"
                              value={pCountry}
                              onChange={(e) => setPCountry(e.target.value)}
                            />
                          </div>
                        </div>
                      ) : stepField.name === "Permanent Postal Code" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Permanent Postal Code
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="permanent_postal_code"
                              placeholder="Enter Permanent Postal Code"
                              value={pPostalCode}
                              onChange={(e) => setPPostalCode(e.target.value)}
                            />
                          </div>
                        </div>
                      ) : stepField.name === "Current House No" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Current House No
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="current_house_no"
                              placeholder="Enter Current House No"
                              value={cHouseNo}
                              onChange={(e) => setCHouseNo(e.target.value)}
                            />
                          </div>
                        </div>
                      ) : stepField.name === "Current Street No" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Current Street No
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="current_street_no"
                              placeholder="Enter Current Street No"
                              value={cStreetNo}
                              onChange={(e) => setCStreetNo(e.target.value)}
                            />
                          </div>
                        </div>
                      ) : stepField.name === "Current City" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Current City
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="current_city"
                              placeholder="Enter Current City"
                              value={cCity}
                              onChange={(e) => setCCity(e.target.value)}
                            />
                          </div>
                        </div>
                      ) : stepField.name === "Current Province" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Current Province
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="current_province"
                              placeholder="Enter Current Province"
                              value={cProvince}
                              onChange={(e) => setCProvince(e.target.value)}
                            />
                          </div>
                        </div>
                      ) : stepField.name === "Current Country" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Current Country
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="current_country"
                              placeholder="Enter Current Country"
                              value={cCountry}
                              onChange={(e) => setCCountry(e.target.value)}
                            />
                          </div>
                        </div>
                      ) : stepField.name === "Current Postal Code" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Current Postal Code
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="current_postal_code"
                              placeholder="Enter Current Postal Code"
                              value={cPostalCode}
                              onChange={(e) => setCPostalCode(e.target.value)}
                            />
                          </div>
                        </div>
                      ) : stepField.name === "Emergency Contact No" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Emergency Contact No
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="emergency_contact_no"
                              placeholder="Enter Emergency Contact No"
                              value={emergency_contact_no}
                              onChange={(e) =>
                                setEmergencyContactNo(e.target.value)
                              }
                            />
                          </div>
                        </div>
                      ) : stepField.name === "Emergency Contact Name" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Emergency Contact Name
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="emergency_contact_name"
                              placeholder="Enter Emergency Contact Name"
                              value={emergency_contact_name}
                              onChange={(e) =>
                                setEmergencyContactName(e.target.value)
                              }
                            />
                          </div>
                        </div>
                      ) : stepField.name ===
                        "Applicant CNIC / B-Form No. (NIC)" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Applicant CNIC / B-Form No. (NIC)
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="applicant_cnic"
                              placeholder="Enter Applicant CNIC / B-Form No. (NIC)"
                              value={applicant_cnic}
                              onChange={(e) => setApplicantCnic(e.target.value)}
                            />
                          </div>
                        </div>
                      ) : stepField.name === "Father/Guardian CNIC" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Father/Guardian CNIC
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="father_guardian_cnic"
                              placeholder="Enter Father/Guardian CNIC"
                              value={father_cnic}
                              onChange={(e) => setFatherCnic(e.target.value)}
                            />
                          </div>
                        </div>
                      ) : stepField.name ===
                        "Applicant CNIC / B-Form No. Image" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          {applicantCnicLayout}
                        </div>
                      ) : stepField.name === "Father/Guardian CNIC Image" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          {fatherCnicLayout}
                        </div>
                      ) : stepField.name ===
                        "Country of Permanent Residence" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Country of Permanent Residence
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="country_of_permanent_residence"
                              placeholder="Enter Country of Permanent Residence"
                              value={country_of_permanent_residence}
                              onChange={(e) =>
                                setCountryOfPermanentResidence(e.target.value)
                              }
                            />
                          </div>
                        </div>
                      ) : stepField.name === "City of Birth" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              City of Birth
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="city_of_birth"
                              placeholder="Enter City of Birth"
                              value={city_of_birth}
                              onChange={(e) => setCityOfBirth(e.target.value)}
                            />
                          </div>
                        </div>
                      ) : stepField.name === "Nationality" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Nationality
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="nationality"
                              placeholder="Enter Nationality"
                              value={nationality}
                              onChange={(e) => setNationality(e.target.value)}
                            />
                          </div>
                        </div>
                      ) : stepField.name === "Other Nationality" ? (
                        <div key={stepField.id} className="col-md-4 mt-3">
                          <div className="form-group">
                            <h5>
                              Other Nationality
                              {stepField.mandatory ? (
                                <span className="text-danger"> *</span>
                              ) : null}
                            </h5>
                            <input
                              type="text"
                              className="form-control"
                              id="other_nationality"
                              placeholder="Enter Other Nationality"
                              value={other_nationality}
                              onChange={(e) =>
                                setOtherNationality(e.target.value)
                              }
                            />
                          </div>
                        </div>
                      ) : stepField.name === "ACADEMICS" ? (
                        <div key={stepField.id} className="col-md-12">
                          {academicRecordLayout}
                        </div>
                      ) : stepField.name === "ADDITIONAL INFORMATION" ? (
                        <div key={stepField.id} className="col-md-12">
                          {additionalInformationLayout}
                        </div>
                      ) : stepField.name === "References" ? (
                        <div key={stepField.id} className="col-md-12">
                          {referencesLayout}
                        </div>
                      ) : stepField.name === "Payment" ? (
                        <div key={stepField.id} className="col-md-12">
                          {paymentLayout}
                        </div>
                      ) : (
                        <h1>Other</h1>
                      )
                    )}
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </div>
    </PageLayout>
  );
};

export default ApplicationFormV3;
