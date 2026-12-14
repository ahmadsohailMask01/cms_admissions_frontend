import React,{useEffect,useState} from "react";
import { Container, Menu, Icon, Card, Grid } from "semantic-ui-react";
import { Button } from "@mui/material";
import PageLayout from "examples/LayoutContainers/PageLayout";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import useQuery from "hooks/useQuery";
import * as Icons from "react-bootstrap-icons";
import ViewApplication from "views/pages/view_application/ViewApplication";

const ViewApplicationSteps = () => {
  let query = useQuery();
  const navigate = useNavigate();
  const user = JSON.parse(sessionStorage.getItem("user"));
  const { organization_id } = useParams();
  const [steps, setSteps] = useState([]);
  const [loading, setLoading] = useState(true);
  const application_id = query.get("a");
  const is_verified = query.get("v");
  const token = sessionStorage.getItem("token");
  const BASE_URL = process.env.REACT_APP_BASE_URL;
  const getSteps = async () => {
    console.log('here');
    const requestOptions = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };

    try {
      const response = await fetch(`${BASE_URL}/api/form/get-steps-by-application/${application_id}`, requestOptions);
      const data = await response.json();
      setSteps(data.steps);
    } catch (error) {
      console.error("Error fetching applications:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if(is_verified == 2)
    {
      navigate(`/student-application-resubmit-form/${organization_id}?a=${application_id}`);
    }
    getSteps();
  }, []);
 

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

        {/* Content */}
        <Container style={{ marginTop: "2em" }}>
        <Icons.ArrowLeft style={{ cursor: "pointer", color: "#3a93ee", fontSize: "1.5em", marginBottom: "1em" }} onClick={() => navigate(`/student-dashboard-applications/${organization_id}`)}/>
          <h2
            style={{
              fontFamily: "Helvetica, Arial, sans-serif",
              marginBottom: "1em",
            }}
          >
            👋 Hi, {user.first_name + " " + user.last_name}!
          </h2>
          <h5
            style={{
              fontFamily: "Helvetica, Arial, sans-serif",
              marginBottom: "1em",
            }}
          >
            Here all the steps you need to complete.
          </h5>
          <h6
            style={{
              fontFamily: "Helvetica, Arial, sans-serif",
              marginBottom: "1em",
              color: "red",
            }}
          >
            Note: You Have to Submit All the Steps
          </h6>
          <div
            style={{ borderBottom: "1px solid #ccc", marginBottom: "1em" }}
          ></div>
          {/* Cards */}
          <Grid stackable columns={4}>
            {steps.map((step) => (
            <Grid.Column key = {step.id}>
              <Card
                style={{
                  backgroundColor: "white",
                  color: "#3a93ee",
                  borderRadius: "10px",
                  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                  fontFamily: "Helvetica, Arial, sans-serif",
                }}
              >
                <Card.Content textAlign="center">
                <Icon name={step.is_submitted ? "clipboard check" : "file alternate"} size="huge" style={{ color: step.is_submitted ? "#00b400" : "#3a93ee" }} />
                  <Card.Header style={{ marginTop: "1em", fontSize: "1.2em" }}>
                    {step.step_name}
                  </Card.Header>
                  <button
                    style={{
                      backgroundColor: "#3a93ee",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      width: "100%", padding:"5px",
                      marginTop: "0.5em",
                      cursor: "pointer",
                      fontSize: "14px",
                    }}
                    onClick={() => {navigate(`/student-application-form/${organization_id}?a=${application_id}&s=${step.id}`)}} 
                  >
                    Go to Form <Icon name="arrow right" />
                  </button>
                </Card.Content>
              </Card>
            </Grid.Column>
            ))}
          </Grid>
        </Container>
      </div>
    </PageLayout>
  );
};

export default ViewApplicationSteps;
