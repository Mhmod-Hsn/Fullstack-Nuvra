@echo off
echo Installing missing dependencies...
call pnpm install @types/bcrypt --save-dev

echo.
echo Generating Prisma Client and running migration...
call pnpm prisma generate
call pnpm prisma migrate dev --name init

echo.
echo Setup complete! You can now run: pnpm run start:dev
pause
