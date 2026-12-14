import React from 'react';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import { Link } from 'react-router-dom';
const StepperComponent = ({ steps,form_id }) => {


  return (
    <Breadcrumbs aria-label="breadcrumb" style={{cursor: 'pointer'}}>
      {steps.map((step, index) => (
        <Link
          key={index}
          to={`/form/${form_id}/step/${step.id}`}
        >
          {step.step_name}
        </Link>
      ))}
    </Breadcrumbs>
  );
};

export default StepperComponent;
