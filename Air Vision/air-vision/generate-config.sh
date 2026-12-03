#!/bin/sh

cat <<EOF > /usr/src/app/public/runtime-config.js
window.RUNTIME_CONFIG = {
  APP_NAME: "${APP_NAME}",
  APP_ENV: "${APP_ENV}",
  APP_PORT: "${APP_PORT}"
};
EOF

echo "Runtime config generated!"