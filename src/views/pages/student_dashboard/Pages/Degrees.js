import React,{useEffect,useState} from "react";
import { Container, Menu, Icon, Card, Grid } from "semantic-ui-react";
import { Button } from "@mui/material";
import PageLayout from "examples/LayoutContainers/PageLayout";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import CircularProgress from '@mui/material/CircularProgress';
import App from "App";

const Degrees = () => {
  const navigate = useNavigate();
  const user = JSON.parse(sessionStorage.getItem("user"));
  const token = sessionStorage.getItem("token");
  const BASE_URL = process.env.REACT_APP_BASE_URL;
  const { organization_id } = useParams();
  const [degrees, setDegrees] = useState([]);
  const [campuses, setCampuses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [campus, setCampus] = useState("");
  

  const getDegrees = async () => {
    const requestOptions = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    await fetch(`${BASE_URL}/api/degree/get_degrees`, requestOptions)
      .then((response) => response.json())
      .then((data) => {
        setDegrees(data.degrees);
      })
      .catch((error) => console.log(error));
  };
  const getCampuses = async () => {
    const requestOptions = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
    };
    await fetch(`${BASE_URL}/api/campus/get_campuses`, requestOptions)
      .then((response) => response.json())
      .then((data) => {
        setCampus(data.campuses[0].id);
        setCampuses(data.campuses);
      })
      .catch((error) => console.log(error));
  };
  const handleSearchChange = (event) => {
    const query = event.target.value;
    const filteredDegrees = degrees.filter((degree) =>
      degree.name.toLowerCase().includes(query.toLowerCase())
    );
    setDegrees(filteredDegrees);
    if (query === "") {
      getDegrees();
    }
  };
  const handleApply = async (degree_id) => {
    setIsLoading(true);
    let data = {
      degree_id: degree_id,
      campus_id: campus,
    }
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(data),
    };
    await fetch(`${BASE_URL}/api/application/create_application_v2`, requestOptions)
      .then((response) => response.json())
      .then((data) => {
        if (data.campaign_id) {
          navigate(`/student-dashboard-view-application/${organization_id}?a=${data.application_id}`);
        }
        else {
          toast.error(data.error);
        }
        setIsLoading(false);
      })
      .catch((error) => console.log(error));
  };
  useEffect(() => {
    getDegrees();
    getCampuses();
  }, []);


  return (
    <PageLayout>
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
      <div className="container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1em",
          }}
        >
          <h2 style={{ fontFamily: "Helvetica, Arial, sans-serif" }}>
            👋 Hi, {user.name}!
          </h2>
          <input
            type="text"
            placeholder="Search degrees..."
            className="form-control"
            onChange={handleSearchChange}
            style={{ width: "30%" }}
          />
        </div>
        <h5
            style={{
              fontFamily: "Helvetica, Arial, sans-serif",
              marginBottom: "1em",
            }}
          >
            All Programs are open to applicants
          </h5>
          <div style={{ borderBottom: "1px solid #ccc", marginBottom: "1em" }}></div>
        <div className="card" style={{ width: "100%" }}>
  <div className="card-body">
    <div className="row mb-5">
      <div className="col-md-10">
      </div>
      <div className="col-md-2">
        <select
          className="ui dropdown"
          style={{ width: "100%" }}
          onChange={(e) => setCampus(e.target.value)}
        >
            {campuses.map((campus) => (
                <option value={campus.id} key={campus.id}>{campus.name}</option>
            ))}
        </select>
     </div>
    </div>
    {degrees.map((degree, index) => (
        <>
      <div key={degree.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center"}}>
        <h4 style={{ fontFamily: "Helvetica, Arial, sans-serif" }}>
          {index + 1}. {degree.name}
        </h4>
        <button 
          style={{ 
            backgroundColor: "#3a93ee", 
            color: "white", 
            border: "none", 
            borderRadius: "4px",
            width: "100px",
            // height: "30px",
            padding: "5px",
            cursor: "pointer",
            fontSize: "14px",
          }}
          onClick={() => handleApply(degree.id)} // Handle apply button click
        >
          {isLoading ? <CircularProgress color="inherit" size={20} /> : <>Apply <Icon name="arrow right" /></>}
          
        </button>
      </div>
       <div style={{ borderBottom: "1px solid #ccc", marginBottom: "1em", marginTop: "0.5em"}}></div>
       </>
    ))}
  </div>
</div>

      </div>
    </PageLayout>
  );
};

export default Degrees;
