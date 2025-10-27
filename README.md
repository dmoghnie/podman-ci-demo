# Podman CI/CD Platform Demo

This repository demonstrates a complete self-hosted CI/CD platform running on Podman with GitHub Actions.

## 🏗️ Architecture

- **Self-hosted GitHub Actions runners** (2 runners on Hetzner)
- **Local Docker registry** (127.0.0.1:5000)
- **Buildah** for building container images
- **Trivy** for vulnerability scanning
- **Rootless Podman** for security

## 🚀 CI/CD Pipeline

Every push to `main` triggers:

1. ✅ Checkout code
2. 🏗️ Build image with Buildah
3. 🔍 Scan for vulnerabilities with Trivy
4. 🧪 Test the container
5. 📦 Push to local registry
6. 📋 Display image details

## 📦 Application

Simple Node.js web server that responds with:
- `/` - Welcome page
- `/health` - Health check endpoint (JSON)

## 🔧 Local Development

```bash
# Build
docker build -t podman-ci-demo .

# Run
docker run -p 8080:8080 podman-ci-demo

# Test
curl http://localhost:8080
curl http://localhost:8080/health
```

## 📊 Runners

Status: https://github.com/dmoghnie/podman-ci-demo/settings/actions/runners

## 🎯 Next Steps

- [ ] Add database (PostgreSQL/Redis)
- [ ] Add automated deployment
- [ ] Add multiple environments (staging/production)
- [ ] Add monitoring (Prometheus/Grafana)

---

**Built with ❤️ using Podman + GitHub Actions**
