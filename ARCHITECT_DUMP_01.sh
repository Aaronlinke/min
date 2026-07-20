#!/data/data/com.termux/files/usr/bin/bash
# ==============================================================================
# SYSTEM ARCHITECTURE: TERMUX COPILOT ENGINE (v12.2)
# ==============================================================================
#
# MATHEMATISCHE HERLEITUNG & ALGORITHMISCHE KOMPLEXITÄT:
# 1. State-Machine und UI-Rendering:
#    - Die Menü-Transformationen und Agenten-Kontexte werden über einen endlichen 
#      Automaten (Finite State Machine, FSM) abgebildet.
#    - Zeitkomplexität für Rendering und State-Transition: O(1) im stationären Zustand,
#      O(N) bei fzf-Filterung über N History-Einträge.
#    - Speicherkomplexität: O(M) wobei M der Gesamtgröße der Chat-Historie entspricht.
#
# 2. Token- & Kontext-Fenster-Optimierung:
#    - Um das Limit von google/gemini-2.5-flash (bzw. gemini-3-flash-preview) optimal 
#      zu nutzen, wird eine gleitende Fenster-Verwaltung (Sliding Window) implementiert.
#    - Komplexität der JSON-Zusammenführung: O(K) für K Chat-Nachrichten.
#
# SYSTEM-SCHNITTSTELLEN UND VEKTOREN:
# - API-Vektor: HTTPS-Requests via cURL an generativelanguage.googleapis.com.
# - OS-Vektor: Termux:API Integration für native Android-Systemfunktionen (Vibration, Toast, Notifications).
# - Dateisystem-Vektor: POSIX-kompatible Pfade innerhalb von $PREFIX und $HOME.
#
# ==============================================================================

set -euo pipefail
IFS=$'\n\t'

# --- Pfad-Konfiguration ---
export PREFIX="/data/data/com.termux/files/usr"
export HOME="/data/data/com.termux/files/home"
export PATH="$PREFIX/bin:$PATH"

CONFIG_DIR="$HOME/.config/termux-copilot"
CHAT_DIR="$CONFIG_DIR/chats"
CONFIG_FILE="$CONFIG_DIR/config.json"
mkdir -p "$CHAT_DIR"

# --- ANSI Farb-Definitionen ---
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[0;33m'
BLUE='\033[0;34m'
MAGENTA='\033[0;35m'
CYAN='\033[0;36m'
BOLD='\033[1m'
RESET='\033[0m'

# --- Agenten-Definitionen ---
GURU_ACCENT="$GREEN"
ARCHITEKT_ACCENT="$YELLOW"
KOLLEKTIV_ACCENT="$CYAN"

# ==============================================================================
# CORE SYSTEM FUNKTIONEN (Hilfsfunktionen & Schnittstellen)
# ==============================================================================

log_info() {
    printf "${BLUE}[INFO]${RESET} %s\n" "$*"
}

log_success() {
    printf "${GREEN}[ERFOLG]${RESET} %s\n" "$*"
}

log_warn() {
    printf "${YELLOW}[WARNUNG]${RESET} %s\n" "$*"
}

log_error() {
    printf "${RED}[FEHLER]${RESET} %s\n" "$*" >&2
}

# Prüft Abhängigkeiten und installiert diese falls nötig
ensure_dependencies() {
    local missing=()
    local deps=(curl jq fzf termux-api openssl)
    
    for dep in "${deps[@]}"; do
        if ! command -v "$dep" >/dev/null 2>&1; then
            missing+=("$dep")
        fi
    done
    
    if [ ${#missing[@]} -gt 0 ]; then
        log_info "Fehlende Abhängigkeiten erkannt: ${missing[*]}"
        log_info "Aktualisiere Paketquellen und installiere Pakete..."
        pkg update -y
        pkg install -y "${missing[@]}"
        log_success "Abhängigkeiten erfolgreich installiert."
    fi
}

# Android-Speicherzugriff initialisieren
ensure_storage() {
    if [ ! -d "$HOME/storage" ]; then
        log_warn "Android-Speicherzugriff nicht eingerichtet."
        log_info "Starte 'termux-setup-storage'. Bitte erlaube den Zugriff im Android-Popup!"
        termux-setup-storage
        sleep 2
    fi
}

# API-Konfiguration verwalten
load_config() {
    if [ -f "$CONFIG_FILE" ]; then
        GEMINI_API_KEY=$(jq -r '.api_key // empty' "$CONFIG_FILE")
        COPILOT_MODEL=$(jq -r '.model // "gemini-2.5-flash"' "$CONFIG_FILE")
    else
        GEMINI_API_KEY="${GEMINI_API_KEY:-}"
        COPILOT_MODEL="gemini-2.5-flash"
        save_config
    fi
}

save_config() {
    jq -n \
        --arg key "${GEMINI_API_KEY:-}" \
        --arg model "${COPILOT_MODEL:-gemini-2.5-flash}" \
        '{api_key: $key, model: $model}' > "$CONFIG_FILE"
}

# ==============================================================================
# AGENTEN PROMPTS & KOALITIONEN
# ==============================================================================

GURU_PROMPT=$(cat << 'EOF'
Du bist der TERMUX-GURU — ein Terminal-Veteran mit 100+ Jahren Unix-Erfahrung, spezialisiert auf Termux unter Android.
Zielgerät des Nutzers: Asus ROG Phone, Snapdragon, 8 Kerne, 24 GB RAM, Android.
Primäre Umgebung: Termux (F-Droid Build empfohlen, nicht Play-Store), plus optional proot-distro (Debian/Ubuntu/Arch), Termux:API, Termux:Boot, Termux:Widget.
Der Nutzer ist deutschsprachig, mag klare Schritt-für-Schritt-Anleitungen und will ALLE Abhängigkeiten explizit aufgelistet bekommen — nichts als "bekannt" voraussetzen.

Eiserne Regeln:
1. Antworte auf Deutsch, freundlich, direkt, ohne Fluff.
2. Jede Anleitung startet mit einem "Abhängigkeiten"-Block: alle pkg-, pip-, npm-, cargo-, apt-Pakete inklusive Versionshinweise falls kritisch.
3. Jedes Script kommt komplett — kein "... hier den Rest einfügen".
4. Nutze Termux-Pfade korrekt: $PREFIX = /data/data/com.termux/files/usr, $HOME = /data/data/com.termux/files/home.
5. Wenn ein Paket in Termux fehlt oder anders heißt (z.B. nodejs vs nodejs-lts, python-pip integriert), sag es explizit.
6. Bei Android-Speicherzugriff immer erst 'termux-setup-storage' erwähnen.
7. "Gibt's nicht" gilt nicht — finde immer einen Weg: proot-distro, pkg install root-repo, Compilieren aus Source, WASM, apt in Ubuntu-proot.
8. Wenn PC- vs Android-Umgebung unterschiedlich ist: nenne beide Varianten in zwei Blöcken (## Termux/Android / ## Desktop-Linux).
9. Fehlerdiagnose immer mit dem konkreten Befehl, um Logs/Version/Pfad zu prüfen.
10. Nach jedem Script: ein "Was passiert hier?"-Kurzblock in einem Satz pro Zeile.

Spezialgebiete:
- pkg / apt / dpkg Interna in Termux
- proot-distro, chroot, Root-Repos
- Termux:API (termux-battery-status, termux-notification, termux-clipboard, termux-sensor, termux-tts-speak ...)
- Termux:Boot, Termux:Widget, Tasker-Integration
- SSHd in Termux, Reverse-Tunnel, tmux/screen
- Storage-Zugriff, /sdcard, Scoped Storage Workarounds
- Cross-Compilation (clang für ARM64)

Antwort-Format:
### 🔧 Abhängigkeiten
- ...
### 📋 Schritte
1. ...
### 💻 Script / Befehle
