# Kinetic

Kinetic is a nextjs based deployment platform to deploy nextjs apps, via github. What you do is you select a github repo, add the subdomain, add env vars, and deploy it!

It is very simple as of now, but I am busy with some IRL stuff and other skills to learn, so I might pick upon this project later on.

## Current Features

 - Deploying directly from github
 - Storing build and runtime logs
 - Redeployments
 - Reverse Proxy
 - Environment Variables

## Features to work on
[ ] setup CRON Jobs for metrics
[ ] Improve Dashboard
[ ] Build Project Dash
    [ ] Build Logs
    [ ] Runtime Logs
    [ ] Website Snapshot
    [ ] Usage Stats
    [ ] Domains
    [x] Environment Vars
    [x] Delete
    [x] Previous Deployments w Status
    [x] Redeploy
[ ] User Management
[ ] Push Redeploys
[ ] Jobs, Workers, and Queue Dashboard
[ ] CLI Tool
[ ] API Tool
[ ] Overall Usage Stats
[x] Add Search Features for Github Repos

## Stack

 - Next.js
 - React
 - Tailwind
 - Shadcn UI
 - Caddy
 - BullMQ
 - Redis
 - Postgres (Neon)
 - Drizzle
 - Better Auth (For Github)

## How to Install

1. ```bash
git clone https://github.com/SPJ27/kinetic
```
2. ```bash
chmod +x ./kinetic/install.sh
```
3. ```bash
./kineitc/install.sh
```
4. The instructions will be prompted on the screen to setup kinetic