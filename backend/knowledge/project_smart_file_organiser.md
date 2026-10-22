# Project: Smart File Organiser

## Overview
- **Title**: Smart File Organiser
- **Category**: Python · Desktop Automation
- **Tagline**: Lightweight Python automation tool that scans directories, identifies file extensions, and sorts files into systematic folder hierarchies using standard library utilities.
- **GitHub Repository**: https://github.com/Ritheshwaran22/smart_file_organiser
- **Technologies Used**: Python 3, pathlib, shutil, os

## Problem & Functionality
Over time, Downloads, Desktop, and project scratch directories accumulate hundreds of unorganized documents, installers, images, archives, and spreadsheets. Smart File Organiser provides clean, deterministic file management.

## Key Verified Capabilities
1. **Rule-Based Categorization**:
   - Classifies files by file extension into dedicated folders (e.g., Documents: .pdf, .docx, .txt; Images: .png, .jpg, .svg; Archives: .zip, .tar, .gz; Code: .py, .js, .json).
2. **Standard Library Architecture**:
   - Zero external dependencies: implemented purely with Python's built-in `pathlib` and `shutil` modules for high portability across Windows, macOS, and Linux.
3. **Collision & Overwrite Prevention**:
   - Checks target paths before moving files, applying systematic incremented suffixes to filenames when duplicates or identically named files exist.
4. **Execution Safety**:
   - Ignores hidden system files, directories, and designated exclusion lists.
