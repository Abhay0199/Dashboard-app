import { useEffect, useState } from "react";
import API from "../services/api";
import "./Customers.css";

function Customers() {
    const [customers, setCustomers] = useState([]);
    const [selected, setSelected] = useState(null);
    const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
    const [message, setMessage] = useState(null); // ✅ success/error messages

    useEffect(() => {
        fetchCustomers();
    }, []);

    const fetchCustomers = () => {
        if (!localStorage.getItem("token")) {
            setMessage({ type: "error", text: "Please login first to access customers." });
            return;
        }
        API.get("/customers")
            .then(res => setCustomers(res.data))
            .catch(err => setMessage({ type: "error", text: "Failed to fetch customers." }));
    };

    const createCustomer = () => {
        if (!localStorage.getItem("token")) {
            setMessage({ type: "error", text: "Please login first to add customers." });
            return;
        }
        if (!formData.name || !formData.email || !formData.phone) {
            setMessage({ type: "error", text: "All fields are mandatory!" });
            return;
        }
        const exists = customers.some(c => c.email === formData.email || c.phone === formData.phone);
        if (exists) {
            setMessage({ type: "error", text: "This account already exists!" });
            return;
        }

        API.post("/customers", formData)
            .then(() => {
                fetchCustomers();
                resetForm();
                setMessage({ type: "success", text: "Customer created successfully!" });
            })
            .catch(() => setMessage({ type: "error", text: "Failed to create customer." }));
    };

    const updateCustomer = (id) => {
        if (!localStorage.getItem("token")) {
            setMessage({ type: "error", text: "Please login first to update customers." });
            return;
        }
        if (!formData.name || !formData.email || !formData.phone) {
            setMessage({ type: "error", text: "All fields are mandatory!" });
            return;
        }

        API.put(`/customers/${id}`, formData)
            .then(() => {
                fetchCustomers();
                resetForm();
                setMessage({ type: "success", text: "Customer updated successfully!" });
            })
            .catch(() => setMessage({ type: "error", text: "Failed to update customer." }));
    };

    const deleteCustomer = (id) => {
        if (!localStorage.getItem("token")) {
            setMessage({ type: "error", text: "Please login first to delete customers." });
            return;
        }

        if (window.confirm("Are you sure you want to delete this customer?")) {
            API.delete(`/customers/${id}`)
                .then(() => {
                    fetchCustomers();
                    resetForm();
                    setMessage({ type: "success", text: "Customer deleted successfully!" });
                })
                .catch(() => setMessage({ type: "error", text: "Failed to delete customer." }));
        }
    };

    const resetForm = () => {
        setSelected(null);
        setFormData({ name: "", email: "", phone: "" });
    };

    const handleSelect = (customer) => {
        setSelected(customer);
        setFormData({
            name: customer.name,
            email: customer.email,
            phone: customer.phone
        });
    };

    return (
        <div className="customers-container">
            <div className="customers-list">
                <h2>Customers</h2>
                {message && (
                    <div className={`msg-box ${message.type}`}>
                        {message.text}
                    </div>
                )}
                {customers.length === 0 ? (
                    <p>No customers found.</p>
                ) : (
                    customers.map((c) => (
                        <div
                            key={c._id}
                            className={`customer-item ${selected?._id === c._id ? "active" : ""}`}
                            onClick={() => handleSelect(c)}
                        >
                            {c.name}
                        </div>
                    ))
                )}
                <button className="btn add-btn" onClick={() => setSelected("new")}>
                    ➕ Add Customer
                </button>
            </div>
            <div className="customers-detail">
                {selected && (
                    <>
                        {selected === "new" ? (
                            <div>
                                <h3>Add Customer</h3>
                                <input type="text" placeholder="Name" value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                                <input type="email" placeholder="Email" value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                                <input type="text" placeholder="Phone" value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
                                <button className="btn save-btn" onClick={createCustomer}>Save</button>
                                <button className="btn cancel-btn" onClick={resetForm}>Cancel</button>
                            </div>
                        ) : (
                            <div>
                                <h3>Edit Customer</h3>
                                <input type="text" placeholder="Name" value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                                <input type="email" placeholder="Email" value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                                <input type="text" placeholder="Phone" value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
                                <button className="btn update-btn" onClick={() => updateCustomer(selected._id)}>Update</button>
                                <button className="btn delete-btn" onClick={() => deleteCustomer(selected._id)}>Delete</button>
                                <button className="btn cancel-btn" onClick={resetForm}>Close</button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

export default Customers;