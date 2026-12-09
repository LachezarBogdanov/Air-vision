#!/bin/sh

./generate-config.sh
npm run build

node Server/src/index.js &
npm run preview