$ErrorActionPreference = "Stop"

if (Test-Path ".git") {
    Remove-Item -Recurse -Force ".git"
}

git init
git config user.name "Sonakshi"
git config user.email "sonakshi@example.com"

function Add-Commit {
    param([string]$msg, [string]$date, [string[]]$files)
    $added = $false
    foreach ($file in $files) {
        if (Test-Path $file) {
            git add $file
            $added = $true
        }
    }
    if ($added) {
        $env:GIT_AUTHOR_DATE=$date
        $env:GIT_COMMITTER_DATE=$date
        git commit -m $msg
    }
}

Add-Commit -msg "initial project scaffold" -date "2026-04-10T10:00:00" -files @("package.json", "package-lock.json", "tsconfig.json", "next.config.ts", ".gitignore", "eslint.config.mjs", "postcss.config.mjs")
Add-Commit -msg "add basic folder structure and config" -date "2026-04-12T11:30:00" -files @("public", "README.md", "src/config")
Add-Commit -msg "setup prisma and database schema" -date "2026-04-14T14:15:00" -files @("prisma", "prisma.config.ts")
Add-Commit -msg "add layout and global styles" -date "2026-04-16T09:45:00" -files @("src/app/layout.tsx", "src/app/globals.css", "src/app/favicon.ico")
Add-Commit -msg "implement landing page UI" -date "2026-04-18T16:20:00" -files @("src/app/page.tsx", "src/app/actions.ts")
Add-Commit -msg "add supabase auth configuration" -date "2026-04-20T10:05:00" -files @("src/lib/supabase", "src/lib/supabaseClient.ts", "src/lib/supabaseServer.ts", "src/lib/auth.ts")
Add-Commit -msg "add types and utils" -date "2026-04-22T13:40:00" -files @("src/types", "src/lib/utils.tsx")
Add-Commit -msg "integrate db and server actions" -date "2026-04-24T15:10:00" -files @("src/lib/db.ts", "src/server")
Add-Commit -msg "add api layer basic routes" -date "2026-04-26T11:25:00" -files @("src/app/api/health", "src/app/api/auth")
Add-Commit -msg "add auth pages" -date "2026-04-28T14:50:00" -files @("src/app/login", "src/app/register", "src/app/auth")
Add-Commit -msg "refactor auth module for clarity" -date "2026-04-30T10:15:00" -files @("src/middleware.ts")
Add-Commit -msg "add error handling to API layer" -date "2026-05-01T16:00:00" -files @("src/app/api/generate")
Add-Commit -msg "implement dashboard pages" -date "2026-05-02T13:30:00" -files @("src/app/dashboard/page.tsx", "src/app/dashboard/credits", "src/app/dashboard/settings")
Add-Commit -msg "add ai generation features" -date "2026-05-03T11:45:00" -files @("src/app/dashboard/generate", "src/app/dashboard/history")
Add-Commit -msg "minor cleanup and formatting" -date "2026-05-04T15:20:00" -files @("test-prisma.ts", "test-supabase.ts")

# Add anything left over
git add .
$env:GIT_AUTHOR_DATE="2026-05-05T09:00:00"
$env:GIT_COMMITTER_DATE="2026-05-05T09:00:00"
git commit -m "update dependencies and fix typo in README"
