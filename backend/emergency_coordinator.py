"""Dynamic road-blockage-aware routing and multi-emergency priority arbitration."""
from __future__ import annotations

from dataclasses import dataclass, field
from typing import Dict, List, Optional, Set, Tuple
import networkx as nx


@dataclass
class EmergencyRequest:
    vehicle_id: str
    vehicle_type: str  # "ambulance" | "fire_engine"
    severity: int      # 1 (standard) to 5 (critical cardiac/fire)
    origin: str
    destination: str
    current_node: str
    eta_seconds: float
    route: List[str] = field(default_factory=list)
    priority_score: float = 0.0


class EmergencyCoordinator:
    """Computes blockage-aware routes and arbitrates competing emergency requests."""

    def __init__(self) -> None:
        self.graph = self._build_3x3_graph()
        self.blocked_edges: Set[Tuple[str, str]] = set()
        self.active_requests: Dict[str, EmergencyRequest] = {}

    @staticmethod
    def _build_3x3_graph() -> nx.DiGraph:
        g = nx.DiGraph()
        nodes = [f"I{r}{c}" for r in range(1, 4) for c in range(1, 4)]
        g.add_nodes_from(nodes)
        for r in range(1, 4):
            for c in range(1, 4):
                u = f"I{r}{c}"
                if c < 3:
                    v = f"I{r}{c+1}"
                    g.add_edge(u, v, base_weight=22.0, congestion_weight=0.0)
                    g.add_edge(v, u, base_weight=22.0, congestion_weight=0.0)
                if r < 3:
                    v = f"I{r+1}{c}"
                    g.add_edge(u, v, base_weight=22.0, congestion_weight=0.0)
                    g.add_edge(v, u, base_weight=22.0, congestion_weight=0.0)
        return g

    def set_edge_congestion(self, u: str, v: str, predicted_queue: float) -> None:
        if self.graph.has_edge(u, v):
            self.graph[u][v]["congestion_weight"] = predicted_queue * 1.8

    def toggle_blockage(self, u: str, v: str, blocked: bool) -> None:
        if blocked:
            self.blocked_edges.add((u, v))
            self.blocked_edges.add((v, u))
        else:
            self.blocked_edges.discard((u, v))
            self.blocked_edges.discard((v, u))
        self.recalculate_all_routes()

    def compute_route(self, start: str, goal: str) -> List[str]:
        def weight_fn(u: str, v: str, attrs: Dict[str, float]) -> float:
            if (u, v) in self.blocked_edges:
                return 1e6
            return attrs["base_weight"] + attrs["congestion_weight"]

        try:
            return nx.shortest_path(self.graph, source=start, target=goal, weight=weight_fn)
        except nx.NetworkXNoPath:
            return [start]

    def register_emergency(self, req: EmergencyRequest) -> EmergencyRequest:
        req.route = self.compute_route(req.current_node, req.destination)
        self.active_requests[req.vehicle_id] = req
        self.arbitrate_priorities()
        return req

    def recalculate_all_routes(self) -> None:
        for req in self.active_requests.values():
            req.route = self.compute_route(req.current_node, req.destination)
        self.arbitrate_priorities()

    def arbitrate_priorities(self) -> List[EmergencyRequest]:
        """Score competing emergency vehicles by severity, urgency (1/ETA), and corridor conflict."""
        scored: List[EmergencyRequest] = []
        all_reqs = list(self.active_requests.values())

        for req in all_reqs:
            urgency = 100.0 / max(5.0, req.eta_seconds)
            route_len_penalty = len(req.route) * 1.2
            overlap_bonus = 0.0
            for other in all_reqs:
                if other.vehicle_id != req.vehicle_id:
                    shared = set(req.route).intersection(set(other.route))
                    overlap_bonus += len(shared) * 2.5

            req.priority_score = round(req.severity * 12.0 + urgency - route_len_penalty + overlap_bonus, 2)
            scored.append(req)

        scored.sort(key=lambda r: r.priority_score, reverse=True)
        return scored

    def get_winning_corridor_for_node(self, node_id: str) -> Optional[EmergencyRequest]:
        ranked = self.arbitrate_priorities()
        for req in ranked:
            if node_id in req.route:
                return req
        return None
