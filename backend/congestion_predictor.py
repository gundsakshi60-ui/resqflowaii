"""Temporal congestion & bottleneck predictor (Python 3.14 native Holt-Winters / EMA)."""
from __future__ import annotations

from typing import Dict, List


class PredictiveCongestionEngine:
    """Maintains sliding queue histories and forecasts 4-approach bottlenecks 60s ahead."""

    def __init__(self, window_size: int = 12, alpha: float = 0.45, beta: float = 0.25, bottleneck_threshold: float = 9.0) -> None:
        self.window_size = window_size
        self.alpha = alpha
        self.beta = beta
        self.bottleneck_threshold = bottleneck_threshold
        self.history: Dict[str, List[List[float]]] = {}
        self.level: Dict[str, List[float]] = {}
        self.trend: Dict[str, List[float]] = {}

    def update_and_predict(self, intersection_id: str, current_queues: Dict[str, int]) -> Dict[str, float]:
        vec = [
            float(current_queues.get("N", 0)),
            float(current_queues.get("S", 0)),
            float(current_queues.get("E", 0)),
            float(current_queues.get("W", 0)),
        ]
        seq = self.history.setdefault(intersection_id, [])
        seq.append(vec)
        if len(seq) > self.window_size:
            seq.pop(0)

        if intersection_id not in self.level:
            self.level[intersection_id] = list(vec)
            self.trend[intersection_id] = [0.0, 0.0, 0.0, 0.0]

        prev_l = self.level[intersection_id]
        prev_t = self.trend[intersection_id]
        new_l: List[float] = []
        new_t: List[float] = []
        preds: List[float] = []

        for i in range(4):
            l_val = self.alpha * vec[i] + (1.0 - self.alpha) * (prev_l[i] + prev_t[i])
            t_val = self.beta * (l_val - prev_l[i]) + (1.0 - self.beta) * prev_t[i]
            new_l.append(l_val)
            new_t.append(t_val)
            preds.append(max(0.0, l_val + 2.0 * t_val))

        self.level[intersection_id] = new_l
        self.trend[intersection_id] = new_t
        risk = max(0.0, min(1.0, sum(preds) / (self.bottleneck_threshold * 2.5)))

        return {
            "pred_N": round(preds[0], 2),
            "pred_S": round(preds[1], 2),
            "pred_E": round(preds[2], 2),
            "pred_W": round(preds[3], 2),
            "bottleneck_risk": round(risk, 3),
        }
