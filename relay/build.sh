cd /home/claude/rl && npx esbuild src/main.js --bundle --minify --format=esm --target=es2022 --outfile=site/app.js --log-level=warning && ls -la site/app.js | awk '{print $5}'
