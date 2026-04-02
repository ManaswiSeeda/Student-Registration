#!/bin/bash

# Install Vercel CLI globally
npm install -g vercel

# Navigate to project directory
cd /home/kavya09111999/.openclaw/workspace/student-registration/

# Deploy to Vercel
vercel

# Follow the prompts:
# 1. Set up and deploy? Y
# 2. Which scope? (select your account)
# 3. Link to existing project? N
# 4. Project name? student-registration
# 5. Directory? ./ (current directory)
# 6. Override settings? N

# Your site will be deployed and you'll get a URL like:
# https://student-registration.vercel.app