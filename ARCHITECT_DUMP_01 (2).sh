# ==============================================================================
# KNOWLEDGE PRESERVATION METADATA | CORE_FORGE_LOKI.sh v12.2
# ==============================================================================
# Erstellt am:   7.7.2026, 16:23:15
# Engine Model:  Gemini 3.5 Flash / AI Studio Builder
# System Target: TERMUX
# Integrität:    DETERMINISTIC_PASS_OK (Sicherung gegen Datenverlust)
# ==============================================================================

#!/bin/bash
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
#    - Wenn ein Flakon gekauft wird UND zuvor eine Probe DESSELBEN Parfums erworben wurde (im Warenkorb oder in der Historie),
#      wird der Preis der zuvor gekauften Probe vom Flakonpreis abgezogen.
#      Mathematisch: P_flakon_final = max(P_flakon_initial - P_probe_angerechnet, 0)
#      Dies stellt sicher, dass der Endpreis niemals negativ wird.
#
# Algorithmische Komplexität (O-Notation):
# - Datenstrukturen:
#   - PERFUMES_DATA: Array von Strings. Direkter Zugriff per ID (ID als Array-Index) ist O(1). Iterationen O(N) (N=Anzahl Produkte).
#   - FRAGRANCE_FAMILIES: Array von Strings. Iterationen O(M) (M=Anzahl Duftfamilien).
#   - SELECTED_SIZE_MAP: Assoziatives Array. Zugriff O(1). Iteration über Keys O(K) (K=Anzahl Produkte).
#   - CART_ITEMS: Array von Strings. Hinzufügen O(1). Entfernen O(C) (C=Anzahl Artikel im Warenkorb) wegen Shifting. Iterationen O(C).
#   - PURCHASED_SAMPLES_IDS: Array von Strings. Hinzufügen O(1). Suche O(S) (S=Anzahl gekaufter Proben).
# - Funktionen:
#   - _get_perfume_details: O(1) durch direkte Indexierung.
#   - _price_for: O(1) (konstante arithmetische Operationen mit 'bc').
#   - _load_state / _save_state: O(F) wobei F die Dateigröße der Persistenzdateien ist. Lineares Lesen/Schreiben.
#   - add_to_cart: O(S) für die Suche in `PURCHASED_SAMPLES_IDS`, O(C) für die Suche im Warenkorb nach Probenpreis. Gesamtlaufzeit O(C+S).
#   - remove_from_cart: O(C) (Array-Manipulation).
#   - display_compass_filter: O(M) für die Erstellung der `dialog` Optionen.
#   - display_perfume_grid: O(N_filtered * L) wobei N_filtered die Anzahl der angezeigten Parfums und L die Komplexität der Darstellung für ein Item ist (einschließlich `_price_for` und `_size_label`). O(S) für Probencheck. Gesamtlaufzeit O(N_filtered * (1+S)).
#   - display_perfume_details: O(1) für Details, O(S) für Probencheck.
#   - display_cart_drawer: O(C) für die Generierung der Warenkorb-Liste und Summenberechnung.
# Gesamtsystem: Die Komplexität wird primär durch die Größe des Produktkatalogs (N) und die Anzahl der Warenkorb-Artikel (C) bestimmt.
# Interaktive Menüs sind typischerweise O(Anzahl_Optionen).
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
SAMPLES_FILE="${PERSIST_DIR}/samples"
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
declare -a PERFUMES_DATA # Format: "id|name|maison|family|desc|pricePer10ml|flaconPrice|flaconMl"
declare -a FRAGRANCE_FAMILIES
declare -A SELECTED_SIZE_MAP # perfumeId -> size (e.g., [1]=5, [2]=flacon)
declare -a CART_ITEMS      # Each item: "perfumeId|size|price|name|maison|credited"
declare -a PURCHASED_SAMPLES_IDS # Array of perfumeIds for which a sample has been purchased.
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
        echo -e "${COLOR_BORDEAUX}Fehler: Folgende Abhängigkeiten sind nicht installiert:${COLOR_RESET}"
        for dep in "${missing_deps[@]}"; do
            echo -e "  - ${dep}"
        done
        echo "Bitte installieren Sie diese mit: pkg install ${missing_deps[*]}"
        exit 1
    fi
}

# Initialisiert Produktdaten und Standard-Auswahlgrößen
_init_data() {
    PERFUMES_DATA=(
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

    local families_set=()
    for item in "${PERFUMES_DATA[@]}"; do
        IFS='|' read -r id name maison family desc price10ml flaconPrice flaconMl <<< "$item"
        families_set+=("$family")
        # Initialize default size if not already set by persistence
        if [[ -z "${SELECTED_SIZE_MAP[$id]}" ]]; then
            SELECTED_SIZE_MAP["$id"]="5" # Default to 5ml sample
        fi
    done
    # Remove duplicates and add "Alle"
    FRAGRANCE_FAMILIES=("Alle" $(printf "%s\n" "${families_set[@]}" | sort -u))
}

# Holt Details eines Parfums anhand der ID
_get_perfume_details() {
    local id_to_find="$1"
    local attribute_to_get="$2" # e.g., "name", "family", "pricePer10ml"

    # Perfume IDs are 1-based, array indices are 0-based.
    # We assume IDs are consecutive starting from 1 for direct indexing.
    local index=$((id_to_find - 1))
    if (( index < 0 || index >= ${#PERFUMES_DATA[@]} )); then
        echo ""
        return 1
    fi

    local item="${PERFUMES_DATA[$index]}"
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
        *) echo "" ;;
    esac
}

# Berechnet den Preis für eine bestimmte Größe
_price_for() {
    local p_id="$1"
    local size="$2"

    local pricePer10ml=$(_get_perfume_details "$p_id" "pricePer10ml")
    local flaconPrice=$(_get_perfume_details "$p_id" "flaconPrice")

    if [[ "$size" == "flacon" ]]; then
        echo "$flaconPrice"
        return
    fi

    local factor
    case "$size" in
        "2") factor="0.24" ;;
        "5") factor="0.55" ;;
        "10") factor="1.00" ;;
        *) echo "0"; return 1 ;;
    esac

    # Using bc for floating point arithmetic and rounding
    local calculated_price
    calculated_price=$(echo "scale=2; $pricePer10ml * $factor" | bc)
    local rounded_price=$(printf "%.0f" "$calculated_price") # Round to nearest integer
    echo "$rounded_price"
}

# Gibt das Label für die Größe zurück
_size_label() {
    local s="$1"
    if [[ "$s" == "flacon" ]]; then
        echo "Flakon 50ml"
    else
        echo "${s}ml Probe"
    fi
}

# Speichert den aktuellen Status in Dateien
_save_state() {
    mkdir -p "$PERSIST_DIR"

    # Save CART_ITEMS
    printf "%s\n" "${CART_ITEMS[@]}" > "$CART_FILE"

    # Save PURCHASED_SAMPLES_IDS
    printf "%s\n" "${PURCHASED_SAMPLES_IDS[@]}" > "$SAMPLES_FILE"

    # Save SELECTED_SIZE_MAP
    # Format: perfumeId=size per line
    for key in "${!SELECTED_SIZE_MAP[@]}"; do
        echo "$key=${SELECTED_SIZE_MAP[$key]}"
    done > "$SELECTED_SIZES_FILE"
}

# Lädt den Status aus Dateien
_load_state() {
    # Load CART_ITEMS
    if [[ -f "$CART_FILE" ]]; then
        mapfile -t CART_ITEMS < "$CART_FILE"
    fi

    # Load PURCHASED_SAMPLES_IDS
    if [[ -f "$SAMPLES_FILE" ]]; then
        mapfile -t PURCHASED_SAMPLES_IDS < "$SAMPLES_FILE"
    fi

    # Load SELECTED_SIZE_MAP
    if [[ -f "$SELECTED_SIZES_FILE" ]]; then
        while IFS='=' read -r key value; do
            SELECTED_SIZE_MAP["$key"]="$value"
        done < "$SELECTED_SIZES_FILE"
    fi
}

# Zeigt eine Toast-Nachricht an (simuliert durch Logging in eine Datei)
show_toast() {
    local msg="$1"
    echo -e "$(date +"%Y-%m-%d %H:%M:%S") - ${COLOR_BRASS_BRIGHT}${COLOR_PANEL_BG} ${msg} ${COLOR_RESET}" >> "$LOG_FILE"
    # For a real-time toast, a short dialog --msgbox could be used, but it's disruptive in a CLI.
    # Logging to a file is a non-disruptive alternative for Termux CLI.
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
    local selection=$(cat "$DIALOG_TEMP")

    case "$choice" in
        0) # OK
            case "$selection" in
                "kollektion") display_perfume_grid ;;
                "kompass") display_compass_filter ;;
                "warenkorb") display_cart_drawer ;;
                "info") display_info ;;
                "beenden") _cleanup; exit 0 ;;
            esac
            ;;
        1|255) # Cancel / ESC
            _cleanup; exit 0 ;;
    esac
}

# Zeigt die Hero-Sektion als Infobox
display_info() {
    dialog \
        --backtitle "${APP_NAME} - Informationen" \
        --title "${COLOR_BRASS_BRIGHT}Über uns${COLOR_RESET}" \
        --msgbox "\n${COLOR_BRASS_BRIGHT}Finde deinen eigenen Duft, bevor du ihn verpflichtest.${COLOR_RESET}\n\nKuratierte Nischen- und Maison-Parfums in 2, 5 und 10ml Proben — und wer sich für den Flakon entscheidet, bekommt die Probe vollständig angerechnet.\n\n${COLOR_BONE_DIM}120 Häuser · Eine Signatur${COLOR_RESET}" 0 0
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
}

# Zeigt die Parfüm-Liste (Grid)
display_perfume_grid() {
    while true; do
        local list_items=()
        local current_perfume_ids=() # Store IDs of perfumes actually displayed
        
        for item in "${PERFUMES_DATA[@]}"; do
            IFS='|' read -r id name maison family desc price10ml flaconPrice flaconMl <<< "$item"
            if [[ "$ACTIVE_FAMILY" == "Alle" || "$family" == "$ACTIVE_FAMILY" ]]; then
                local current_size="${SELECTED_SIZE_MAP[$id]}"
                local current_price=$(_price_for "$id" "$current_size")
                local display_name="${name} (${maison})"
                local display_desc="${desc}"
                local display_price="${current_price}€ (${_size_label "$current_size"})"
                local has_sample_tag=""

                # Check if sample was purchased (any sample of this perfume, regardless of size)
                for s_id in "${PURCHASED_SAMPLES_IDS[@]}"; do
                    if [[ "$s_id" == "$id" ]]; then
                        has_sample_tag="${COLOR_BORDEAUX} (Probe angerechnet)${COLOR_RESET}"
                        break
                    fi
                done
                list_items+=("$id" "${COLOR_BONE}$display_name${COLOR_RESET} - ${COLOR_BONE_DIM}${display_price}${has_sample_tag}${COLOR_RESET}\n  ${COLOR_BONE_DIM}${display_desc}${COLOR_RESET}")
                current_perfume_ids+=("$id")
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
            display_perfume_details "$selected_perfume_id"
        else
            break # Go back to main menu
        fi
    done
}

# Zeigt Details und Optionen für ein spezifisches Parfum an
display_perfume_details() {
    local p_id="$1"
    local p_name=$(_get_perfume_details "$p_id" "name")
    local p_maison=$(_get_perfume_details "$p_id" "maison")
    local p_family=$(_get_perfume_details "$p_id" "family")
    local p_desc=$(_get_perfume_details "$p_id" "desc")

    while true; do
        local current_size="${SELECTED_SIZE_MAP[$p_id]}"
        local current_price=$(_price_for "$p_id" "$current_size")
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
        for s_id in "${PURCHASED_SAMPLES_IDS[@]}"; do
            if [[ "$s_id" == "$p_id" ]]; then
                has_sample_tag="(${COLOR_BORDEAUX}Probe angerechnet${COLOR_RESET})"
                break
            fi
        done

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
            SELECTED_SIZE_MAP["$p_id"]="$selected_size"
            _save_state # Save the updated selected size
        elif [[ $choice -eq 3 ]]; then # Extra button "In den Warenkorb"
            add_to_cart "$p_id" "${SELECTED_SIZE_MAP[$p_id]}"
            break # Exit detail view after adding to cart
        else
            break # Cancel or ESC, go back to grid
        fi
    done
}

# Fügt ein Produkt zum Warenkorb hinzu
add_to_cart() {
    local p_id="$1"
    local size="$2"
    local p_name=$(_get_perfume_details "$p_id" "name")
    local p_maison=$(_get_perfume_details "$p_id" "maison")
    local initial_price=$(_price_for "$p_id" "$size")
    local final_price="$initial_price"
    local credited_flag="false"

    if [[ "$size" == "flacon" ]]; then
        for s_id in "${PURCHASED_SAMPLES_IDS[@]}"; do
            if [[ "$s_id" == "$p_id" ]]; then
                local sample_price=0
                # Find the highest priced sample for this perfume in the cart to credit
                # Or, if not in cart, just credit a fixed amount (e.g. 5ml sample price)
                # For this implementation, we will look for *any* sample of this product in cart
                # and credit its price. If multiple samples, only one is credited.
                for cart_item_str in "${CART_ITEMS[@]}"; do
                    IFS='|' read -r cart_p_id cart_size cart_price cart_name cart_maison cart_credited <<< "$cart_item_str"
                    if [[ "$cart_p_id" == "$p_id" && "$cart_size" != "flacon" ]]; then
                        if (( cart_price > sample_price )); then # Find max sample price
                            sample_price=$cart_price
                        fi
                    fi
                done
                
                # If no sample found in current cart, but was in purchased_samples_ids,
                # use the default 5ml sample price as a credit.
                if [[ "$sample_price" -eq 0 ]]; then
                    sample_price=$(_price_for "$p_id" "5") # Default 5ml sample credit
                fi

                final_price=$((initial_price - sample_price))
                if (( final_price < 0 )); then
                    final_price=0
                fi
                credited_flag="true"
                break
            fi
        done
    fi

    CART_ITEMS+=("$p_id|$size|$final_price|$p_name|$p_maison|$credited_flag")

    if [[ "$size" != "flacon" ]]; then
        local already_purchased="false"
        for s_id in "${PURCHASED_SAMPLES_IDS[@]}"; do
            if [[ "$s_id" == "$p_id" ]]; then
                already_purchased="true"
                break
            fi
        done
        if [[ "$already_purchased" == "false" ]]; then
            PURCHASED_SAMPLES_IDS+=("$p_id")
        fi
    fi

    _save_state
    local toast_msg="${p_name} (${_size_label "$size"}) hinzugefügt"
    if [[ "$credited_flag" == "true" ]]; then
        toast_msg+=" — Probe angerechnet"
    fi
    show_toast "$toast_msg"
}

# Entfernt ein Produkt aus dem Warenkorb
remove_from_cart() {
    local index_to_remove="$1"
    if (( index_to_remove < 0 || index_to_remove >= ${#CART_ITEMS[@]} )); then
        show_toast "Fehler: Ungültiger Warenkorb-Index."
        return 1
    fi

    # Create a new array excluding the item at index_to_remove
    local new_cart_items=()
    for i in "${!CART_ITEMS[@]}"; do
        if [[ "$i" -ne "$index_to_remove" ]]; then
            new_cart_items+=("${CART_ITEMS[$i]}")
        fi
    done
    CART_ITEMS=("${new_cart_items[@]}")

    _save_state
    show_toast "Artikel aus Warenkorb entfernt."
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
                checkout "$total_price"
                break # Exit cart after checkout attempt
                ;;
            1) # Cancel / ESC
                break # Exit cart drawer
                ;;
            3) # Extra button (Zahlungsmethode ändern)
                display_payment_methods
                ;;
            *) # An item was selected (index) for removal
                if [[ "$selection" =~ ^[0-9]+$ ]]; then
                    dialog --yesno "Möchten Sie '${_get_item_name_from_cart_index "$selection"}' wirklich entfernen?" 0 0
                    if [[ $? -eq 0 ]]; then
                        remove_from_cart "$selection"
                    fi
                else
                    show_toast "Unbekannte Auswahl: $selection"
                fi
                ;;
        esac
    done
}

# Hilfsfunktion, um den Namen eines Artikels aus dem Warenkorb zu holen
_get_item_name_from_cart_index() {
    local index="$1"
    if (( index < 0 || index >= ${#CART_ITEMS[@]} )); then
        echo "Unbekannter Artikel"
        return 1
    fi
    local item_str="${CART_ITEMS[$index]}"
    IFS='|' read -r p_id size price name maison credited <<< "$item_str"
    echo "$name (${_size_label "$size"})"
}


# Zeigt Zahlungsmethoden an
display_payment_methods() {
    local pay_options=(
        "karte" "Kreditkarte" "off"
        "paypal" "PayPal" "off"
        "sepa" "SEPA" "off"
        "bitcoin" "Bitcoin" "off"
    )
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
}

# Simuliert den Checkout
checkout() {
    local final_total="$1"
    if [[ ${#CART_ITEMS[@]} -eq 0 ]]; then
        show_toast "Warenkorb ist leer, kein Checkout möglich."
        dialog --msgbox "Ihr Warenkorb ist leer und kann nicht zur Kasse gehen." 0 0
        return 1
    fi

    dialog \
        --backtitle "${APP_NAME} - Checkout" \
        --title "${COLOR_BRASS_BRIGHT}Checkout${COLOR_RESET}" \
        --msgbox "Demo: Sie würden jetzt zur Kasse weitergeleitet werden.\n\nGesamtbetrag: ${final_total}€\nZahlungsmethode: ${ACTIVE_PAY_METHOD}\n\nVielen Dank für Ihren Einkauf!" 0 0

    # Nach einem simulierten erfolgreichen Checkout, leeren wir den Warenkorb
    # und behalten die gekauften Proben (PURCHASED_SAMPLES_IDS) bei, um das Creditsystem weiterhin zu demonstrieren.
    CART_ITEMS=()
    _save_state # Speichert den leeren Warenkorb und aktualisierte Proben-Historie
    show_toast "Checkout erfolgreich abgeschlossen. Warenkorb geleert."
}

# Aufräumfunktion
_cleanup() {
    rm -f "$DIALOG_TEMP"
    # echo "Temporary files cleaned up. Exiting." >> "$LOG_FILE" # Optional: log cleanup
}

# ---------------------------------------------------------------------------------------------------------------------
# Hauptausführung
# ---------------------------------------------------------------------------------------------------------------------
check_dependencies
_init_data
_load_state

# Clear screen initially
clear

# Main application loop
while true; do
    display_main_menu
    # Die Schleife läuft, bis "Beenden" aus dem Hauptmenü gewählt oder ESC/Cancel gedrückt wird.
done
