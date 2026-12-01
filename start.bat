@echo off

echo Iniciando backend Flask...
start cmd /k "cd backend && python app.py"

echo Iniciando frontend React...
start cmd /k "cd QueueNet && npm run dev"