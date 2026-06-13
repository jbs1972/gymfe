import React, { useEffect, useState, useCallback } from "react";
import ReactDOM from "react-dom";
import axios from "axios";
import { FaEye, FaEdit, FaTrash, FaPlus } from "react-icons/fa";

const API_BASE = "http://localhost:3001/api/member_profiles";

const initialForm = {
  memberName: "",
  dob: "",
  contactNumber: "",
  memberEmail: "",
  memberAddr: "",
  memberGender: "Male",
  memberBloodGroup: "A+",
};

const Modal = ({ title, children, onClose }) =>
  ReactDOM.createPortal(
    <div
      className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="bg-white rounded-lg shadow-xl w-full max-w-2xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center border-b px-5 py-3">
          <h2 className="text-lg font-semibold">{title}</h2>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-500 text-xl"
          >
            ×
          </button>
        </div>

        <div className="p-5">{children}</div>
      </div>
    </div>,
    document.body,
  );

const FormFields = React.memo(({ formData, onInputChange }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <input
      type="text"
      name="memberName"
      placeholder="Member Name"
      value={formData.memberName}
      onChange={onInputChange}
      className="border rounded-lg px-3 py-2"
      autoComplete="off"
      required
    />

    <input
      type="date"
      name="dob"
      value={formData.dob}
      onChange={onInputChange}
      min="1900-01-01"
      max={new Date().toISOString().split("T")[0]}
      className="border rounded-lg px-3 py-2"
      required
    />

    <input
      type="tel"
      name="contactNumber"
      placeholder="Contact Number"
      value={formData.contactNumber}
      onChange={onInputChange}
      pattern="[0-9]*"
      maxLength={15}
      autoComplete="off"
      className="border rounded-lg px-3 py-2"
      required
    />

    <input
      type="email"
      name="memberEmail"
      placeholder="Email"
      value={formData.memberEmail}
      onChange={onInputChange}
      autoComplete="off"
      className="border rounded-lg px-3 py-2"
      required
    />

    <select
      name="memberGender"
      value={formData.memberGender}
      onChange={onInputChange}
      className="border rounded-lg px-3 py-2"
    >
      <option>Male</option>
      <option>Female</option>
      <option>Other</option>
    </select>

    <select
      name="memberBloodGroup"
      value={formData.memberBloodGroup}
      onChange={onInputChange}
      className="border rounded-lg px-3 py-2"
    >
      <option value="A+">A+</option>
      <option value="A-">A-</option>
      <option value="B+">B+</option>
      <option value="B-">B-</option>
      <option value="AB+">AB+</option>
      <option value="AB-">AB-</option>
      <option value="O+">O+</option>
      <option value="O-">O-</option>
    </select>

    <textarea
      rows={3}
      name="memberAddr"
      placeholder="Address"
      value={formData.memberAddr}
      onChange={onInputChange}
      className="border rounded-lg px-3 py-2 md:col-span-2"
      autoComplete="off"
      required
    />
  </div>
));

FormFields.displayName = "FormFields";

const MemberProfile = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [selectedMember, setSelectedMember] = useState(null);
  const [formData, setFormData] = useState(initialForm);

  const fetchMembers = async () => {
    try {
      setLoading(true);

      const response = await axios.get(API_BASE);

      setMembers(response?.data?.data || []);
    } catch (error) {
      console.error("Fetch Error:", error);
      alert("Failed to fetch members");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;

    // Only allow digits for contact number fields
    if (name === "contactNumber") {
      if (value !== "" && !/^\d*$/.test(value)) {
        return;
      }
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  const resetForm = () => {
    setFormData(initialForm);
  };

  const createMember = async () => {
    try {
      await axios.post(API_BASE, formData);

      setShowAddModal(false);
      resetForm();
      fetchMembers();
      alert("Member created successfully");
    } catch (error) {
      console.error("Create Error:", error);
      alert(error.response?.data?.message || "Unable to create member");
    }
  };

  const updateMember = async () => {
    try {
      await axios.put(`${API_BASE}/${selectedMember._id}`, formData);

      setShowEditModal(false);
      resetForm();
      fetchMembers();
      alert("Member updated successfully");
    } catch (error) {
      console.error("Update Error:", error);
      alert(error.response?.data?.message || "Unable to update member");
    }
  };

  const deleteMember = async () => {
    try {
      await axios.delete(`${API_BASE}/${selectedMember._id}`);

      setShowDeleteModal(false);
      setShowViewModal(false);

      fetchMembers();
      alert("Member deleted successfully");
    } catch (error) {
      console.error("Delete Error:", error);
      alert(error.response?.data?.message || "Unable to delete member");
    }
  };

  const openEditModal = (member) => {
    setSelectedMember(member);

    setFormData({
      memberName: member.memberName || "",
      dob: member.dob?.split("T")[0] || "",
      contactNumber: member.contactNumber || "",
      memberEmail: member.memberEmail || "",
      memberAddr: member.memberAddr || "",
      memberGender: member.memberGender || "Male",
      memberBloodGroup: member.memberBloodGroup || "A+",
    });

    setShowEditModal(true);
  };

  return (
    <div className="p-6">
      <div className="bg-white shadow-md rounded-lg">
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h1 className="text-xl font-semibold text-gray-800">
            Member Management
          </h1>

          <button
            onClick={() => {
              resetForm();
              setShowAddModal(true);
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <FaPlus />
            Add Member
          </button>
        </div>

        <div className="max-h-[550px] overflow-y-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-gray-100 z-10">
              <tr>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Contact</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Blood Group</th>
                <th className="p-3 text-left">Gender</th>
                <th className="p-3 text-center">View</th>
                <th className="p-3 text-center">Edit</th>
                <th className="p-3 text-center">Delete</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" className="text-center py-10">
                    Loading...
                  </td>
                </tr>
              ) : members.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-10">
                    No Members Found
                  </td>
                </tr>
              ) : (
                members.map((member) => (
                  <tr key={member._id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{member.memberName}</td>

                    <td className="p-3">{member.contactNumber}</td>

                    <td className="p-3">{member.memberEmail}</td>

                    <td className="p-3">{member.memberBloodGroup}</td>

                    <td className="p-3">{member.memberGender}</td>

                    <td className="p-3 text-center">
                      <button
                        onClick={() => {
                          setSelectedMember(member);
                          setShowViewModal(true);
                        }}
                        className="text-blue-600"
                      >
                        <FaEye />
                      </button>
                    </td>

                    <td className="p-3 text-center">
                      <button
                        onClick={() => openEditModal(member)}
                        className="text-green-600"
                      >
                        <FaEdit />
                      </button>
                    </td>

                    <td className="p-3 text-center">
                      <button
                        onClick={() => {
                          setSelectedMember(member);
                          setShowDeleteModal(true);
                        }}
                        className="text-red-600"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showAddModal && (
        <Modal title="Add Member" onClose={() => setShowAddModal(false)}>
          <FormFields formData={formData} onInputChange={handleInputChange} />

          <div className="flex justify-end mt-5">
            <button
              onClick={createMember}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg"
            >
              Save Member
            </button>
          </div>
        </Modal>
      )}

      {showEditModal && (
        <Modal title="Edit Member" onClose={() => setShowEditModal(false)}>
          <FormFields formData={formData} onInputChange={handleInputChange} />

          <div className="flex justify-end mt-5">
            <button
              onClick={updateMember}
              className="bg-green-600 text-white px-5 py-2 rounded-lg"
            >
              Update Member
            </button>
          </div>
        </Modal>
      )}

      {showViewModal && selectedMember && (
        <Modal title="Member Details" onClose={() => setShowViewModal(false)}>
          <div className="space-y-3 text-sm">
            <p>
              <strong>ID:</strong> {selectedMember._id}
            </p>
            <p>
              <strong>Name:</strong> {selectedMember.memberName}
            </p>
            <p>
              <strong>DOB:</strong> {selectedMember.dob?.split("T")[0]}
            </p>
            <p>
              <strong>Contact:</strong> {selectedMember.contactNumber}
            </p>
            <p>
              <strong>Email:</strong> {selectedMember.memberEmail}
            </p>
            <p>
              <strong>Address:</strong> {selectedMember.memberAddr}
            </p>
            <p>
              <strong>Gender:</strong> {selectedMember.memberGender}
            </p>
            <p>
              <strong>Blood Group:</strong> {selectedMember.memberBloodGroup}
            </p>
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={() => {
                setShowViewModal(false);
                openEditModal(selectedMember);
              }}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Update
            </button>

            <button
              onClick={() => {
                setShowViewModal(false);
                setShowDeleteModal(true);
              }}
              className="bg-red-600 text-white px-4 py-2 rounded"
            >
              Delete
            </button>
          </div>
        </Modal>
      )}

      {showDeleteModal && (
        <Modal title="Delete Member" onClose={() => setShowDeleteModal(false)}>
          <p className="text-gray-700">
            Are you sure you want to delete this member?
          </p>

          <div className="flex justify-end gap-3 mt-5">
            <button
              onClick={() => setShowDeleteModal(false)}
              className="border px-4 py-2 rounded"
            >
              Cancel
            </button>

            <button
              onClick={deleteMember}
              className="bg-red-600 text-white px-4 py-2 rounded"
            >
              Delete
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default MemberProfile;
