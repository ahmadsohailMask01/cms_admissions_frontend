import React from 'react'
import { useParams } from "react-router-dom";
import ApplicationFormPrintAdmin from '../student_dashboard/Pages/ApplicationFormPrintAdmin';
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";

const ViewAdmissionForm = () => {
    const { id } = useParams();

  return (
    <DashboardLayout>
        <DashboardNavbar/>
    <ApplicationFormPrintAdmin id={id} />
    </DashboardLayout>
  )
}

export default ViewAdmissionForm