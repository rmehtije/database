import React from "react";
import { useNavigate } from "react-router";
import { fetchWorkers } from "../api/database";
import AdminContainer from "../containers/AdminCointainer";

const EmployeeTable = () => {
  const navigate = useNavigate();
  const [data, setData] = React.useState([]);

  const handleRowClick = (event) => {
    const row = event.currentTarget;
    const uuid = row.getAttribute("data-uuid");

    navigate(`/${uuid}`);
    console.log("Row clicked, UUID:", uuid);
  };

  React.useEffect(() => {
    fetchWorkers().then(setData);
  }, []);

  return (
    <AdminContainer>
      <table className="table table-sm table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Full Name</th>
            <th>Date of Birth</th>
            <th>Nationality</th>
            <th>Home Address</th>
            <th>Current Status</th>
            <th>Preferred Shift</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={8} className="text-center">
                No data available
              </td>
            </tr>
          ) : (
            data.map((row) => (
              <tr key={row.id} onClick={handleRowClick} data-uuid={row.uuid} role="button">
                <td>{row.id}</td>
                <td>{row.fullName}</td>
                <td>{row.data.personalInformation.dateOfBirth}</td>
                <td>{row.data.personalInformation.nationality}</td>
                <td>{row.data.personalInformation.homeAddress}</td>
                <td>{row.data.availability.currentStatus}</td>
                <td>{row.data.availability.preferredShift}</td>
                <td>{row.createdAt}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </AdminContainer>
  );
};

export default EmployeeTable;
