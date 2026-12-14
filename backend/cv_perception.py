"""Uncertainty-aware Computer Vision perception module (Python 3.14 native)."""
from __future__ import annotations

from dataclasses import dataclass, field
from statistics import mean, pstdev
from typing import Dict, List, Optional, Tuple


@dataclass
class Detection:
    vehicle_class: str
    confidence: float
    bbox: Tuple[int, int, int, int]
    lane_id: str
    is_emergency: bool


@dataclass
class PerceptionObservation:
    intersection_id: str
    queue_counts: Dict[str, int]
    emergency_detected: bool
    emergency_confidence: float
    sensor_reliability: float
    fallback_triggered: bool
    detections: List[Detection] = field(default_factory=list)


class UncertaintyAwareCVDetector:
    """Detects heterogeneous vehicles and flags low-confidence/occluded camera feeds."""

    EMERGENCY_CLASSES = {"ambulance", "fire_engine"}
    VEHICLE_CLASSES = {"car", "motorcycle", "autorickshaw", "bus", "truck", "ambulance", "fire_engine"}

    def __init__(self, conf_threshold: float = 0.45, min_reliability: float = 0.60) -> None:
        self.conf_threshold = conf_threshold
        self.min_reliability = min_reliability
        self._temporal_ev_buffer: Dict[str, List[float]] = {}

    def estimate_frame_quality(self, luma_samples: Optional[List[float]] = None) -> float:
        """Estimate visibility/occlusion quality via contrast & exposure heuristics."""
        if not luma_samples:
            return 0.94
        contrast = pstdev(luma_samples) / 64.0 if len(luma_samples) > 1 else 0.9
        brightness = mean(luma_samples)
        exposure_penalty = 1.0 if 35.0 <= brightness <= 225.0 else 0.55
        return max(0.0, min(1.0, contrast * exposure_penalty))

    def process_frame(
        self,
        intersection_id: str,
        detections: List[Detection],
        sensor_reliability: Optional[float] = None,
    ) -> PerceptionObservation:
        """Process detections with 5-frame temporal smoothing to reject false emergency flashes."""
        reliability = sensor_reliability if sensor_reliability is not None else 0.94
        queue_counts: Dict[str, int] = {"N": 0, "S": 0, "E": 0, "W": 0}
        ev_confs: List[float] = []

        for det in detections:
            direction = det.lane_id[0] if det.lane_id else "N"
            if direction in queue_counts and det.confidence >= self.conf_threshold:
                queue_counts[direction] += 1
            if det.is_emergency:
                ev_confs.append(det.confidence)

        buf = self._temporal_ev_buffer.setdefault(intersection_id, [])
        frame_ev_conf = max(ev_confs) if ev_confs else 0.0
        buf.append(frame_ev_conf)
        if len(buf) > 5:
            buf.pop(0)

        smoothed_ev_conf = mean(buf)
        ev_detected = smoothed_ev_conf >= 0.55 and reliability >= self.min_reliability
        fallback_triggered = reliability < self.min_reliability

        return PerceptionObservation(
            intersection_id=intersection_id,
            queue_counts=queue_counts,
            emergency_detected=ev_detected,
            emergency_confidence=round(smoothed_ev_conf, 3),
            sensor_reliability=round(reliability, 3),
            fallback_triggered=fallback_triggered,
            detections=detections,
        )
