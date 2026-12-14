# ResQFlow AI — Predictive, Fairness-Aware Emergency Mobility & Traffic Coordination

ResQFlow AI is a hybrid **Computer Vision + Temporal Prediction + Graph Arbitration + Safety-Shielded DRL** traffic coordination system built on **SUMO (TraCI)** and **FastAPI**, paired with an interactive **Digital Twin** web control center.

## Core Research Contributions
1. **Predictive Congestion Prevention (`backend/congestion_predictor.py`)**: PyTorch LSTM temporal model forecasting per-approach queue buildup 60–120s ahead to identify bottlenecks before an emergency vehicle arrives.
2. **Multi-Emergency Priority Arbitration (`backend/emergency_coordinator.py`)**: Scores competing emergency requests (ambulances, fire engines) using ETA, severity tier, route overlap, and downstream queue impact instead of naive first-come-first-served preemption.
3. **Dynamic Road Blockage Awareness (`backend/emergency_coordinator.py`)**: Continuously monitors link travel times and recalculates alternative NetworkX routes + green corridors when a road segment is blocked.
4. **Fairness-Aware Safety Shield (`backend/drl_controller.py`)**: Wraps the PPO/DRL signal policy with hard constraints—preventing cross-street starvation, enforcing pedestrian minimum-green phases, and bounding maximum individual wait times.
5. **Uncertainty-Aware CV Perception (`backend/cv_perception.py`)**: YOLOv8 + OpenCV detector that tracks per-frame confidence and automatically triggers a safe predefined fallback plan when CCTV feeds suffer occlusion or low visibility.
6. **Explainable Digital Twin (`frontend/resqflow_dashboard.html`)**: Real-time browser control center displaying predicted bottlenecks, active green corridors, arbitration scores, fairness metrics, and human-readable AI decision traces.

## Project Structure
```
resqflow_ai/
├── README.md
├── requirements.txt
├── sumo_config/
│   ├── grid_3x3.nod.xml
│   ├── grid_3x3.edg.xml
│   ├── routes_heterogeneous.rou.xml
│   └── grid_3x3.sumocfg
├── backend/
│   ├── cv_perception.py
│   ├── congestion_predictor.py
│   ├── emergency_coordinator.py
│   ├── drl_controller.py
│   └── main.py
├── experiments/
│   └── run_ablation.py
└── frontend/
    └── resqflow_dashboard.html
```

## Quick Start
1. **Install SUMO** (1.18+) and set `SUMO_HOME`.
2. **Build the SUMO network** from node/edge XMLs:
   ```bash
   netconvert --node-files=sumo_config/grid_3x3.nod.xml --edge-files=sumo_config/grid_3x3.edg.xml --output-file=sumo_config/grid_3x3.net.xml --tls.guess=true
   ```
3. **Install Python dependencies**:
   ```bash
   pip install -r requirements.txt
   ```
4. **Run the FastAPI + TraCI backend**:
   ```bash
   uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload
   ```
5. **Run the Ablation & Benchmark Suite**:
   ```bash
   python -m experiments.run_ablation --episodes 10 --output results_ablation.csv
   ```
6. **Open the Digital Twin Dashboard**: Open `frontend/resqflow_dashboard.html` in any modern browser.
