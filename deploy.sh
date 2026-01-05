#!/bin/bash

# ===========================================
# RECOLOCATE SAC - Production Deployment Script
# ===========================================

set -e

echo "🚀 RECOLOCATE SAC - Production Deployment"
echo "========================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo -e "${RED}❌ Docker is not installed. Please install Docker first.${NC}"
    exit 1
fi

# Check if Docker Compose is available
if ! docker compose version &> /dev/null; then
    echo -e "${RED}❌ Docker Compose is not available. Please install Docker Compose.${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Docker and Docker Compose are installed${NC}"

# Check for .env file
if [ ! -f .env ]; then
    echo -e "${YELLOW}⚠️  No .env file found. Creating from .env.example...${NC}"
    if [ -f .env.example ]; then
        cp .env.example .env
        echo -e "${YELLOW}⚠️  Please edit .env file with your production values before continuing!${NC}"
        echo -e "${YELLOW}   Especially change the database passwords!${NC}"
        echo ""
        echo "Press ENTER when you've updated the .env file, or Ctrl+C to cancel..."
        read
    else
        echo -e "${RED}❌ No .env.example file found!${NC}"
        exit 1
    fi
fi

# Load environment variables
export $(cat .env | grep -v '^#' | xargs)

echo ""
echo "📦 Building Docker images..."
docker compose -f docker-compose.prod.yml build

echo ""
echo "🗄️  Starting database..."
docker compose -f docker-compose.prod.yml up -d db

echo ""
echo "⏳ Waiting for database to be ready..."
sleep 10

# Wait for database to be healthy
max_attempts=30
attempt=0
until docker compose -f docker-compose.prod.yml exec db mysqladmin ping -h localhost -u root -p${MYSQL_ROOT_PASSWORD} --silent 2>/dev/null; do
    attempt=$((attempt + 1))
    if [ $attempt -ge $max_attempts ]; then
        echo -e "${RED}❌ Database failed to start after ${max_attempts} attempts${NC}"
        exit 1
    fi
    echo "   Waiting for database... (attempt $attempt/$max_attempts)"
    sleep 2
done

echo -e "${GREEN}✅ Database is ready!${NC}"

echo ""
echo "🚀 Starting all services..."
docker compose -f docker-compose.prod.yml up -d

echo ""
echo "⏳ Waiting for all services to be ready..."
sleep 10

echo ""
echo "========================================="
echo -e "${GREEN}✅ Deployment completed successfully!${NC}"
echo "========================================="
echo ""
echo "📊 Dashboard: http://localhost:3000"
echo "🔧 API Backend: http://localhost:8000"
echo "📚 API Docs: http://localhost:8000/docs"
echo ""
echo "📋 Useful commands:"
echo "   - View logs:     docker compose -f docker-compose.prod.yml logs -f"
echo "   - Stop:          docker compose -f docker-compose.prod.yml down"
echo "   - Restart:       docker compose -f docker-compose.prod.yml restart"
echo "   - Status:        docker compose -f docker-compose.prod.yml ps"
echo ""
