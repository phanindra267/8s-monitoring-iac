
#!/bin/bash
set -e

echo "Deploying Prometheus..."
kubectl apply -f ../k8s/monitoring/prometheus/

echo "Deploying Grafana..."
kubectl apply -f ../k8s/monitoring/grafana/

echo "Monitoring stack deployed!"
echo "Prometheus: http://localhost:30090"
echo "Grafana: http://localhost:30300"
