import re
import shutil
from pathlib import Path

# =========================================
# CONFIGURATION
# =========================================

BASE_DIR = Path(__file__).resolve().parent

FRONTEND_DIR = BASE_DIR / "Frontend"
PUBLIC_DIR = FRONTEND_DIR / "public"
DIST_DIR = FRONTEND_DIR / "dist"
SRC_DIR = FRONTEND_DIR / "src"

BACKUP_DIR = BASE_DIR / "fix_backup"

EXTENSIONS = {
    ".ts",
    ".tsx",
    ".js",
    ".jsx",
    ".css",
    ".scss",
    ".html"
}

ASSET_EXTENSIONS = (
    "png|jpg|jpeg|webp|svg|gif|ico|avif"
)

modified_files = 0
copied_assets = 0
unresolved_assets = set()

# =========================================
# VALIDATION
# =========================================

if not FRONTEND_DIR.is_dir():
    raise SystemExit("ERROR: No existe Frontend")

if not SRC_DIR.is_dir():
    raise SystemExit("ERROR: No existe Frontend/src")

PUBLIC_DIR.mkdir(parents=True, exist_ok=True)

# =========================================
# RECOVER ASSET
# =========================================

def recover_asset(relative_path):
    global copied_assets

    relative_path = relative_path.replace("\\", "/")
    relative_path = relative_path.lstrip("/")

    path = Path(relative_path)

    if ".." in path.parts or path.is_absolute():
        unresolved_assets.add(relative_path)
        return False

    source = DIST_DIR / path
    target = PUBLIC_DIR / path

    if target.is_file():
        return True

    if source.is_file():
        target.parent.mkdir(
            parents=True,
            exist_ok=True
        )

        shutil.copy2(source, target)

        copied_assets += 1

        print(f"[ASSET COPIED] {relative_path}")

        return True

    unresolved_assets.add(relative_path)

    print(f"[ASSET NOT FOUND] {relative_path}")

    return False

# =========================================
# FIX IMAGE IMPORTS
# =========================================

IMPORT_PATTERN = re.compile(
    rf"""import\s+([A-Za-z_$][\w$]*)\s+from\s+"""
    rf"""['"](?:[^'"\r\n]*/)?dist/"""
    rf"""([^'"\r\n]+\.(?:{ASSET_EXTENSIONS}))"""
    rf"""['"]\s*;?""",
    re.IGNORECASE
)


def replace_import(match):
    variable = match.group(1)
    asset_path = match.group(2)

    if not recover_asset(asset_path):
        return match.group(0)

    print(f"[IMPORT FIXED] {variable}")

    return f'const {variable} = "/{asset_path}";'

# =========================================
# FIX STRING PATHS
# =========================================

PATH_PATTERN = re.compile(
    rf"""(['"])(?:[^'"\r\n]*/)?dist/"""
    rf"""([^'"\r\n]+\.(?:{ASSET_EXTENSIONS}))\1""",
    re.IGNORECASE
)


def replace_path(match):
    quote = match.group(1)
    asset_path = match.group(2)

    if not recover_asset(asset_path):
        return match.group(0)

    return f"{quote}/{asset_path}{quote}"

# =========================================
# FIX CSS URLS
# =========================================

CSS_PATTERN = re.compile(
    rf"""url\(\s*['"]?"""
    rf"""(?:[^)'"\r\n]*/)?dist/"""
    rf"""([^)'"\r\n]+\.(?:{ASSET_EXTENSIONS}))"""
    rf"""['"]?\s*\)""",
    re.IGNORECASE
)


def replace_css(match):
    asset_path = match.group(1)

    if not recover_asset(asset_path):
        return match.group(0)

    return f'url("/{asset_path}")'

# =========================================
# BACKUP
# =========================================

def backup_file(file):
    relative_path = file.relative_to(BASE_DIR)

    destination = BACKUP_DIR / relative_path

    destination.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    if not destination.exists():
        shutil.copy2(file, destination)

# =========================================
# PROCESS FILE
# =========================================

def process_file(file):
    global modified_files

    try:
        original = file.read_text(
            encoding="utf-8"
        )

        content = original

        content = IMPORT_PATTERN.sub(
            replace_import,
            content
        )

        content = CSS_PATTERN.sub(
            replace_css,
            content
        )

        content = PATH_PATTERN.sub(
            replace_path,
            content
        )

        if content == original:
            return

        backup_file(file)

        file.write_text(
            content,
            encoding="utf-8"
        )

        modified_files += 1

        print(
            f"[FILE FIXED] "
            f"{file.relative_to(BASE_DIR)}"
        )

    except Exception as error:
        print(f"[ERROR] {file}: {error}")

# =========================================
# MAIN
# =========================================

def main():
    print("=" * 50)
    print("ETERNAL RIFT - PROJECT FIXER")
    print("=" * 50)

    for file in SRC_DIR.rglob("*"):
        if (
            file.is_file()
            and file.suffix.lower() in EXTENSIONS
        ):
            process_file(file)

    index_file = FRONTEND_DIR / "index.html"

    if index_file.is_file():
        process_file(index_file)

    print("\n" + "=" * 50)
    print("RESULTS")
    print("=" * 50)

    print(f"Modified files: {modified_files}")
    print(f"Recovered assets: {copied_assets}")

    if unresolved_assets:
        print("\nUNRESOLVED ASSETS:")

        for asset in sorted(unresolved_assets):
            print(f" - {asset}")

    if BACKUP_DIR.exists():
        print(f"\nBackup: {BACKUP_DIR}")

    print("\nPROCESS COMPLETED")


if __name__ == "__main__":
    main()