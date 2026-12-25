#!/usr/bin/env bash
# Run from this folder:  bash commit-and-push.sh
set -e
cd "$(dirname "$0")"
git init -q -b main 2>/dev/null || { git init -q; git checkout -q -B main; }
git config user.name "Sundaram"
git config user.email "sundaram.pandey@hygaar.com"
c() { git add $1 && git commit -q -m "$2" && echo "committed: $2"; }
c "README.md" "first commit"
c ".gitignore package.json package-lock.json tsconfig.json next.config.* postcss.config.* eslint.config.*" "Set up Next.js project"
c "app/globals.css app/layout.tsx app/favicon.ico app/icon.svg app/apple-icon.png public" "Add global styles, favicon and assets"
c "components/SiteNav.tsx components/SiteFooter.tsx components/Icons.tsx components/CtaCard.tsx" "Add navbar, footer and shared components"
c "app/page.tsx" "Build home page"
c "app/services" "Build services pages"
c "app/about app/specialties" "Build About and specialty pages"
c "app/faq components/FaqInteractive.tsx components/ServiceFaq.tsx lib" "Add FAQ pages with accordion, search and filter"
c "app/leixir" "Build Leixir program page"
c "app/contact app/free-audit app/book-a-call components/Modal.tsx" "Add contact, free audit and booking flows"
git add -A && git commit -q -m "Add legal pages and remaining files" && echo "committed: legal pages and rest"
git remote remove origin 2>/dev/null || true
git remote add origin git@github-work:sphygaar/hyclincs.git
git push -u origin main
