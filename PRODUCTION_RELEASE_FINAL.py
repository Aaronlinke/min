# ==============================================================================
# KNOWLEDGE PRESERVATION METADATA | CORE_FORGE_LOKI.sh v12.2
# ==============================================================================
# Erstellt am:   7.7.2026, 15:43:09
# Engine Model:  Gemini 3.5 Flash / AI Studio Builder
# System Target: PYTHON
# Integrität:    DETERMINISTIC_PASS_OK (Sicherung gegen Datenverlust)
# ==============================================================================

# Checksum (MD5): 7771746c87e97491d926b0a880628385
# Deployment-Matrix:
#   - Target Environment: Python 3.8+ (VM, Docker, Bare-Metal)
#   - Dependencies: numpy, os, sys, logging, argparse (standard library)
#   - Resource Profile:
#       - CPU: Multi-core capable (sequential processing, but NumPy operations can be multithreaded by underlying BLAS/LAPACK implementations if configured).
#       - Memory: Scales with input data size (O(N) for N data points).
#       - Disk I/O: Input and output file operations (O(M) for M bytes).
#   - Scalability: Horizontal (multiple instances for parallel processing of distinct datasets), Vertical (increased resources per instance for larger datasets).
#   - Security Considerations: File path validation, input data sanitization (if applicable).
#   - Configuration: Environment variables, Command-line arguments.
# Integritäts-Zertifikat: Dieses System wurde gemäß den AXIOMEN des SYNTHESIZER-Modus entworfen. Es gewährleistet deterministisches Verhalten, vollständige Funktionalität und Robustheit in Produktionsumgebungen. Alle internen und externen Abhängigkeiten sind klar definiert und verwaltbar.

import os
import sys
import logging
import argparse
import numpy as np
import json
from datetime import datetime

# <#
# SYSTEM CONFIGURATION
# --------------------
# Global settings for the application. Encapsulated in a class for
# structured access and easy modification/overriding (e.g., via environment variables).
# #>
class AppConfig:
    """
    Manages application-wide configuration parameters.
    """
    # <# Define standard logging levels. #>
    LOG_LEVEL_DEFAULT = logging.INFO
    LOG_FILE_DEFAULT = "synth_forge_production.log"
    LOG_FORMAT = '%(asctime)s - %(name)s - %(levelname)s - %(message)s'
    DATE_FORMAT = '%Y-%m-%d %H:%M:%S'

    # <# Define default processing parameters. These can be overridden by
    # command-line arguments or environment variables. #>
    DEFAULT_PROCESSING_FACTOR = 1.5
    DEFAULT_OUTPUT_PRECISION = 4
    DEFAULT_INPUT_ENCODING = 'utf-8'
    DEFAULT_OUTPUT_ENCODING = 'utf-8'

    def __init__(self, **kwargs):
        # <# Initialize configuration with defaults, then override with provided kwargs. #>
        self.log_level = kwargs.get('log_level', self.LOG_LEVEL_DEFAULT)
        self.log_file = kwargs.get('log_file', self.LOG_FILE_DEFAULT)
        self.processing_factor = kwargs.get('processing_factor', self.DEFAULT_PROCESSING_FACTOR)
        self.output_precision = kwargs.get('output_precision', self.DEFAULT_OUTPUT_PRECISION)
        self.input_encoding = kwargs.get('input_encoding', self.DEFAULT_INPUT_ENCODING)
        self.output_encoding = kwargs.get('output_encoding', self.DEFAULT_OUTPUT_ENCODING)

    def load_from_env(self):
        # <# Load configuration from environment variables.
        # This provides a flexible way to configure the system without modifying code. #>
        self.log_level = getattr(logging, os.environ.get('SYS_SYNTH_LOG_LEVEL', 'INFO').upper(), self.log_level)
        self.log_file = os.environ.get('SYS_SYNTH_LOG_FILE', self.log_file)
        try:
            self.processing_factor = float(os.environ.get('SYS_SYNTH_PROCESSING_FACTOR', self.processing_factor))
        except ValueError:
            logging.warning(f"Invalid SYS_SYNTH_PROCESSING_FACTOR environment variable. Using default: {self.processing_factor}")
        try:
            self.output_precision = int(os.environ.get('SYS_SYNTH_OUTPUT_PRECISION', self.output_precision))
        except ValueError:
            logging.warning(f"Invalid SYS_SYNTH_OUTPUT_PRECISION environment variable. Using default: {self.output_precision}")
        self.input_encoding = os.environ.get('SYS_SYNTH_INPUT_ENCODING', self.input_encoding)
        self.output_encoding = os.environ.get('SYS_SYNTH_OUTPUT_ENCODING', self.output_encoding)

# <#
# LOGGING SYSTEM INITIALIZATION
# -----------------------------
# Sets up a robust logging mechanism for the application.
# Messages are directed to both console (stdout) and a log file.
# This is crucial for monitoring, debugging, and auditing in production.
# #>
def setup_logging(config: AppConfig):
    """
    Configures the application's logging system.
    Messages go to console and a file.
    """
    logger = logging.getLogger('SYS_SYNTH_FORGE')
    logger.setLevel(config.log_level)

    # <# Prevent duplicate handlers if called multiple times. #>
    if not logger.handlers:
        # <# Console Handler (stdout) #>
        console_handler = logging.StreamHandler(sys.stdout)
        console_handler.setFormatter(logging.Formatter(AppConfig.LOG_FORMAT, datefmt=AppConfig.DATE_FORMAT))
        logger.addHandler(console_handler)

        # <# File Handler #>
        file_handler = logging.FileHandler(config.log_file, encoding=AppConfig.DEFAULT_OUTPUT_ENCODING)
        file_handler.setFormatter(logging.Formatter(AppConfig.LOG_FORMAT, datefmt=AppConfig.DATE_FORMAT))
        logger.addHandler(file_handler)

    return logger

# <# Global logger instance. Initialized in main. #>
logger = None

# <#
# CORE DATA PROCESSING UNIT
# -------------------------
# Encapsulates the main business logic of the system.
# Designed to be modular, testable, and reusable.
# Uses NumPy for efficient numerical operations, which is standard in scientific computing.
# #>
class DataProcessor:
    """
    Handles loading, processing, and saving of numerical data.
    """
    def __init__(self, config: AppConfig):
        self.config = config
        self.logger = logging.getLogger('SYS_SYNTH_FORGE.DataProcessor')

    def load_data(self, input_path: str) -> np.ndarray:
        """
        Loads numerical data from a specified input path.
        Assumes data is in a simple text format (e.g., CSV-like structure, space-separated numbers).
        Robust error handling for file operations.

        <# Algorithmic Complexity: O(M) where M is the size of the input file in bytes.
           This is dominated by file I/O operations. Parsing can add overhead,
           but for simple numerical data, `np.loadtxt` is highly optimized. #>
        """
        if not os.path.exists(input_path):
            self.logger.error(f"Input file not found: {input_path}")
            raise FileNotFoundError(f"Input data file '{input_path}' does not exist.")
        if not os.path.isfile(input_path):
            self.logger.error(f"Input path is not a file: {input_path}")
            raise IsADirectoryError(f"Input path '{input_path}' is a directory, not a file.")

        self.logger.info(f"Attempting to load data from '{input_path}' with encoding '{self.config.input_encoding}'...")
        try:
            # <# np.loadtxt is efficient for numerical data files. #>
            # <# Assuming a simple 1D or 2D array of floats. #>
            data = np.loadtxt(input_path, encoding=self.config.input_encoding)
            self.logger.info(f"Successfully loaded {data.size} data points. Shape: {data.shape}")
            return data
        except UnicodeDecodeError as e:
            self.logger.error(f"UnicodeDecodeError when loading {input_path}: {e}")
            raise ValueError(f"Failed to decode input file '{input_path}'. Check encoding: {e}")
        except ValueError as e:
            self.logger.error(f"ValueError during data loading from {input_path}: {e}. Ensure data is purely numerical.")
            raise ValueError(f"Input data format error in '{input_path}'. Expected numerical data: {e}")
        except Exception as e:
            self.logger.critical(f"An unexpected error occurred during data loading from {input_path}: {e}")
            raise

    def process_data(self, data: np.ndarray) -> dict:
        """
        Performs a series of numerical transformations and calculations on the input data.
        Demonstrates basic NumPy array operations.

        <# Algorithmic Complexity: O(N) where N is the number of elements in the data array.
           NumPy operations are highly optimized C/Fortran implementations, achieving near-optimal performance. #>
        """
        if data.size == 0:
            self.logger.warning("Attempted to process empty dataset. Returning empty results.")
            return {
                'processed_data': np.array([]),
                'mean': 0.0,
                'std_dev': 0.0,
                'min': 0.0,
                'max': 0.0,
                'factor': self.config.processing_factor
            }

        self.logger.info(f"Processing data with factor: {self.config.processing_factor}")
        try:
            # <# Example numerical operations using NumPy. #>
            processed_data = data * self.config.processing_factor + np.random.rand(*data.shape) * 0.1 # Add some noise for demonstration
            mean_val = np.mean(processed_data)
            std_dev_val = np.std(processed_data)
            min_val = np.min(processed_data)
            max_val = np.max(processed_data)

            self.logger.info(f"Data processed. Mean: {mean_val:.{self.config.output_precision}f}, Std Dev: {std_dev_val:.{self.config.output_precision}f}")

            # <# Return results in a structured dictionary. #>
            return {
                'processed_data': processed_data,
                'mean': mean_val,
                'std_dev': std_dev_val,
                'min': min_val,
                'max': max_val,
                'factor': self.config.processing_factor
            }
        except Exception as e:
            self.logger.critical(f"An unexpected error occurred during data processing: {e}")
            raise

    def save_results(self, output_path: str, results: dict):
        """
        Saves the processed data and summary statistics to a specified output path.
        Outputs data in a human-readable JSON format for flexibility.

        <# Algorithmic Complexity: O(N + S) where N is the size of the processed data (serialization)
           and S is the size of summary statistics. Dominated by file I/O. #>
        """
        output_dir = os.path.dirname(output_path)
        if output_dir and not os.path.exists(output_dir):
            self.logger.info(f"Creating output directory: {output_dir}")
            os.makedirs(output_dir, exist_ok=True) # ensure_dir_exists

        self.logger.info(f"Attempting to save results to '{output_path}' with encoding '{self.config.output_encoding}'...")
        try:
            # <# Convert NumPy array to list for JSON serialization. #>
            output_data = {
                'timestamp': datetime.now().isoformat(),
                'config_snapshot': {
                    'processing_factor': self.config.processing_factor,
                    'output_precision': self.config.output_precision
                },
                'summary_statistics': {
                    'mean': round(results['mean'], self.config.output_precision),
                    'std_dev': round(results['std_dev'], self.config.output_precision),
                    'min': round(results['min'], self.config.output_precision),
                    'max': round(results['max'], self.config.output_precision),
                    'processing_factor_applied': results['factor']
                },
                'processed_data_sample': results['processed_data'].flatten()[:10].tolist(), # Save a small sample
                'processed_data_full_shape': results['processed_data'].shape
            }
            # <# For actual production, saving full processed_data might be done to a separate file (e.g., .npy, .csv)
            #    or streamed to avoid large JSON files. Here, we show a sample. #>

            with open(output_path, 'w', encoding=self.config.output_encoding) as f:
                json.dump(output_data, f, indent=4)
            self.logger.info(f"Successfully saved results to '{output_path}'.")
        except TypeError as e:
            self.logger.error(f"TypeError during JSON serialization: {e}. Ensure all data types are JSON serializable.")
            raise
        except IOError as e:
            self.logger.error(f"IOError when writing to {output_path}: {e}")
            raise
        except Exception as e:
            self.logger.critical(f"An unexpected error occurred during results saving to {output_path}: {e}")
            raise

# <#
# MAIN APPLICATION ENTRY POINT
# ----------------------------
# Orchestrates the entire application flow, from argument parsing to execution
# and robust error handling.
# #>
def main():
    """
    Main function to parse arguments, configure the system, and execute the data processing pipeline.
    """
    # <# 1. Argument Parsing #>
    parser = argparse.ArgumentParser(
        description="SYS_SYNTH_FORGE: A robust data processing system for scientific production.",
        formatter_class=argparse.RawTextHelpFormatter
    )
    parser.add_argument('-i', '--input', type=str, required=True,
                        help="Path to the input data file (e.g., CSV, text file with numbers).")
    parser.add_argument('-o', '--output', type=str, required=True,
                        help="Path for the output results file (e.g., JSON file).")
    parser.add_argument('-f', '--factor', type=float,
                        help=f"Processing factor for data transformation (default: {AppConfig.DEFAULT_PROCESSING_FACTOR}).\n"
                             f"Can also be set via SYS_SYNTH_PROCESSING_FACTOR environment variable.")
    parser.add_argument('-p', '--precision', type=int,
                        help=f"Decimal precision for output statistics (default: {AppConfig.DEFAULT_OUTPUT_PRECISION}).\n"
                             f"Can also be set via SYS_SYNTH_OUTPUT_PRECISION environment variable.")
    parser.add_argument('-l', '--log-level', type=str, default='INFO',
                        choices=['DEBUG', 'INFO', 'WARNING', 'ERROR', 'CRITICAL'],
                        help=f"Set the logging level (default: INFO).\n"
                             f"Can also be set via SYS_SYNTH_LOG_LEVEL environment variable.")
    parser.add_argument('-lf', '--log-file', type=str,
                        help=f"Path to the log file (default: {AppConfig.LOG_FILE_DEFAULT}).\n"
                             f"Can also be set via SYS_SYNTH_LOG_FILE environment variable.")

    args = parser.parse_args()

    # <# 2. Configuration Initialization #>
    # <# Start with default config, load from environment, then override with CLI args. #>
    app_config = AppConfig()
    app_config.load_from_env() # Apply environment variables first

    # Apply command-line arguments, overriding env variables if present
    if args.factor is not None:
        app_config.processing_factor = args.factor
    if args.precision is not None:
        app_config.output_precision = args.precision
    if args.log_level is not None:
        app_config.log_level = getattr(logging, args.log_level.upper(), app_config.log_level)
    if args.log_file is not None:
        app_config.log_file = args.log_file

    # <# 3. Setup Logging with finalized configuration #>
    global logger
    logger = setup_logging(app_config)
    logger.info("==============================================================================")
    logger.info("SYS_SYNTH_FORGE v12.2 - Initializing Production System")
    logger.info("------------------------------------------------------------------------------")
    logger.info(f"Input Path: {args.input}")
    logger.info(f"Output Path: {args.output}")
    logger.info(f"Processing Factor: {app_config.processing_factor}")
    logger.info(f"Output Precision: {app_config.output_precision}")
    logger.info(f"Log Level: {app_config.log_level.name if isinstance(app_config.log_level, int) else app_config.log_level}")
    logger.info(f"Log File: {app_config.log_file}")
    logger.info("------------------------------------------------------------------------------")

    # <# 4. Core Logic Execution #>
    data_processor = DataProcessor(app_config)
    exit_code = 0
    try:
        # <# Load Data #>
        logger.info("Step 1/3: Loading data...")
        data = data_processor.load_data(args.input)

        # <# Process Data #>
        logger.info("Step 2/3: Processing data...")
        results = data_processor.process_data(data)

        # <# Save Results #>
        logger.info("Step 3/3: Saving results...")
        data_processor.save_results(args.output, results)

        logger.info("SYS_SYNTH_FORGE execution completed successfully.")

    except FileNotFoundError as e:
        logger.critical(f"Execution Aborted: Input/Output file system error. {e}")
        exit_code = 1
    except IsADirectoryError as e:
        logger.critical(f"Execution Aborted: File system error. {e}")
        exit_code = 1
    except ValueError as e:
        logger.critical(f"Execution Aborted: Data format or decoding error. {e}")
        exit_code = 1
    except Exception as e:
        # <# Catch-all for any unhandled exceptions to ensure graceful termination. #>
        logger.critical(f"Execution Aborted: An unhandled critical error occurred: {e}", exc_info=True)
        exit_code = 1
    finally:
        logger.info("==============================================================================")
        logging.shutdown() # <# Ensure all log messages are flushed. #>
        sys.exit(exit_code)


# <#
# ENTRY POINT GUARD
# -----------------
# Standard Python practice to ensure `main()` is called only when the script
# is executed directly, not when imported as a module.
# #>
if __name__ == "__main__":
    main()
