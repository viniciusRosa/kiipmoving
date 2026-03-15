#!/bin/sh

echo "Waiting for database to be ready..."

until pg_isready -h postgres -p 5432 -U admin; do
  echo "Database is not ready yet - waiting 2s..."
  sleep 2
done

echo "Database is ready! Running migrations..."
npx prisma migrate deploy

echo "Starting server..."
npm run start:prod