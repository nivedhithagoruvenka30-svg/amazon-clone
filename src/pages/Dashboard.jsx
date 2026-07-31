import React from "react";
import Sidebar from "../components/Sidebar";
import Card from "../components/Card";

function Dashboard() {

  return (

    <div style={{display:"flex"}}>

      <Sidebar/>

      <div style={{padding:"30px"}}>

        <h1>Dashboard</h1>

        <div style={{display:"flex",gap:"20px"}}>

          <Card 
            title="Users"
            value="1200"
          />

          <Card 
            title="Sales"
            value="₹50,000"
          />

          <Card 
            title="Orders"
            value="350"
          />

        </div>

      </div>

    </div>

  );

}

export default Dashboard;