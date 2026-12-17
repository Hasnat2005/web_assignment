@echo off
cd /d "%~dp0"
where git >nul 2>nul || (echo Install Git from git-scm.com first & pause & exit /b)
set /p URL=Paste your GitHub repository link and press Enter: 
if not exist .git git init
git config user.name >nul || git config user.name "Hasnat"
git config user.email >nul || set /p EMAIL=Type your GitHub email: 
if defined EMAIL git config user.email "%EMAIL%"
git add .
git commit -m "Product Management System"
git branch -M main
git remote remove origin 2>nul
git remote add origin %URL%
git pull origin main --allow-unrelated-histories --no-rebase --no-edit -X ours
git push -u origin main
pause
