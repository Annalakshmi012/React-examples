import React, { useState } from "react";

function Tabs() {
  const [active, setActive] = useState("Home");

  return (
    <div>
      {["Home", "About", "Contact"].map((tab) => (
        <button key={tab} onClick={() => setActive(tab)}>
          {tab}
        </button>
      ))}
      <div>
        {active === "Home" && <p>Welcome to Home</p>}
        {active === "About" && <p>About us</p>}
        {active === "Contact" && <p>Contact page</p>}
      </div>
    </div>
  );
}

export default Tabs;
