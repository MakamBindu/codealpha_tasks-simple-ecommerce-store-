import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ShippingPage.css";

function ShippingPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};

    // Full Name
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.length < 3) {
      newErrors.fullName = "Minimum 3 characters required";
    }

    // Phone (10 digits)
    if (!formData.phone) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Enter valid 10 digit Indian number";
    }

    // Address
    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    } else if (formData.address.length < 10) {
      newErrors.address = "Address too short";
    }

    // City
    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    // Pincode (6 digits)
    if (!formData.pincode) {
      newErrors.pincode = "Pincode is required";
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = "Enter valid 6 digit pincode";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      localStorage.setItem("shippingInfo", JSON.stringify(formData));
      navigate("/payment");
    }
  };

  return (
    <div className="shipping-container">

      {/* LEFT SIDE FORM */}
      <form className="shipping-form" onSubmit={handleSubmit}>
        <h2>Shipping Details</h2>

        <div className="input-group">
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
          />
          {errors.fullName && <p className="error">{errors.fullName}</p>}
        </div>

        <div className="input-group">
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />
          {errors.phone && <p className="error">{errors.phone}</p>}
        </div>

        <div className="input-group">
          <textarea
            name="address"
            placeholder="Full Address"
            value={formData.address}
            onChange={handleChange}
          />
          {errors.address && <p className="error">{errors.address}</p>}
        </div>

        <div className="input-group">
          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
          />
          {errors.city && <p className="error">{errors.city}</p>}
        </div>

        <div className="input-group">
          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={formData.pincode}
            onChange={handleChange}
          />
          {errors.pincode && <p className="error">{errors.pincode}</p>}
        </div>

        <button type="submit">Continue to Payment →</button>
      </form>

      {/* RIGHT SIDE SUMMARY */}
      <div className="summary-box">
        <h3>Order Summary</h3>
        <div className="summary-item">🔒 256-bit SSL Encrypted</div>
        <div className="summary-item">🚚 Fast Delivery</div>
        <div className="summary-item">💳 Secure Payment</div>
      </div>

    </div>
  );
}

export default ShippingPage;