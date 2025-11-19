#!/bin/bash

# Script para controlar deploys en Vercel
# Solo permite deploys en main (production) y development (staging/QA)

BRANCH=$VERCEL_GIT_COMMIT_REF

echo "🔍 Branch detectado: $BRANCH"

# Branches permitidas
if [[ "$BRANCH" == "main" ]] || [[ "$BRANCH" == "development" ]]; then
  echo "✅ Branch '$BRANCH' permitido. Procediendo con deployment..."
  exit 1  # Exit 1 = SÍ hacer deploy
else
  echo "⏭️  Branch '$BRANCH' ignorado. Saltando deployment."
  exit 0  # Exit 0 = NO hacer deploy
fi