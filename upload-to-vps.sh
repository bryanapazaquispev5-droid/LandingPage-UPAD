#!/bin/bash
# ============================================================
# upload-to-vps.sh — Sube los archivos compilados al VPS
# Ejecutar desde la raíz del repo en tu PC local (Git Bash / WSL)
#
# Uso:  bash upload-to-vps.sh
# ============================================================

VPS_USER="mmansilla"
VPS_IP="161.132.49.139"
VPS_PATH="/var/www/LandingPage-UPAD"

echo "======  Subiendo frontend (dist) al VPS ======"
scp -r upad-frontend/dist/ ${VPS_USER}@${VPS_IP}:${VPS_PATH}/upad-frontend/

echo "====== Subiendo JAR del backend al VPS ======"
scp upad-backend/target/upad-backend-0.0.1-SNAPSHOT.jar \
    ${VPS_USER}@${VPS_IP}:${VPS_PATH}/upad-backend/

echo "====== Subiendo config de Nginx ======"
scp upad-backend/nginx.conf \
    ${VPS_USER}@${VPS_IP}:/tmp/upad-nginx.conf

echo "====== Aplicando configuración en el VPS ======"
ssh ${VPS_USER}@${VPS_IP} << 'REMOTE'
  set -e

  # ── Nginx ────────────────────────────────────────────────────────────
  sudo mv /tmp/upad-nginx.conf /etc/nginx/sites-available/upad
  sudo ln -sf /etc/nginx/sites-available/upad /etc/nginx/sites-enabled/upad
  # Eliminar el default si existe (evita conflictos)
  sudo rm -f /etc/nginx/sites-enabled/default
  sudo nginx -t && sudo systemctl reload nginx
  echo "✅ Nginx recargado"

  # ── Permisos del frontend ─────────────────────────────────────────────
  sudo chown -R www-data:www-data /var/www/LandingPage-UPAD/upad-frontend/dist
  echo "✅ Permisos del frontend aplicados"

  # ── Backend (H2 en memoria para desarrollo rápido) ───────────────────
  # Matar el proceso anterior si estaba corriendo
  pkill -f 'upad-backend' || true
  sleep 1

  # Iniciar el backend en background con log
  nohup java -jar /var/www/LandingPage-UPAD/upad-backend/upad-backend-0.0.1-SNAPSHOT.jar \
    > /var/www/LandingPage-UPAD/upad-backend/app.log 2>&1 &

  echo "✅ Backend iniciado (PID: $!)"
  echo "   Ver logs: tail -f /var/www/LandingPage-UPAD/upad-backend/app.log"

REMOTE

echo ""
echo "🎉  ¡Despliegue completado!"
echo "    Abre: http://upad.quanticvision.site"
echo "    Test: curl http://upad.quanticvision.site/api/v1/preventa"
