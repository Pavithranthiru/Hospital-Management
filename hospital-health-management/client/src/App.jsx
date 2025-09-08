import React from "react";
import { Outlet } from "react-router-dom";
export default function App() {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", padding: 16 }}>
      <Outlet />
    </div>
  );
}
