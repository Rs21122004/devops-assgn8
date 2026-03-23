# Full-Stack Containerized Application — DevOps Assignment 8

**Student:** Rishi Sharma  
**Roll Number:** 2023BCD0023  
**Register Number:** 2023BCD0023

## Architecture

```
┌──────────────┐       ┌──────────────┐
│   Frontend   │──────▶│   Backend    │
│  (Nginx:80)  │ /api/ │ (Flask:5000) │
└──────────────┘       └──────────────┘
     Docker Compose (bridge network)
```

## Quick Start

### Prerequisites
- Docker & Docker Compose installed

### Run Locally
```bash
docker-compose up --build
```
- **Frontend:** http://localhost
- **Backend API:** http://localhost:5000/student-details

### Stop
```bash
docker-compose down
```

---

## Project Structure

```
├── backend/
│   ├── app.py              # Flask API
│   ├── requirements.txt    # Python deps
│   └── Dockerfile
├── frontend/
│   ├── index.html          # Landing page
│   ├── style.css           # Styles
│   ├── script.js           # API fetch logic
│   ├── nginx.conf          # Nginx reverse proxy
│   └── Dockerfile
├── docker-compose.yml      # Orchestration
├── Jenkinsfile             # CI/CD pipeline
└── README.md
```

---

## CI/CD (Jenkins)

The `Jenkinsfile` automates:
1. Checkout from GitHub
2. Build Docker images (frontend + backend)
3. Tag with format: `<dockerhub-user>/<register>_<roll>_frontend/backend`
4. Push to Docker Hub

### Jenkins Setup
1. Install Docker Pipeline plugin
2. Add Docker Hub credentials (ID: `dockerhub-credentials`)
3. Create a Pipeline job pointing to this repo
4. Update `DOCKERHUB_USERNAME` and `git url` in the Jenkinsfile

---

## AWS EC2 Deployment

### 1. Launch EC2 Instance
- AMI: Ubuntu 22.04 LTS
- Instance type: t2.micro (free tier)
- Security Group: Allow inbound on ports **22** (SSH), **80** (HTTP), **5000** (API)

### 2. Install Docker on EC2
```bash
sudo apt update
sudo apt install -y docker.io docker-compose
sudo usermod -aG docker $USER
newgrp docker
```

### 3. Deploy
```bash
# Clone repository
git clone https://github.com/your-username/your-repo.git
cd your-repo

# Option A: Build from source
docker-compose up --build -d

# Option B: Pull from Docker Hub (after Jenkins push)
# Update docker-compose.yml to use image names instead of build context
docker-compose pull
docker-compose up -d
```

### 4. Access
- Frontend: `http://<EC2-PUBLIC-IP>`
- Backend API: `http://<EC2-PUBLIC-IP>:5000/student-details`
