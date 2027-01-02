// Horizon Cards entry point
// Registers all cards and shared components

import "./shared/action-orb";
// Registered here so the shipped bundle defines it; the scene, status-chip, and action-orb
// elements register through the base card's side-effect imports.
import "./shared/layout";
import "./cards/room/room-card";
import "./cards/light/light-card";

// Additional cards will be imported here as they are implemented

console.info(
  "%c HORIZON CARDS %c 0.1.0 ",
  "color: #f5a623; font-weight: bold; background: #2a1a3a",
  "color: white; font-weight: bold; background: #c47a4a"
);
