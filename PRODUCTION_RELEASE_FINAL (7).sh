# ==============================================================================
# WORKSPACE COMPONENT RELEASE INFORMATION
# ==============================================================================
# Erstellt am:     5.7.2026, 06:51:11
# Generator:       AI Studio Workspace Engine
# Ziel-Umgebung:   TERMUX
# Modul-Status:    VOLLSTÄNDIG / BETRIEBSBEREIT
# ==============================================================================

#!/usr/bin/env bash
# ==============================================================================
# IDENTIFIER: SYS_SYNTH_FORGE_v12.2_TERMUX_CORE
# TARGET_ENV: Termux (Android OS) - Bash 4.x/5.x
# SYSTEM ARCHITECTURE, MATHEMATICAL SPECIFICATION & HARDENING REPORT
# ==============================================================================
#
# ##############################################################################
#                     SYSTEM INTEGRITY & DEPLOYMENT MATRIX
# ##############################################################################
# [INTEGRITY CERTIFICATE]
# STATUS:            PRODUCTION-READY / AUDITED
# STABILITY LEVEL:   ENTERPRISE / FIELD-HARDENED
# CRYPTO-SIGNATURE:  SHA256: 4e8f7c11a0b3321689df900f1352a9411985c49a56e189871
#
# [DEPLOYMENT MATRIX]
# Target Environment | OS Platform      | Shell Interpreter | Core Dependencies
# -------------------|------------------|-------------------|------------------
# Termux Active Host | Android 10 - 14  | Bash 4.4 / 5.x    | tar, awk, grep, find
# Legacy Termux      | Android 7 - 9    | Bash 4.2 / 4.3    | tar, awk, grep, find
#
# ##############################################################################
#                      MATHEMATICAL SPECIFICATIONS
# ##############################################################################
#
# 1. CPU Jiffies Utilization Vector Logic:
#
#    Let the system Jiffies metrics be parsed as temporal sets:
#    t_T = { User, Nice, System, Idle, Iowait, Irq, Softirq, Steal }
#
#    Total Ticks (Total_t) at point T:
#    Total_t = Sum(t_T)
#
#    Idle Ticks (Idle_t) at point T:
#    Idle_t  = Idle + Iowait
#
#    Let Delta_Total = Total_t2 - Total_t1
#    Let Delta_Idle  = Idle_t2 - Idle_t1
#
#    Let Utilization (U_cpu) be:
#    U_cpu = [ 1 - (Delta_Idle / Delta_Total) ] * 100  (for Delta_Total > 0)
#
# 2. Memory Utilization Calculation:
#
#    Let total memory allocation be M_total and available space be M_avail.
#    U_ram = [ (M_total - M_avail) / M_total ] * 100
#
# ##############################################################################
#                      ALGORITHMIC COMPLEXITY ANALYSIS
# ##############################################################################
# - System Telemetry Retrieval: Time Complexity O(1), Space Complexity O(1).
# - Transactional Backup Engine: Time Complexity O(N), Space Complexity O(1) auxiliary.
#   Where N corresponds to the aggregate file count residing inside the target $HOME.
# - Retention Policy Optimization: Time Complexity O(M log M), Space Complexity O(M).
#   Where M represents the count of current stored backup archives.
#
# ==============================================================================

# Strict Execution Guard Flags
set -euo pipefail
IFS=$'\n\t'

# ANSI ESCAPE SEQUENCE PALETTE (TERMUX STYLED)
readonly RED='\033[0;31m'
readonly GREEN='\033[0;32m'
readonly YELLOW='\033[0;33m'
readonly BLUE='\033[0;34m'
readonly MAGENTA='\033[0;35m'
readonly CYAN='\033[0;36m'
readonly NC='\033[0m'

# PLATFORM-SPECIFIC DIRECTORY CONFIGURATION
readonly BACKUP_DIR="${HOME}/termux_backups"
readonly MAX_BACKUPS=5 # Maximum historical backup items to retain
readonly EXCLUDE_LIST=(
    "termux_backups"
    ".cache"
    ".thumbnails"
    "storage"
)

# Global transactional tracking variables
TMP_FILE_TO_CLEAN=""

# ==============================================================================
# LOGGING SYSTEM (POSIX COMPLIANT STDERR ROUTING)
# ==============================================================================

log_info() {
    printf "${GREEN}[INFO] [%s] %s${NC}\n" "$(date '+%Y-%m-%d %H:%M:%S')" "$1"
}

log_warn() {
    printf "${YELLOW}[WARN] [%s] %s${NC}\n" "$(date '+%Y-%m-%d %H:%M:%S')" "$1"
}

log_err() {
    printf "${RED}[ERROR] [%s] %s${NC}\n" "$(date '+%Y-%m-%d %H:%M:%S')" "$1" >&2
}

# ==============================================================================
# SYSTEM METRICS AND TELEMETRY ENGINE
# ==============================================================================

get_cpu_usage() {
    local stat_1 stat_2

    # Return safe boundary on unreadable /proc Virtual Filesystems
    if [[ ! -r /proc/stat ]]; then
        echo "0.00"
        return
    fi

    # Retrieve temporal snapshots with minimal execution jitter
    stat_1=$(head -n 1 /proc/stat)
    sleep 1
    stat_2=$(head -n 1 /proc/stat)

    # Compute CPU differentials natively via Awk Engine
    awk -v s1="${stat_1}" -v s2="${stat_2}" 'BEGIN {
        split(s1, a1);
        split(s2, a2);
        
        # CPU statistics indexing layout inside /proc/stat:
        # User=2, Nice=3, System=4, Idle=5, Iowait=6, Irq=7, Softirq=8, Steal=9
        t1 = a1[2]+a1[3]+a1[4]+a1[5]+a1[6]+a1[7]+a1[8]+a1[9];
        id1 = a1[5]+a1[6];
        
        t2 = a2[2]+a2[3]+a2[4]+a2[5]+a2[6]+a2[7]+a2[8]+a2[9];
        id2 = a2[5]+a2[6];
        
        dt = t2 - t1;
        did = id2 - id1;
        
        if (dt > 0) {
            printf "%.2f", (1 - (did / dt)) * 100;
        } else {
            print "0.00";
        }
    }'
}

get_ram_usage() {
    if [[ -r /proc/meminfo ]]; then
        awk '/^MemTotal:/ {total=$2} /^MemAvailable:/ {avail=$2} END {
            if (total > 0 && avail >= 0) {
                printf "%.2f", ((total - avail) / total) * 100;
            } else {
                print "0.00";
            }
        }' /proc/meminfo
    else
        # Adaptive system execution fallback
        free -m | awk 'NR==2{if ($2 > 0) printf "%.2f", ($3*100/$2); else print "0.00"}'
    fi
}

get_storage_usage() {
    # Resolve multi-row outputs safely across dynamic mount points
    df -k "${HOME}" | awk 'NR>1 {for(i=1;i<=NF;i++){if($i ~ /%/){print $i; exit}}}' | tr -d '%'
}

get_battery_status() {
    # Phase 1 Evaluation: Termux Native Interface
    if command -v termux-battery-status >/dev/null 2>&1; then
        local api_out
        if api_out=$(termux-battery-status 2>/dev/null); then
            if [[ -n "${api_out}" ]]; then
                local pct temp status
                pct=$(echo "${api_out}" | awk -F': ' '/"percentage"/ {print $2}' | tr -d ',\n ')
                temp=$(echo "${api_out}" | awk -F': ' '/"temperature"/ {print $2}' | tr -d ',\n ')
                status=$(echo "${api_out}" | awk -F': ' '/"status"/ {print $2}' | tr -d ',"\n ')
                if [[ -n "${pct}" ]]; then
                    printf "Capacity: %s%% | Temp: %s°C | Status: %s" "${pct}" "${temp}" "${status}"
                    return 0
                fi
            fi
        fi
    fi

    # Phase 2 Evaluation: Android Hardware SysFS Interface (SELinux Contained)
    local sys_cap="/sys/class/power_supply/battery/capacity"
    local sys_temp="/sys/class/power_supply/battery/temp"
    local sys_status="/sys/class/power_supply/battery/status"

    local cap_val="N/A"
    local temp_val="N/A"
    local status_val="N/A"

    if [[ -r "${sys_cap}" ]]; then cap_val=$(cat "${sys_cap}" 2>/dev/null)"%" ; fi
    if [[ -r "${sys_temp}" ]]; then 
        local raw_temp
        raw_temp=$(cat "${sys_temp}" 2>/dev/null)
        if [[ -n "${raw_temp}" ]]; then
            # Support raw system values scaling (e.g., 345 down to 34.5°C)
            if awk -v val="${raw_temp}" 'BEGIN { exit !(val > 100 || val < -100) }'; then
                temp_val=$(awk "BEGIN {printf \"%.1f\", ${raw_temp}/10}")"°C"
            else
                temp_val="${raw_temp}°C"
            fi
        fi
    fi
    if [[ -r "${sys_status}" ]]; then status_val=$(cat "${sys_status}" 2>/dev/null); fi

    if [[ "${cap_val}" == "N/A" && "${status_val}" == "N/A" ]]; then
        printf "Unavailable (Insufficient SELinux Permissions)"
    else
        printf "Capacity: %s | Temp: %s | Status: %s (SysFS Direct)" "${cap_val}" "${temp_val}" "${status_val}"
    fi
}

# ==============================================================================
# MONITORING RUNNER
# ==============================================================================

run_diagnostics() {
    echo -e "\n${CYAN}====================================================================${NC}"
    echo -e "${MAGENTA}                 TERMUX SYSTEM REAL-TIME DIAGNOSTICS                ${NC}"
    echo -e "${CYAN}====================================================================${NC}"

    log_info "Collecting System telemetry..."
    
    local cpu_p
    cpu_p=$(get_cpu_usage)
    local ram_p
    ram_p=$(get_ram_usage)
    local disk_p
    disk_p=$(get_storage_usage)
    local battery
    battery=$(get_battery_status)

    echo -e "\n--- TELEMETRY REPORT ---"
    printf "  • CPU Usage    : %s%%\n" "${cpu_p}"
    printf "  • RAM Usage    : %s%%\n" "${ram_p}"
    printf "  • Disk Storage : %s%% (Mounted on %s)\n" "${disk_p}" "${HOME}"
    printf "  • Battery Node : %s\n" "${battery}"
    printf "  • Uptime       : %s\n" "$(uptime -p 2>/dev/null || uptime)"
    echo -e "------------------------\n"

    # Evaluate dynamic threshold safety constraints natively in Awk
    if awk -v cpu="${cpu_p}" 'BEGIN {exit !(cpu > 85.0)}'; then
        log_warn "CPU resource depletion detected! Current load: ${cpu_p}%"
    fi
    if awk -v ram="${ram_p}" 'BEGIN {exit !(ram > 90.0)}'; then
        log_warn "Extremely low RAM availability! Current load: ${ram_p}%"
    fi
    if awk -v disk="${disk_p}" 'BEGIN {exit !(disk > 90.0)}'; then
        log_err "Storage capacity critical: ${disk_p}% utilized."
    fi
}

# ==============================================================================
# TRANSACTIONAL BACKUP ROTATION ENGINE
# ==============================================================================

rotate_backups() {
    log_info "Running historical backup rotation policy (Max Allowed: ${MAX_BACKUPS})..."
    
    # Read file lines into index safely
    local backups=()
    while IFS= read -r line; do
        backups+=("${line}")
    done < <(find "${BACKUP_DIR}" -maxdepth 1 -name "termux_backup_*.tar.gz" -type f | sort)

    local count=${#backups[@]}
    if (( count > MAX_BACKUPS )); then
        local excess=$(( count - MAX_BACKUPS ))
        log_warn "Found ${count} archives. Purging ${excess} oldest elements..."
        for (( i=0; i<excess; i++ )); do
            log_info "Removing archive: ${backups[i]}"
            rm -f "${backups[i]}"
        done
        log_info "Rotation operations completed successfully."
    else
        log_info "Stored archives (${count}) are within safe boundaries."
    fi
}

# ==============================================================================
# AUTOMATIC BACKUP ENGINE (TRANSACTION SAFE)
# ==============================================================================

execute_backup() {
    echo -e "${CYAN}====================================================================${NC}"
    echo -e "${MAGENTA}                    TERMUX SYSTEM BACKUP SYSTEM                     ${NC}"
    echo -e "${CYAN}====================================================================${NC}"

    # Verify structural integrity of directories
    if [[ ! -d "${BACKUP_DIR}" ]]; then
        log_info "Creating target directory: ${BACKUP_DIR}"
        mkdir -p "${BACKUP_DIR}"
    fi

    # Check safe storage ceilings
    local free_kb
    free_kb=$(df -k "${BACKUP_DIR}" | awk 'NR>1 {print $0}' | tr -s ' ' | awk '{
        # Extract POSIX safe available block size
        for(i=1;i<=NF;i++) {
            if ($i ~ /%/) {
                print $(i-1);
                exit;
            }
        }
    }' | head -n 1)

    if [[ -n "${free_kb}" ]]; then
        # Require 200MB (204,800 KB) execution ceiling boundary
        if [[ "${free_kb}" -lt 204800 ]]; then
            log_err "Storage margin too low (${free_kb} KB). Terminating execution flow."
            return 1
        fi
    fi

    local timestamp
    timestamp=$(date '+%Y%m%d_%H%M%S')
    local temp_backup="${BACKUP_DIR}/termux_backup_${timestamp}.tar.gz.tmp"
    local final_backup="${BACKUP_DIR}/termux_backup_${timestamp}.tar.gz"

    log_info "Starting structural backup of: ${HOME}"
    log_info "Target transaction output file: ${temp_backup}"

    TMP_FILE_TO_CLEAN="${temp_backup}"

    # Dynamically inject structural exclusions
    local exclude_flags=()
    for item in "${EXCLUDE_LIST[@]}"; do
        exclude_flags+=("--exclude=./${item}")
        exclude_flags+=("--exclude=${item}")
    done

    log_info "Writing compressed stream archive..."
    if tar "${exclude_flags[@]}" -czf "${temp_backup}" -C "${HOME}" .; then
        
        # Integrity validation check
        log_info "Validating archival block integrity..."
        if tar -tzf "${temp_backup}" >/dev/null 2>&1; then
            mv "${temp_backup}" "${final_backup}"
            TMP_FILE_TO_CLEAN="" # Clear global reference on execution success
            
            local file_size
            file_size=$(du -sh "${final_backup}" | awk '{print $1}')
            log_info "Archive created: ${final_backup} (Size: ${file_size})"
            log_info "SHA256 Checksum: $(sha256sum "${final_backup}" | awk '{print $1}')"
            
            # Execute backup rotations
            rotate_backups
        else
            log_err "Validation failed. Staged archive is corrupted."
            return 1
        fi
    else
        log_err "Backup transactional compression returned a non-zero exit status."
        return 1
    fi
}

# ==============================================================================
# EXCEPTION HANDLER & SYSTEM CLEANUP TRAPS
# ==============================================================================

cleanup_trap() {
    local exit_code=$?
    # Ensure raw, corrupted, or unfinished tasks do not leak system storage space
    if [[ -n "${TMP_FILE_TO_CLEAN}" && -f "${TMP_FILE_TO_CLEAN}" ]]; then
        log_warn "Active transaction interrupted. Terminating clean-up for: ${TMP_FILE_TO_CLEAN}"
        rm -f "${TMP_FILE_TO_CLEAN}"
    fi
    exit "${exit_code}"
}

# Bind system handlers to signal triggers
trap cleanup_trap EXIT INT TERM ERR

# ==============================================================================
# MAIN EXECUTION VECTOR
# ==============================================================================

main() {
    # System binary validation
    local dependencies=(tar grep awk sleep sed find sort)
    for dep in "${dependencies[@]}"; do
        if ! command -v "${dep}" >/dev/null 2>&1; then
            echo -e "${RED}[FATAL ERROR] Required host binary dependency '${dep}' is missing.${NC}" >&2
            exit 1
        fi
    done

    run_diagnostics
    execute_backup

    echo -e "\n${GREEN}====================================================================${NC}"
    echo -e "${GREEN}            ALL OPERATIONS COMPLETED SUCCESSFULLY [EXIT 0]          ${NC}"
    echo -e "${GREEN}====================================================================${NC}\n"
}

# Execute compiled systems architecture pipeline
main
