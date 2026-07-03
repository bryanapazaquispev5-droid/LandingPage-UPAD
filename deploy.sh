#!/bin/bash
# ============================================================
# deploy.sh — Script de despliegue U-PAD en VPS
# Ejecutar desde la raíz del repositorio:  bash deploy.sh
# ============================================================
set -e   # Salir si cualquier comando falla

# ────────────────────────────────────────────────────────────
# CONFIGURA ESTOS VALORES
FRONTEND_DIST="/var/www/upad-frontend/dist"
BACKEND_JAR="/var/www/upad-backend/upad-backend.jar"
BACKEND_SRC="./upad-backend"
FRONTEND_SRC="./upad-frontend"
NGINX_CONF="/etc/nginx/sites-available/upad"
# ────────────────────────────────────────────────────────────

echo "====== [1/5] Build del Frontend ======"
cd "$FRONTEND_SRC"
npm install
npm run build
cd ..

echo "====== [2/5] Copiando dist a Nginx ======"
sudo mkdir -p "$FRONTEND_DIST"
sudo cp -r "$FRONTEND_SRC/dist/." "$FRONTEND_DIST/"
sudo chown -R www-data:www-data "$FRONTEND_DIST"

echo "====== [3/5] Build del Backend ======"
cd "$BACKEND_SRC"
./mvnw clean package -DskipTests -Pprod
cd ..

echo "====== [4/5] Reiniciando el servicio Spring Boot ======"
sudo cp "$BACKEND_SRC/target/upad-backend-0.0.1-SNAPSHOT.jar" "$BACKEND_JAR"
# Si usas systemd (recomendado):
sudo systemctl restart upad-backend || echo "Servicio upad-backend no encontrado, inícialo manualmente"

echo "====== [5/5] Recargando Nginx ======"
sudo cp ./upad-backend/nginx.conf "$NGINX_CONF"
sudo nginx -t && sudo systemctl reload nginx

echo ""
echo "✅  Despliegue completado. Verifica en tu navegador."
echo "    Frontend:  http://tudominio.com"
echo "    API test:  curl http://tudominio.com/api/v1/preventa"
