import React, { useEffect, useState } from "react";
import axios from "axios";
import medicinesList from "./medicineList";
import "./Medicines.css";

export default function Medicines() {
  const [medicines, setMedicines] = useState([]);
  const [name, setName] = useState("");
  const [stock, setStock] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  // ✅ Fetch medicines from backend
  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/medicines");
      setMedicines(res.data);
    } catch (err) {
      console.error("Error fetching medicines:", err);
    }
  };

  // ✅ Autocomplete logic
  const handleNameChange = (e) => {
    const value = e.target.value;
    setName(value);

    if (value.length >= 3) {
      const filtered = medicinesList.filter((med) =>
        med.toLowerCase().startsWith(value.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 5));
    } else {
      setSuggestions([]);
    }
  };

  const handleSuggestionClick = (med) => {
    setName(med);
    setSuggestions([]);
  };

  // ✅ Add medicine
  const addMedicine = async () => {
    if (!name || !stock) {
      alert("Please enter medicine name and stock!");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/medicines", {
        name,
        stock,
      });

      // 🔄 Instead of pushing manually, refresh from backend
      fetchMedicines();

      setName("");
      setStock("");
      setSuggestions([]);
    } catch (err) {
      console.error("Error adding medicine:", err);
      alert("Unable to add medicine!");
    }
  };

  // ✅ Delete medicine
  const deleteMedicine = async (id) => {
    if (!window.confirm("Are you sure you want to delete this medicine?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/medicines/${id}`);

      // 🔄 Refresh after delete
      fetchMedicines();
    } catch (err) {
      console.error("Error deleting medicine:", err);
      alert("Unable to delete medicine!");
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Medicine Form */}
      <div className="bg-white shadow rounded-xl p-4">
        <h2 className="text-lg font-semibold mb-4">Add Medicine</h2>
        <div className="flex gap-4 relative w-full">
          {/* Name input with autocomplete */}
          <div className="w-1/2 relative">
            <input
              type="text"
              placeholder="Medicine Name"
              value={name}
              onChange={handleNameChange}
              className="border p-2 rounded w-full"
            />
            {suggestions.length > 0 && (
              <ul className="absolute z-10 bg-white border rounded mt-1 shadow w-full">
                {suggestions.map((med, idx) => (
                  <li
                    key={idx}
                    className="px-3 py-2 cursor-pointer hover:bg-blue-100"
                    onClick={() => handleSuggestionClick(med)}
                  >
                    {med}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Stock input */}
          <input
            type="number"
            placeholder="Stock"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            className="border p-2 rounded w-1/2"
          />

          {/* Add button */}
          <button
            onClick={addMedicine}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Add
          </button>
        </div>
      </div>

      {/* Medicine List */}
      <div className="bg-white shadow rounded-xl p-4">
        <h2 className="text-lg font-semibold mb-4">Medicine List</h2>

        <div
          className="table-scroll-container"
          style={{
            maxHeight: "300px",
            overflowY: "auto",
            border: "1px solid #ddd",
            borderRadius: "0.5rem",
          }}
        >
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="border p-2">Name</th>
                <th className="border p-2">Stock</th>
                <th className="border p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {medicines.length === 0 ? (
                <tr>
                  <td colSpan="3" className="text-center p-2 text-gray-500">
                    No medicines added yet
                  </td>
                </tr>
              ) : (
                medicines.map((med) => (
                  <tr key={med._id} className="hover:bg-gray-50">
                    <td className="border p-2">{med.name}</td>
                    <td className="border p-2">{med.stock}</td>
                    <td className="border p-2 text-center">
                      <button
                        onClick={() => deleteMedicine(med._id)}
                        className="bg-red-500 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
