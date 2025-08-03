import React from "react";
import useToggle from "./useToggle";

function Toggle() {
  const [isOn, toggle] = useToggle();
  return (
    <div>
      <p>Status: {isOn ? "ON" : "OFF"}</p>
      <button onClick={toggle}>Toggle</button>
    </div>
  );
}
export default Toggle;