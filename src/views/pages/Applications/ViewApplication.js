import React from 'react'
import { useParams } from "react-router-dom";
import GetApplications from '../student_dashboard/Pages/GetApplications'
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";

const ViewApplication = () => {
    const { id } = useParams();

  return (
    <DashboardLayout>
        <DashboardNavbar/>
    <GetApplications id={id} />
    </DashboardLayout>
  )
}

export default ViewApplication