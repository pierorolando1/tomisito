# 🚀 Production Deployment Guide

## Quick Start (3 Commands)

```bash
# 1. Clone the repository
git clone <your-repo-url> && cd bd2pf

# 2. Configure environment (edit passwords!)
cp .env.example .env && nano .env

# 3. Deploy!
./deploy.sh
```

That's it! Your application will be available at:
- **Dashboard**: http://your-server:3000
- **API**: http://your-server:8000
- **API Docs**: http://your-server:8000/docs

---

## Detailed Setup

### Prerequisites

Your server needs:
- **Docker** (20.10+)
- **Docker Compose** (v2+)
- **Git**

#### Installing Docker (Ubuntu/Debian)

```bash
# Update packages
sudo apt update

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Add your user to docker group (to run without sudo)
sudo usermod -aG docker $USER

# Log out and back in, then verify
docker --version
docker compose version
```

### Step 1: Clone Repository

```bash
git clone <your-repo-url>
cd bd2pf
```

### Step 2: Configure Environment

```bash
# Copy environment template
cp .env.example .env

# Edit with your production values
nano .env  # or vim .env
```

**Important:** Change these values in `.env`:

```env
# Use strong passwords!
MYSQL_PASSWORD=YourStrongPassword123!
MYSQL_ROOT_PASSWORD=YourStrongRootPassword456!

# Set your server's public URL/IP
NEXT_PUBLIC_API_URL=http://YOUR_SERVER_IP:8000
```

### Step 3: Deploy

**Option A: Using the deploy script (recommended)**
```bash
chmod +x deploy.sh
./deploy.sh
```

**Option B: Using Make**
```bash
make prod
```

**Option C: Manual Docker Compose**
```bash
docker compose -f docker-compose.prod.yml build
docker compose -f docker-compose.prod.yml up -d
```

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Your Server                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐     │
│  │  Dashboard  │───▶│   Backend   │───▶│   MySQL     │     │
│  │  (Next.js)  │    │  (FastAPI)  │    │     DB      │     │
│  │   :3000     │    │    :8000    │    │    :3306    │     │
│  └─────────────┘    └─────────────┘    └─────────────┘     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Common Commands

### Viewing Logs

```bash
# All services
make prod-logs

# Specific service
docker compose -f docker-compose.prod.yml logs -f dashboard
docker compose -f docker-compose.prod.yml logs -f backend
docker compose -f docker-compose.prod.yml logs -f db
```

### Restart Services

```bash
make prod-restart

# Or restart specific service
docker compose -f docker-compose.prod.yml restart backend
```

### Stop Everything

```bash
make prod-down
```

### Check Status

```bash
make prod-ps
```

---

## Database Management

### Backup Current Database

```bash
docker compose -f docker-compose.prod.yml exec db \
  mysqldump -u user -p app_db > backup_$(date +%Y%m%d).sql
```

### Restore from Backup

```bash
docker compose -f docker-compose.prod.yml exec -T db \
  mysql -u user -p app_db < backup_file.sql
```

### Access MySQL Shell

```bash
docker compose -f docker-compose.prod.yml exec db mysql -u user -p app_db
```

---

## Pre-loaded Data

The deployment includes your existing database data in `init-db/01_init.sql`. This file is automatically loaded when the database container starts for the first time.

**Note:** The init script only runs on first startup. If you need to reset the database:

```bash
# Stop and remove volumes (THIS DELETES ALL DATA)
docker compose -f docker-compose.prod.yml down -v

# Start fresh
docker compose -f docker-compose.prod.yml up -d
```

---

## Updating the Application

```bash
# Pull latest changes
git pull

# Rebuild and restart
make prod-build
make prod-restart
```

---

## Troubleshooting

### Dashboard can't connect to API

1. Check that `NEXT_PUBLIC_API_URL` in `.env` is correct
2. Verify backend is running: `make prod-ps`
3. Check backend logs: `docker compose -f docker-compose.prod.yml logs backend`

### Database connection issues

1. Wait for database to be fully ready (can take 30-60 seconds on first start)
2. Check database logs: `docker compose -f docker-compose.prod.yml logs db`
3. Verify credentials in `.env` match

### Port already in use

```bash
# Check what's using the port
sudo lsof -i :3000
sudo lsof -i :8000

# Kill the process or change ports in docker-compose.prod.yml
```

### Out of disk space

```bash
# Clean up Docker
docker system prune -af
docker volume prune -f
```

---

## Security Recommendations

For production deployment:

1. **Use a reverse proxy** (Nginx/Traefik) with SSL
2. **Don't expose MySQL port** (remove `ports` from db service)
3. **Use strong passwords**
4. **Set up a firewall** (ufw, iptables)
5. **Enable Docker logging limits**

### Example: Adding Nginx with SSL (Certbot)

```bash
# Install Nginx and Certbot
sudo apt install nginx certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d yourdomain.com

# Configure Nginx as reverse proxy
# (Add proxy_pass to localhost:3000 and localhost:8000)
```

---

## Support

For issues, check the logs first:
```bash
make prod-logs
```

---

*RECOLOCATE SAC - Sistema de Outplacement*
