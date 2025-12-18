import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import "./App.css";

function App() {
  const [drivers, setDrivers] = useState([]);
  const [earnings, setEarnings] = useState([]);
  const [settlements, setSettlements] = useState([]);
  const [selectedDriver, setSelectedDriver] = useState("");
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchAll();
  }, []);

  async function fetchAll() {
    const { data: d } = await supabase.from("drivers").select("*");
    const { data: e } = await supabase.from("earnings").select("*");
    const { data: s } = await supabase
      .from("settlements")
      .select("*")
      .order("created_at", { ascending: false });

    setDrivers(d || []);
    setEarnings(e || []);
    setSettlements(s || []);
  }

  function showToast(message, type = "success") {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }

  const totalBattaPending = earnings
    .filter(e => !e.batta_settled)
    .reduce((s, e) => s + e.batta, 0);

  const totalSalaryPending = earnings
    .filter(e => !e.salary_settled)
    .reduce((s, e) => s + e.salary, 0);

  async function settleWeekly() {
    if (!selectedDriver) return showToast("Select driver", "error");

    const data = earnings.filter(
      e => e.driver_id === selectedDriver && !e.batta_settled
    );

    const total = data.reduce((s, e) => s + e.batta, 0);
    if (total === 0) return showToast("No batta pending", "error");

    await supabase
      .from("earnings")
      .update({ batta_settled: true })
      .eq("driver_id", selectedDriver)
      .eq("batta_settled", false);

    await supabase.from("settlements").insert({
      driver_id: selectedDriver,
      type: "WEEKLY",
      batta_paid: total,
      salary_paid: 0
    });

    fetchAll();
    showToast("Weekly settlement completed");
  }

  async function settleMonthly() {
    if (!selectedDriver) return showToast("Select driver", "error");

    const data = earnings.filter(
      e => e.driver_id === selectedDriver && !e.salary_settled
    );

    const total = data.reduce((s, e) => s + e.salary, 0);
    if (total === 0) return showToast("No salary pending", "error");

    await supabase
      .from("earnings")
      .update({ salary_settled: true })
      .eq("driver_id", selectedDriver)
      .eq("salary_settled", false);

    await supabase.from("settlements").insert({
      driver_id: selectedDriver,
      type: "MONTHLY",
      batta_paid: 0,
      salary_paid: total
    });

    fetchAll();
    showToast("Monthly settlement completed");
  }

  return (
    <div className="container">
      <h1>🚚 Driver Payments Dashboard</h1>

      {toast && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}

      {/* DASHBOARD */}
      <div className="dashboard">
        <div className="stat-card">
          <h2>₹{totalBattaPending}</h2>
          <p>Batta Pending</p>
        </div>
        <div className="stat-card green">
          <h2>₹{totalSalaryPending}</h2>
          <p>Salary Pending</p>
        </div>
        <div className="stat-card orange">
          <h2>{settlements.length}</h2>
          <p>Total Settlements</p>
        </div>
      </div>

      {/* DRIVER ACTION */}
      <div className="card">
        <h3>Settle Payments</h3>
        <select onChange={(e) => setSelectedDriver(e.target.value)}>
          <option value="">-- Select Driver --</option>
          {drivers.map(d => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>

        <br /><br />

        <button onClick={settleWeekly}>Settle Weekly (Batta)</button>
        <br /><br />
        <button className="secondary" onClick={settleMonthly}>
          Settle Monthly (Salary)
        </button>
      </div>

      {/* PER DRIVER BREAKDOWN */}
      <div className="card">
        <h3>Pending Amounts (Per Driver)</h3>
        <table>
          <thead>
            <tr>
              <th>Driver</th>
              <th>Batta Pending</th>
              <th>Salary Pending</th>
            </tr>
          </thead>
          <tbody>
            {drivers.map(d => {
              const batta = earnings
                .filter(e => e.driver_id === d.id && !e.batta_settled)
                .reduce((s, e) => s + e.batta, 0);

              const salary = earnings
                .filter(e => e.driver_id === d.id && !e.salary_settled)
                .reduce((s, e) => s + e.salary, 0);

              return (
                <tr key={d.id}>
                  <td>{d.name}</td>
                  <td>₹{batta}</td>
                  <td>₹{salary}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* HISTORY */}
      <div className="card">
        <h3>Settlement History</h3>
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Batta</th>
              <th>Salary</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {settlements.map(s => (
              <tr key={s.id}>
                <td>
                  <span className={`badge ${s.type === "WEEKLY" ? "weekly" : "monthly"}`}>
                    {s.type}
                  </span>
                </td>
                <td>{s.batta_paid}</td>
                <td>{s.salary_paid}</td>
                <td>{new Date(s.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
