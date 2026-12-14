import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageLayout from "examples/LayoutContainers/PageLayout";
import CircularProgress from "@mui/material/CircularProgress";
import useQuery from "hooks/useQuery";

const BASE_URL = process.env.REACT_APP_BASE_URL;
const XOR_KEY = "secret123"; // must match encryption key used in Python

const DirectLogin = () => {
  const query = useQuery();
  const navigate = useNavigate();

  const decodeToken = (token, key) => {
    try {
      const decoded = atob(token);
      let result = "";
      for (let i = 0; i < decoded.length; i++) {
        result += String.fromCharCode(
          decoded.charCodeAt(i) ^ key.charCodeAt(i % key.length)
        );
      }
      return JSON.parse(result);
    } catch (err) {
      console.error("Token decode failed:", err);
      return null;
    }
  };

  const login = async () => {
    const token = query.get("token");

    if (!token) {
      console.error("No token in URL");
      navigate("/");
      return;
    }

    const data = decodeToken(token, XOR_KEY);
    if (!data || !data.email || !data.password) {
      console.error("Invalid token data");
      navigate("/");
      return;
    }

    const { email, password } = data;
    console.log("Decoded:", email, password);

    try {
      const response = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const resData = await response.json();

      if (resData.token && resData.user) {
        sessionStorage.setItem("token", resData.token);
        sessionStorage.setItem("user", JSON.stringify(resData.user));
        window.location.href = "/admissions/student-dashboard";
      } else {
        console.error("Login failed:", resData);
        navigate("/");
      }
    } catch (err) {
      console.error("API error:", err);
      navigate("/");
    }
  };

  useEffect(() => {
    login();
  }, []);

  return (
    <PageLayout>
      <div style={styles.container}>
        <h4>You are logging into the system ...</h4>
        <CircularProgress />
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
    height: "100vh",
    textAlign: "center",
  },
};

export default DirectLogin;
