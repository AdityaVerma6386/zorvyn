import "./Dashboard.css";
import Navbar from "../Components/Navbar/Navbar.jsx";
import Sidebar from "../Components/Sidebar/Sidebar.jsx";
import VisaCard from "../Components/Navbar/VisaCard/VisaCard.jsx";
import SendMoney from "../Components/SendMoney/SendMoney.jsx";
import QuickTransfer from "../Components/QuickTransfer/QuickTransfer.jsx";
import CashFlow from "../Components/CashFlow/CashFlow.jsx";
import StaticsGrid from "../Components/StaticsGrid/StaticsGrid.jsx";
import Transaction from "../Components/Transactions/Transaction.jsx";

import { useState, useEffect } from "react";

const Dashboard = () => {
  const [open, setOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    setIsLoggedIn(!!token);
  }, []);

  

  return (
    <>
      <Sidebar open={open} />
      <main>
        <Navbar onMenuClick={() => setOpen(!open)} />
        <section className="container">
          <div className="column">
            <VisaCard />
            <SendMoney />
            <QuickTransfer />
          </div>
          <div className="column">
            <CashFlow />
            <StaticsGrid />
            <Transaction />
          </div>
        </section>
        z
      </main>
    </>
  );
};

export default Dashboard;
