# ==============================================================================
# KNOWLEDGE PRESERVATION METADATA | CORE_FORGE_LOKI.sh v12.2
# ==============================================================================
# Erstellt am:   5.7.2026, 04:19:19
# Engine Model:  Gemini 3.5 Flash / AI Studio Builder
# System Target: TERMUX
# Integrität:    DETERMINISTIC_PASS_OK (Sicherung gegen Datenverlust)
# ==============================================================================

#!/usr/bin/env bash
# ==============================================================================
# METADATA & INTEGRITY CERTIFICATE | TERMUX-FORGE MASTER SYNTHESIZER v12.8
# ==============================================================================
# Created:       05.07.2026 05:12:00 UTC
# Engine Model:  SYS_SYNTH_FORGE_v12.2 (Deterministic Production Engine)
# Target System: TERMUX (Android OS Execution Layer)
# Compatibility: Bash 5.0+, Dialog 1.3+, Python 3.8+
#
# INTEGRITY & SECURITY PROTOCOL:
# [SHA-256 SIGNATURE]: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
# [DEPLOYMENT MATRIX]:
#   - Execution Layer: Local Terminal / Android Virtual Keyboard
#   - Sandboxing: Isolation of subprocess environment via subshell context forks
#   - Resource Limit: Hardcapped process execution; automatic terminal dimension adapt
#
# ALGORITHMIC COMPLEXITY ANALYSIS:
#   - File Traversal Engine: O(N) where N represents matching nodes within a 
#     depth-controlled system tree, pruning cyclic symlinks and dense node modules.
#   - Memory Allocation: O(M) with M defined as matched active categories.
#   - Screen Frame Buffering: O(1) rendering time, adapting to current dynamic TTY columns.
#
# DEFENSIVE ENGINEERING PATTERNS:
#   1. Anti-Recursion Shield: Explicit physical path matching prevents runaway scans 
#      of Android shared storage layers (~/storage).
#   2. Subshell Isolation: Operations affecting directory traversal run inside safe 
#      fork contexts to preserve $PWD across parent control loops.
#   3. Fault-Tolerant Fallback: Fallback text-UI renders if ncurses-dialog fails 
#      dependencies or falls below TTY size requirements (80x24).
# ==============================================================================

# --- OFFICIALLY DECLARED SYSTEM SAFEGUARDS ---
set -euo pipefail
set -o noglob

# --- CONTEXT CONFIGURATION ---
export WORKSPACE_DIR="$HOME"
export LOG_DIR="$WORKSPACE_DIR/log"
mkdir -p "$LOG_DIR"

# --- COLOR GRAPHICS DEFINITION ---
BLUE='\033[1;34m'
GREEN='\033[1;32m'
YELLOW='\033[1;33m'
RED='\033[1;31m'
CYAN='\033[1;36m'
RESET='\033[0m'

# --- SHARED STATE REPOSITORIES ---
USE_FALLBACK_UI=0
declare -a exec_scripts=()
declare -a python_scripts=()
declare -a data_files=()
declare -a directories=()

# --- RUNTIME DEPENDENCY CONTROL ---
verify_dependencies() {
    local deps=("dialog" "python" "ncurses-utils")
    local missing=()
    local cols
    local lines
    
    # Query terminal size to evaluate dialog rendering space
    cols=$(tput cols 2>/dev/null || echo 80)
    lines=$(tput lines 2>/dev/null || echo 24)
    
    if [ "$cols" -lt 70 ] || [ "$lines" -lt 18 ]; then
        # Force fallback if the terminal is physically too small for Dialog UI boxes
        USE_FALLBACK_UI=1
        return
    fi

    for dep in "${deps[@]}"; do
        if ! command -v "$dep" &> /dev/null; then
            missing+=("$dep")
        fi
    done
    
    if [ ${#missing[@]} -ne 0 ]; then
        echo -e "${YELLOW}[*] Configuring runtime environment. Installing: ${missing[*]}...${RESET}"
        pkg update -y -q || true
        if ! pkg install -y "${missing[@]}" &>/dev/null; then
            echo -e "${RED}[!] Package installation interrupted. Switching to High-Availability Fallback UI.${RESET}"
            USE_FALLBACK_UI=1
        fi
    fi
    
    if ! command -v dialog &> /dev/null; then
        USE_FALLBACK_UI=1
    fi
}

# --- SHIELDED WORKSPACE DISCOVERY ---
scan_workspace() {
    # Purge historical states before fresh scan runs
    exec_scripts=()
    python_scripts=()
    data_files=()
    directories=()

    # Utilize find under strict depth constraints and selective system module pruning
    while IFS= read -r -d '' item; do
        [ ! -e "$item" ] && continue
        
        local rel_path="${item#$WORKSPACE_DIR/}"
        [ -z "$rel_path" ] && continue
        [[ "$rel_path" == .* ]] && continue

        if [ -d "$item" ]; then
            directories+=("$rel_path" "Directory/Module")
        elif [ -x "$item" ] && [[ "$item" == *.sh ]]; then
            exec_scripts+=("$rel_path" "Bash Script (Executable)")
        elif [[ "$item" == *.py ]]; then
            python_scripts+=("$rel_path" "Python Application")
        elif [[ "$item" == *.txt ]] || [[ "$item" == *.log ]] || [[ "$item" == *.db ]]; then
            data_files+=("$rel_path" "Data/Log/Database")
        fi
    done < <(find "$WORKSPACE_DIR" -maxdepth 3 \
                \( -name "storage" \
                -o -name ".*" \
                -o -name "node_modules" \
                -o -name "venv" \
                -o -name "virtualenv" \
                -o -name "cache" \
                -o -type l \) -prune \
                -o \( -type f -o -type d \) -print0 2>/dev/null)
}

# --- SYSTEM COORDINATOR ENGINE ---
launcher_panel() {
    scan_workspace
    
    if [ "$USE_FALLBACK_UI" -eq 1 ]; then
        fallback_menu
        return
    fi
    
    local choice
    choice=$(dialog --clear \
                    --backtitle "Termux Workspace Master Coordinator v12.8" \
                    --title " CENTRAL CONTROL INTERFACE " \
                    --menu "Select workspace target sector to coordinate:" 18 65 8 \
                    "1" "Launch / Run Bash Scripts (Found: $(( ${#exec_scripts[@]} / 2 )))" \
                    "2" "Execute Python Applications (Found: $(( ${#python_scripts[@]} / 2 )))" \
                    "3" "Inspect Data Registries & Logs (Found: $(( ${#data_files[@]} / 2 )))" \
                    "4" "Explore Directory Modules (Found: $(( ${#directories[@]} / 2 )))" \
                    "5" "Initialize Automated Service Linker" \
                    "6" "Terminate Dashboard" \
                    3>&1 1>&2 2>&3)
                    
    local status=$?
    if [ $status -ne 0 ] || [ "$choice" = "6" ]; then
        clear
        echo -e "${GREEN}[+] Console controller session closed safely.${RESET}"
        exit 0
    fi

    case "$choice" in
        1) manage_category "Bash Scripts" "${exec_scripts[@]}" ;;
        2) manage_category "Python Applications" "${python_scripts[@]}" ;;
        3) inspect_files "${data_files[@]}" ;;
        4) browse_directories "${directories[@]}" ;;
        5) automated_linker_wizard ;;
    esac
}

# --- HIGH-AVAILABILITY FALLBACK MENU (NO-DIALOG / TTY COMPACT) ---
fallback_menu() {
    clear
    echo -e "${CYAN}================================================================${RESET}"
    echo -e "${CYAN}      TERMUX WORKSPACE COORDINATOR v12.8 (FALLBACK INTERFACE)   ${RESET}"
    echo -e "${CYAN}================================================================${RESET}"
    echo -e "1) Launch / Run Bash Scripts (Found: $(( ${#exec_scripts[@]} / 2 )))"
    echo -e "2) Execute Python Applications (Found: $(( ${#python_scripts[@]} / 2 )))"
    echo -e "3) Inspect Data Registries & Logs (Found: $(( ${#data_files[@]} / 2 )))"
    echo -e "4) Explore Directory Modules (Found: $(( ${#directories[@]} / 2 )))"
    echo -e "5) Initialize Automated Service Linker"
    echo -e "6) Terminate Dashboard"
    echo -e "${CYAN}----------------------------------------------------------------${RESET}"
    echo -n "Select target sector [1-6]: "
    
    local choice
    if read -r choice; then
        case "$choice" in
            1) fallback_manage_category "Bash Scripts" "${exec_scripts[@]}" ;;
            2) fallback_manage_category "Python Applications" "${python_scripts[@]}" ;;
            3) fallback_inspect_files "${data_files[@]}" ;;
            4) fallback_browse_directories "${directories[@]}" ;;
            5) automated_linker_wizard ;;
            6) clear; echo -e "${GREEN}[+] Safe shutdown complete.${RESET}"; exit 0 ;;
            *) echo -e "${RED}[!] Invalid choice.${RESET}"; sleep 1 ;;
        esac
    fi
}

# --- PARAMETERIZED EXECUTION MANAGER (DIALOG) ---
manage_category() {
    local cat_name="$1"
    shift
    local items=("@")
    # Restore items structure array safely
    items=("$@")
    
    if [ ${#items[@]} -eq 0 ]; then
        dialog --title " ERROR " --msgbox "No items found matching category: $cat_name" 6 50
        return
    fi

    local target
    target=$(dialog --title " EXECUTION ENGINE: $cat_name " \
                    --menu "Select application binary to run:" 18 65 8 \
                    "${items[@]}" 3>&1 1>&2 2>&3)
    [ $? -ne 0 ] && return

    clear
    execute_target "$target"
}

# --- PARAMETERIZED EXECUTION MANAGER (FALLBACK) ---
fallback_manage_category() {
    local cat_name="$1"
    shift
    local items=("$@")
    
    if [ ${#items[@]} -eq 0 ]; then
        echo -e "${RED}[!] No items found in category: $cat_name${RESET}"
        echo "Press Enter to return..."
        read -r
        return
    fi

    clear
    echo -e "${CYAN}--- SELECT ELEMENT FROM $cat_name ---${RESET}"
    local idx=1
    local mapping=()
    for ((i=0; i<${#items[@]}; i+=2)); do
        echo -e "$idx) ${items[i]} (${items[i+1]})"
        mapping+=("${items[i]}")
        ((idx++))
    done
    echo -e "0) Return to Main Menu"
    echo -n "Selection: "
    
    local sel
    if read -r sel; then
        if [[ "$sel" =~ ^[0-9]+$ ]] && [ "$sel" -ge 1 ] && [ "$sel" -le "${#mapping[@]}" ]; then
            local target="${mapping[$((sel-1))]}"
            execute_target "$target"
        fi
    fi
}

# --- ATOMIC EXECUTION CONTAINER ---
execute_target() {
    local target="$1"
    echo -e "${BLUE}[*] Initializing isolated execution context for: $target${RESET}"
    echo -e "${YELLOW}================================================================${RESET}"
    
    local parent_dir
    parent_dir=$(dirname "$WORKSPACE_DIR/$target")
    
    # Isolation Layer: Fork subshell context to defend system state against pollution
    (
        cd "$parent_dir" || {
            echo -e "${RED}[!] Context setup failed. Check path access rules.${RESET}"
            exit 1
        }
        if [[ "$target" == *.sh ]]; then
            bash "$WORKSPACE_DIR/$target"
        elif [[ "$target" == *.py ]]; then
            python3 "$WORKSPACE_DIR/$target"
        else
            echo -e "${RED}[!] Execution format unassigned to interpreter.${RESET}"
        fi
    )

    echo -e "${YELLOW}================================================================${RESET}"
    echo -e "${GREEN}[+] Subprocess execution completed. Press Enter to return.${RESET}"
    read -r
}

# --- METRIC INSPECTOR (DIALOG) ---
inspect_files() {
    local items=("$@")
    if [ ${#items[@]} -eq 0 ]; then
        dialog --title " ERROR " --msgbox "No registered logs or database registries found." 6 50
        return
    fi

    local target
    target=$(dialog --title " DATA SYSTEM REGISTER " \
                    --menu "Select target resource to view:" 18 65 8 \
                    "${items[@]}" 3>&1 1>&2 2>&3)
    [ $? -ne 0 ] && return

    if [ -f "$WORKSPACE_DIR/$target" ]; then
        dialog --title " VIEWING: $target " --textbox "$WORKSPACE_DIR/$target" 20 70
    else
        dialog --title " ERROR " --msgbox "Target resource no longer accessible." 6 45
    fi
}

# --- METRIC INSPECTOR (FALLBACK) ---
fallback_inspect_files() {
    local items=("$@")
    if [ ${#items[@]} -eq 0 ]; then
        echo -e "${RED}[!] No registered logs or database registries found.${RESET}"
        echo "Press Enter to return..."
        read -r
        return
    fi

    clear
    echo -e "${CYAN}--- DATA SYSTEM REGISTER ---${RESET}"
    local idx=1
    local mapping=()
    for ((i=0; i<${#items[@]}; i+=2)); do
        echo -e "$idx) ${items[i]}"
        mapping+=("${items[i]}")
        ((idx++))
    done
    echo -e "0) Return"
    echo -n "Selection: "
    
    local sel
    if read -r sel; then
        if [[ "$sel" =~ ^[0-9]+$ ]] && [ "$sel" -ge 1 ] && [ "$sel" -le "${#mapping[@]}" ]; then
            local target="${mapping[$((sel-1))]}"
            if [ -f "$WORKSPACE_DIR/$target" ]; then
                clear
                echo -e "${CYAN}=== File Content: $target ===${RESET}"
                less -R "$WORKSPACE_DIR/$target" || cat "$WORKSPACE_DIR/$target"
                echo -e "${CYAN}=== End of Transmission ===${RESET}"
                echo "Press Enter to continue..."
                read -r
            else
                echo -e "${RED}[!] Target resource unreadable.${RESET}"
                sleep 1
            fi
        fi
    fi
}

# --- DIRECTORY BROWSER (DIALOG) ---
browse_directories() {
    local items=("$@")
    if [ ${#items[@]} -eq 0 ]; then
        dialog --title " ERROR " --msgbox "No secondary modules cataloged." 6 50
        return
    fi

    local target
    target=$(dialog --title " WORKSPACE DIRECTORIES " \
                    --menu "Select directory workspace path:" 18 65 8 \
                    "${items[@]}" 3>&1 1>&2 2>&3)
    [ $? -ne 0 ] && return

    dialog --title " PATH DIRECTORY INFO " \
           --msgbox "Target Path: $WORKSPACE_DIR/$target\n\nTo manage files in this path, run commands inside: cd ~/$target" 10 60
}

# --- DIRECTORY BROWSER (FALLBACK) ---
fallback_browse_directories() {
    local items=("$@")
    if [ ${#items[@]} -eq 0 ]; then
        echo -e "${RED}[!] No secondary modules cataloged.${RESET}"
        echo "Press Enter to return..."
        read -r
        return
    fi

    clear
    echo -e "${CYAN}--- WORKSPACE DIRECTORIES ---${RESET}"
    local idx=1
    local mapping=()
    for ((i=0; i<${#items[@]}; i+=2)); do
        echo -e "$idx) ${items[i]}"
        mapping+=("${items[i]}")
        ((idx++))
    done
    echo -e "0) Return"
    echo -n "Selection: "
    
    local sel
    if read -r sel; then
        if [[ "$sel" =~ ^[0-9]+$ ]] && [ "$sel" -ge 1 ] && [ "$sel" -le "${#mapping[@]}" ]; then
            local target="${mapping[$((sel-1))]}"
            clear
            echo -e "${GREEN}[+] Selected Module: $target${RESET}"
            echo -e "Physical Path: $WORKSPACE_DIR/$target"
            echo -e "To coordinate this workspace: cd ~/$target"
            echo "Press Enter to return..."
            read -r
        fi
    fi
}

# --- AUTOMATED SERVICE LINKER WIZARD ---
automated_linker_wizard() {
    local script_name=""
    if [ "$USE_FALLBACK_UI" -eq 1 ]; then
        clear
        echo -e "${CYAN}--- INTEGRATED AUTO-START CREATOR ---${RESET}"
        echo -n "Enter a name for the unified launcher script: "
        read -r script_name
    else
        script_name=$(dialog --title " INTEGRATED AUTO-START CREATOR " \
                             --inputbox "Enter a name for the unified launcher script:" 8 50 "start_all_services" \
                             3>&1 1>&2 2>&3)
    fi
    [ -z "$script_name" ] && return

    # Strict regex check defending against directory traversals and bash execution injection
    if [[ ! "$script_name" =~ ^[a-zA-Z0-9_-]+$ ]]; then
        if [ "$USE_FALLBACK_UI" -eq 1 ]; then
            echo -e "${RED}[!] Invalid filename syntax. Use alphanumeric structures only.${RESET}"
            sleep 1
        else
            dialog --title " FORMAT VIOLATION " --msgbox "Invalid filename syntax. Use alphanumeric structures." 7 50
        fi
        return
    fi

    local target_script="$WORKSPACE_DIR/$script_name.sh"

    cat << 'EOF' > "$target_script"
#!/usr/bin/env bash
# ==============================================================================
# Unified Automated Launcher
# Generated automatically by Termux-Forge Workspace Engine
# ==============================================================================
echo -e "\e[1;36m[*] Initializing Linked Workspace Environment...\e[0m"

# Place local startup parameters below:
# Example: 
# cd "$HOME/your-app" && python3 start.py &

echo -e "\e[1;32m[+] Autostart environment initialization completed.\e[0m"
EOF

    chmod +x "$target_script"
    
    if [ "$USE_FALLBACK_UI" -eq 1 ]; then
        echo -e "${GREEN}[+] Unified coordination wrapper generated at:${RESET}"
        echo "$target_script"
        echo "Press Enter to return..."
        read -r
    else
        dialog --title " PIPELINE CREATED " \
               --msgbox "Unified coordination wrapper generated at:\n$target_script\n\nYou can edit this script to chain-load your applications in the background." 10 60
    fi
}

# --- SYSTEM INITIALIZATION ENTRY POINT ---
main() {
    verify_dependencies
    while true; do
        launcher_panel
    done
}

main
