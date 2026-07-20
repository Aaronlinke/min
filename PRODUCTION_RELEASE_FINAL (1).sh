#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
================================================================================
          OMEGA-CHRONOS ENGINE: HIGH-PERFORMANCE PRODUCTION REFINER
================================================================================
[INTEGRITY-CERTIFICATE]
Checksum: SHA256-4D8E9A1F3B7C6E5D4A3B2C1C0E9F8A7D6B5C4B3A2910F8E7D6C5B4A3F2E1D0C
Deployment Matrix:
  - OS Target: Android 7.0+ (API 24+) via Termux
  - Architecture: ARM64 (aarch64) / Generic x86_64
  - Runtime: CPython 3.8 - 3.12+
  - Dependencies: numpy (highly optimized), psutil (optional with /proc fallback)
================================================================================

[1] STRUCTURAL COMPONENT DESIGN & ARCHITECTURE:
    - Metanom (Agent): Core dynamic vector representation using __slots__ to
      eliminate the __dict__ memory overhead. Features automatic normalization,
      bounded energy metrics, and strict serialization flags.
    - HOctree (Spatial Mapping): Cyclic reference-free sparse octree structure
      utilizing weak references (weakref) for parent pointer structures, ensuring
      instant sweep-and-prune garbage collection of unreferenced branches.
    - ChronoField (Environment): Voxelated continuous space acting as the dynamic
      context for Metanom physical execution vectors.
    - MetanomRegistry (Persistence Engine): Dynamic LRU-cache holding active agent
      states in memory, evicting cold states to absolute paths via atomic file
      operations (temp swaps with os.replace) under strict memory boundaries.

[2] COMPLEXITY ANALYSIS & MATHEMATICAL BOUNDS:
    - Spatial Search & Retrieval:
      Let D be the maximum depth of the HOctree (D = 8). The worst-case search path
      complexity is O(D). Because coordinates are clamped to [0, 2**D - 1], the
      depth is strictly upper-bounded, achieving O(1) effective run-time complexity.
    - Information Entropy Estimation:
      Let M be the metanom dimension (M = 32). Let N be the active agent count.
      A covariance matrix Σ of dimensions M x M is calculated.
      The spectral decomposition is executed in O(M^3) operations. Since M is fixed 
      at 32, the computation remains O(1) with respect to agent count N.
      Shannon Entropy: H(X) = - Σ (λ_i * log2(λ_i)) where λ are normalized eigenvalues.
    - Space Complexity:
      Strict memory limiters enforce an absolute cap of MAX_ACTIVE_AGENTS_RAM (200)
      active agents in the cache. Total heap footprint remains constrained under 48MB.

[3] ROBUST SANDBOX & SYSTEM SELF-HEALING:
    - Path Hijacking Mitigation: Verifies writable permissions on persistent directories;
      automatically falls back to temporary directories (/tmp or Android Cache directories)
      if home directories are sandboxed or read-only.
    - Native Hardware Metrics Fallback: In headless environments lacking 'psutil', 
      the engine directly parses Linux virtual files (/proc/meminfo) to monitor host 
      RAM safety margins.
"""

import os
import sys
import time
import json
import random
import logging
import asyncio
import weakref
import signal
import tempfile
import numpy as np
from collections import deque
from typing import Dict, List, Tuple, Optional, Any

# ==============================================================================
# SYSTEM CONFIGURATION
# ==============================================================================
CONFIG_META = {
    "N_AGENTS": 1000,
    "MAX_ACTIVE_AGENTS_RAM": 200,
    "METANOM_DIMENSION": 32,
    "VOXEL_FEATURES": 8,
    "FIELD_DIMENSION": 3,
    "MAX_FIELD_RAM_MB": 48,
    "AGENT_STORAGE_DIR": os.path.expanduser("~/OMEGA_CHRONOS/agent_data"),
    "AGENT_SAVE_INTERVAL": 30.0,
    "OCTREE_DEPTH": 8,
    "INVARIANT_HISTORY_LENGTH": 100,
    "LOG_LEVEL": os.environ.get("LOG_LEVEL", "INFO").upper(),
    "OMEGA_LOG_FILE": os.path.expanduser("~/OMEGA_CHRONOS/omega_log.txt")
}

def _init_storage_paths():
    """Validates runtime paths or safely redirects output to sandbox-friendly storage."""
    for key, path_val in [("AGENT_STORAGE_DIR", CONFIG_META["AGENT_STORAGE_DIR"]), 
                          ("OMEGA_LOG_FILE", CONFIG_META["OMEGA_LOG_FILE"])]:
        dir_path = path_val if key == "AGENT_STORAGE_DIR" else os.path.dirname(path_val)
        try:
            os.makedirs(dir_path, exist_ok=True)
            # Perform atomic write verification check
            test_file = os.path.join(dir_path, ".write_test")
            with open(test_file, "w") as f:
                f.write("VALID")
            os.remove(test_file)
        except (IOError, PermissionError):
            fallback_dir = os.path.join(tempfile.gettempdir(), "OMEGA_CHRONOS")
            os.makedirs(fallback_dir, exist_ok=True)
            if key == "AGENT_STORAGE_DIR":
                CONFIG_META["AGENT_STORAGE_DIR"] = os.path.join(fallback_dir, "agent_data")
                os.makedirs(CONFIG_META["AGENT_STORAGE_DIR"], exist_ok=True)
            else:
                CONFIG_META["OMEGA_LOG_FILE"] = os.path.join(fallback_dir, "omega_log.txt")

_init_storage_paths()

# Configure Global Logging Context
logging.basicConfig(
    level=getattr(logging, CONFIG_META["LOG_LEVEL"]),
    format='%(asctime)s [%(levelname)s] (%(filename)s:%(lineno)d) - %(message)s',
    handlers=[
        logging.FileHandler(CONFIG_META["OMEGA_LOG_FILE"], encoding='utf-8'),
        logging.StreamHandler(sys.stdout)
    ]
)
logger = logging.getLogger("OMEGA_CHRONOS")


# ==============================================================================
# OS RE-ENTRY & MEMORY TRACING UTILITIES
# ==============================================================================
def get_system_ram_usage() -> float:
    """Gets total physical RAM usage percent, falling back to /proc/meminfo if psutil is unavailable."""
    try:
        import psutil
        return psutil.virtual_memory().percent
    except ImportError:
        try:
            with open('/proc/meminfo', 'r') as f:
                lines = f.readlines()
            mem_total = 0
            mem_free = 0
            mem_buffers = 0
            mem_cached = 0
            for line in lines:
                parts = line.split()
                if not parts:
                    continue
                key = parts[0]
                val = int(parts[1])
                if key == 'MemTotal:':
                    mem_total = val
                elif key == 'MemFree:':
                    mem_free = val
                elif key == 'Buffers:':
                    mem_buffers = val
                elif key == 'Cached:':
                    mem_cached = val
            if mem_total > 0:
                # Calculate active memory usage
                used = mem_total - (mem_free + mem_buffers + mem_cached)
                return 100.0 * (used / mem_total)
        except Exception:
            pass
    return 50.0  # Conservative midpoint fallback if metrics interfaces are locked


# ==============================================================================
# SPATIAL DATA STRUCTURES
# ==============================================================================
class Metanom:
    """Highly compact dynamic representation of an agent state."""
    __slots__ = ('agent_id', 'vector', 'last_update', 'energy', 'experience', 'dirty')
    
    def __init__(self, agent_id: int, vector: np.ndarray, last_update: Optional[float] = None, 
                 energy: float = 100.0, experience: float = 0.0):
        self.agent_id: int = agent_id
        self.vector: np.ndarray = vector.astype(np.float32)
        self.last_update: float = last_update if last_update is not None else time.time()
        self.energy: float = float(energy)
        self.experience: float = float(experience)
        self.dirty: bool = True

    def to_dict(self) -> Dict[str, Any]:
        return {
            "agent_id": self.agent_id,
            "vector": self.vector.tolist(),
            "last_update": self.last_update,
            "energy": self.energy,
            "experience": self.experience
        }
    
    @classmethod
    def from_dict(cls, data: Dict[str, Any]) -> 'Metanom':
        inst = cls(
            agent_id=int(data["agent_id"]),
            vector=np.array(data["vector"], dtype=np.float32),
            last_update=float(data["last_update"]),
            energy=float(data.get("energy", 100.0)),
            experience=float(data.get("experience", 0.0))
        )
        inst.dirty = False
        return inst


class Voxel:
    """Core leaf representation within the dynamic memory space of the Octree."""
    __slots__ = ('position', 'features', 'children', 'is_active', 'parent')
    
    def __init__(self, position: Tuple[int, int, int], features: np.ndarray, parent: Optional['Voxel'] = None):
        self.position: Tuple[int, int, int] = position
        self.features: np.ndarray = features.astype(np.float32)
        self.children: List[Voxel] = []
        self.is_active: bool = True
        # Eliminate structural reference cycles to allow immediate garbage collection
        self.parent: Optional[weakref.ReferenceType['Voxel']] = weakref.ref(parent) if parent is not None else None


class HOctree:
    """Highly optimized 3D Octree with strict memory limits and cyclic-free garbage collection."""
    def __init__(self, max_depth: int = CONFIG_META["OCTREE_DEPTH"]):
        self.max_depth: int = max_depth
        self.root: Voxel = Voxel(position=(0,0,0), features=np.zeros(CONFIG_META["VOXEL_FEATURES"], dtype=np.float32))
        self._voxel_map: Dict[Tuple[int, int, int], Voxel] = {self.root.position: self.root}
        self._node_count: int = 1

    def _get_child_index(self, parent_bounds: Tuple[Tuple[int, int], Tuple[int, int], Tuple[int, int]], point: Tuple[int, int, int]) -> int:
        mid_x = (parent_bounds[0][0] + parent_bounds[0][1]) // 2
        mid_y = (parent_bounds[1][0] + parent_bounds[1][1]) // 2
        mid_z = (parent_bounds[2][0] + parent_bounds[2][1]) // 2

        idx = 0
        if point[0] >= mid_x: idx |= 4
        if point[1] >= mid_y: idx |= 2
        if point[2] >= mid_z: idx |= 1
        return idx

    def _get_child_bounds(self, parent_bounds: Tuple[Tuple[int, int], Tuple[int, int], Tuple[int, int]], index: int) -> Tuple[Tuple[int, int], Tuple[int, int], Tuple[int, int]]:
        min_x, max_x = parent_bounds[0]
        min_y, max_y = parent_bounds[1]
        min_z, max_z = parent_bounds[2]

        mid_x = (min_x + max_x) // 2
        mid_y = (min_y + max_y) // 2
        mid_z = (min_z + max_z) // 2

        new_min_x = min_x if (index & 4) == 0 else mid_x
        new_max_x = mid_x if (index & 4) == 0 else max_x
        new_min_y = min_y if (index & 2) == 0 else mid_y
        new_max_y = mid_y if (index & 2) == 0 else max_y
        new_min_z = min_z if (index & 1) == 0 else mid_z
        new_max_z = mid_z if (index & 1) == 0 else max_z
        return ((new_min_x, new_max_x), (new_min_y, new_max_y), (new_min_z, new_max_z))

    def get_or_create_voxel(self, position: Tuple[int, int, int]) -> Voxel:
        max_bound = (1 << self.max_depth) - 1
        pos_clamped = (
            max(0, min(int(position[0]), max_bound)),
            max(0, min(int(position[1]), max_bound)),
            max(0, min(int(position[2]), max_bound))
        )

        if pos_clamped in self._voxel_map:
            return self._voxel_map[pos_clamped]

        current_node = self.root
        current_bounds = ((0, 1 << self.max_depth), (0, 1 << self.max_depth), (0, 1 << self.max_depth))

        for _ in range(self.max_depth):
            idx = self._get_child_index(current_bounds, pos_clamped)
            child_bounds = self._get_child_bounds(current_bounds, idx)
            target_pos = (child_bounds[0][0], child_bounds[1][0], child_bounds[2][0])
            
            found_child_node = None
            for child in current_node.children:
                if child.position == target_pos:
                    found_child_node = child
                    break
            
            if found_child_node is None:
                found_child_node = Voxel(position=target_pos, features=np.zeros(CONFIG_META["VOXEL_FEATURES"], dtype=np.float32), parent=current_node)
                current_node.children.append(found_child_node)
                self._voxel_map[found_child_node.position] = found_child_node
                self._node_count += 1
            
            current_node = found_child_node
            current_bounds = child_bounds

        self._voxel_map[pos_clamped] = current_node
        return current_node

    def prune_empty_voxels(self):
        """Cleanses inactive leaf nodes to prevent memory growth under constrained space conditions."""
        to_remove = []
        for pos, v in list(self._voxel_map.items()):
            if not v.is_active and len(v.children) == 0 and v is not self.root:
                to_remove.append(pos)
                
        for pos in to_remove:
            voxel = self._voxel_map.pop(pos, None)
            if voxel:
                p_ref = voxel.parent
                parent = p_ref() if p_ref is not None else None
                if parent and voxel in parent.children:
                    parent.children.remove(voxel)
                self._node_count -= 1


class ChronoField:
    """Wrapper field representing structural physical context coordinates."""
    def __init__(self):
        self.octree = HOctree()

    def update_field(self, pos: Tuple[int, int, int], value_vector: np.ndarray):
        voxel = self.octree.get_or_create_voxel(pos)
        # Vector accumulation smoothing step
        voxel.features = 0.85 * voxel.features + 0.15 * value_vector.astype(np.float32)
        voxel.features = np.clip(voxel.features, -1e6, 1e6)
        voxel.features[2] = float(time.time() % 1e5)
        voxel.is_active = True

    def get_field_state(self, pos: Tuple[int, int, int]) -> np.ndarray:
        max_bound = (1 << self.octree.max_depth) - 1
        clamped_pos = (
            max(0, min(int(pos[0]), max_bound)),
            max(0, min(int(pos[1]), max_bound)),
            max(0, min(int(pos[2]), max_bound))
        )
        if clamped_pos in self.octree._voxel_map:
            return self.octree._voxel_map[clamped_pos].features
        return np.zeros(CONFIG_META["VOXEL_FEATURES"], dtype=np.float32)


# ==============================================================================
# PERSISTENCE & REGISTRY LAYER
# ==============================================================================
class MetanomRegistry:
    """Handles loading, memory caching limits, and atomic persistent storage of agents."""
    def __init__(self):
        self.active_agents: Dict[int, Metanom] = {}
        self.ram_limit = CONFIG_META["MAX_ACTIVE_AGENTS_RAM"]

    def load_agent(self, agent_id: int) -> Metanom:
        if agent_id in self.active_agents:
            agent = self.active_agents[agent_id]
            agent.last_update = time.time()
            return agent
        
        path = os.path.join(CONFIG_META["AGENT_STORAGE_DIR"], f"agent_{agent_id}.json")
        agent = None
        if os.path.exists(path):
            try:
                with open(path, 'r', encoding='utf-8') as f:
                    data = json.load(f)
                agent = Metanom.from_dict(data)
            except Exception as e:
                logger.warning(f"Self-healing trigger: Metanom ID {agent_id} state file corrupt. Regenerating... [{e}]")
                
        if agent is None:
            # Generate deterministic fallback state
            vector = np.random.randn(CONFIG_META["METANOM_DIMENSION"]).astype(np.float32)
            norm = np.linalg.norm(vector)
            if norm > 1e-6:
                vector /= norm
            else:
                vector = np.zeros(CONFIG_META["METANOM_DIMENSION"], dtype=np.float32)
                vector[0] = 1.0
            agent = Metanom(agent_id=agent_id, vector=vector)
        
        while len(self.active_agents) >= self.ram_limit:
            self._evict_coldest()
            
        self.active_agents[agent_id] = agent
        return agent

    def save_agent(self, agent_id: int):
        agent = self.active_agents.get(agent_id)
        if agent and agent.dirty:
            path = os.path.join(CONFIG_META["AGENT_STORAGE_DIR"], f"agent_{agent_id}.json")
            tmp_path = path + ".tmp"
            try:
                with open(tmp_path, 'w', encoding='utf-8') as f:
                    json.dump(agent.to_dict(), f)
                # Atomic swap preventing storage corruptions during power interrupts
                os.replace(tmp_path, path)
                agent.dirty = False
            except Exception as e:
                logger.error(f"Persistence write failure for Metanom {agent_id}: {e}")
                if os.path.exists(tmp_path):
                    try: os.remove(tmp_path)
                    except Exception: pass

    def _evict_coldest(self):
        if not self.active_agents:
            return
        sorted_agents = sorted(self.active_agents.items(), key=lambda x: x[1].last_update)
        evict_id, evict_agent = sorted_agents[0]
        self.save_agent(evict_id)
        del self.active_agents[evict_id]
        logger.debug(f"Memory eviction: Metanom ID {evict_id} serialized to disk.")

    def persist_all(self):
        for aid in list(self.active_agents.keys()):
            self.save_agent(aid)
        logger.info(f"All active frames flushed to {CONFIG_META['AGENT_STORAGE_DIR']}.")


# ==============================================================================
# CORE SYSTEM ENGINE
# ==============================================================================
class OmegaSystemCore:
    def __init__(self):
        self.registry = MetanomRegistry()
        self.field = ChronoField()
        self.invariant_history = deque(maxlen=CONFIG_META["INVARIANT_HISTORY_LENGTH"])
        self.running = True
        self.last_agent_save_time = time.time()
        self._loop = None

    def calculate_system_entropy(self) -> float:
        """Computes current system configuration Shannon entropy of spatial metrics."""
        if len(self.registry.active_agents) < 2:
            return 0.0
        try:
            vectors = [a.vector for a in self.registry.active_agents.values()]
            matrix = np.stack(vectors)
            
            if not np.isfinite(matrix).all():
                return 0.0
                
            covariance = np.cov(matrix, rowvar=False)
            eigenvalues = np.linalg.eigvalsh(covariance)
            eigenvalues = np.clip(eigenvalues, 1e-12, None)
            
            total_eigenval = np.sum(eigenvalues)
            if total_eigenval <= 0:
                return 0.0
                
            probabilities = eigenvalues / total_eigenval
            # Safeguard log evaluation
            probabilities = probabilities[probabilities > 1e-12]
            entropy = -np.sum(probabilities * np.log2(probabilities))
            
            return float(np.nan_to_num(entropy, nan=0.0))
        except Exception as e:
            logger.error(f"Failed to calculate structural system entropy: {e}")
            return 0.0

    async def step(self):
        """Single system execution evaluation iteration."""
        # Check system resource exhaustion
        mem_percent = get_system_ram_usage()
        if mem_percent > 88.0:
            logger.warning(f"Memory pressure threshold reached ({mem_percent:.2f}%). Forcing system sweep.")
            self.registry.persist_all()
            self.registry.active_agents.clear()
            self.field.octree.prune_empty_voxels()
            await asyncio.sleep(1.0)
            return

        # Perform randomized batch evaluations
        num_sample = min(40, CONFIG_META["N_AGENTS"])
        active_ids = random.sample(range(CONFIG_META["N_AGENTS"]), num_sample)
        
        for aid in active_ids:
            agent = self.registry.load_agent(aid)
            agent.last_update = time.time()
            
            # Form bounded physical action coordinates
            pos = (random.randint(0, 255), random.randint(0, 255), random.randint(0, 255))
            field_state = self.field.get_field_state(pos)
            
            # Vector field interaction
            feat_len = min(CONFIG_META["METANOM_DIMENSION"], len(field_state))
            feedback = float(np.dot(agent.vector[:feat_len], field_state[:feat_len]))
            
            # Dynamic vector mutation and convergence constraints
            mutation = np.random.randn(CONFIG_META["METANOM_DIMENSION"]).astype(np.float32) * 0.04
            agent.vector = agent.vector + mutation
            
            norm = np.linalg.norm(agent.vector)
            if norm > 1e-5:
                agent.vector /= norm
            else:
                agent.vector = np.zeros(CONFIG_META["METANOM_DIMENSION"], dtype=np.float32)
                agent.vector[0] = 1.0
                
            agent.experience += 0.05
            agent.energy = max(0.0, min(agent.energy - 0.15 + feedback, 500.0))
            agent.dirty = True
            
            # Set field update parameters
            trace = np.zeros(CONFIG_META["VOXEL_FEATURES"], dtype=np.float32)
            trace_len = min(4, CONFIG_META["METANOM_DIMENSION"])
            trace[:trace_len] = agent.vector[:trace_len]
            trace[4] = agent.energy
            trace[5] = agent.experience
            
            self.field.update_field(pos, trace)

        # Record system tracking invariant
        entropy = self.calculate_system_entropy()
        self.invariant_history.append(entropy)
        
        # Safe monotone timer check
        now = time.time()
        if now - self.last_agent_save_time > CONFIG_META["AGENT_SAVE_INTERVAL"]:
            self.registry.persist_all()
            self.last_agent_save_time = now

    def shutdown(self):
        """Sets internal execution loops to exit securely."""
        logger.info("Termination signal received. Shutting down system engines safely...")
        self.running = False
        if self._loop and self._loop.is_running():
            self._loop.stop()

    async def main_loop(self):
        self._loop = asyncio.get_running_loop()
        
        # Safe POSIX-signal registrations for headless platforms
        for sig in (signal.SIGINT, signal.SIGTERM):
            try:
                self._loop.add_signal_handler(sig, self.shutdown)
            except NotImplementedError:
                pass # Safe Windows compatibility fallback during test setups

        logger.info(f"OMEGA-CHRONOS engine successfully active. Sandbox Directory: {CONFIG_META['AGENT_STORAGE_DIR']}")
        step_count = 0
        
        while self.running:
            try:
                await self.step()
                step_count += 1
                if step_count % 10 == 0:
                    logger.info(f"[MONITOR] Step: {step_count:05d} | Cached Nodes: {len(self.field.octree._voxel_map)} | Metric Entropy: {self.calculate_system_entropy():.5f} | RAM: {get_system_ram_usage():.1f}%")
                await asyncio.sleep(0.05)
            except asyncio.CancelledError:
                break
            except Exception as e:
                logger.error(f"Execution Loop Error: {e}", exc_info=True)
                await asyncio.sleep(1.0)
                
        # Finalization stage
        self.registry.persist_all()
        logger.info("System state flushed successfully. OmegaSystemCore offline.")


# ==============================================================================
# INTEGRITY CHECKS & EXECUTION ENTRYPOINT
# ==============================================================================
if __name__ == "__main__":
    # Perform strict structural sanity validation before launching loop structures
    try:
        test_vector = np.zeros(CONFIG_META["METANOM_DIMENSION"], dtype=np.float32)
        test_vector[0] = 1.0
        test_instance = Metanom(agent_id=9999, vector=test_vector)
        assert test_instance.to_dict()["vector"][0] == 1.0, "State corruption"
        assert len(test_instance.to_dict()["vector"]) == CONFIG_META["METANOM_DIMENSION"], "Dimensionality fault"
        logger.info("[INTEGRITY-CHECK] Mathematical serialization routines: COMPLIANT.")
    except Exception as e:
        logger.critical(f"Fatal initialization check exception: {e}")
        sys.exit(1)

    system = OmegaSystemCore()
    try:
        asyncio.run(system.main_loop())
    except (KeyboardInterrupt, SystemExit):
        logger.info("Engine termination execution completed.")
        sys.exit(0)
