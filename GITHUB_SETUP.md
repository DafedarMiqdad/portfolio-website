# GitHub Setup Instructions

## What We've Done So Far ✅

1. ✅ Verified Git is installed (version 2.52.0)
2. ✅ Configured your Git identity:
   - Name: Miqdad Dafedar
   - Email: Dafedarmiqdad@gmail.com
3. ✅ Initialized Git repository in your project
4. ✅ Created README.md with project documentation
5. ✅ Created .gitignore to exclude unnecessary files
6. ✅ Made initial commit with all your files:
   - index.html
   - styles.css
   - script.js
   - images/profile.png
   - README.md
   - .gitignore

## Next Steps: Create GitHub Repository and Push

### Step 1: Create a GitHub Account (if you don't have one)
1. Go to https://github.com
2. Click "Sign up"
3. Follow the registration process

### Step 2: Create a New Repository on GitHub
1. Log in to GitHub
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Fill in the details:
   - **Repository name**: `portfolio-website` (or any name you prefer)
   - **Description**: "Professional portfolio website for organic chemistry researcher"
   - **Visibility**: Choose "Public" (so it can be hosted on GitHub Pages)
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click "Create repository"

### Step 3: Connect Your Local Repository to GitHub

After creating the repository, GitHub will show you commands. You'll need to run these commands:

**Option 1: Using HTTPS (Recommended for beginners)**

```bash
git remote add origin https://github.com/YOUR-USERNAME/portfolio-website.git
git branch -M main
git push -u origin main
```

**Option 2: Using SSH (if you have SSH keys set up)**

```bash
git remote add origin git@github.com:YOUR-USERNAME/portfolio-website.git
git branch -M main
git push -u origin main
```

**IMPORTANT**: Replace `YOUR-USERNAME` with your actual GitHub username!

### Step 4: Authenticate

When you run `git push`, GitHub will ask for authentication:
- **Username**: Your GitHub username
- **Password**: Use a **Personal Access Token** (not your GitHub password)

#### How to Create a Personal Access Token:
1. Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Give it a name like "Portfolio Website"
4. Select expiration (recommend: 90 days or No expiration)
5. Check the "repo" scope
6. Click "Generate token"
7. **COPY THE TOKEN** - you won't see it again!
8. Use this token as your password when pushing

### Step 5: Enable GitHub Pages (Optional - for hosting)

To make your website live on the internet:

1. Go to your repository on GitHub
2. Click "Settings"
3. Scroll down to "Pages" in the left sidebar
4. Under "Source", select "main" branch
5. Click "Save"
6. Your website will be live at: `https://YOUR-USERNAME.github.io/portfolio-website/`

## Quick Reference Commands

```bash
# Check repository status
git status

# Add new changes
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push

# Pull latest changes from GitHub
git pull
```

## Need Help?

If you encounter any issues:
1. Check that you replaced YOUR-USERNAME with your actual GitHub username
2. Make sure you're using a Personal Access Token, not your password
3. Verify you're in the correct directory: `C:\Users\uzzyy\python files\portfolio-website`

## What's Next?

Once pushed to GitHub, you can:
- Share your repository URL with others
- Enable GitHub Pages to host your website for free
- Continue making updates and push them with `git add .`, `git commit -m "message"`, `git push`
