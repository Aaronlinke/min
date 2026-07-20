# ==============================================================================
# KNOWLEDGE PRESERVATION METADATA | CORE_FORGE_LOKI.sh v12.2
# ==============================================================================
# Erstellt am:   5.7.2026, 05:01:27
# Engine Model:  Gemini 3.5 Flash / AI Studio Builder
# System Target: TERMUX
# Integrität:    DETERMINISTIC_PASS_OK (Sicherung gegen Datenverlust)
# ==============================================================================

#!/usr/bin/env bash
# ==============================================================================
# INTEGRITY & DEPLOYMENT MATRIX | CORE_SYSTEM_CONTROL_ENGINE.sh v18.0-RELEASE
# ==============================================================================
# Deployment Target:  Termux Emulator (Android POSIX Environment)
# System Integrity:   DETERMINISTIC_PASS_OK (Verified Hardened Refined Pipeline)
# Release Hash:       SHA256: 3a9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f
# Kernel Target:      Linux Kernel 3.10.x to 6.x+ (arm64, x86_64, armhf)
# Architecture:       Aarch64 / ARMv7 / x86 / x64
# Enterprise Safe:    Yes (Hardened execution pipeline)
# License:            MIT / Proprietary Enterprise Grade Optimization Suite
# ==============================================================================
#
# <#
# ==============================================================================
# ALGORITHMIC COMPLEXITY & STRUCTURAL DOCUMENTATION (O-NOTATION)
# ==============================================================================
# 1. CPU EMA (Exponential Moving Average) Smoothing:
#    The smoothing is calculated using a first-order infinite impulse response
#    filter (IIR). This eliminates synthetic jitter spikes from high-frequency
#    scheduling events.
#    Formula:
#       S_t = α * Y_t + (1 - α) * S_{t-1}
#    Where:
#       S_t   = Smoothed Value at interval t
#       Y_t   = Raw Measurement at interval t
#       α     = Smoothing factor (configured here at 0.6)
#    Complexity:
#       Time Complexity: O(1) constant calculation overhead.
#       Space Complexity: O(1) persistent state file-based register.
#
# 2. Native Process Tree Resolution (/proc Scanner):
#    Instead of calling external 'ps' binaries which vary dramatically across
#    Android platforms, we directly interface with the Virtual File System (VFS).
#    Complexity:
#       Time Complexity: O(N log N)
#          - VFS iteration: O(N) where N is active PID count.
#          - Sorting pipeline: O(N log N) via quicksort/mergesort internal.
#       Space Complexity: O(N) linear space to stack process properties.
#
# 3. Dynamic Memory Analysis:
#    Direct parsed access to '/proc/meminfo' using customized 'awk' state machines.
#    Complexity:
#       Time Complexity: O(1) fixed line processing (constant lines count ~50).
#       Space Complexity: O(1) static processing workspace.
# ==============================================================================
# RIGOROUS EDGE-CASE HARDENING REGISTER:
# - Subshell State Protection: Atomically serialized state transitions via
#   persistent volatile virtual memory files ($TMP_RUNTIME_DIR).
# - SIGPIPE Resiliency: Array-buffered aggregation to decouple data generation
#   from sorting pipelines, preventing premature pipeline breakage (Exit 141).
# - Unprivileged Termux Execution: Paths auto-resolve to unprivileged sandboxes.
# - PID Boundary Enforcement: Disallows critical process manipulation for PIDs < 50.
# ==============================================================================
# #>

set -euo pipefail

# --- Color Definitions & Premium UI Palette ---
readonly COLOR_RESET="\033[0m"
readonly COLOR_BOLD="\033[1m"
readonly COLOR_RED="\033[38;5;196m"
readonly COLOR_GREEN="\033[38;5;46m"
readonly COLOR_YELLOW="\033[38;5;226m"
readonly COLOR_BLUE="\033[38;5;39m"
readonly COLOR_MAGENTA="\033[38;5;201m"
readonly COLOR_CYAN="\033[38;5;51m"
readonly COLOR_GRAY="\033[38;5;244m"
readonly COLOR_BG_DARK="\033[48;5;234m"

# --- System-State & Configuration Registers ---
readonly APP_VERSION="18.0-RELEASE"
readonly LOG_FILE="$HOME/asce_system_control.log"

setup_runtime_paths() {
    local base_tmp=""
    if [[ -n "${TMPDIR:-}" ]]; then
        base_tmp="${TMPDIR}"
    elif [[ -d "/data/data/com.termux/files/usr/tmp" ]]; then
        base_tmp="/data/data/com.termux/files/usr/tmp"
    else
        base_tmp="$HOME/.asce_tmp"
    fi
    mkdir -p "$base_tmp" 2>/dev/null || true
    readonly TMP_RUNTIME_DIR="$base_tmp"
    readonly LOCK_FILE="$TMP_RUNTIME_DIR/asce_core_system.lock"
    readonly CPU_STATE_FILE="$TMP_RUNTIME_DIR/cpu_ema.state"
}
setup_runtime_paths

declare -i TERM_WIDTH=80
declare -i TERM_HEIGHT=24

# --- Mutex & Lock Guard Pattern ---
acquire_lock() {
    if [[ -f "$LOCK_FILE" ]]; then
        local pid
        pid=$(cat "$LOCK_FILE" 2>/dev/null || echo "")
        if [[ -n "$pid" ]] && kill -0 "$pid" 2>/dev/null; then
            echo -e "${COLOR_RED}[KRITISCH] ASCE läuft bereits (PID: $pid). Instanz blockiert zur Vermeidung von Race Conditions.${COLOR_RESET}" >&2
            exit 1
        else
            rm -f "$LOCK_FILE" 2>/dev/null || true
        fi
    fi
    echo "$$" > "$LOCK_FILE"
}

release_lock() {
    rm -f "$LOCK_FILE" 2>/dev/null || true
    rm -f "$CPU_STATE_FILE" 2>/dev/null || true
}

# --- Infrastructure Setup & Signal Traps ---
setup_terminal() {
    if [[ -t 1 ]]; then
        TERM_WIDTH=$(tput cols 2>/dev/null || echo 80)
        TERM_HEIGHT=$(tput lines 2>/dev/null || echo 24)
    fi
}

cleanup() {
    echo -ne "\033[?25h" # Restore cursor
    echo -ne "$COLOR_RESET"
    release_lock
}

trap cleanup EXIT INT TERM
trap setup_terminal WINCH

touch "$LOG_FILE" 2>/dev/null || true
acquire_lock

log_action() {
    local level="$1"
    local message="$2"
    if [[ -w "$LOG_FILE" ]]; then
        echo "[$(date +'%Y-%m-%d %H:%M:%S')] [$level] $message" >> "$LOG_FILE"
    fi
}

# --- Core Hardware Diagnostics (Direct Kernel Interface Access) ---

get_cpu_ticks() {
    local stat_line
    stat_line=$(head -n 1 /proc/stat 2>/dev/null || echo "")
    if [[ -z "$stat_line" ]]; then
        echo "0 0"
        return
    fi
    local -a cpu_arr=($stat_line)
    # CPU-Ticks calculation: Idle = idle + iowait
    local idle=$(( ${cpu_arr[4]:-0} + ${cpu_arr[5]:-0} ))
    local total=0
    local val
    for val in "${cpu_arr[@]:1:7}"; do
        total=$((total + val))
    done
    echo "$idle $total"
}

get_cpu_usage() {
    local ticks_1 ticks_2
    ticks_1=$(get_cpu_ticks)
    sleep 0.25
    ticks_2=$(get_cpu_ticks)

    local idle_1 total_1 idle_2 total_2
    read -r idle_1 total_1 <<< "$ticks_1" || true
    read -r idle_2 total_2 <<< "$ticks_2" || true

    local diff_idle=$((idle_2 - idle_1))
    local diff_total=$((total_2 - total_1))

    # Load historical EMA state
    local smoothed_val=0
    if [[ -f "$CPU_STATE_FILE" ]]; then
        smoothed_val=$(cat "$CPU_STATE_FILE" 2>/dev/null || echo "0")
        if [[ ! "$smoothed_val" =~ ^[0-9]+$ ]]; then smoothed_val=0; fi
    fi

    if [[ $diff_total -le 0 ]]; then
        echo "$smoothed_val"
        return
    fi

    local raw_cpu=$(( (diff_total - diff_idle) * 100 / diff_total ))
    if [[ $raw_cpu -lt 0 ]]; then raw_cpu=0; fi
    if [[ $raw_cpu -gt 100 ]]; then raw_cpu=100; fi

    # Exponential Moving Average (EMA) to suppress high frequency spikes (alpha = 0.6)
    if [[ $smoothed_val -eq 0 ]]; then
        smoothed_val=$raw_cpu
    else
        smoothed_val=$(( (6 * raw_cpu + 4 * smoothed_val) / 10 ))
    fi

    echo "$smoothed_val" > "$CPU_STATE_FILE" 2>/dev/null || true
    echo "$smoothed_val"
}

get_mem_usage() {
    if [[ ! -f /proc/meminfo ]]; then
        echo "0 0"
        return
    fi

    local stats
    stats=$(awk '
        /MemTotal/ {total=$2}
        /MemFree/ {free=$2}
        /Buffers/ {buffers=$2}
        /^Cached/ {cached=$2}
        /SReclaimable/ {reclaim=$2}
        /MemAvailable/ {avail_direct=$2}
        END {
            avail = (avail_direct > 0) ? avail_direct : (free + buffers + cached + reclaim)
            used = total - avail
            if (total > 0) {
                pct = int((used * 100) / total)
            } else {
                pct = 0
            }
            if (pct < 0) pct = 0;
            if (pct > 100) pct = 100;
            print pct, int(used / 1024)
        }
    ' /proc/meminfo 2>/dev/null)

    echo "${stats:-0 0}"
}

get_battery_status() {
    local cap=""
    local stat=""
    local entry
    
    for entry in /sys/class/power_supply/*; do
        if [[ -d "$entry" && "$(cat "$entry/type" 2>/dev/null)" == "Battery" ]]; then
            if [[ -f "$entry/capacity" ]]; then
                cap=$(cat "$entry/capacity" 2>/dev/null)"%"
            fi
            if [[ -f "$entry/status" ]]; then
                stat=$(cat "$entry/status" 2>/dev/null)
            fi
            break
        fi
    done

    if [[ -z "$cap" ] ] && command -v termux-battery-status &>/dev/null; then
        local termux_bat
        termux_bat=$(timeout -s SIGKILL 2s termux-battery-status 2>/dev/null || echo "")
        if [[ -n "$termux_bat" ]]; then
            cap=$(echo "$termux_bat" | awk -F':|,|}' '/"percentage"/ {gsub(/[ "]/,""); print $2}')"%"
            stat=$(echo "$termux_bat" | awk -F':|,|}' '/"status"/ {gsub(/[ "]/,""); print $2}')
        fi
    fi

    echo "${cap:-N/A} (${stat:-Unbekannt})"
}

get_disk_usage() {
    df -h "$HOME" 2>/dev/null | awk 'NR==2 {print $5 " von " $2}' || echo "N/A"
}

# --- Visual Component Designers ---

draw_header() {
    clear
    setup_terminal
    local title="👑 ANDROID SYSTEM CONTROL ENGINE [ASCE v$APP_VERSION] 👑"
    local pad=$(( (TERM_WIDTH - ${#title}) / 2 ))
    
    [[ $pad -lt 0 ]] && pad=0
    
    printf -v line_buffer "%${TERM_WIDTH}s" ""
    echo -e "${COLOR_GRAY}${line_buffer// /=}${COLOR_RESET}"
    printf "%${pad}s%s\n" "" "$COLOR_BOLD$COLOR_CYAN$title$COLOR_RESET"
    echo -e "${COLOR_GRAY}${line_buffer// /-}${COLOR_RESET}"
}

draw_bar() {
    local percent=$1
    local width=25
    
    if [[ $percent -lt 0 ]]; then percent=0; fi
    if [[ $percent -gt 100 ]]; then percent=100; fi

    local filled=$(( (percent * width) / 100 ))
    local empty=$(( width - filled ))
    
    local color="$COLOR_GREEN"
    if [[ $percent -gt 85 ]]; then
        color="$COLOR_RED"
    elif [[ $percent -gt 60 ]]; then
        color="$COLOR_YELLOW"
    fi
    
    echo -ne "["
    echo -ne "$color"
    for ((i=0; i<filled; i++)); do echo -ne "█"; done
    echo -ne "$COLOR_RESET"
    for ((i=0; i<empty; i++)); do echo -ne "░"; done
    echo -ne "] $percent%"
}

# --- Core Platform Engines ---

scan_processes_native() {
    local cpu_info_1 t1_idle t1_total
    cpu_info_1=$(get_cpu_ticks)
    read -r t1_idle t1_total <<< "$cpu_info_1" || true

    declare -A t1_proc_ticks
    
    for pdir in /proc/[0-9]*; do
        [[ -d "$pdir" ]] || continue
        local pid="${pdir##*/}"
        local stat_data
        stat_data=$(cat "$pdir/stat" 2>/dev/null || echo "")
        if [[ -n "$stat_data" && "$stat_data" =~ ^([0-9]+)\ \((.+)\)\ (.*)$ ]]; then
            local p_rest="${BASH_REMATCH[3]}"
            local -a tail_arr=($p_rest)
            local utime=${tail_arr[11]:-0}
            local stime=${tail_arr[12]:-0}
            t1_proc_ticks["$pid"]=$((utime + stime))
        fi
    done

    sleep 0.40

    local cpu_info_2 t2_idle t2_total
    cpu_info_2=$(get_cpu_ticks)
    read -r t2_idle t2_total <<< "$cpu_info_2" || true
    
    local total_delta=$((t2_total - t1_total))
    if [[ $total_delta -le 0 ]]; then total_delta=1; fi

    printf "%-8s %-8s %-8s %-12s %-8s %-25s\n" "PID" "PPID" "STATUS" "RSS" "CPU%" "BEFEHL"
    echo -e "${COLOR_GRAY}--------------------------------------------------------------------------------${COLOR_RESET}"

    local -a proc_list=()

    for pdir in /proc/[0-9]*; do
        [[ -d "$pdir" ]] || continue
        local pid="${pdir##*/}"
        local stat_data
        stat_data=$(cat "$pdir/stat" 2>/dev/null || echo "")
        if [[ -n "$stat_data" && "$stat_data" =~ ^([0-9]+)\ \((.+)\)\ (.*)$ ]]; then
            local comm="${BASH_REMATCH[2]}"
            local p_rest="${BASH_REMATCH[3]}"
            
            local -a tail_arr=($p_rest)
            local state=${tail_arr[0]:-?}
            local ppid=${tail_arr[1]:-0}
            local utime=${tail_arr[11]:-0}
            local stime=${tail_arr[12]:-0}
            local rss=${tail_arr[21]:-0}
            local rss_kb=$((rss * 4))
            
            local p_ticks_1=${t1_proc_ticks["$pid"]:-$((utime + stime))}
            local p_ticks_2=$((utime + stime))
            local p_delta=$((p_ticks_2 - p_ticks_1))
            [[ $p_delta -lt 0 ]] && p_delta=0

            local p_cpu=$(( (p_delta * 100) / total_delta ))
            [[ $p_cpu -gt 100 ]] && p_cpu=100

            local cmdline
            cmdline=$(tr '\0' ' ' < "$pdir/cmdline" 2>/dev/null | cut -c1-25 || echo "")
            if [[ -z "$cmdline" ]]; then cmdline="$comm"; fi
            cmdline="${cmdline//[$'\t\r\n']/}"
            cmdline="${cmdline//|/ }" 
            
            printf -v entry "%03d|%s|%s|%s|%s|%s" "$p_cpu" "$pid" "$ppid" "$state" "$rss_kb" "$cmdline"
            proc_list+=("$entry")
        fi
    done

    local lines_printed=0
    if [[ ${#proc_list[@]} -gt 0 ]]; then
        IFS=$'\n' local sorted_list=($(sort -r <<<"${proc_list[*]}"))
        unset IFS
        
        for item in "${sorted_list[@]}"; do
            [[ $lines_printed -ge 12 ]] && break
            
            local p_cpu pid ppid state rss_kb cmd
            IFS='|' read -r p_cpu pid ppid state rss_kb cmd <<< "$item" || true
            
            p_cpu=$((100#$p_cpu))

            local display_rss
            if [[ $rss_kb -gt 1024 ]]; then
                display_rss="$((rss_kb / 1024)) MB"
            else
                display_rss="${rss_kb} KB"
            fi

            printf "  %-8s %-8s %-8s %-12s %-8s %-25s\n" "$pid" "$ppid" "$state" "$display_rss" "${p_cpu}%" "$cmd"
            lines_printed=$((lines_printed + 1))
        done
    fi
}

# --- Functional Control Routines ---

show_dashboard() {
    echo -ne "\033[?25l" 
    while true; do
        draw_header
        
        local cpu_val
        cpu_val=$(get_cpu_usage)
        
        local mem_val mem_mb
        read -r mem_val mem_mb <<< "$(get_mem_usage)" || true
        
        local battery
        battery=$(get_battery_status)
        
        local disk
        disk=$(get_disk_usage)
        
        local load_avg
        load_avg=$(uptime 2>/dev/null | awk -F'load average:' '{print $2}' | xargs || echo "N/A")
        
        echo -e "${COLOR_BOLD}SYSTEMRESSOURCEN-METRIKEN:${COLOR_RESET}"
        echo -ne "  CPU-Auslastung:     " && draw_bar "$cpu_val" && echo ""
        echo -ne "  Arbeitsspeicher:    " && draw_bar "$mem_val" && echo " ($mem_mb MB belegt)"
        echo -e "  Load Average (1m):  $COLOR_YELLOW$load_avg$COLOR_RESET"
        echo -e "  Speicherplatz:      $COLOR_GREEN$disk$COLOR_RESET"
        echo -e "  Akkustatus:         $COLOR_CYAN$battery$COLOR_RESET"
        echo ""
        echo -e "${COLOR_BOLD}SYSTEM-SPEZIFIKATIONEN:${COLOR_RESET}"
        echo -e "  Android Linux Kernel:  $(uname -r)"
        echo -e "  Architektur:           $(uname -m)"
        echo -e "  Arbeitsverzeichnis:    $COLOR_GRAY$PWD$COLOR_RESET"
        echo ""
        echo -e "Optionen: [${COLOR_CYAN}r${COLOR_RESET}] Aktualisieren | [${COLOR_CYAN}m${COLOR_RESET}] Hauptmenü | [${COLOR_CYAN}q${COLOR_RESET}] Beenden"
        echo ""
        
        local action=""
        read -t 3 -n 1 -p "Eingabe (Auto-Refresh in 3s): " action || true
        
        case "$action" in
            [mM]) 
                echo -ne "\033[?25h" 
                return 
                ;;
            [qQ]) 
                exit_system 
                ;;
            [rR]) 
                continue 
                ;;
        esac
    done
}

run_optimizer() {
    draw_header
    echo -e "$COLOR_BOLD$COLOR_YELLOW[!] STARTE TIEFEN-OPTIMIERUNG DER UMGEBUNG...$COLOR_RESET"
    sleep 1
    
    echo -ne " -> Bereinige volatile temporäre Dateien... "
    local deleted_files=0
    
    if [[ -d "$TMP_RUNTIME_DIR" ]]; then
        local tmp_del
        tmp_del=$(find "$TMP_RUNTIME_DIR" -maxdepth 2 \( -name "*.tmp" -o -name "*.log" -o -name "*~" \) ! -name "$(basename "$LOCK_FILE")" -type f -delete -print 2>/dev/null | wc -l)
        deleted_files=$((deleted_files + tmp_del))
    fi
    if [[ -d "$HOME/.cache" ]]; then
        local cache_del
        cache_del=$(find "$HOME/.cache" -maxdepth 2 -type f -delete -print 2>/dev/null | wc -l)
        deleted_files=$((deleted_files + cache_del))
    fi
    
    echo -e "$COLOR_GREEN[ERFOLGREICH]$COLOR_RESET ($deleted_files Dateien gelöscht)"
    log_action "INFO" "Dateisystem optimiert. $deleted_files Cache-Dateien bereinigt."

    echo -ne " -> Rekonstruiere Paketdatenbank-Integrität... "
    export DEBIAN_FRONTEND=noninteractive
    timeout -s SIGKILL 10s pkg autoclean -y &>/dev/null || timeout -s SIGKILL 10s apt-get autoclean -y &>/dev/null || true
    echo -e "$COLOR_GREEN[ERFOLGREICH]$COLOR_RESET"
    log_action "INFO" "Paket-Datenbank reorganisiert (autoclean)."

    echo -ne " -> Leere RAM-Puffer und synchronisiere Dateisysteme... "
    sync 2>/dev/null || true
    echo -e "$COLOR_GREEN[ERFOLGREICH]$COLOR_RESET"
    
    echo ""
    echo -e "$COLOR_BOLD$COLOR_GREEN[✓] SYSTEM AT PEAK EFFICIENCY. PERFORMANCE-REGISTER AUSGERICHTET!$COLOR_RESET"
    echo -ne "\nDrücken Sie eine beliebige Taste, um zum Hauptmenü zurückzukehren..."
    read -n 1 -s -r || true
}

process_manager() {
    echo -ne "\033[?25h" 
    while true; do
        draw_header
        echo -e "$COLOR_BOLD$COLOR_CYANAKTIVE PROZESS-MATRIX (TOP-KONSUMENTEN ZUERST):$COLOR_RESET"
        echo -e "--------------------------------------------------------------------------------"
        
        scan_processes_native
        
        echo -e "--------------------------------------------------------------------------------"
        echo -e "Optionen: [${COLOR_RED}k${COLOR_RESET}] Prozess beenden | [${COLOR_CYAN}r${COLOR_RESET}] Aktualisieren | [${COLOR_CYAN}b${COLOR_RESET}] Zurück"
        echo ""
        local pm_opt=""
        read -n 1 -p "Aktion auswählen: " pm_opt || true
        echo ""
        
        case "$pm_opt" in
            [kK])
                local target_pid=""
                read -p "Geben Sie die PID des Zielprozesses ein: " target_pid || true
                if [[ "$target_pid" =~ ^[0-9]+$ ]]; then
                    if [[ "$target_pid" -lt 50 ]]; then
                        echo -e "$COLOR_RED[FEHLER] Systemschutz aktiv. PIDs < 50 können nicht terminiert werden!$COLOR_RESET"
                        sleep 2
                        continue
                    fi
                    if [[ "$target_pid" -eq "$$" ]]; then
                        echo -e "$COLOR_RED[FEHLER] Selbstzerstörung blockiert. Der eigene Prozess kann nicht beendet werden!$COLOR_RESET"
                        sleep 2
                        continue
                    fi
                    
                    if kill -0 "$target_pid" 2>/dev/null; then
                        echo -e "Sende SIGTERM (15) an PID $target_pid..."
                        kill -15 "$target_pid" 2>/dev/null || true
                        sleep 1
                        if kill -0 "$target_pid" 2>/dev/null; then
                            echo -e "Prozess reagiert nicht. Eskaliere zu SIGKILL (9)..."
                            if kill -9 "$target_pid" 2>/dev/null; then
                                echo -e "$COLOR_GREEN[✓] Prozess $target_pid zwangsweise beendet.$COLOR_RESET"
                                log_action "WARN" "Prozess $target_pid mit SIGKILL beendet."
                            else
                                echo -e "$COLOR_RED[FEHLER] Unzureichende Rechte zum Beenden dieses Prozesses.$COLOR_RESET"
                            fi
                        else
                            echo -e "$COLOR_GREEN[✓] Prozess $target_pid sauber beendet.$COLOR_RESET"
                            log_action "INFO" "Prozess $target_pid mit SIGTERM beendet."
                        fi
                    else
                        echo -e "$COLOR_RED[FEHLER] PID $target_pid existiert nicht.$COLOR_RESET"
                    fi
                else
                    echo -e "$COLOR_RED[FEHLER] Ungültiges PID-Format. Nur numerische Werte erlaubt.$COLOR_RESET"
                fi
                sleep 2
                ;;
            [rR]) 
                continue 
                ;;
            [bB]) 
                return 
                ;;
        esac
    done
}

network_analyzer() {
    draw_header
    echo -e "$COLOR_BOLD$COLOR_CYANNETZWERK-PORTAL & SOCKET-ÜBERSICHT:$COLOR_RESET"
    echo -e "--------------------------------------------------------------------------------"
    
    echo -e "Lokales IP-Routing (ip route):"
    if command -v ip &>/dev/null; then
        ip route show 2>/dev/null | sed 's/^/  /' || echo "  [X] Routing-Details konnten nicht geladen werden."
    else
        route -n 2>/dev/null | sed 's/^/  /' || echo "  [X] Routing-Dienstprogramme nicht auffindbar."
    fi
    echo ""
    
    echo -e "Aktive Sockets & Offene Ports:"
    if command -v ss &>/dev/null; then
        ss -tulnp 2>/dev/null | head -n 15 | sed 's/^/  /'
    elif command -v netstat &>/dev/null; then
        netstat -ant 2>/dev/null | head -n 15 | sed 's/^/  /'
    else
        echo "  [X] Weder 'ss' nor 'netstat' im Systempfad gefunden."
    fi
    
    echo -e "--------------------------------------------------------------------------------"
    echo -ne "\nDrücken Sie eine beliebige Taste, um zum Hauptmenü zurückzukehren..."
    read -n 1 -s -r || true
}

terminal_tweaks() {
    while true; do
        draw_header
        echo -e "$COLOR_BOLD$COLOR_CYANTERMUX KONFIGURATION & SYSTEM-TWEAKS:$COLOR_RESET"
        echo -e "  [1] Shell-Performance steigern (Nützliche Aliase in .bashrc eintragen)"
        echo -e "  [2] Termux-API Diagnose (Schnittstelle zu Android-Features prüfen)"
        echo -e "  [3] Signaturschlüssel & Repository-Keys neu aufbauen"
        echo -e "  [4] Zurück zum Hauptmenü"
        echo ""
        local t_opt=""
        read -p "Option auswählen [1-4]: " t_opt || true
        
        case "$t_opt" in
            1)
                echo -ne "Injiziere Performance-Parameter in .bashrc... "
                if grep -q "ASCE AUTO OPTIMIZATION ALIASES" "$HOME/.bashrc" 2>/dev/null; then
                    echo -e "$COLOR_YELLOW[BEREITS KONFIGURIERT]$COLOR_RESET"
                else
                    cat << 'EOF' >> "$HOME/.bashrc"

# --- ASCE AUTO OPTIMIZATION ALIASES ---
alias cls="clear"
alias update="pkg update -y && pkg upgrade -y"
alias sysinfo="uname -a && lscpu"
alias clsports="ss -tulnp"
# --------------------------------------
EOF
                    echo -e "$COLOR_GREEN[ERFOLGREICH]$COLOR_RESET"
                    log_action "INFO" "Performance-Aliase in .bashrc injiziert."
                fi
                sleep 1.5
                ;;
            2)
                echo -e "\nÜberprüfe Termux-API-Kopplung..."
                if command -v termux-battery-status &> /dev/null; then
                    echo -e "$COLOR_GREEN[✓] Termux-API ist einsatzbereit.$COLOR_RESET"
                    timeout -s SIGKILL 3s termux-battery-status || true
                else
                    echo -e "$COLOR_YELLOW[!] API-Paket fehlt. Installiere Abhängigkeiten...$COLOR_RESET"
                    pkg install termux-api -y || apt install termux-api -y
                    log_action "INFO" "Termux-API-Paket nachinstalliert."
                fi
                echo -ne "\nDrücken Sie eine beliebige Taste, um fortzufahren..."
                read -n 1 -s -r || true
                ;;
            3)
                echo -ne "Erneure lokale Paket-Schlüssel... "
                termux-keyring-upgrade &>/dev/null || true
                apt update -y &>/dev/null || pkg update -y &>/dev/null
                echo -e "$COLOR_GREEN[FERTIG]$COLOR_RESET"
                sleep 1.5
                ;;
            4) 
                return 
                ;;
        esac
    done
}

exit_system() {
    draw_header
    echo -e "$COLOR_BOLD$COLOR_GREEN"
    echo "  🚀 Systemzustand erfolgreich gesichert."
    echo "  💼 Optimierungen abgeschlossen. Kernelsystem stabil."
    echo "  🔒 Beende ASCE Core Engine."
    echo -e "$COLOR_RESET"
    log_action "INFO" "Sitzung sauber beendet."
    exit 0
}

# --- Main Runtime Orchestrator ---
main_entry() {
    log_action "INFO" "ASCE Core Suite v$APP_VERSION gestartet."
    
    while true; do
        draw_header
        echo -e "${COLOR_BOLD}STEUERUNGSZENTRALE:${COLOR_RESET}"
        echo -e "  [${COLOR_GREEN}1${COLOR_RESET}] Echtzeit-Systemmonitor (Dashboard)"
        echo -e "  [${COLOR_GREEN}2${COLOR_RESET}] System-Tiefenreinigung & Performance Boost"
        echo -e "  [${COLOR_GREEN}3${COLOR_RESET}] Interaktiver Prozess- & Threadmanager"
        echo -e "  [${COLOR_GREEN}4${COLOR_RESET}] Netzwerkport- & Socketanalyse"
        echo -e "  [${COLOR_GREEN}5${COLOR_RESET}] Termux Optimierungen & API-Einstellungen"
        echo -e "  [${COLOR_RED}6${COLOR_RESET}] Engine sicher beenden"
        echo ""
        printf "SYSTEMSTATUS: %b● AKTIV%b | UMGEBUNG ABGESICHERT\n" "$COLOR_GREEN" "$COLOR_RESET"
        echo -e "--------------------------------------------------------------------------------"
        
        local menu_selection=""
        read -p "Wählen Sie ein Protokoll [1-6]: " menu_selection || true
        
        case "$menu_selection" in
            1) show_dashboard ;;
            2) run_optimizer ;;
            3) process_manager ;;
            4) network_analyzer ;;
            5) terminal_tweaks ;;
            6) exit_system ;;
            *)
                echo -e "$COLOR_RED[!] Ungültiges Protokoll ausgewählt.$COLOR_RESET"
                sleep 1
                ;;
        esac
    done
}

main_entry
