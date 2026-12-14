import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "App";
import { MaterialUIControllerProvider } from "context";
import 'semantic-ui-css/semantic.min.css';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";

// --- GLOBAL FETCH INTERCEPTOR FOR ACCESS CONTROL ---
const originalFetch = window.fetch;
window.fetch = async function () {
  let [resource, config, ...rest] = arguments;
  try {
    let urlString = "";
    if (typeof resource === 'string') {
      urlString = resource;
    } else if (resource instanceof Request) {
      urlString = resource.url;
    }

    // Only intercept GET API requests
    const isApiCall = urlString && urlString.includes('api/');

    if (isApiCall) {
      const accessString = sessionStorage.getItem("access_level");
      if (accessString) {
        try {
          const accessData = JSON.parse(accessString);
          if (accessData && typeof accessData === 'object') {
            const urlObj = new URL(urlString, urlString.startsWith('http') ? undefined : window.location.origin);
            let hasAppended = false;
            if (accessData.type && accessData.type !== "super_admin") {
              const campusIds = (accessData.campuses_info || []).map(c => c.id).join(",");
              urlObj.searchParams.append("campus_ids", campusIds);
              hasAppended = true;

              if (["faculty", "department", "program"].includes(accessData.type)) {
                const facultyIds = (accessData.faculties_info || []).map(f => f.id).join(",");
                urlObj.searchParams.append("faculty_ids", facultyIds);
              }

              if (["department", "program"].includes(accessData.type)) {
                const departmentIds = (accessData.departments_info || []).map(d => d.id).join(",");
                urlObj.searchParams.append("department_ids", departmentIds);
              }

              if (["program"].includes(accessData.type)) {
                const programIds = (accessData.programs_info || []).map(p => p.id).join(",");
                urlObj.searchParams.append("program_ids", programIds);
              }
            }

            if (hasAppended) {
              if (typeof resource === 'string') {
                resource = urlObj.toString();
              } else if (resource instanceof Request) {
                resource = new Request(urlObj.toString(), resource);
              }
            }
          }
        } catch (parseError) {
          console.error("Fetch interceptor: failed to parse access_level", parseError);
        }
      }
    }
  } catch (e) {
    console.error("Fetch interceptor access control error:", e);
  }
  return originalFetch.apply(this, [resource, config, ...rest]);
};
// ---------------------------------------------------

const container = document.getElementById("app");
const root = createRoot(container);

root.render(
  <BrowserRouter basename="/admissions">
    <MaterialUIControllerProvider>
      <App />
    </MaterialUIControllerProvider>
  </BrowserRouter>
);
