"""Optional Eclipse SUMO TraCI live bridge for ResQFlow AI (falls back safely if SUMO is unavailable)."""
from __future__ import annotations

import os
from typing import Any, Dict, List


class SumoTraCIBridge:
    def __init__(self, cfg_path: str = "sumo_config/grid_3x3.sumocfg") -> None:
        self.cfg_path = cfg_path
        self.connected = False
        self._traci: Any = None

    def start(self) -> Dict[str, Any]:
        if self.connected:
            return {"connected": True, "cfg": self.cfg_path}
        if not os.path.exists("sumo_config/grid_3x3.net.xml"):
            return {"connected": False, "reason": "Build sumo_config/grid_3x3.net.xml with netconvert first"}
        try:
            import traci  # type: ignore
            traci.start(["sumo", "-c", self.cfg_path, "--no-step-log", "true"])
            self._traci = traci
            self.connected = True
            return {"connected": True, "cfg": self.cfg_path}
        except Exception as exc:
            self.connected = False
            return {"connected": False, "reason": str(exc)}

    def step_and_read(self) -> Dict[str, Any]:
        if not self.connected or self._traci is None:
            return {"connected": False, "vehicles": []}
        try:
            self._traci.simulationStep()
            vehicles: List[Dict[str, Any]] = []
            for vid in self._traci.vehicle.getIDList()[:60]:
                x, y = self._traci.vehicle.getPosition(vid)
                vehicles.append({
                    "id": vid,
                    "x": round(float(x), 2),
                    "y": round(float(y), 2),
                    "speed": round(float(self._traci.vehicle.getSpeed(vid)), 2),
                    "type": self._traci.vehicle.getTypeID(vid),
                })
            return {"connected": True, "vehicles": vehicles}
        except Exception as exc:
            self.connected = False
            return {"connected": False, "vehicles": [], "reason": str(exc)}
