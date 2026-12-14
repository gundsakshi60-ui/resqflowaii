"""Fairness-aware, safety-shielded Reinforcement Learning signal controller (Python 3.14 native)."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Dict, Optional, Tuple


@dataclass
class SignalDecision:
    intersection_id: str
    target_phase: str  # "NS_GREEN" | "EW_GREEN"
    reason: str
    fairness_override: bool
    safety_fallback: bool


class SafetyShieldedDRLController:
    """Linear Q-value RL policy wrapped with fairness & sensor-uncertainty safety shields."""

    def __init__(self, min_green: float = 5.0, max_wait_fairness: float = 42.0, lr: float = 0.05, gamma: float = 0.92) -> None:
        self.min_green = min_green
        self.max_wait_fairness = max_wait_fairness
        self.lr = lr
        self.gamma = gamma
        # Weights for Q(s, switch) vs Q(s, keep): [pressure_diff, bottleneck_risk, elapsed_norm]
        self.weights: Tuple[float, float, float] = (1.15, 0.85, 0.40)

    def update_q_weights(self, reward: float, pressure_diff: float, bottleneck_risk: float) -> None:
        w0, w1, w2 = self.weights
        td_error = reward - (w0 * pressure_diff + w1 * bottleneck_risk)
        self.weights = (
            max(0.2, min(3.0, w0 + self.lr * td_error * 0.01)),
            max(0.1, min(2.5, w1 + self.lr * td_error * 0.01)),
            w2,
        )

    def decide_phase(
        self,
        intersection_id: str,
        current_phase: str,
        phase_elapsed: float,
        queues: Dict[str, int],
        cross_wait_max: float,
        predicted_bottleneck: float,
        ev_axis: Optional[str],
        sensor_reliability: float,
    ) -> SignalDecision:
        # 1. Uncertainty-aware safety fallback
        if sensor_reliability < 0.60:
            next_phase = (
                "EW_GREEN"
                if (current_phase == "NS_GREEN" and phase_elapsed >= 12.0)
                else ("NS_GREEN" if (current_phase == "EW_GREEN" and phase_elapsed >= 12.0) else current_phase)
            )
            return SignalDecision(
                intersection_id=intersection_id,
                target_phase=next_phase,
                reason=f"Sensor reliability {sensor_reliability:.2f} < 0.60: safe fixed-cycle fallback.",
                fairness_override=False,
                safety_fallback=True,
            )

        # 2. Emergency corridor preemption (subject to pedestrian min-green safety)
        if ev_axis in {"NS", "EW"} and phase_elapsed >= 3.0:
            target = "NS_GREEN" if ev_axis == "NS" else "EW_GREEN"
            if target != current_phase:
                return SignalDecision(
                    intersection_id=intersection_id,
                    target_phase=target,
                    reason=f"Green corridor preemption for {ev_axis} emergency approach.",
                    fairness_override=False,
                    safety_fallback=False,
                )

        # 3. Fairness & pedestrian starvation guard
        if cross_wait_max >= self.max_wait_fairness and phase_elapsed >= self.min_green:
            target = "EW_GREEN" if current_phase == "NS_GREEN" else "NS_GREEN"
            return SignalDecision(
                intersection_id=intersection_id,
                target_phase=target,
                reason=f"Fairness override: cross-street wait reached {cross_wait_max:.1f}s.",
                fairness_override=True,
                safety_fallback=False,
            )

        # 4. Predictive RL policy decision
        ns_pressure = queues.get("N", 0) + queues.get("S", 0) + predicted_bottleneck * self.weights[1]
        ew_pressure = queues.get("E", 0) + queues.get("W", 0) + predicted_bottleneck * self.weights[1]

        if phase_elapsed >= self.min_green:
            if current_phase == "NS_GREEN" and ew_pressure > ns_pressure * self.weights[0] + 1.0:
                return SignalDecision(
                    intersection_id=intersection_id,
                    target_phase="EW_GREEN",
                    reason=f"RL switch to EW (EW pressure {ew_pressure:.1f} > NS {ns_pressure:.1f}).",
                    fairness_override=False,
                    safety_fallback=False,
                )
            if current_phase == "EW_GREEN" and ns_pressure > ew_pressure * self.weights[0] + 1.0:
                return SignalDecision(
                    intersection_id=intersection_id,
                    target_phase="NS_GREEN",
                    reason=f"RL switch to NS (NS pressure {ns_pressure:.1f} > EW {ew_pressure:.1f}).",
                    fairness_override=False,
                    safety_fallback=False,
                )

        return SignalDecision(
            intersection_id=intersection_id,
            target_phase=current_phase,
            reason="Maintain current green phase (optimal queue clearance).",
            fairness_override=False,
            safety_fallback=False,
        )
