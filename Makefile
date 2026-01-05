.PHONY: build up down logs ps start prod prod-up prod-down prod-logs prod-build db-backup db-restore

# ============================================
# DEVELOPMENT COMMANDS
# ============================================

build:
	docker compose build

up:
	docker compose up -d

down:
	docker compose down

logs:
	docker compose logs -f

ps:
	docker compose ps

start: build up
	@echo "Application started!"
	@echo "Frontend: http://localhost:5173"
	@echo "Backend: http://localhost:8000"

# ============================================
# PRODUCTION COMMANDS
# ============================================

prod: prod-build prod-up
	@echo ""
	@echo "🚀 Production deployment complete!"
	@echo "Dashboard: http://localhost:3000"
	@echo "Backend: http://localhost:8000"
	@echo "API Docs: http://localhost:8000/docs"

prod-build:
	docker compose -f docker-compose.prod.yml build

prod-up:
	docker compose -f docker-compose.prod.yml up -d

prod-down:
	docker compose -f docker-compose.prod.yml down

prod-logs:
	docker compose -f docker-compose.prod.yml logs -f

prod-ps:
	docker compose -f docker-compose.prod.yml ps

prod-restart:
	docker compose -f docker-compose.prod.yml restart

# ============================================
# DATABASE COMMANDS
# ============================================

db-backup:
	@echo "Backing up database..."
	docker compose exec db mysqldump -u user -ppassword app_db > database_backup_$$(date +%Y%m%d_%H%M%S).sql
	@echo "Backup created!"

db-restore:
	@echo "Restoring database from init-db/01_init.sql..."
	docker compose exec -T db mysql -u user -ppassword app_db < init-db/01_init.sql
	@echo "Database restored!"

# ============================================
# CLEANUP
# ============================================

clean:
	docker compose down -v
	docker compose -f docker-compose.prod.yml down -v

clean-all: clean
	docker system prune -af
