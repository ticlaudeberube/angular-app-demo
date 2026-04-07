#!/bin/bash
# Angular CLI MCP Server Bootstrap with Auto-Restart
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

cd /Users/claude/Documents/workspace/demos/angular-app-demo
nvm use default

# Infinite loop to restart the server if it exits
while true; do
  npx -y @angular/cli mcp
  echo "MCP server exited, restarting in 2 seconds..."
  sleep 2
done
