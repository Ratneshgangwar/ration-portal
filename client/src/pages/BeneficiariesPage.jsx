import React, { useState } from "react";

const BeneficiariesPage = ({ user }) => {
  const [beneficiaries, setBeneficiaries] = useState([
    {
      id: "B1001",
      name: "Aarav Sharma",
      age: 45,
      relation: "Self",
      quota: 35,
      status: "Active",
    },
    {
      id: "B1002",
      name: "Priya Sharma",
      age: 40,
      relation: "Spouse",
      quota: 35,
      status: "Active",
    },
    {
      id: "B1003",
      name: "Rohan Sharma",
      age: 18,
      relation: "Son",
      quota: 35,
      status: "Active",
    },
    {
      id: "B1004",
      name: "Sneha Sharma",
      age: 15,
      relation: "Daughter",
      quota: 35,
      status: "Active",
    },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newBeneficiary, setNewBeneficiary] = useState({
    name: "",
    age: "",
    relation: "",
  });

  const addBeneficiary = () => {
    if (newBeneficiary.name && newBeneficiary.age && newBeneficiary.relation) {
      const newId = `B${Math.floor(Math.random() * 9000 + 1000)}`;
      setBeneficiaries([
        ...beneficiaries,
        {
          id: newId,
          name: newBeneficiary.name,
          age: parseInt(newBeneficiary.age),
          relation: newBeneficiary.relation,
          quota: 35,
          status: "Active",
        },
      ]);
      setNewBeneficiary({ name: "", age: "", relation: "" });
      setShowAddForm(false);
      alert("Beneficiary added successfully!");
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <div className="page-container">
      <div className="beneficiaries-section">
        <div className="section-header">
          <h2>
            <i className="fas fa-users"></i> Family Members List
          </h2>
          <button
            className="btn-primary"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            <i className="fas fa-plus"></i> Add Member
          </button>
        </div>

        {showAddForm && (
          <div className="add-form">
            <h3>Add New Family Member</h3>
            <div className="form-grid">
              <input
                type="text"
                placeholder="Full Name"
                value={newBeneficiary.name}
                onChange={(e) =>
                  setNewBeneficiary({ ...newBeneficiary, name: e.target.value })
                }
              />
              <input
                type="number"
                placeholder="Age"
                value={newBeneficiary.age}
                onChange={(e) =>
                  setNewBeneficiary({ ...newBeneficiary, age: e.target.value })
                }
              />
              <select
                value={newBeneficiary.relation}
                onChange={(e) =>
                  setNewBeneficiary({
                    ...newBeneficiary,
                    relation: e.target.value,
                  })
                }
              >
                <option value="">Select Relation</option>
                <option value="Self">Self</option>
                <option value="Spouse">Spouse</option>
                <option value="Son">Son</option>
                <option value="Daughter">Daughter</option>
                <option value="Father">Father</option>
                <option value="Mother">Mother</option>
              </select>
              <button className="btn-primary" onClick={addBeneficiary}>
                Save
              </button>
            </div>
          </div>
        )}

        <div className="beneficiaries-table-container">
          <table className="beneficiaries-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Relationship</th>
                <th>Quota (kg)</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {beneficiaries.map((ben) => (
                <tr key={ben.id}>
                  <td>{ben.id}</td>
                  <td>
                    <i className="fas fa-user-circle"></i> {ben.name}
                  </td>
                  <td>{ben.age}</td>
                  <td>{ben.relation}</td>
                  <td>{ben.quota}</td>
                  <td>
                    <span className="status-badge active">{ben.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BeneficiariesPage;
