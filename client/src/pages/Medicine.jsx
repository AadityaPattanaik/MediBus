import { useState } from "react";
import axios from "axios";
import "../styles/Medicine.css";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Medicine() {
  const [role, setRole] = useState("patient");

  // ---------------- PATIENT ----------------

  const [medicine, setMedicine] = useState("");
  const [loading, setLoading] = useState(false);
  const [pharmacies, setPharmacies] = useState([]);

  // ---------------- VENDOR ----------------

  const [inventory, setInventory] = useState([
    {
      id: 1,
      name: "Paracetamol 500mg",
      stock: 120,
      price: 25,
    },
    {
      id: 2,
      name: "ORS Powder",
      stock: 45,
      price: 18,
    },
    {
      id: 3,
      name: "Insulin",
      stock: 4,
      price: 480,
    },
  ]);

  const [newMedicine, setNewMedicine] = useState("");
  const [newStock, setNewStock] = useState("");
  const [newPrice, setNewPrice] = useState("");

  const searchMedicine = () => {
    if (!medicine.trim()) {
      alert("Please enter a medicine name.");
      return;
    }

    if (!navigator.geolocation) {
      alert("Geolocation is not supported.");
      return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {
      try {
        setLoading(true);

        const response = await axios.get(
          "http://localhost:5000/api/medicine",
          {
            params: {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
              medicine,
            },
          }
        );

        setPharmacies(response.data.data || []);
      } catch (err) {
        console.error(err);
        alert("Unable to fetch nearby pharmacies.");
      } finally {
        setLoading(false);
      }
    });
  };

  const addMedicine = () => {
    if (
      newMedicine.trim() === "" ||
      newStock === "" ||
      newPrice === ""
    ) {
      alert("Please fill all fields.");
      return;
    }

    setInventory([
      ...inventory,
      {
        id: Date.now(),
        name: newMedicine,
        stock: Number(newStock),
        price: Number(newPrice),
      },
    ]);

    setNewMedicine("");
    setNewStock("");
    setNewPrice("");
  };

  const deleteMedicine = (id) => {
    setInventory(inventory.filter((item) => item.id !== id));
  };

  const updateStock = (id, value) => {
    setInventory(
      inventory.map((item) =>
        item.id === id
          ? {
            ...item,
            stock: Math.max(0, Number(value)),
          }
          : item
      )
    );
  };

  return (
    <>
      <Navbar />

      <section className="medicine-page">

        <div className="medicine-header">
          <h1>Medicine Portal</h1>

          <p>
            Search medicines, locate nearby pharmacies, and manage
            inventory.
          </p>
        </div>

        <div className="role-selector">

          <button
            className={role === "patient" ? "active-role" : ""}
            onClick={() => setRole("patient")}
          >
            👤 Patient
          </button>

          <button
            className={role === "vendor" ? "active-role" : ""}
            onClick={() => setRole("vendor")}
          >
            🏪 Vendor
          </button>

        </div>

        {role === "patient" && (
          <>

            <div className="medicine-search">

              <input
                type="text"
                placeholder="Search medicine..."
                value={medicine}
                onChange={(e) => setMedicine(e.target.value)}
              />

              <button onClick={searchMedicine}>
                Search
              </button>

            </div>

            {loading && (
              <h2
                style={{
                  textAlign: "center",
                  marginTop: "30px",
                }}
              >
                Searching nearby pharmacies...
              </h2>
            )}

            <div className="medicine-list">

              {pharmacies.map((pharmacy) => (

                <div
                  className="medicine-card"
                  key={pharmacy.placeId}
                >

                  <h3>💊 {pharmacy.name}</h3>

                  <p>{pharmacy.address}</p>

                  <p>⭐ {pharmacy.rating}</p>

                  <p
                    style={{
                      color: "#1976d2",
                      fontWeight: "600",
                    }}
                  >
                    Medicine searched:
                    <br />
                    {pharmacy.searchedMedicine}
                  </p>

                  <p
                    style={{
                      fontWeight: "700",
                      marginTop: "10px",
                    }}
                  >
                    {pharmacy.availability}
                  </p>

                  <p>
                    💰 Estimated Price: {pharmacy.estimatedPrice}
                  </p>

                  <p>
                    🚚 {pharmacy.delivery}
                  </p>

                  <a
                    href={pharmacy.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <button>
                      Open in Maps
                    </button>
                  </a>

                </div>

              ))}

            </div>

          </>
        )}

        {role === "vendor" && (

          <div className="vendor-dashboard">

            <h2>🏪 Vendor Inventory Dashboard</h2>

            <div className="vendor-form">

              <input
                type="text"
                placeholder="Medicine Name"
                value={newMedicine}
                onChange={(e) =>
                  setNewMedicine(e.target.value)
                }
              />

              <input
                type="number"
                placeholder="Stock"
                value={newStock}
                onChange={(e) =>
                  setNewStock(e.target.value)
                }
              />

              <input
                type="number"
                placeholder="Price (₹)"
                value={newPrice}
                onChange={(e) =>
                  setNewPrice(e.target.value)
                }
              />

              <button onClick={addMedicine}>
                Add Medicine
              </button>

            </div>
            <div className="vendor-table">

              <table>

                <thead>

                  <tr>
                    <th>Medicine</th>
                    <th>Stock</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Update Stock</th>
                    <th>Action</th>
                  </tr>

                </thead>

                <tbody>

                  {inventory.map((item) => (

                    <tr key={item.id}>

                      <td>{item.name}</td>

                      <td>{item.stock}</td>

                      <td>₹{item.price}</td>

                      <td>

                        {item.stock > 20 ? (
                          <span style={{ color: "green", fontWeight: "bold" }}>
                            🟢 In Stock
                          </span>
                        ) : item.stock > 0 ? (
                          <span style={{ color: "#d98c00", fontWeight: "bold" }}>
                            🟡 Low Stock
                          </span>
                        ) : (
                          <span style={{ color: "red", fontWeight: "bold" }}>
                            🔴 Out of Stock
                          </span>
                        )}

                      </td>

                      <td>

                        <input
                          type="number"
                          value={item.stock}
                          min="0"
                          onChange={(e) =>
                            updateStock(item.id, e.target.value)
                          }
                          style={{
                            width: "80px",
                            padding: "8px",
                            textAlign: "center",
                          }}
                        />

                      </td>

                      <td>

                        <button
                          className="delete-btn"
                          onClick={() => deleteMedicine(item.id)}
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

        )}

      </section>

      <Footer />

    </>
  );
}

export default Medicine;