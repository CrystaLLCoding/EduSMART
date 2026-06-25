echo "Starting API Gateway..."
Start-Process node -ArgumentList "api-gateway/index.js" -WorkingDirectory .\api-gateway

echo "Starting Student Service..."
Start-Process node -ArgumentList "student-service/server.js" -WorkingDirectory .\student-service

echo "Starting Notification Service..."
Start-Process node -ArgumentList "notification-service/index.js" -WorkingDirectory .\notification-service

echo "Starting Course Service..."
Start-Process .\course-service\venv\Scripts\python -ArgumentList "-m uvicorn main:app --port 8002" -WorkingDirectory .\course-service
