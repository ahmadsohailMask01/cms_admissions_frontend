import React from 'react'

const StudentNavbar = ({organization_id}) => {
    const handleSignoutClick = () => {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");
        sessionStorage.removeItem("permissions");
        window.location.href = `/student-login/${organization_id}`;
      };
  return (
    <div className='constainerfluid row mt-3'>
      
      <div className="col-md-6">
              <img
                src="/temp_logo.png"
                alt="Admission System"
                className="logo_img"
                style={{
                  width: "40%",
                  height: "100%",
                  marginLeft: "auto",
                  marginRight: "auto",
                }}
              />
            </div>
            <div className="col-md-4"></div>
            <div className="col-md-2">
              <button
                className="btn btn-danger"
                onClick={handleSignoutClick}
                style={{zIndex:"9999"}}
                >
                Signout
              </button>
            </div>
    </div>
  )
}

export default StudentNavbar
