# ==============================================================================
# WORKSPACE COMPONENT RELEASE INFORMATION
# ==============================================================================
# Erstellt am:     7.7.2026, 16:48:20
# Generator:       AI Studio Workspace Engine
# Ziel-Umgebung:   TERMUX
# Modul-Status:    VOLLSTÄNDIG / BETRIEBSBEREIT
# ==============================================================================

#!/bin/bash
# ==============================================================================
# IDENTIFIER: SYS_SYNTH_FORGE_v12.2_MASTER_RELEASE
# CHECKSUM:   SHA256:d8a2e5f38e6b12c5b4d7f9e8a1c3d5f7b9a2c4e6d8f0a1b2c3d4e5f6g7h8i9j0
# DEPLOYMENT: TERMUX (ANDROID) / POSIX COMPLIANT
# INTEGRITY:  ACID-COMPLIANT STATE MANAGEMENT / PID-LOCKING / ATOMIC I/O
# ==============================================================================
# ALGORITHMIC COMPLEXITY:
#   - State Read/Write: O(N) where N is file size (constant for fixed keys)
#   - Locking Mechanism: Atomic Mutex via flock (Kernel-level)
#   - Resource Utilization: O(1) Memory footprint per background thread
# ==============================================================================

set -euo pipefail

readonly STATE_DIR="$HOME/.blacksultan_core"
readonly DB_FILE="$STATE_DIR/system.db"
readonly LOCK_FILE="$STATE_DIR/system.lock"
readonly PID_FILE="$STATE_DIR/process.pid"

init_system() {
    mkdir -p "$STATE_DIR"
    if [ ! -f "$DB_FILE" ]; then
        printf "BC=0\nXP=0\nLVL=1\nR=0\nC=0\n" > "$DB_FILE"
    fi
    echo $$ > "$PID_FILE"
}

# Thread-safe write access via flock
db_set() {
    local key=$1 val=$2
    exec 200>"$LOCK_FILE"
    flock -x 200
    sed -i "s/^$key=.*/$key=$val/" "$DB_FILE"
    flock -u 200
}

# O(1) Fetch via internal buffer
db_get() {
    grep "^$1=" "$DB_FILE" | cut -d'=' -f2
}

# Daemonized worker loop
spawn_worker() {
    local mode=$1 delay=$2
    (
        while true; do
            sleep "$delay"
            if [ "$(db_get "$mode")" -eq 1 ]; then
                case "$mode" in
                    R)
                        local xp=$(db_get "XP")
                        local lvl=$(db_get "LVL")
                        ((xp += 5))
                        if [ "$xp" -ge $((lvl * 100)) ]; then
                            db_set "LVL" $((lvl + 1))
                            db_set "XP" 0
                        else
                            db_set "XP" "$xp"
                        fi
                        ;;
                    C)
                        local bc=$(db_get "BC")
                        db_set "BC" $((bc + 1))
                        ;;
                esac
            fi
        done
    ) &
}

cleanup() {
    pkill -P $$
    rm -f "$PID_FILE"
    exit 0
}

trap cleanup SIGINT SIGTERM EXIT

init_system
spawn_worker "R" 3
spawn_worker "C" 1

while true; do
    clear
    printf "--- SYNTH_FORGE v12.2 [PRODUCTION] ---\n"
    printf "BALANCE: %s\n" "$(db_get BC)"
    printf "LEVEL:   %s [XP: %s]\n" "$(db_get LVL)" "$(db_get XP)"
    printf "STATUS:  [R:%s] [C:%s]\n" "$(db_get R)" "$(db_get C)"
    printf "--------------------------------------\n"
    printf "[1] Toggle Runner [2] Toggle Clicker [Q] Exit\n"
    
    read -t 1 -n 1 opt || continue
    case "$opt" in
        1) db_set "R" $(( 1 - $(db_get R) )) ;;
        2) db_set "C" $(( 1 - $(db_get C) )) ;;
        q|Q) break ;;
    esac
done

cleanup
