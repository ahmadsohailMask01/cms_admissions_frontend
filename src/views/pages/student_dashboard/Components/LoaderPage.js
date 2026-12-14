import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import PageLayout from "examples/LayoutContainers/PageLayout";
import CircularProgress from "@mui/material/CircularProgress";
import useQuery from "hooks/useQuery"
const BASE_URL = process.env.REACT_APP_BASE_URL;;

const LoaderPage = () => {
    const token = sessionStorage.getItem("token");
    let query = useQuery();
    const application_id = query.get("a");
    const navigate = useNavigate();
    const checkIsTest = async () => {
        if (application_id) {
        const requestOptions = {
            method: "GET",
            headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            },
        };
        await fetch(`${BASE_URL}/submit_application/check_is_test/${application_id}`, requestOptions)
            .then((response) => response.json())
            .then((data) => {
            if (data.is_required) {
              // console.log('data',data.is_required)
                navigate(`/test-slip?a=${application_id}`);
            } else {
                navigate("/student-dashboard");
            }
            })
            .catch((error) => console.log(error));
        }
    };
  useEffect(() => {
    setTimeout(() => {
      checkIsTest();
    }, 3000);
  }, []);
  return (
    <PageLayout>
      <div style={styles.container}>
        <h4>Please wait...</h4>
        <CircularProgress color="primary" />
      </div>
    </PageLayout>
  );
};

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh", // Full viewport height
    textAlign: "center",
  },
};

export default LoaderPage;
