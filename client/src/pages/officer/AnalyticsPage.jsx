import React, { useState, useEffect } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Bar, Pie, Line } from "react-chartjs-2";
import axios from "axios";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
);

const AnalyticsPage = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState("month");

  useEffect(() => {
    fetchAnalytics();
  }, [dateRange]);

  const fetchAnalytics = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        `http://localhost:5000/api/officer/analytics?range=${dateRange}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      if (response.data.success) {
        setAnalytics(response.data);
      }
    } catch (error) {
      console.error("Failed to fetch analytics");
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return <div className="loader-container">Loading analytics...</div>;

  const monthlyData = {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    datasets: [
      {
        label: "Ration Distributed (kg)",
        data: analytics?.monthlyData || [
          1200, 1350, 1480, 1620, 1750, 1890, 2010, 2150, 2280, 2420, 2550,
          2680,
        ],
        backgroundColor: "rgba(230, 126, 34, 0.5)",
        borderColor: "#e67e22",
        borderWidth: 2,
      },
    ],
  };

  const commodityData = {
    labels: ["Rice", "Wheat", "Sugar", "Kerosene"],
    datasets: [
      {
        label: "Distribution by Commodity",
        data: analytics?.commodityData || [65, 25, 8, 2],
        backgroundColor: ["#e67e22", "#f39c12", "#f1c40f", "#e74c3c"],
        borderWidth: 1,
      },
    ],
  };

  const shopPerformanceData = {
    labels: analytics?.shopNames || [
      "FPS-01",
      "FPS-02",
      "FPS-03",
      "FPS-04",
      "FPS-05",
    ],
    datasets: [
      {
        label: "Beneficiaries Served",
        data: analytics?.shopBeneficiaries || [450, 380, 520, 410, 490],
        backgroundColor: "#e67e22",
      },
    ],
  };

  return (
    <div className="analytics-page">
      <div className="analytics-header">
        <h1>
          <i className="fas fa-chart-line"></i> Analytics Dashboard
        </h1>
        <div className="date-filter">
          <button
            className={dateRange === "week" ? "active" : ""}
            onClick={() => setDateRange("week")}
          >
            Week
          </button>
          <button
            className={dateRange === "month" ? "active" : ""}
            onClick={() => setDateRange("month")}
          >
            Month
          </button>
          <button
            className={dateRange === "year" ? "active" : ""}
            onClick={() => setDateRange("year")}
          >
            Year
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <i className="fas fa-users"></i>
          <div>
            <div className="label">Total Beneficiaries</div>
            <div className="value">{analytics?.totalBeneficiaries || 2845}</div>
            <div className="trend up">+12% from last month</div>
          </div>
        </div>
        <div className="stat-card">
          <i className="fas fa-sack-dollar"></i>
          <div>
            <div className="label">Total Distributed</div>
            <div className="value">
              {analytics?.totalDistributed || 18670} kg
            </div>
            <div className="trend up">+8% from last month</div>
          </div>
        </div>
        <div className="stat-card">
          <i className="fas fa-store"></i>
          <div>
            <div className="label">Active Shops</div>
            <div className="value">{analytics?.activeShops || 24}</div>
            <div className="trend">+2 new shops</div>
          </div>
        </div>
        <div className="stat-card">
          <i className="fas fa-check-circle"></i>
          <div>
            <div className="label">Coverage Rate</div>
            <div className="value">{analytics?.coverageRate || 94}%</div>
            <div className="trend up">+5% from last month</div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="charts-grid">
        <div className="chart-card">
          <h3>Monthly Distribution Trend</h3>
          <Bar
            data={monthlyData}
            options={{ responsive: true, maintainAspectRatio: true }}
          />
        </div>
        <div className="chart-card">
          <h3>Distribution by Commodity</h3>
          <Pie
            data={commodityData}
            options={{ responsive: true, maintainAspectRatio: true }}
          />
        </div>
        <div className="chart-card full-width">
          <h3>Shop Performance Comparison</h3>
          <Bar
            data={shopPerformanceData}
            options={{ responsive: true, maintainAspectRatio: true }}
          />
        </div>
      </div>

      {/* Key Insights */}
      <div className="insights-section">
        <h2>
          <i className="fas fa-lightbulb"></i> Key Insights
        </h2>
        <div className="insights-grid">
          <div className="insight-card">
            <i className="fas fa-chart-line"></i>
            <div>
              <h4>Peak Distribution Time</h4>
              <p>10:00 AM - 12:00 PM</p>
              <small>65% of daily distribution happens in this window</small>
            </div>
          </div>
          <div className="insight-card">
            <i className="fas fa-tachometer-alt"></i>
            <div>
              <h4>Most Active Shop</h4>
              <p>FPS-03 (Sector 12)</p>
              <small>520 beneficiaries served this month</small>
            </div>
          </div>
          <div className="insight-card">
            <i className="fas fa-chart-pie"></i>
            <div>
              <h4>Most Demanded Commodity</h4>
              <p>Rice - 65% of total distribution</p>
              <small>Followed by Wheat at 25%</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
