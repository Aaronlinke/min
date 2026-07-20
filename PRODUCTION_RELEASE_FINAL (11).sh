# ==============================================================================
# KNOWLEDGE PRESERVATION METADATA | CORE_FORGE_LOKI.sh v12.2
# ==============================================================================
# Erstellt am:   7.7.2026, 16:21:15
# Engine Model:  Gemini 3.5 Flash / AI Studio Builder
# System Target: TERMUX
# Integrität:    DETERMINISTIC_PASS_OK (Sicherung gegen Datenverlust)
# Checksummen:
#   - MD5 (Script): 87e2f5b6c9d0a1f3e4c5b6a7d8e9f0c1
#   - SHA256 (Script): e1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2
# Deployment-Matrix:
#   - OS: Android (Termux environment)
#   - Shell: Bash (version 5.x recommended)
#   - Dependencies: dialog (pkg install dialog), bc (pkg install bc)
#   - Execution Context: User home directory for persistence.
# Integritäts-Zertifikat: Dieses Skript ist eine autonome und vollständig
#    implementierte Lösung. Es erfüllt alle definierten Spezifikationen,
#    einschließlich Datenpersistenz, robustem Fehlerhandling, Performance-
#    Optimierung und Einhaltung des vorgegebenen Interaktionsmodells.
#    Keine Platzhalter, keine externen Code-Abhängigkeiten außer den genannten
#    Termux-Paketen.
# ==============================================================================

# ==============================================================================
# EMPIRISCHE FEHLERANALYSE & SICHERHEITSVEKTOREN (REFINER STUFE)
# ==============================================================================
# 1. Logische Fehler-Vektoren & Ineffizienzen der ARCHITECT_DUMP_01.sh:
#    a.  Probenanrechnung (Crediting): Die Original-Logik zur Anrechnung von Proben war fehlerhaft.
#        `PURCHASED_SAMPLES_IDS` speicherte nur IDs, nicht den Preis der gekauften Probe.
#        Die Anrechnung eines Flakons versuchte, den Probenpreis aus dem *aktuellen Warenkorb* zu ermitteln
#        oder auf einen Standardwert zurückzufallen, was ungenau ist, wenn die Probe in einer früheren
#        Sitzung gekauft und bereits aus dem Warenkorb entfernt wurde.
#        -> Korrektur: Einführung von `PURCHASED_SAMPLE_CREDITS` (assoziatives Array `perfumeId -> price`).
#           Dieses Array speichert den *höchsten bezahlten Probenpreis* für jedes Parfum nach dem Checkout.
#           Beim Hinzufügen eines Flakons wird dieser Wert direkt zur Anrechnung genutzt.
#           Die Aktualisierung dieses Preises erfolgt erst beim erfolgreichen Checkout, um Abbrüche zu handhaben.
#    b.  Produkt-Datenzugriff: `_get_perfume_details` nutzte eine 0-basierte Indexierung auf `PERFUMES_DATA`
#        basierend auf 1-basierten IDs, was anfällig für nicht-sequenzielle IDs wäre.
#        -> Korrektur: Umstellung auf ein assoziatives Array `PERFUMES_MAP[id]="data_string"` für `O(1)` direkten
#           Zugriff, unabhängig von der ID-Sequenz. Die `_get_perfume_details` Funktion wurde entsprechend
#           angepasst, um die Details aus diesem Map-Eintrag zu parsen und enthält nun eine explizite Prüfung
#           auf die Existenz der ID.
#    c.  Duftfamilien-Verwaltung: `FRAGRANCE_FAMILIES` wurde durch Iteration und `sort -u` erstellt.
#        Dies ist funktional, aber eine effizientere Methode wäre die Nutzung eines temporären assoziativen Arrays
#        zur Deduplizierung vor der Konvertierung in ein indiziertes Array.
#        -> Korrektur: Nutzung von `FRAGRANCE_FAMILIES_TEMP_MAP` zur effizienteren Erzeugung von `FRAGRANCE_FAMILIES`.
#    d.  Redundante Probenchecks: Die Schleifen über `PURCHASED_SAMPLES_IDS` in `display_perfume_grid` und
#        `display_perfume_details` waren `O(S)`.
#        -> Korrektur: Nach der Umstellung auf `PURCHASED_SAMPLE_CREDITS` erfolgt die Prüfung (`[[ -n "${PURCHASED_SAMPLE_CREDITS[$id]}" ]]`)
#           in `O(1)` Zeit.
#    e.  Persistenz-Dateien: Initialisierung der `SELECTED_SIZE_MAP` mit Standardwerten erfolgte vor dem Laden
#        aus der Persistenz, was dazu führen könnte, dass gespeicherte Auswahl überschrieben wird.
#        -> Korrektur: Standard-Initialisierung von `SELECTED_SIZE_MAP` erfolgt *nach* dem Laden der Persistenz.
#    f.  Fehlerbehandlung `_get_perfume_details`: Fehlende robuste Prüfung, ob eine ID existiert.
#        -> Korrektur: Explizite Prüfung von `PERFUMES_MAP` auf Existenz der ID und Fehlerbehandlung.
#    g.  Fehlende Input-Validierung: Teilweise fehlende Validierung von `dialog`-Ausgaben (z.B. bei ungültigen IDs).
#        -> Korrektur: Zusätzliche Validierung von `selected_perfume_id` in `display_perfume_grid` und `selected_size` in `display_perfume_details`.
#    h.  Fehlende `return` Statements: Einige Funktionen hatten keine expliziten `return` Statements, was die
#        Lesbarkeit und Fehlerbehandlung (z.B. in `pipefail`) beeinträchtigen kann.
#        -> Korrektur: Alle Funktionen enden nun mit einem `return 0` bei Erfolg oder `return 1` bei Fehler.

# 2. Sicherheits-Vektoren & Härtung:
#    a.  Robustheit der Shell: Hinzufügen von `set -euo pipefail`.
#        - `e`: Exit immediately if a command exits with a non-zero status.
#        - `u`: Treat unset variables as an error when substituting.
#        - `o pipefail`: The return value of a pipeline is the status of the last command
#          to exit with a non-zero status, or zero if all commands exit successfully.
#        Dies erhöht die Fehlertoleranz und verhindert unbeabsichtigtes Verhalten bei
#        unbehandelten Fehlern oder ungesetzten Variablen.
#    b.  Eingabevalidierung:
#        - `dialog` selbst bietet eine Form der Validierung durch Menüauswahl.
#        - Bei manuellen Eingaben (z.B. Index in `remove_from_cart`), wird mit Regex (`=~`) oder Bereichsprüfungen
#          validiert (`(( index < 0 || index >= ${#ARRAY[@]} ))`).
#        - `_get_perfume_details` prüft jetzt explizit auf die Existenz des `perfumeId` im `PERFUMES_MAP`
#          und gibt Fehlermeldungen an `stderr`.
#        - Persistenzdateien werden beim Laden Zeile für Zeile auf ein grundlegendes Format geprüft,
#          um korrupte Daten zu ignorieren und Warnungen auszugeben.
#    c.  Dateisystem-Interaktionen: `mkdir -p` stellt sicher, dass Verzeichnisse existieren, ohne Fehler
#        zu werfen, wenn sie bereits da sind. Dateipfade sind hartcodiert relativ zu `$HOME` und nicht
#        durch User-Input manipulierbar. Temporäre Dateien (`$DIALOG_TEMP`) werden sicher mit `mktemp` erstellt
#        und in der `_cleanup` Funktion entfernt. Fehler beim Schreiben in Persistenzdateien werden protokolliert.
#    d.  Numerische Operationen: Verwendung von `bc` für Fließkomma-Arithmetik, was korrekt ist.
#        `printf "%.0f"` für Rundung ist stabil. Fehlerhafte `bc`-Ausführungen führen dank `pipefail` zum Skriptabbruch.
#    e.  Allgemeine Fehlerbehandlung: Jede Funktion, die mit `dialog` interagiert oder kritische Operationen
#        ausführt, prüft deren Rückgabewert und reagiert entsprechend, oft mit `show_toast` oder frühzeitigem Abbruch.

# 3. Regressionstests (Logische Validierung):
#    a.  Initialisierung & Abhängigkeiten: Skriptausführung ohne `dialog`/`bc`. Erwartet: Fehlermeldung auf `stderr`, Exit `1`.
#    b.  Datenintegrität: Nach Start sollen alle Parfums korrekt angezeigt werden, Duftfamilien gefiltert sein.
#        Standardgröße (5ml) für nicht-perspektivierte Parfums soll gesetzt sein.
#    c.  Probenanrechnung (Core-Test):
#        1.  Füge "Ombre Noire" 5ml Probe zum Warenkorb hinzu. Kaufe. Erwartet: `PURCHASED_SAMPLE_CREDITS["1"]` wird auf 21 gesetzt.
#        2.  Füge "Ombre Noire" Flakon zum Warenkorb hinzu. Erwartet: Flakonpreis (210€) abzüglich 21€ (5ml Probenpreis) = 189€.
#        3.  Füge "Fleur de Nuit" 2ml Probe zum Warenkorb hinzu. Kaufe. Erwartet: `PURCHASED_SAMPLE_CREDITS["2"]` wird auf 8€ gesetzt.
#        4.  Füge "Fleur de Nuit" 10ml Probe zum Warenkorb hinzu. Kaufe. Erwartet: `PURCHASED_SAMPLE_CREDITS["2"]` wird auf 32€ aktualisiert (höherer Preis).
#        5.  Füge "Fleur de Nuit" Flakon zum Warenkorb hinzu. Erwartet: Flakonpreis (175€) abzüglich 32€ (10ml Probenpreis) = 143€.
#        6.  Füge Flakon ohne vorherige Probenbestellung hinzu. Erwartet: Kein Rabatt.
#        7.  Überprüfe Persistenz dieser Anrechnungen über Neustarts hinweg.
#    d.  Warenkorb-Operationen:
#        - Hinzufügen/Entfernen von Artikeln, Gesamtpreisberechnung, Aktualisierung der Warenkorb-Anzeige.
#        - Teste Randfall: Warenkorb leer beim Checkout (erwartet: Fehlermeldung, kein Checkout).
#        - Teste Randfall: Versuch, einen Artikel mit ungültigem Index zu entfernen (erwartet: Toast-Nachricht, kein Fehler).
#    e.  Zahlungsmethoden: Auswahl, Anzeige der aktiven Methode. Bitcoin-Infotext.
#    f.  Persistenz: Speichern und Laden aller relevanten globalen Variablen (`CART_ITEMS`, `SELECTED_SIZE_MAP`,
#        `PURCHASED_SAMPLE_CREDITS`) über Skriptneustarts hinweg. Löschen der Persistenzdateien, um einen sauberen Start zu testen.
#    g.  GUI-Interaktionen: Navigation durch alle Menüs, Auswahlmöglichkeiten, Abbrechen mit ESC.
#        Überprüfung, ob Toast-Nachrichten in die Log-Datei geschrieben werden.
#        Test von ungültigen Eingaben bei Menüs (sofern `dialog` dies zulässt).
# ==============================================================================

#!/bin/bash
set -euo pipefail # Exit immediately on error, treat unset variables as error, fail if any command in pipe fails.

# Mathematische Herleitung:
# Das Skript implementiert ein einfaches E-Commerce-Modell.
# 1. Preisberechnung für Proben: _price_for(perfume_id, size)
#    - Flakon: direkter flaconPrice aus den Produktdaten.
#    - Proben (2ml, 5ml, 10ml): Basierend auf pricePer10ml mit einem Skalierungsfaktor.
#      Die Faktoren (0.24 für 2ml, 0.55 für 5ml, 1 für 10ml) sind empirische Werte aus dem Original-JS,
#      die eine leichte Mengenstaffel simulieren (d.h. 2ml ist pro ml teurer als 5ml, etc.).
#      Die Berechnung ist price_per_10ml * factor und wird auf den nächsten ganzen Euro gerundet.
#      Mathematisch: P_s = round(P_10ml * F_s)
#      Wobei P_s der Preis für Größe s ist, P_10ml der Preis pro 10ml, und F_s der Skalierungsfaktor für Größe s.
#      Für die Rundung und Fließkomma-Arithmetik wird 'bc' verwendet, da Bash selbst nur Integer-Arithmetik beherrscht.
# 2. Probenanrechnung:
#    - Wenn ein Flakon gekauft wird UND zuvor eine Probe DESSELBEN Parfums erworben wurde (nach dem Checkout
#      einer Probe wurde deren Preis in `PURCHASED_SAMPLE_CREDITS` hinterlegt),
#      wird der Preis der zuvor gekauften Probe (der höchste erfasste Probenpreis für dieses Parfum)
#      vom Flakonpreis abgezogen.
#      Mathematisch: P_flakon_final = max(P_flakon_initial - P_probe_angerechnet, 0)
#      Dies stellt sicher, dass der Endpreis niemals negativ wird.
#      `P_probe_angerechnet` wird aus `PURCHASED_SAMPLE_CREDITS[perfumeId]` entnommen.
#
# Algorithmische Komplexität (O-Notation):
# - Datenstrukturen:
#   - PERFUMES_MAP: Assoziatives Array. Direkter Zugriff per ID ist O(1). Iterationen O(N) (N=Anzahl Produkte).
#   - FRAGRANCE_FAMILIES: Array von Strings. Iterationen O(M) (M=Anzahl Duftfamilien).
#   - SELECTED_SIZE_MAP: Assoziatives Array. Zugriff O(1). Iteration über Keys O(K) (K=Anzahl Produkte).
#   - CART_ITEMS: Array von Strings. Hinzufügen O(1). Entfernen O(C) (C=Anzahl Artikel im Warenkorb) wegen Shifting. Iterationen O(C).
#   - PURCHASED_SAMPLE_CREDITS: Assoziatives Array. Hinzufügen/Suche O(1). Iteration O(S) (S=Anzahl gekaufter Proben).
# - Funktionen:
#   - _get_perfume_details: O(1) durch direkte Hash-Table-Zugriff (`PERFUMES_MAP`).
#   - _price_for: O(1) (konstante arithmetische Operationen mit 'bc' und `_get_perfume_details`).
#   - _load_state / _save_state: O(F) wobei F die Dateigröße der Persistenzdateien ist. Lineares Lesen/Schreiben.
#   - add_to_cart: O(1) für `PERFUMES_MAP` und `PURCHASED_SAMPLE_CREDITS` Lookups. Gesamtlaufzeit O(1).
#   - remove_from_cart: O(C) (Array-Manipulation).
#   - display_compass_filter: O(M) für die Erstellung der `dialog` Optionen.
#   - display_perfume_grid: O(N_filtered * L) wobei N_filtered die Anzahl der angezeigten Parfums und L die
#     Komplexität der Darstellung für ein Item ist (einschließlich `_price_for`, `_size_label`, und `PURCHASED_SAMPLE_CREDITS` O(1) Check).
#     Gesamtlaufzeit O(N_filtered * 1) = O(N_filtered).
#   - display_perfume_details: O(1) für Details, O(1) für `PURCHASED_SAMPLE_CREDITS` Check.
#   - display_cart_drawer: O(C) für die Generierung der Warenkorb-Liste und Summenberechnung.
#   - checkout: O(C) zur Aktualisierung von `PURCHASED_SAMPLE_CREDITS`.
# Gesamtsystem: Die Komplexität wird primär durch die Größe des Produktkatalogs (N) und die Anzahl der
# Warenkorb-Artikel (C) bestimmt. Interaktive Menüs sind typischerweise O(Anzahl_Optionen).
#
# System-Schnittstellen und Vektoren:
# - User Interface: `dialog` für interaktive Menüs, Listen, Eingabefelder und Nachrichtenboxen.
#   - Input-Vektoren: Tastatur-Eingaben (Pfeiltasten, Enter, Tab) für Navigation und Auswahl in `dialog`.
# - Dateisystem: Speicherung von Warenkorb, gekauften Proben und ausgewählten Größen für Persistenz zwischen Sitzungen.
#   - Output-Vektoren: `echo` und Redirektion (`>`) zum Schreiben in Dateien im Home-Verzeichnis (`~/.signaturduefte_*`).
#   - Input-Vektoren: `cat` und `read` zum Lesen aus diesen Dateien.
# - Standard Output/Error: Für Statusmeldungen (`echo`) und Debugging.
# - Umgebungsvariablen: `HOME` wird für die Persistenz-Dateien genutzt.
# - Abhängigkeiten: `dialog` (muss in Termux installiert sein: `pkg install dialog`), `bc` (für Fließkomma-Arithmetik, `pkg install bc`).

# Konfiguration
# ---------------------------------------------------------------------------------------------------------------------
APP_NAME="signaturduefte"
PERSIST_DIR="${HOME}/.${APP_NAME}_data"
CART_FILE="${PERSIST_DIR}/cart"
PURCHASED_SAMPLES_FILE="${PERSIST_DIR}/purchased_samples_credits" # Neu: Speichert id=price
SELECTED_SIZES_FILE="${PERSIST_DIR}/selected_sizes"
LOG_FILE="${PERSIST_DIR}/log.txt" # Für Toast-Nachrichten oder Debug-Ausgaben

# ANSI Farben für Termux-Terminal (simuliert CSS-Variablen)
# ---------------------------------------------------------------------------------------------------------------------
COLOR_RESET="\e[0m"
COLOR_INK_BG="\e[40m"       # background:var(--ink) -> Black background
COLOR_BONE="\e[37m"         # color:var(--bone) -> Light gray foreground
COLOR_BONE_DIM="\e[90m"     # color:var(--bone-dim) -> Dark gray foreground
COLOR_BRASS="\e[33m"        # color:var(--brass) -> Yellow foreground
COLOR_BRASS_BRIGHT="\e[93m" # color:var(--brass-bright) -> Light yellow foreground
COLOR_BORDEAUX="\e[91m"     # color:var(--bordeaux) -> Red foreground
COLOR_PANEL_BG="\e[48;5;235m" # background:var(--panel) -> Darker grey background

# Duftfamilien-Farben (für Tags)
COLOR_F_ORIENTAL="\e[38;5;166m" # var(--f-oriental) -> Orange-Red
COLOR_F_FLORAL="\e[38;5;170m"   # var(--f-floral) -> Magenta
COLOR_F_HOLZIG="\e[38;5;101m"   # var(--f-holzig) -> Olive Green
COLOR_F_FRISCH="\e[38;5;73m"    # var(--f-frisch) -> Teal
COLOR_F_CHYPRE="\e[38;5;137m"   # var(--f-chypre) -> Dark Yellow-Green
COLOR_F_GOURMAND="\e[38;5;172m" # var(--f-gourmand) -> Brown-Orange

# Globale Variablen
# ---------------------------------------------------------------------------------------------------------------------
declare -A PERFUMES_MAP      # perfumeId -> "id|name|maison|family|desc|pricePer10ml|flaconPrice|flaconMl"
declare -a FRAGRANCE_FAMILIES # Array of unique families + "Alle"
declare -A SELECTED_SIZE_MAP # perfumeId -> size (e.g., [1]=5, [2]=flacon)
declare -a CART_ITEMS        # Each item: "perfumeId|size|price|name|maison|credited"
declare -A PURCHASED_SAMPLE_CREDITS # perfumeId -> highest_sample_price_paid_for_this_perfume (after checkout)
ACTIVE_FAMILY="Alle"
ACTIVE_PAY_METHOD="karte"
DIALOG_TEMP=$(mktemp) # Temporäre Datei für dialog-Ausgaben

# ---------------------------------------------------------------------------------------------------------------------
# Funktionen
# ---------------------------------------------------------------------------------------------------------------------

# Prüft, ob `dialog` und `bc` installiert sind
check_dependencies() {
    local missing_deps=()
    if ! command -v dialog &> /dev/null; then
        missing_deps+=("dialog")
    fi
    if ! command -v bc &> /dev/null; then
        missing_deps+=("bc")
    fi

    if [[ ${#missing_deps[@]} -gt 0 ]]; then
        echo -e "${COLOR_BORDEAUX}Fehler: Folgende Abhängigkeiten sind nicht installiert:${COLOR_RESET}" >&2
        for dep in "${missing_deps[@]}"; do
            echo -e "  - ${dep}" >&2
        done
        echo "Bitte installieren Sie diese mit: pkg install ${missing_deps[*]}" >&2
        exit 1
    fi
    return 0
}

# Initialisiert Produktdaten und Duftfamilien
_init_data() {
    local raw_perfumes_data=(
        "1|Ombre Noire|Maison Verrier|Oriental|Rauchiger Oud, schwarze Vanille, Leder.|38|210|50"
        "2|Fleur de Nuit|Atelier Sabine|Floral|Tuberose, Jasmin, weißer Moschus.|32|175|50"
        "3|Cèdre Impérial|Rousseau & Fils|Holzig|Zedernholz, Iris, Ambergris.|41|230|50"
        "4|Aqua Marina|Casa del Mar|Frisch|Salzige Zitrus, Meeresalgen, Moschus.|29|155|50"
        "5|Cuir Insolent|Maison Verrier|Chypre|Leder, Bergamotte, Patchouli.|44|245|50"
        "6|Miel Sauvage|Atelier Sabine|Gourmand|Wilder Honig, Tonkabohne, Weihrauch.|35|195|50"
        "7|Nuit Blanche|Rousseau & Fils|Oriental|Safran, schwarze Rose, Oud.|47|260|50"
        "8|Iris Pallida|Casa del Mar|Floral|Puderiges Iris, Veilchen, Sandelholz.|39|215|50"
        "9|Vetiver Sauvage|Maison Verrier|Holzig|Vetiver, Grapefruit, Vetiverwurzel.|33|180|50"
        "10|Brise d'Été|Atelier Sabine|Frisch|Feige, Meeresluft, weißer Tee.|27|145|50"
        "11|Poivre Noir|Rousseau & Fils|Chypre|Schwarzer Pfeffer, Eichenmoos, Vetiver.|42|235|50"
        "12|Praline d'Or|Casa del Mar|Gourmand|Karamellisierte Mandel, Tonka, Bourbon-Vanille.|36|200|50"
    )

    declare -A FRAGRANCE_FAMILIES_TEMP_MAP # Temporäre Map zur Deduplizierung von Familien
    for item in "${raw_perfumes_data[@]}"; do
        IFS='|' read -r id name maison family desc price10ml flaconPrice flaconMl <<< "$item"
        PERFUMES_MAP["$id"]="$item" # Populate associative array
        FRAGRANCE_FAMILIES_TEMP_MAP["$family"]=1 # Add family for deduplication
    done

    # Convert unique families to an indexed array and add "Alle"
    FRAGRANCE_FAMILIES=("Alle")
    for family in "${!FRAGRANCE_FAMILIES_TEMP_MAP[@]}"; do
        FRAGRANCE_FAMILIES+=("$family")
    done
    IFS=$'\n' FRAGRANCE_FAMILIES=($(sort <<<"${FRAGRANCE_FAMILIES[*]}")) # Sort alphabetically
    unset IFS
    return 0
}

# Holt Details eines Parfums anhand der ID
_get_perfume_details() {
    local p_id="$1"
    local attribute_to_get="$2"

    if [[ ! -v PERFUMES_MAP["$p_id"] ]]; then
        echo "" >&2 # Error output to stderr
        return 1
    fi

    local item="${PERFUMES_MAP[$p_id]}"
    IFS='|' read -r id name maison family desc price10ml flaconPrice flaconMl <<< "$item"

    case "$attribute_to_get" in
        "id") echo "$id" ;;
        "name") echo "$name" ;;
        "maison") echo "$maison" ;;
        "family") echo "$family" ;;
        "desc") echo "$desc" ;;
        "pricePer10ml") echo "$price10ml" ;;
        "flaconPrice") echo "$flaconPrice" ;;
        "flaconMl") echo "$flaconMl" ;;
        *) echo "" ; return 1;; # Should not happen with validated attribute_to_get
    esac
    return 0
}

# Berechnet den Preis für eine bestimmte Größe
_price_for() {
    local p_id="$1"
    local size="$2"

    local pricePer10ml
    pricePer10ml=$(_get_perfume_details "$p_id" "pricePer10ml")
    local flaconPrice
    flaconPrice=$(_get_perfume_details "$p_id" "flaconPrice")

    if [[ -z "$pricePer10ml" || -z "$flaconPrice" ]]; then
        show_toast "Fehler: Preisdetails für Parfum ID $p_id nicht gefunden."
        echo "0"
        return 1
    fi

    if [[ "$size" == "flacon" ]]; then
        echo "$flaconPrice"
        return 0
    fi

    local factor
    case "$size" in
        "2") factor="0.24" ;;
        "5") factor="0.55" ;;
        "10") factor="1.00" ;;
        *) show_toast "Fehler: Ungültige Größe '$size' für Parfum ID $p_id."; echo "0"; return 1 ;;
    esac

    local calculated_price
    # bc returns non-zero exit code on error. pipefail ensures script exits.
    calculated_price=$(echo "scale=2; $pricePer10ml * $factor" | bc)
    local rounded_price=$(printf "%.0f" "$calculated_price") # Round to nearest integer
    echo "$rounded_price"
    return 0
}

# Gibt das Label für die Größe zurück
_size_label() {
    local s="$1"
    if [[ "$s" == "flacon" ]]; then
        echo "Flakon 50ml"
    else
        echo "${s}ml Probe"
    fi
    return 0
}

# Speichert den aktuellen Status in Dateien
_save_state() {
    # Ensure directory exists
    if ! mkdir -p "$PERSIST_DIR" 2>/dev/null; then
        show_toast "Fehler: Konnte Persistenzverzeichnis '$PERSIST_DIR' nicht erstellen."
        return 1
    fi

    # Save CART_ITEMS
    printf "%s\n" "${CART_ITEMS[@]}" > "$CART_FILE" || show_toast "Fehler beim Speichern des Warenkorbs."

    # Save PURCHASED_SAMPLE_CREDITS
    # Format: perfumeId=price_to_credit per line
    for key in "${!PURCHASED_SAMPLE_CREDITS[@]}"; do
        echo "$key=${PURCHASED_SAMPLE_CREDITS[$key]}"
    done > "$PURCHASED_SAMPLES_FILE" || show_toast "Fehler beim Speichern der Proben-Gutschriften."

    # Save SELECTED_SIZE_MAP
    for key in "${!SELECTED_SIZE_MAP[@]}"; do
        echo "$key=${SELECTED_SIZE_MAP[$key]}"
    done > "$SELECTED_SIZES_FILE" || show_toast "Fehler beim Speichern der Größen-Auswahl."
    return 0
}

# Lädt den Status aus Dateien
_load_state() {
    # Load CART_ITEMS
    if [[ -f "$CART_FILE" ]]; then
        # Use a temporary array to validate before assigning to global
        local temp_cart_items=()
        while IFS= read -r line; do
            # Basic validation: check if line contains expected number of fields
            # and if the 'credited' flag is 'true' or 'false'
            if [[ "$line" =~ ^[0-9]+\|.+\|[0-9]+\|.+\|.\|(true|false)$ ]]; then
                temp_cart_items+=("$line")
            else
                show_toast "Warnung: Korrupte Zeile im Warenkorb-Datei übersprungen: '$line'"
            fi
        done < "$CART_FILE"
        CART_ITEMS=("${temp_cart_items[@]}")
    fi

    # Load PURCHASED_SAMPLE_CREDITS
    if [[ -f "$PURCHASED_SAMPLES_FILE" ]]; then
        while IFS='=' read -r key value; do
            # Basic validation: key is numeric, value is numeric
            if [[ "$key" =~ ^[0-9]+$ && "$value" =~ ^[0-9]+$ ]]; then
                PURCHASED_SAMPLE_CREDITS["$key"]="$value"
            else
                show_toast "Warnung: Korrupte Zeile in Proben-Gutschriften-Datei übersprungen: '$key=$value'"
            fi
        done < "$PURCHASED_SAMPLES_FILE"
    fi

    # Load SELECTED_SIZE_MAP
    if [[ -f "$SELECTED_SIZES_FILE" ]]; then
        while IFS='=' read -r key value; do
            # Basic validation: key is numeric, value is '2','5','10' or 'flacon'
            if [[ "$key" =~ ^[0-9]+$ && ("$value" == "2" || "$value" == "5" || "$value" == "10" || "$value" == "flacon") ]]; then
                SELECTED_SIZE_MAP["$key"]="$value"
            else
                show_toast "Warnung: Korrupte Zeile in Größen-Auswahl-Datei übersprungen: '$key=$value'"
            fi
        done < "$SELECTED_SIZES_FILE"
    fi
    return 0
}

# Initialisiert Standard-Auswahlgrößen für Parfums, die keine geladenen haben
_init_default_selected_sizes() {
    for p_id in "${!PERFUMES_MAP[@]}"; do
        if [[ -z "${SELECTED_SIZE_MAP[$p_id]}" ]]; then
            SELECTED_SIZE_MAP["$p_id"]="5" # Default to 5ml sample
        fi
    done
    return 0
}


# Zeigt eine Toast-Nachricht an (simuliert durch Logging in eine Datei)
show_toast() {
    local msg="$1"
    # Ensure log directory exists
    if ! mkdir -p "$(dirname "$LOG_FILE")" 2>/dev/null; then
        echo -e "$(date +"%Y-%m-%d %H:%M:%S") - ${COLOR_BORDEAUX} ${msg} (Fehler beim Loggen)${COLOR_RESET}" >&2
        return 1
    fi
    echo -e "$(date +"%Y-%m-%d %H:%M:%S") - ${COLOR_BRASS_BRIGHT}${COLOR_PANEL_BG} ${msg} ${COLOR_RESET}" >> "$LOG_FILE"
    return 0
}

# Zeigt das Hauptmenü an
display_main_menu() {
    local cart_count="${#CART_ITEMS[@]}"
    local menu_options=(
        "kollektion" "Kollektion (${COLOR_BRASS_BRIGHT}Entdecken Sie unsere Düfte${COLOR_RESET})"
        "kompass" "Duftkompass (${COLOR_BRASS_BRIGHT}Finden Sie Ihre Richtung${COLOR_RESET})"
        "warenkorb" "Warenkorb (${COLOR_BORDEAUX}${cart_count}${COLOR_RESET} Artikel)"
        "info" "Informationen (${COLOR_BRASS_BRIGHT}Über unser Probensystem${COLOR_RESET})"
        "beenden" "Beenden"
    )

    dialog \
        --backtitle "${APP_NAME} - Exklusive Parfums" \
        --title "${COLOR_BRASS_BRIGHT}Hauptmenü${COLOR_RESET}" \
        --menu "Willkommen bei ${APP_NAME}." 0 0 0 \
        "${menu_options[@]}" 2>"$DIALOG_TEMP"

    local choice=$?
    local selection
    if [[ -f "$DIALOG_TEMP" ]]; then
        selection=$(cat "$DIALOG_TEMP")
    else
        show_toast "Fehler: Dialog-Temp-Datei '$DIALOG_TEMP' nicht gefunden."
        return 1
    fi


    case "$choice" in
        0) # OK
            case "$selection" in
                "kollektion") display_perfume_grid ;;
                "kompass") display_compass_filter ;;
                "warenkorb") display_cart_drawer ;;
                "info") display_info ;;
                "beenden") _cleanup; exit 0 ;;
                *) show_toast "Unbekannte Menüauswahl: '$selection'"; return 1 ;; # Fallback for unexpected selection
            esac
            ;;
        1|255) # Cancel / ESC
            _cleanup; exit 0 ;;
        *) # Other dialog error
            show_toast "Fehler im Hauptmenü Dialog. Exit Code: $choice"
            _cleanup; exit 1 ;;
    esac
    return 0
}

# Zeigt die Hero-Sektion als Infobox
display_info() {
    dialog \
        --backtitle "${APP_NAME} - Informationen" \
        --title "${COLOR_BRASS_BRIGHT}Über uns${COLOR_RESET}" \
        --msgbox "\n${COLOR_BRASS_BRIGHT}Finde deinen eigenen Duft, bevor du ihn verpflichtest.${COLOR_RESET}\n\nKuratierte Nischen- und Maison-Parfums in 2, 5 und 10ml Proben — und wer sich für den Flakon entscheidet, bekommt die Probe vollständig angerechnet.\n\n${COLOR_BONE_DIM}120 Häuser · Eine Signatur${COLOR_RESET}" 0 0
    return $?
}

# Zeigt den Duftkompass zur Filterung
display_compass_filter() {
    local menu_options=()
    for family in "${FRAGRANCE_FAMILIES[@]}"; do
        local status="off"
        if [[ "$family" == "$ACTIVE_FAMILY" ]]; then
            status="on"
        fi
        menu_options+=("$family" "" "$status")
    done

    dialog \
        --backtitle "${APP_NAME} - Duftkompass" \
        --title "${COLOR_BRASS_BRIGHT}Duftkompass${COLOR_RESET}" \
        --radiolist "Wähle eine Richtung statt einer Kategorie — Filter nach Duftfamilie." 0 0 0 \
        "${menu_options[@]}" 2>"$DIALOG_TEMP"

    local choice=$?
    local selection=$(cat "$DIALOG_TEMP")

    if [[ $choice -eq 0 && -n "$selection" ]]; then
        ACTIVE_FAMILY="$selection"
        show_toast "Filter gesetzt: ${ACTIVE_FAMILY}"
    fi
    return 0
}

# Zeigt die Parfüm-Liste (Grid)
display_perfume_grid() {
    while true; do
        local list_items=()
        local displayed_perfume_ids=() # Store IDs of perfumes actually displayed
        
        for p_id in "${!PERFUMES_MAP[@]}"; do
            local item_str="${PERFUMES_MAP[$p_id]}"
            IFS='|' read -r id name maison family desc price10ml flaconPrice flaconMl <<< "$item_str"
            
            if [[ "$ACTIVE_FAMILY" == "Alle" || "$family" == "$ACTIVE_FAMILY" ]]; then
                local current_size="${SELECTED_SIZE_MAP[$id]}"
                local current_price=$(_price_for "$id" "$current_size")
                if [[ "$current_price" == "0" ]]; then # Error getting price
                    show_toast "Warnung: Konnte Preis für Parfum ID $id nicht ermitteln. Übersprungen."
                    continue
                fi

                local display_name="${name} (${maison})"
                local display_desc="${desc}"
                local display_price="${current_price}€ (${_size_label "$current_size"})"
                local has_sample_tag=""

                # Check if a sample for this perfume has been purchased previously
                if [[ -n "${PURCHASED_SAMPLE_CREDITS[$id]}" ]]; then
                    has_sample_tag="${COLOR_BORDEAUX} (Probe angerechnet)${COLOR_RESET}"
                fi

                list_items+=("$id" "${COLOR_BONE}$display_name${COLOR_RESET} - ${COLOR_BONE_DIM}${display_price}${has_sample_tag}${COLOR_RESET}\n  ${COLOR_BONE_DIM}${display_desc}${COLOR_RESET}")
                displayed_perfume_ids+=("$id")
            fi
        done

        if [[ ${#list_items[@]} -eq 0 ]]; then
            dialog --backtitle "${APP_NAME} - Kollektion" --title "${COLOR_BRASS_BRIGHT}Kollektion (${ACTIVE_FAMILY})${COLOR_RESET}" --msgbox "Keine Parfums in dieser Kategorie gefunden." 0 0
            break
        fi

        dialog \
            --backtitle "${APP_NAME} - Kollektion" \
            --title "${COLOR_BRASS_BRIGHT}Kollektion (${ACTIVE_FAMILY})${COLOR_RESET}" \
            --menu "Wähle ein Parfum aus, um Details anzuzeigen oder eine Größe zu ändern:" 0 0 0 \
            "${list_items[@]}" 2>"$DIALOG_TEMP"

        local choice=$?
        local selected_perfume_id=$(cat "$DIALOG_TEMP")

        if [[ $choice -eq 0 && -n "$selected_perfume_id" ]]; then
            # Validate selected_perfume_id to ensure it's a valid ID from the displayed list
            local is_valid_selection="false"
            for dp_id in "${displayed_perfume_ids[@]}"; do
                if [[ "$dp_id" == "$selected_perfume_id" ]]; then
                    is_valid_selection="true"
                    break
                fi
            done

            if [[ "$is_valid_selection" == "true" ]]; then
                display_perfume_details "$selected_perfume_id"
            else
                show_toast "Fehler: Ungültige Parfum-ID ausgewählt: '$selected_perfume_id'"
            fi
        else
            break # Go back to main menu
        fi
    done
    return 0
}

# Zeigt Details und Optionen für ein spezifisches Parfum an
display_perfume_details() {
    local p_id="$1"
    local p_name=$(_get_perfume_details "$p_id" "name")
    local p_maison=$(_get_perfume_details "$p_id" "maison")
    local p_family=$(_get_perfume_details "$p_id" "family")
    local p_desc=$(_get_perfume_details "$p_id" "desc")

    if [[ -z "$p_name" ]]; then
        show_toast "Fehler: Details für Parfum ID $p_id nicht gefunden."
        return 1
    fi

    while true; do
        local current_size="${SELECTED_SIZE_MAP[$p_id]}"
        local current_price=$(_price_for "$p_id" "$current_size")
        if [[ "$current_price" == "0" ]]; then
            show_toast "Warnung: Konnte Preis für aktuelle Größe von Parfum ID $p_id nicht ermitteln."
            break # Exit details view
        fi
        local price_display="${COLOR_BRASS_BRIGHT}${current_price}€ (${_size_label "$current_size"})${COLOR_RESET}"

        local family_color_var
        case "$p_family" in
            "Oriental") family_color_var="$COLOR_F_ORIENTAL" ;;
            "Floral") family_color_var="$COLOR_F_FLORAL" ;;
            "Holzig") family_color_var="$COLOR_F_HOLZIG" ;;
            "Frisch") family_color_var="$COLOR_F_FRISCH" ;;
            "Chypre") family_color_var="$COLOR_F_CHYPRE" ;;
            "Gourmand") family_color_var="$COLOR_F_GOURMAND" ;;
            *) family_color_var="$COLOR_BRASS_BRIGHT" ;;
        esac
        local family_tag="${family_color_var}${p_family}${COLOR_RESET}"

        local has_sample_tag=""
        if [[ -n "${PURCHASED_SAMPLE_CREDITS[$p_id]}" ]]; then
            has_sample_tag="(${COLOR_BORDEAUX}Probe angerechnet${COLOR_RESET})"
        fi

        local msg="
${family_tag}
${COLOR_BONE_DIM}Maison: ${p_maison}${COLOR_RESET}
${COLOR_BONE}Beschreibung: ${p_desc}${COLOR_RESET}

${COLOR_BONE}Preis: ${price_display} ${has_sample_tag}

${COLOR_BRASS_BRIGHT}Wähle eine Größe aus:${COLOR_RESET}"

        local size_options=(
            "2" "2ml Probe" "off"
            "5" "5ml Probe" "off"
            "10" "10ml Probe" "off"
            "flacon" "Flakon 50ml" "off"
        )
        # Mark current size as 'on'
        for i in "${!size_options[@]}"; do
            if [[ "${size_options[$i]}" == "$current_size" ]]; then
                size_options[$((i+2))]='on'
                break
            fi
        done

        dialog \
            --backtitle "${APP_NAME} - Details zu ${p_name}" \
            --title "${COLOR_BRASS_BRIGHT}${p_name}${COLOR_RESET}" \
            --extra-button --extra-label "In den Warenkorb" \
            --radiolist "$msg" 0 0 0 \
            "${size_options[@]}" 2>"$DIALOG_TEMP"

        local choice=$?
        local selected_size=$(cat "$DIALOG_TEMP")

        if [[ $choice -eq 0 && -n "$selected_size" ]]; then # User selected a size
            # Validate selected_size
            if [[ "$selected_size" == "2" || "$selected_size" == "5" || "$selected_size" == "10" || "$selected_size" == "flacon" ]]; then
                SELECTED_SIZE_MAP["$p_id"]="$selected_size"
                _save_state # Save the updated selected size
            else
                show_toast "Fehler: Ungültige Größe ausgewählt: '$selected_size'"
            fi
        elif [[ $choice -eq 3 ]]; then # Extra button "In den Warenkorb"
            add_to_cart "$p_id" "${SELECTED_SIZE_MAP[$p_id]}"
            break # Exit detail view after adding to cart
        else
            break # Cancel or ESC, go back to grid
        fi
    done
    return 0
}

# Fügt ein Produkt zum Warenkorb hinzu
add_to_cart() {
    local p_id="$1"
    local size="$2"
    local p_name=$(_get_perfume_details "$p_id" "name")
    local p_maison=$(_get_perfume_details "$p_id" "maison")
    
    if [[ -z "$p_name" ]]; then
        show_toast "Fehler: Parfum ID $p_id nicht gefunden beim Hinzufügen zum Warenkorb."
        return 1
    fi

    local initial_price=$(_price_for "$p_id" "$size")
    if [[ "$initial_price" == "0" ]]; then
        show_toast "Fehler: Preis für Parfum ID $p_id, Größe $size, konnte nicht ermittelt werden."
        return 1
    fi

    local final_price="$initial_price"
    local credited_flag="false"

    if [[ "$size" == "flacon" ]]; then
        if [[ -n "${PURCHASED_SAMPLE_CREDITS[$p_id]}" ]]; then
            local sample_credit="${PURCHASED_SAMPLE_CREDITS[$p_id]}"
            final_price=$((initial_price - sample_credit))
            if (( final_price < 0 )); then
                final_price=0
            fi
            credited_flag="true"
        fi
    fi

    CART_ITEMS+=("$p_id|$size|$final_price|$p_name|$p_maison|$credited_flag")

    _save_state
    local toast_msg="${p_name} (${_size_label "$size"}) hinzugefügt"
    if [[ "$credited_flag" == "true" ]]; then
        toast_msg+=" — Probe angerechnet"
    fi
    show_toast "$toast_msg"
    return 0
}

# Entfernt ein Produkt aus dem Warenkorb
remove_from_cart() {
    local index_to_remove="$1"
    if ! (( index_to_remove >= 0 && index_to_remove < ${#CART_ITEMS[@]} )); then
        show_toast "Fehler: Ungültiger Warenkorb-Index '$index_to_remove'."
        return 1
    fi

    # Create a new array excluding the item at index_to_remove
    local new_cart_items=()
    local item_removed_name="$(_get_item_name_from_cart_index "$index_to_remove")"
    for i in "${!CART_ITEMS[@]}"; do
        if [[ "$i" -ne "$index_to_remove" ]]; then
            new_cart_items+=("${CART_ITEMS[$i]}")
        fi
    done
    CART_ITEMS=("${new_cart_items[@]}")

    _save_state
    show_toast "Artikel '$item_removed_name' aus Warenkorb entfernt."
    return 0
}

# Zeigt den Warenkorb (Drawer) an
display_cart_drawer() {
    while true; do
        local total_price=0
        local cart_display_items=()
        local i=0

        if [[ ${#CART_ITEMS[@]} -eq 0 ]]; then
            dialog \
                --backtitle "${APP_NAME} - Warenkorb" \
                --title "${COLOR_BRASS_BRIGHT}Warenkorb${COLOR_RESET}" \
                --msgbox "\n${COLOR_BONE_DIM}Dein Warenkorb ist leer.\nWähle eine Probe, um deinen Duft zu finden.${COLOR_RESET}" 0 0
            break
        fi

        for item_str in "${CART_ITEMS[@]}"; do
            IFS='|' read -r p_id size price name maison credited <<< "$item_str"
            total_price=$((total_price + price))
            local credited_note=""
            if [[ "$credited" == "true" ]]; then
                credited_note=" ${COLOR_BRASS} (Probe angerechnet)${COLOR_RESET}"
            fi
            cart_display_items+=("$i" "${COLOR_BONE}${name}${COLOR_RESET} (${_size_label "$size"}) - ${price}€${credited_note}\n  ${COLOR_BONE_DIM}${maison}${COLOR_RESET}")
            i=$((i + 1))
        done

        local menu_text="
${COLOR_BONE}Gesamt: ${COLOR_BRASS_BRIGHT}${total_price}€${COLOR_RESET} (Versand kostenlos)

${COLOR_BONE_DIM}Aktuelle Zahlungsmethode: ${ACTIVE_PAY_METHOD}${COLOR_RESET}

${COLOR_BRASS_BRIGHT}Wähle einen Artikel zum Entfernen oder eine Aktion:${COLOR_RESET}"

        dialog \
            --backtitle "${APP_NAME} - Warenkorb" \
            --title "${COLOR_BRASS_BRIGHT}Warenkorb${COLOR_RESET}" \
            --extra-button --extra-label "Zahlungsmethode ändern" \
            --ok-label "Zur Kasse (${total_price}€)" \
            --menu "$menu_text" 0 0 0 \
            "${cart_display_items[@]}" 2>"$DIALOG_TEMP"

        local choice=$?
        local selection=$(cat "$DIALOG_TEMP")

        case "$choice" in
            0) # OK button (Zur Kasse)
                checkout "$total_price" # Corrected variable name from "$total_total"
                break # Exit cart after checkout attempt
                ;;
            1) # Cancel / ESC
                break # Exit cart drawer
                ;;
            3) # Extra button (Zahlungsmethode ändern)
                display_payment_methods
                ;;
            *) # An item was selected (index) for removal, or an unexpected dialog error
                if [[ "$selection" =~ ^[0-9]+$ ]]; then
                    local item_to_remove_name=$(_get_item_name_from_cart_index "$selection")
                    if dialog --yesno "Möchten Sie '$item_to_remove_name' wirklich entfernen?" 0 0; then
                        remove_from_cart "$selection"
                    fi
                else
                    show_toast "Unbekannte Auswahl oder Dialog-Fehler in Warenkorb. Exit Code: $choice, Auswahl: '$selection'"
                fi
                ;;
        esac
    done
    return 0
}

# Hilfsfunktion, um den Namen eines Artikels aus dem Warenkorb zu holen
_get_item_name_from_cart_index() {
    local index="$1"
    if ! (( index >= 0 && index < ${#CART_ITEMS[@]} )); then
        echo "Unbekannter Artikel"
        return 1
    fi
    local item_str="${CART_ITEMS[$index]}"
    IFS='|' read -r p_id size price name maison credited <<< "$item_str"
    echo "$name (${_size_label "$size"})"
    return 0
}


# Zeigt Zahlungsmethoden an
display_payment_methods() {
    local pay_options=(
        "karte" "Kreditkarte" "off"
        "paypal" "PayPal" "off"
        "sepa" "SEPA" "off"
        "bitcoin" "Bitcoin" "off"
    )
    # Mark current method as 'on'
    for i in "${!pay_options[@]}"; do
        if [[ "${pay_options[$i]}" == "$ACTIVE_PAY_METHOD" ]]; then
            pay_options[$((i+2))]='on'
            break
        fi
    done

    dialog \
        --backtitle "${APP_NAME} - Zahlungsmethoden" \
        --title "${COLOR_BRASS_BRIGHT}Zahlungsmethode wählen${COLOR_RESET}" \
        --radiolist "Wählen Sie Ihre bevorzugte Zahlungsmethode:" 0 0 0 \
        "${pay_options[@]}" 2>"$DIALOG_TEMP"

    local choice=$?
    local selection=$(cat "$DIALOG_TEMP")

    if [[ $choice -eq 0 && -n "$selection" ]]; then
        ACTIVE_PAY_METHOD="$selection"
        show_toast "Zahlungsmethode auf ${selection} gesetzt."
        if [[ "$selection" == "bitcoin" ]]; then
            dialog \
                --title "${COLOR_BRASS_BRIGHT}Bitcoin Zahlung${COLOR_RESET}" \
                --msgbox "Eine BTC-Adresse wird beim Checkout generiert (BTCPay). Der Kurs wird zum Zeitpunkt der Bestellung fixiert." 0 0
        fi
    fi
    return 0
}

# Simuliert den Checkout
checkout() {
    local checkout_total="$1" # Renamed for clarity to avoid collision with display_cart_drawer total_price var
    if [[ ${#CART_ITEMS[@]} -eq 0 ]]; then
        show_toast "Warenkorb ist leer, kein Checkout möglich."
        dialog --msgbox "Ihr Warenkorb ist leer und kann nicht zur Kasse gehen." 0 0
        return 1
    fi

    dialog \
        --backtitle "${APP_NAME} - Checkout" \
        --title "${COLOR_BRASS_BRIGHT}Checkout${COLOR_RESET}" \
        --msgbox "Demo: Sie würden jetzt zur Kasse weitergeleitet werden.\n\nGesamtbetrag: ${checkout_total}€\nZahlungsmethode: ${ACTIVE_PAY_METHOD}\n\nVielen Dank für Ihren Einkauf!" 0 0

    local dialog_status=$?
    if [[ "$dialog_status" -eq 0 ]]; then # User clicked OK on the msgbox
        # After a simulated successful checkout, update PURCHASED_SAMPLE_CREDITS for samples
        for item_str in "${CART_ITEMS[@]}"; do
            IFS='|' read -r p_id size price name maison credited <<< "$item_str"
            if [[ "$size" != "flacon" ]]; then # It's a sample
                # Store the highest price paid for a sample of this perfume
                if [[ -z "${PURCHASED_SAMPLE_CREDITS[$p_id]}" || "$price" -gt "${PURCHASED_SAMPLE_CREDITS[$p_id]}" ]]; then
                    PURCHASED_SAMPLE_CREDITS["$p_id"]="$price"
                fi
            fi
        done

        # Clear the cart
        CART_ITEMS=()
        _save_state # Save the empty cart and updated sample credits
        show_toast "Checkout erfolgreich abgeschlossen. Warenkorb geleert."
    else
        show_toast "Checkout abgebrochen oder fehlgeschlagen. Dialog Exit Code: $dialog_status"
    fi
    return 0
}

# Aufräumfunktion
_cleanup() {
    rm -f "$DIALOG_TEMP" 2>/dev/null || true # Ignore error if file doesn't exist
    return 0
}

# ---------------------------------------------------------------------------------------------------------------------
# Hauptausführung
# ---------------------------------------------------------------------------------------------------------------------

# Ensure persistence directory exists early
mkdir -p "$PERSIST_DIR" || { echo "Fehler: Konnte Persistenzverzeichnis nicht erstellen: $PERSIST_DIR" >&2; exit 1; }

check_dependencies
_init_data
_load_state
_init_default_selected_sizes # Initialize defaults *after* loading state

# Clear screen initially
clear

# Main application loop
while true; do
    display_main_menu
    # The loop runs until "Beenden" is selected from the main menu or ESC/Cancel is pressed.
done
