export const getAccessQueryParams = () => {
    const accessString = sessionStorage.getItem("access_level");
    if (!accessString) return "";

    try {
        const accessData = JSON.parse(accessString);
        const params = new URLSearchParams();

        if (accessData.type === "program" && accessData.programs_info) {
            const ids = accessData.programs_info.map(p => p.id).join(",");
            params.append("program_ids", ids);
        } 
        else if (accessData.type === "department" && accessData.departments_info) {
            const ids = accessData.departments_info.map(d => d.id).join(",");
            params.append("department_ids", ids);
        } 
        else if (accessData.type === "faculty" && accessData.faculties_info) {
            const ids = accessData.faculties_info.map(f => f.id).join(",");
            params.append("faculty_ids", ids);
        } 
        else if (accessData.type === "campus" && accessData.campuses_info) {
            const ids = accessData.campuses_info.map(c => c.id).join(",");
            params.append("campus_ids", ids);
        }

        return params.toString();
    } catch (e) {
        console.error("Error parsing access level", e);
        return "";
    }
};
