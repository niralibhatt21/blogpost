import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import "./EditProfileModel.css";

const EditProfileModel = ({ onClose, userId }) => {
  const [formData, setFormData] = useState({
    name: "",
    mobileNumber: "",
    role: "",
    otp: "",
  });

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const API_URL = `https://696b1d8d624d7ddccaa04909.mockapi.io/users/${userId}`;

  useEffect(() => {
    if (userId) {
      fetchUserById();
    }
  }, [userId]);

  const fetchUserById = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      const data = await response.json();
      setFormData({
        name: data?.name || "",
        mobileNumber: data?.mobileNumber || "",
        role: data?.role || "",
        otp: data?.otp || "",
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const payload = {
        name: formData.name,
        mobileNumber: formData.mobileNumber,
        role: formData.role
      };

      const response = await fetch(API_URL, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        toast.error("Update failed");
        return;
      }

      const updatedUser = await response.json();
      
      toast.success("User Updated Successfully"); 

      setTimeout(() => {
        localStorage.setItem("loginData", JSON.stringify(updatedUser));
      }, 100);
onClose();
    } catch (error) {
      console.error(error);
      toast.error("An error occurred");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="edit-modal-overlay" onClick={onClose}>
      <div className="edit-modal" onClick={(e) => e.stopPropagation()}>
        <h3>Edit Profile</h3>

        {loading ? (
          <p style={{ textAlign: "center" }}>Loading...</p>
        ) : (
          <>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
            />

            <input
              type="text"
              name="mobileNumber"
              placeholder="Mobile Number"
              value={formData.mobileNumber}
              onChange={handleChange}
            />

            <select name="role" value={formData.role} onChange={handleChange}>
              <option value="">Select a Role</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </select>

            <input
              type="text"
              name="otp"
              placeholder="Enter OTP"
              value={formData.otp}
              onChange={handleChange}
            />

            <div className="modal-actions">
              <button className="cancel-btn" type="button" onClick={onClose}>
                Cancel
              </button>
              <button
                className="save-btn"
                type="button"
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default EditProfileModel;