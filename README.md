composer install --no-dev

npm ci --audit false

npm run build

php artisan migrate --force

php artisan storage:link
