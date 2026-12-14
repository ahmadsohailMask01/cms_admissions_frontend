import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PageLayout from "examples/LayoutContainers/PageLayout";
import CircularProgress from '@mui/material/CircularProgress';

const ApplyDegree = () => {
    const navigate = useNavigate();
    const params = useParams();
    const { degree_id, organization_id } = params;
  useEffect(() => {
    // Simulate a redirect after 2 seconds
    const timer = setTimeout(() => {
        //add degree_id in session storage
        sessionStorage.setItem("degree_id", degree_id);
        navigate('/student-login/' + organization_id);
    }, 2000);
    
    return () => clearTimeout(timer); // Cleanup the timer
  }, []);

  return (
    <PageLayout>
      <div style={styles.container}>
        <h4>Redirecting to Login Page ...</h4>
        <CircularProgress />
      </div>
    </PageLayout>
  )
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh', // Full viewport height
    textAlign: 'center'
  }
};

export default ApplyDegree;
