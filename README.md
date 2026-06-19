
# 🚀 Containerized Microservices Monitoring with IaC &amp; CI/CD

[![GitHub License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)
[![Terraform](https://img.shields.io/badge/terraform-1.x-purple?style=flat-square&logo=terraform)](https://terraform.io)
[![AWS](https://img.shields.io/badge/AWS-EC2%2FVPC-orange?style=flat-square&logo=amazonaws)](https://aws.amazon.com)
[![Kubernetes](https://img.shields.io/badge/kubernetes-1.x-blue?style=flat-square&logo=kubernetes)](https://kubernetes.io)
[![Docker](https://img.shields.io/badge/docker-20+-blue?style=flat-square&logo=docker)](https://docker.com)
[![Jenkins](https://img.shields.io/badge/jenkins-2.x-red?style=flat-square&logo=jenkins)](https://jenkins.io)
[![Prometheus](https://img.shields.io/badge/prometheus-2.x-orange?style=flat-square&logo=prometheus)](https://prometheus.io)
[![Grafana](https://img.shields.io/badge/grafana-11.x-orange?style=flat-square&logo=grafana)](https://grafana.com)
[![GitHub Repo](https://img.shields.io/badge/github-repo-black?style=flat-square&logo=github)](https://github.com/phanindra267/8s-monitoring-iac)

---

## ✨ Overview

A complete project demonstrating **Infrastructure as Code (IaC)**, container orchestration, monitoring &amp; observability, and CI/CD automation for microservices!

## 📅 Project Timeline
Jan 2026 – Feb 2026

## 🎯 Key Features

| Component               | Description                                                                 |
|-------------------------|-----------------------------------------------------------------------------|
| 🏗️ Infrastructure as Code | Provision AWS EC2 instances and VPC networking using Terraform              |
| ☸️ Kubernetes Orchestration | Local Kubernetes cluster with Minikube; deploy multi-container workloads   |
| 📊 Monitoring &amp; Observability | Prometheus for metrics, Grafana for beautiful dashboards                   |
| 🔄 CI/CD Pipeline          | Jenkins pipelines to build, push to Docker Hub, and deploy to Kubernetes   |

## 🛠️ Tech Stack

- **Infrastructure**: Terraform, AWS (EC2, VPC, Security Groups)
- **Orchestration**: Minikube, Kubernetes (YAML manifests)
- **Containers**: Docker, Docker Hub
- **Monitoring**: Prometheus, Grafana
- **CI/CD**: Jenkins
- **OS/Utilities**: Linux, Shell Scripting, Git

## 📁 Project Structure

```
8s-monitoring-iac/
├── terraform/                # Terraform IaC files for AWS infrastructure
│   ├── main.tf               # Main Terraform configuration
│   ├── variables.tf          # Terraform variables
│   ├── outputs.tf            # Terraform outputs (public IP, etc.)
│   └── terraform.tfvars.example  # Example variables file
├── k8s/                      # Kubernetes manifests
│   ├── monitoring/           # Prometheus, Grafana, Alertmanager
│   │   ├── prometheus/
│   │   │   ├── deployment.yaml
│   │   │   ├── service.yaml
│   │   │   └── configmap.yaml
│   │   └── grafana/
│   │       ├── deployment.yaml
│   │       ├── service.yaml
│   │       └── dashboards/
│   └── sample-app/           # Example microservice
│       ├── deployment.yaml
│       └── service.yaml
├── jenkins/                  # Jenkins pipeline config
│   └── Jenkinsfile           # Declarative pipeline for build/deploy
├── docker/                   # Dockerfile for sample app
│   └── Dockerfile
├── scripts/                  # Helper scripts
│   ├── install-minikube.sh
│   ├── install-docker.sh
│   └── setup-monitoring.sh
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- AWS Account with credentials configured
- Terraform 1.x+
- Docker
- kubectl
- Minikube (optional, for local testing)
- Jenkins (optional, for CI/CD)

### 1. Provision Infrastructure with Terraform

```bash
cd terraform
cp terraform.tfvars.example terraform.tfvars
# Edit terraform.tfvars with your AWS credentials and config
terraform init
terraform plan
terraform apply
```

### 2. Set Up Kubernetes Cluster (Minikube)

```bash
cd ../scripts
chmod +x install-minikube.sh
./install-minikube.sh
minikube start
```

### 3. Deploy Monitoring Stack

```bash
cd ../k8s/monitoring
kubectl apply -f prometheus/
kubectl apply -f grafana/
```

### 4. Deploy Sample App

```bash
cd ../sample-app
kubectl apply -f .
```

### 5. Access Grafana Dashboards

```bash
kubectl port-forward svc/grafana 3000:3000
# Open http://localhost:3000 in your browser
# Default credentials: admin / admin
```

## 📊 Monitoring Dashboards

Grafana dashboards are included to track:
- Cluster health (nodes, pods, namespaces)
- Pod resource usage (CPU, memory, disk)
- Application-level metrics
- Custom metrics from sample microservices

## 🔄 CI/CD Pipeline (Jenkins)

The Jenkins pipeline automates:
1. Checkout code from Git
2. Build Docker image
3. Push image to Docker Hub
4. Roll out update to Kubernetes cluster

See [jenkins/Jenkinsfile](jenkins/Jenkinsfile) for details!

## 📝 License

MIT License
