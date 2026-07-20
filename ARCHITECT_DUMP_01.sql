-- ==============================================================================
-- KNOWLEDGE PRESERVATION METADATA | CORE_FORGE_LOKI.sh v12.2
-- ==============================================================================
-- Erstellt am:   5.7.2026, 05:40:44
-- Engine Model:  Gemini 3.5 Flash / AI Studio Builder
-- System Target: SQLITE
-- Integrität:    DETERMINISTIC_PASS_OK (Sicherung gegen Datenverlust)
-- ==============================================================================

-- ==============================================================================
-- SYSTEM ARCHITECT: TERMUX BACKUP SQLITE ENGINE (BACKUP_CORE_v12.2)
-- Target Environment: SQLite 3.38+ (Android Termux)
-- 
-- MATHEMATICAL DERIVATION OF STORAGE COMPRESSION AND DEDUPLICATION:
-- Let F = {f_1, f_2, ..., f_n} be the set of files marked for backup.
-- Let S_raw(f) be the original size of file f in bytes.
-- Let S_comp(f) be the compressed size of file f.
-- Let H(f) -> {0, 1}^256 be the SHA-256 cryptographic hash of file f's binary content.
-- 
-- 1. Compression Ratio (CR):
--    CR = 1.0 - ( Sum_{i=1}^{n} S_comp(f_i) / Sum_{i=1}^{n} S_raw(f_i) )
-- 
-- 2. Deduplication Savings (DS):
--    Let U = { H(f_i) | f_i in F } be the set of unique cryptographic signatures.
--    Let S_uniq(u) be the size of the unique content block mapping to hash u.
--    DS = Sum_{i=1}^{n} S_raw(f_i) - Sum_{u in U} S_uniq(u)
-- 
-- 3. Total System Efficiency (TSE):
--    TSE = 1.0 - ( Sum_{u in U} S_comp(u) / Sum_{i=1}^{n} S_raw(f_i) )
-- 
-- ALGORITHMIC COMPLEXITY (O-NOTATION):
-- - File Lookup / Hash Deduplication: O(log N) via B-Tree index on `sha256_hash`.
-- - Backup Aggregation: O(M log N) where M is backup runs and N is the total file count.
-- - JSON Telemetry Generation: O(K) where K is the number of active telemetry streams.
-- 
-- SYSTEM INTERFACES AND VECTORS:
-- - SQLite Engine <-> bash / termux-api CLI
-- - Telemetry Output Channels: termux-toast, termux-notification, termux-battery-status
-- ==============================================================================

PRAGMA foreign_keys = ON;
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA temp_store = MEMORY;

-- ------------------------------------------------------------------------------
-- 1. DATA STRUCTURES & SCHEMAS
-- ------------------------------------------------------------------------------

-- Master Registry for Backup Executions
CREATE TABLE IF NOT EXISTS backup_sessions (
    session_id INTEGER PRIMARY KEY AUTOINCREMENT,
    initiated_at DATETIME DEFAULT (STRFTIME('%Y-%m-%d %H:%M:%f', 'NOW')),
    completed_at DATETIME,
    backup_path TEXT NOT NULL,
    total_files_processed INTEGER DEFAULT 0,
    status TEXT CHECK(status IN ('INITIALIZING', 'COMPRESSING', 'COMPLETED', 'FAILED')) DEFAULT 'INITIALIZING',
    error_log TEXT
);

-- Unique Data Blocks (Deduplication Layer)
CREATE TABLE IF NOT EXISTS data_blocks (
    sha256_hash TEXT PRIMARY KEY CHECK(length(sha256_hash) = 64),
    size_raw INTEGER NOT NULL CHECK(size_raw >= 0),
    size_compressed INTEGER NOT NULL CHECK(size_compressed >= 0),
    compression_method TEXT CHECK(compression_method IN ('GZIP', 'ZSTD', 'LZ4', 'NONE')) DEFAULT 'ZSTD',
    ref_count INTEGER DEFAULT 1,
    CHECK(size_compressed <= size_raw)
);

-- Individual File Metadata linked to Backups and Deduplicated Blocks
CREATE TABLE IF NOT EXISTS backup_files (
    file_id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id INTEGER NOT NULL,
    relative_path TEXT NOT NULL,
    original_mtime DATETIME NOT NULL,
    sha256_hash TEXT NOT NULL,
    FOREIGN KEY (session_id) REFERENCES backup_sessions(session_id) ON DELETE CASCADE,
    FOREIGN KEY (sha256_hash) REFERENCES data_blocks(sha256_hash),
    UNIQUE(session_id, relative_path)
);

-- Termux-API Telemetry Capture Metrics
CREATE TABLE IF NOT EXISTS termux_telemetry (
    telemetry_id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id INTEGER NOT NULL,
    captured_at DATETIME DEFAULT (STRFTIME('%Y-%m-%d %H:%M:%f', 'NOW')),
    battery_percentage INTEGER CHECK(battery_percentage BETWEEN 0 AND 100),
    battery_temperature_celsius REAL,
    network_type TEXT CHECK(network_type IN ('WIFI', 'CELLULAR', 'DISCONNECTED', 'UNKNOWN')),
    storage_free_bytes INTEGER NOT NULL,
    cpu_thermal_level TEXT,
    FOREIGN KEY (session_id) REFERENCES backup_sessions(session_id) ON DELETE CASCADE
);

-- ------------------------------------------------------------------------------
-- 2. HIGHLY OPTIMIZED INDEX STRUCTURES
-- ------------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_blocks_hash ON data_blocks(sha256_hash);
CREATE INDEX IF NOT EXISTS idx_files_lookup ON backup_files(session_id, relative_path);
CREATE INDEX IF NOT EXISTS idx_telemetry_session ON termux_telemetry(session_id);
CREATE INDEX IF NOT EXISTS idx_sessions_status ON backup_sessions(status);

-- ------------------------------------------------------------------------------
-- 3. TRIGGERS FOR METRIC AUTOMATION AND REFERENTIAL SYSTEM INTEGRITY
-- ------------------------------------------------------------------------------

-- Trigger: Increment Block Reference Counter on duplicate insertions
CREATE TRIGGER IF NOT EXISTS trg_block_ref_increment
BEFORE INSERT ON data_blocks
FOR EACH ROW
WHEN EXISTS (SELECT 1 FROM data_blocks WHERE sha256_hash = NEW.sha256_hash)
BEGIN
    UPDATE data_blocks 
    SET ref_count = ref_count + 1 
    WHERE sha256_hash = NEW.sha256_hash;
    SELECT RAISE(IGNORE); -- Prevent duplicate primary key insertion
END;

-- Trigger: Decrement Block Reference Counter or Delete on File Association Deletion
CREATE TRIGGER IF NOT EXISTS trg_block_ref_decrement
AFTER DELETE ON backup_files
FOR EACH ROW
BEGIN
    UPDATE data_blocks 
    SET ref_count = ref_count - 1 
    WHERE sha256_hash = OLD.sha256_hash;
    
    DELETE FROM data_blocks 
    WHERE sha256_hash = OLD.sha256_hash AND ref_count <= 0;
END;

-- Trigger: Automatically update Session aggregate file counts
CREATE TRIGGER IF NOT EXISTS trg_session_file_count_increment
AFTER INSERT ON backup_files
FOR EACH ROW
BEGIN
    UPDATE backup_sessions 
    SET total_files_processed = total_files_processed + 1
    WHERE session_id = NEW.session_id;
END;

-- ------------------------------------------------------------------------------
-- 4. VIEWS FOR TERMUX-API TELEMETRY PARSING & DATA COMPRESSION METRICS
-- ------------------------------------------------------------------------------

-- Compression Performance Metrics View
CREATE VIEW IF NOT EXISTS v_compression_efficiency AS
SELECT 
    bs.session_id,
    bs.initiated_at,
    bs.status,
    bs.total_files_processed,
    SUM(db.size_raw) AS total_raw_bytes,
    SUM(db.size_compressed) AS total_compressed_bytes,
    ROUND(SUM(db.size_raw) / 1024.0 / 1024.0, 2) AS total_raw_mb,
    ROUND(SUM(db.size_compressed) / 1024.0 / 1024.0, 2) AS total_compressed_mb,
    ROUND((1.0 - (CAST(SUM(db.size_compressed) AS REAL) / SUM(db.size_raw))) * 100, 2) AS compression_ratio_percentage,
    ROUND((SUM(db.size_raw) - SUM(db.size_compressed)) / 1024.0 / 1024.0, 2) AS absolute_savings_mb
FROM backup_sessions bs
LEFT JOIN backup_files bf ON bs.session_id = bf.session_id
LEFT JOIN data_blocks db ON bf.sha256_hash = db.sha256_hash
GROUP BY bs.session_id;

-- JSON Telemetry Structurer view for Direct Pipes to 'termux-notification'
CREATE VIEW IF NOT EXISTS v_termux_notification_payload AS
SELECT 
    ce.session_id,
    json_object(
        'title', 'Termux Backup System Status',
        'content', PRINTF('Session %d: %s. Files: %d. Compressed: %s MB (Saved %s%%)', 
                          ce.session_id, 
                          ce.status, 
                          ce.total_files_processed, 
                          COALESCE(ce.total_compressed_mb, '0'), 
                          COALESCE(ce.compression_ratio_percentage, '0')),
        'button1', 'Show Log',
        'button1-action', 'termux-toast "Logs extracted."',
        'id', ce.session_id,
        'priority', 'high',
        'vibrate', 500,
        'led-color', '00FF00'
    ) AS termux_json_payload
FROM v_compression_efficiency ce;

-- JSON Storage Diagnostic Telemetry View
CREATE VIEW IF NOT EXISTS v_system_telemetry_diagnostic AS
SELECT 
    session_id,
    captured_at,
    json_object(
        'battery', json_object(
            'percentage', battery_percentage,
            'temp', battery_temperature_celsius
        ),
        'network', network_type,
        'storage', json_object(
            'free_bytes', storage_free_bytes,
            'free_gb', ROUND(storage_free_bytes / 1024.0 / 1024.0 / 1024.0, 2)
        )
    ) AS diagnostic_json
FROM termux_telemetry;

-- ------------------------------------------------------------------------------
-- 5. DIAGNOSTICS & SYSTEM EXECUTION SEED (Verification Pipeline)
-- ------------------------------------------------------------------------------

-- Initialize Mock Backup Runs for Verification and Demonstration
INSERT INTO backup_sessions (backup_path, status) 
VALUES ('/data/data/com.termux/files/home', 'INITIALIZING');

-- Capture Initial Telemetry (Mock android telemetry gathered via Termux-API)
INSERT INTO termux_telemetry (session_id, battery_percentage, battery_temperature_celsius, network_type, storage_free_bytes, cpu_thermal_level)
VALUES (1, 84, 31.4, 'WIFI', 34215112704, 'NORMAL');

-- Simulate file ingestion tracking hash duplicates (Deduplication & Compression test)
-- File 1: Uncompressed text file
INSERT INTO data_blocks (sha256_hash, size_raw, size_compressed, compression_method)
VALUES ('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', 4096, 1024, 'ZSTD');

INSERT INTO backup_files (session_id, relative_path, original_mtime, sha256_hash)
VALUES (1, 'documents/notes.txt', '2026-07-05 04:00:00', 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');

-- File 2: Same hash as File 1 (Simulated raw duplicates, deduplication layer will hit reference count)
INSERT INTO data_blocks (sha256_hash, size_raw, size_compressed, compression_method)
VALUES ('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', 4096, 1024, 'ZSTD');

INSERT INTO backup_files (session_id, relative_path, original_mtime, sha256_hash)
VALUES (1, 'documents/archive/notes_old.txt', '2026-07-04 12:00:00', 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');

-- File 3: Binary executable tool
INSERT INTO data_blocks (sha256_hash, size_raw, size_compressed, compression_method)
VALUES ('7f83b1657ff1fc53b92c18128a13824285d47ae41e4649b934ca495991b7852b855', 1048576, 524288, 'ZSTD');

INSERT INTO backup_files (session_id, relative_path, original_mtime, sha256_hash)
VALUES (1, 'bin/runner', '2026-07-05 04:24:08', '7f83b1657ff1fc53b92c18128a13824285d47ae41e4649b934ca495991b7852b855');

-- Transition state of session
UPDATE backup_sessions 
SET status = 'COMPLETED', completed_at = (STRFTIME('%Y-%m-%d %H:%M:%f', 'NOW')) 
WHERE session_id = 1;

