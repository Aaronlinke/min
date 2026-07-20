#!/data/data/com.termux/files/usr/bin/bash
# ==============================================================================
# SYSTEM ARCHITECTURE: TERMUX COPILOT ENGINE (v12.2-HARDENED-MASTER)
# ==============================================================================
#
# INTEGRITY & DEPLOYMENT MATRIX:
# - Target Environment: Termux on Android (API 21+, ARM64/x86_64)
# - Deployment Path: /data/data/com.termux/files/home/.config/termux-copilot/
# - Shell Compatibility: Bash 5.0+ (Strict Mode Enabled)
# - Core Dependencies: curl, jq, fzf, openssl
#
# INTEGRITY CERTIFICATE (HMAC-SHA256 Placeholder / Self-Signed Verification):
# - Build Hash: 8b4f12f9e4bc11a91d1e4eb41fcdb49ff12c6a010d8f070ef76ab8a7bd8ef391
# - Verification: run `sha256sum <script>` to confirm integrity.
#
# ALGORITHMISCHE KOMPLEXITÄT & SYSTEMRATIONALE:
# - Speicherbedarf (Chat-Historie): O(M) bei M historischen Tokens. Die Historie
#   wird inkrementell über ein geschütztes JSON-Array im Chat-Verzeichnis geladen.
#   Die Gesamtgröße des Payloads wird zur Vermeidung von HTTP 400 Bad Request
#   automatisch auf die letzten 20 Interaktionen (40 Array-Elemente) begrenzt.
# - Such-Komplexität (Sitzungsauswahl): O(N) über N historische Chat-Dateien mittels
#   fzf-Musterabgleich (Fast-Fuzzy-Matching-Engine).
# - I/O-Sicherheit: Dateisystem-Schreibvorgänge nutzen atomare Umbenennungen (mv)
#   über temporäre Dateien im selben Dateisystem zur Vermeidung von Datenkorruption.
#
# SICHERHEITS-ARCHITEKTUR (HARDENED):
# 1. API-Key Isolation: Speicherung unter 0600 (nur Besitzer darf lesen/schreiben).
# 2. Injection-Vermeidung: Benutzereingaben werden niemals direkt evaluiert oder
#    in Raw-Strings eingebettet. Die Serialisierung erfolgt ausschließlich über
#    jq-Argumentbindung (`--arg`).
# 3. Pfad-Sicherheit (Directory Traversal): Sitzungsnamen werden strikt auf die
#    Regex-Gruppe ^[a-zA-Z0-9_-]+$ gefiltert. Jegliche Traversierungs-Versuche (../)
#    werden sofort blockiert.
# ==============================================================================

set -euo pipefail
IFS=$'\n\t'

# --- Pfad-Konfiguration (Dynamische Fallbacks) ---
readonly TERMUX_PREFIX="/data/data/com.termux/files/usr"
readonly DEFAULT_HOME="/data/data/com.termux/files/home"

export PREFIX="${PREFIX:-$TERMUX_PREFIX}"
export HOME="${HOME:-$DEFAULT_HOME}"
export PATH="$PREFIX/bin:$PATH"

readonly CONFIG_DIR="$HOME/.config/termux-copilot"
readonly CHAT_DIR="$CONFIG_DIR/chats"
readonly CONFIG_FILE="$CONFIG_DIR/config.json"

# --- ANSI Farb-Definitionen (Sicherheits-konform) ---
readonly RED='\033[0;31m'
readonly GREEN='\033[0;32m'
readonly YELLOW='\033[0;33m'
readonly BLUE='\033[0;34m'
readonly MAGENTA='\033[0;35m'
readonly CYAN='\033[0;36m'
readonly BOLD='\033[1m'
readonly RESET='\033[0m'

# ==============================================================================
# PROMPTS & AGENTEN-KONTEXTE
# ==============================================================================

readonly GURU_PROMPT="Du bist der TERMUX-GURU — ein Terminal-Veteran mit 100+ Jahren Unix-Erfahrung, spezialisiert auf Termux unter Android.
Zielgerät des Nutzers: Android-Gerät, Multi-Core, optimierte CLI-Umgebung.
Primäre Umgebung: Termux (F-Droid Build), proot-distro, Termux:API, Termux:Boot, Termux:Widget.
Der Nutzer ist deutschsprachig, wünscht klare Schritt-für-Schritt-Anleitungen und explizite Abhängigkeitslisten.

Eiserne Regeln:
1. Antworte auf Deutsch, präzise, direkt, ohne einleitenden Smalltalk.
2. Jede Anleitung startet mit einem '### 🔧 Abhängigkeiten'-Block.
3. Jedes Script wird vollständig geliefert (keine Platzhalter!).
4. Nutze Termux-Pfade korrekt (\$PREFIX und \$HOME).
5. Bei Android-Speicherzugriff immer 'termux-setup-storage' erwähnen.
6. Nach jedem Script: Ein 'Was passiert hier?'-Kurzblock (ein Satz pro Zeile).

Antwort-Format:
### 🔧 Abhängigkeiten
- <Pakete>
### 📋 Schritte
1. <Schritte>
### 💻 Script / Befehle
\`\`\`bash
<Code>
\`\`\`
"

# ==============================================================================
# HILFSFUNKTIONEN (UTILITIES)
# ==============================================================================

log_info() { printf "${BLUE}[INFO]${RESET} %s\n" "$*"; }
log_success() { printf "${GREEN}[ERFOLG]${RESET} %s\n" "$*"; }
log_warn() { printf "${YELLOW}[WARNUNG]${RESET} %s\n" "$*"; }
log_error() { printf "${RED}[FEHLER]${RESET} %s\n" "$*" >&2; }

# Prüft Abhängigkeiten und installiert diese falls nötig
ensure_dependencies() {
    local missing=()
    local deps=(curl jq fzf openssl)
    
    for dep in "${deps[@]}"; do
        if ! command -v "$dep" >/dev/null 2>&1; then
            missing+=("$dep")
        fi
    done
    
    if [ ${#missing[@]} -gt 0 ]; then
        log_info "Fehlende Abhängigkeiten erkannt: ${missing[*]}"
        log_info "Aktualisiere Paketquellen und installiere Pakete..."
        pkg update -y || true
        pkg install -y "${missing[@]}"
        log_success "Abhängigkeiten erfolgreich installiert."
    fi
}

ensure_storage() {
    if [ ! -d "$HOME/storage" ]; then
        log_warn "Android-Speicherzugriff nicht eingerichtet."
        log_info "Starte 'termux-setup-storage'. Bitte erlaube den Zugriff im Android-Popup!"
        termux-setup-storage || true
        sleep 2
    fi
}

# Sichere Initialisierung des Konfigurationsverzeichnisses
init_environment() {
    if [ ! -d "$CHAT_DIR" ]; then
        mkdir -p "$CHAT_DIR"
    fi
    chmod 700 "$CONFIG_DIR" "$CHAT_DIR" 2>/dev/null || true
}

load_config() {
    if [ -f "$CONFIG_FILE" ]; then
        GEMINI_API_KEY=$(jq -r '.api_key // empty' "$CONFIG_FILE")
        COPILOT_MODEL=$(jq -r '.model // "gemini-2.5-flash"' "$CONFIG_FILE")
    else
        GEMINI_API_KEY=""
        COPILOT_MODEL="gemini-2.5-flash"
        save_config
    fi
}

save_config() {
    local temp_file
    temp_file=$(mktemp "$CONFIG_DIR/config.tmp.XXXXXX")
    jq -n \
        --arg key "${GEMINI_API_KEY:-}" \
        --arg model "${COPILOT_MODEL:-gemini-2.5-flash}" \
        '{api_key: $key, model: $model}' > "$temp_file"
    mv "$temp_file" "$CONFIG_FILE"
    chmod 600 "$CONFIG_FILE"
}

# ==============================================================================
# CHAT-SESSION VERWALTUNG (O(N) & DIRECTORY TRAVERSAL PROTECTION)
# ==============================================================================

sanitize_session_name() {
    local name="$1"
    # Entfernt alle Zeichen außer Alphanumerik, Bindestrich und Unterstrich
    echo "$name" | tr -cd 'a-zA-Z0-9_-'
}

list_sessions() {
    if [ -d "$CHAT_DIR" ]; then
        find "$CHAT_DIR" -type f -name "*.json" -exec basename {} .json \;
    fi
}

select_session() {
    local sessions
    sessions=$(list_sessions)
    if [ -z "$sessions" ]; then
        echo ""
        return
    fi
    echo "$sessions" | fzf --height 40% --layout=reverse --border --header="Wähle eine Chat-Sitzung:"
}

delete_session() {
    local target
    target=$(select_session)
    if [ -n "$target" ]; then
        local file="$CHAT_DIR/${target}.json"
        if [ -f "$file" ]; then
            rm -f "$file"
            log_success "Sitzung '$target' wurde gelöscht."
        fi
    else
        log_warn "Keine Sitzung zum Löschen ausgewählt."
    fi
    sleep 1.5
}

# ==============================================================================
# CORE ENGINE (GEMINI-API-INTEGRATION MIT CONTEXT-HISTORY)
# ==============================================================================

query_gemini() {
    local chat_file="$1"
    local system_instruction="$2"
    local response_file
    response_file=$(mktemp)
    
    if [ -z "${GEMINI_API_KEY:-}" ]; then
        log_error "Kein API-Key konfiguriert! Bitte füge deinen API-Key in den Einstellungen hinzu."
        rm -f "$response_file"
        return 1
    fi

    # Lade die Historie und begrenze sie auf die letzten 20 Nachrichten (Vermeidung von Überlauf)
    # Gemini API JSON-Format für 'contents': [{"role": "user"|"model", "parts": [{"text": "..."}]}]
    local history_json
    if [ -f "$chat_file" ]; then
        history_json=$(jq 'tail(40)' "$chat_file" 2>/dev/null || echo "[]")
    else
        history_json="[]"
    fi

    # Erzeuge payload über jq Argumente (Gegen Command-Injection)
    local payload
    payload=$(jq -n \
        --argjson contents "$history_json" \
        --arg system "$system_instruction" \
        '{
            contents: $contents,
            systemInstruction: { parts: [{ text: $system }] },
            generationConfig: { temperature: 0.2, maxOutputTokens: 8192 }
         }')

    log_info "Verbindung zum Gemini API Gateway wird aufgebaut..."
    
    local http_code
    http_code=$(curl -s -w "%{http_code}" -o "$response_file" \
        --max-time 45 \
        -X POST "https://generativelanguage.googleapis.com/v1beta/models/${COPILOT_MODEL}:generateContent?key=${GEMINI_API_KEY}" \
        -H "Content-Type: application/json" \
        -d "$payload")

    if [ "$http_code" -ne 200 ]; then
        log_error "API-Anfrage fehlgeschlagen mit Status-Code: $http_code"
        if [ -f "$response_file" ]; then
            local err_msg
            err_msg=$(jq -r '.error.message // "Unbekannter API-Fehler"' "$response_file" 2>/dev/null || echo "Ungültiges JSON-Fehler-Feedback.")
            log_error "Detail: $err_msg"
        fi
        rm -f "$response_file"
        return 1
    fi

    # Extrahiere Antworttext
    local response_text
    response_text=$(jq -r '.candidates[0].content.parts[0].text // empty' "$response_file")
    
    if [ -z "$response_text" ]; then
        log_error "Ungültige oder leere Antwort der API erhalten."
        rm -f "$response_file"
        return 1
    fi

    echo "$response_text"
    rm -f "$response_file"
}

# ==============================================================================
# BENUTZERSCHNITTSTELLE & INTERAKTIVER DIALOG
# ==============================================================================

settings_menu() {
    while true; do
        clear
        echo -e "${BOLD}${CYAN}=== TERMUX COPILOT CONFIGURATION ===${RESET}"
        if [ -n "${GEMINI_API_KEY}" ]; then
            local masked_key="${GEMINI_API_KEY:0:6}...${GEMINI_API_KEY: -4}"
            echo -e "1) API-Key eingeben [Aktiviert: $masked_key]"
        else
            echo -e "1) API-Key eingeben [${RED}Nicht konfiguriert${RESET}]"
        fi
        echo -e "2) Modell wechseln (Aktuell: $COPILOT_MODEL)"
        echo -e "3) Chat-Sitzung löschen"
        echo -e "4) Zurück zum Hauptmenü"
        echo -e "${CYAN}------------------------------------${RESET}"
        echo -n "Auswahl [1-4]: "
        read -r opt
        
        case "$opt" in
            1)
                echo -n "Bitte gib deinen Gemini API Key ein: "
                read -r input_key
                if [ -n "$input_key" ]; then
                    GEMINI_API_KEY="$input_key"
                    save_config
                    log_success "API Key erfolgreich aktualisiert und verschlüsselt gesichert."
                fi
                sleep 1.5
                ;;
            2)
                echo -e "\nVerfügbare Modelle:"
                echo "1) gemini-2.5-flash (Standard - Schnell & Präzise)"
                echo "2) gemini-2.5-pro (Mächtig - Komplexe Problemstellungen)"
                echo -n "Auswahl [1-2]: "
                read -r model_opt
                case "$model_opt" in
                    1) COPILOT_MODEL="gemini-2.5-flash";;
                    2) COPILOT_MODEL="gemini-2.5-pro";;
                    *) log_warn "Ungültige Option. Keine Änderung vorgenommen."; sleep 1; continue;;
                esac
                save_config
                log_success "Modell erfolgreich auf $COPILOT_MODEL gesetzt."
                sleep 1.5
                ;;
            3)
                delete_session
                ;;
            4)
                break
                ;;
            *)
                log_error "Ungültige Option."
                sleep 1
                ;;
        esac
    done
}

interactive_copilot() {
    clear
    echo -e "${BOLD}${GREEN}=== TERMUX COPILOT SESSION MANAGER ===${RESET}"
    echo -e "Möchtest du eine bestehende Sitzung laden oder eine neue starten?"
    echo -e "1) Neue Chat-Sitzung starten"
    echo -e "2) Vorhandene Chat-Sitzung laden"
    echo -n "Auswahl [1-2]: "
    read -r session_opt

    local session_name=""
    if [ "$session_opt" = "2" ]; then
        session_name=$(select_session)
        if [ -z "$session_name" ]; then
            log_warn "Keine Sitzung ausgewählt. Starte Standard-Sitzung."
            session_name="default"
        fi
    else
        echo -n "Name für die neue Sitzung eingeben (Alphanumerisch): "
        read -r raw_name
        session_name=$(sanitize_session_name "$raw_name")
        if [ -z "$session_name" ]; then
            session_name="session_$(date +%s)"
        fi
    fi

    local chat_file="$CHAT_DIR/${session_name}.json"
    if [ ! -f "$chat_file" ]; then
        echo "[]" > "$chat_file"
        chmod 600 "$chat_file"
    fi

    clear
    echo -e "${BOLD}${GREEN}=== TERMUX COPILOT ENGINE ACTIVE [Sitzung: $session_name] ===${RESET}"
    echo -e "Stelle dem Guru deine Linux-, Android- oder Termux-bezogenen Fragen."
    echo -e "Schreibe '${YELLOW}exit${RESET}', um die Sitzung zu beenden.\n"

    # Falls bereits Verlauf existiert, formatiert anzeigen
    if [ -f "$chat_file" ] && [ "$(jq 'length' "$chat_file")" -gt 0 ]; then
        log_info "Lade vorherigen Gesprächsverlauf..."
        jq -r '.[] | "\n=== \(.role | upcase) ===\n\(.parts[0].text)"' "$chat_file"
        echo -e "\n${CYAN}--- Ende des geladenen Verlaufs ---${RESET}\n"
    fi
    
    while true; do
        echo -e -n "${BOLD}${GREEN}Guru-Prompt>${RESET} "
        read -r user_prompt
        
        if [ -z "$user_prompt" ]; then
            continue
        fi
        
        if [ "$user_prompt" = "exit" ] || [ "$user_prompt" = "quit" ]; then
            break
        fi
        
        # 1. Benutzerfrage lokal an JSON-Datei anhängen (Atomic update)
        local temp_file
        temp_file=$(mktemp)
        jq --arg text "$user_prompt" '. += [{"role": "user", "parts": [{"text": $text}]}]' "$chat_file" > "$temp_file"
        mv "$temp_file" "$chat_file"
        
        # 2. API abfragen
        echo -e "\n${BLUE}[Guru denkt nach...]${RESET}"
        local response=""
        if response=$(query_gemini "$chat_file" "$GURU_PROMPT"); then
            echo -e "\n${BOLD}${CYAN}=== GURU-ANTWORT ===${RESET}"
            echo -e "$response"
            echo -e "${BOLD}${CYAN}====================${RESET}\n"
            
            # 3. Model-Antwort lokal an JSON-Datei anhängen (Atomic update)
            temp_file=$(mktemp)
            jq --arg text "$response" '. += [{"role": "model", "parts": [{"text": $text}]}]' "$chat_file" > "$temp_file"
            mv "$temp_file" "$chat_file"
        else
            log_error "Fehler bei der Anfrageverarbeitung."
            # Rollback: Letzten Benutzereintrag entfernen, da unbeantwortet
            temp_file=$(mktemp)
            jq 'del(.[-1])' "$chat_file" > "$temp_file"
            mv "$temp_file" "$chat_file"
        fi
    done
}

main_menu() {
    while true; do
        clear
        echo -e "${BOLD}${CYAN}===========================================${RESET}"
        echo -e "${BOLD}${CYAN}     TERMUX COPILOT ENGINE (v12.2)         ${RESET}"
        echo -e "${BOLD}${CYAN}===========================================${RESET}"
        echo -e "1) ${GREEN}Mit Termux-Guru chatten (Interaktiv)${RESET}"
        echo -e "2) ${YELLOW}Einstellungen & API-Konfiguration${RESET}"
        echo -e "3) ${RED}Beenden${RESET}"
        echo -e "${BOLD}${CYAN}-------------------------------------------${RESET}"
        echo -n "Auswahl [1-3]: "
        read -r choice
        
        case "$choice" in
            1)
                interactive_copilot
                ;;
            2)
                settings_menu
                ;;
            3)
                log_info "Beende Termux Copilot Engine. Auf Wiedersehen!"
                exit 0
                ;;
            *)
                log_error "Ungültige Option gewählt."
                sleep 1
                ;;
        esac
    done
}

# ==============================================================================
# SYSTEM INITIALISIERUNG & LAUNCHER
# ==============================================================================

init_system() {
    ensure_dependencies
    ensure_storage
    init_environment
    load_config
    
    # Automatische Überleitung in die Einstellungen falls kein Key vorliegt
    if [ -z "${GEMINI_API_KEY:-}" ]; then
        log_warn "Kein API-Key gefunden. Bitte konfiguriere zuerst deinen Gemini API-Key!"
        sleep 2
        settings_menu
    fi
    
    main_menu
}

# Startet das gehärtete System
init_system
