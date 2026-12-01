import subprocess
import webbrowser
import time
import os
import sys
import shutil

# =============================
# ABS PATH (IMPORTANTE)
# =============================
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

FRONTEND_DIR = os.path.join(BASE_DIR, "Frontend")
BACKEND_DIR = os.path.join(BASE_DIR, "Frontend", "public", "api")

# =============================
# URLS
# =============================
FRONTEND_URL = "http://localhost:5173"
BACKEND_URL = "http://localhost:8000/app.php?endpoint=auth"

# =============================
# CHECK COMMANDS
# =============================
def check(cmd):
    if shutil.which(cmd) is None:
        print(f"ERROR: {cmd} no está instalado o no está en PATH")
        sys.exit(1)

check("node")
check("php")
check("npm")

# =============================
# FRONTEND (VITE)
# =============================
def start_frontend():
    print("Iniciando frontend (Vite)...")

    if not os.path.exists(FRONTEND_DIR):
        print(f"ERROR: No existe {FRONTEND_DIR}")
        sys.exit(1)

    package_json = os.path.join(FRONTEND_DIR, "package.json")

    if not os.path.exists(package_json):
        print(f"ERROR: No existe {package_json}")
        sys.exit(1)

    return subprocess.Popen(
        "npm run dev",
        cwd=FRONTEND_DIR,
        shell=True
    )

# =============================
# BACKEND (PHP BUILT-IN SERVER)
# =============================
def start_backend():
    print("Iniciando backend (PHP)...")

    if not os.path.exists(BACKEND_DIR):
        print(f"ERROR: No existe {BACKEND_DIR}")
        sys.exit(1)

    app_path = os.path.join(BACKEND_DIR, "app.php")

    if not os.path.exists(app_path):
        print(f"ERROR: No existe {app_path}")
        sys.exit(1)

    return subprocess.Popen(
        ["php", "-S", "localhost:8000", "-t", BACKEND_DIR],
        cwd=BACKEND_DIR
    )

# =============================
# OPEN BROWSER
# =============================
def open_urls():
    print("Esperando a que los servidores inicien...")
    time.sleep(3)

    try:
        webbrowser.open(FRONTEND_URL)
        webbrowser.open(BACKEND_URL)
    except Exception as e:
        print(f"No se pudieron abrir las URLs automáticamente: {e}")

# =============================
# MAIN
# =============================
if __name__ == "__main__":
    backend = None
    frontend = None

    try:
        print("🚀 Iniciando proyecto completo...")

        backend = start_backend()
        frontend = start_frontend()

        open_urls()

        print("\n✔ Proyecto iniciado correctamente")
        print(f"Frontend: {FRONTEND_URL}")
        print(f"Backend:  {BACKEND_URL}")
        print("\nPresiona Ctrl + C para detener los servidores.")

        while True:
            time.sleep(1)

            if backend.poll() is not None:
                print("\n❌ El servidor PHP se ha detenido.")
                break

            if frontend.poll() is not None:
                print("\n❌ El servidor Vite se ha detenido.")
                break

    except KeyboardInterrupt:
        print("\n🛑 Deteniendo procesos...")

    finally:
        if backend is not None:
            try:
                backend.terminate()
                backend.wait(timeout=5)
            except Exception:
                pass

        if frontend is not None:
            try:
                frontend.terminate()
                frontend.wait(timeout=5)
            except Exception:
                pass

        print("✔ Procesos detenidos.")