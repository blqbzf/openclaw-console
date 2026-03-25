#!/bin/bash

# OpenClaw Console Version Management Script
# Usage: ./version.sh <major|minor|patch> <message>

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Get current version
CURRENT_VERSION=$(node -p "require('./package.json').version")

echo -e "${BLUE}Current version: ${CURRENT_VERSION}${NC}"

# Parse version
IFS='.' read -ra VERSION_PARTS <<< "$CURRENT_VERSION"
MAJOR="${VERSION_PARTS[0]}"
MINOR="${VERSION_PARTS[1]}"
PATCH="${VERSION_PARTS[2]}"

# Determine version bump type
BUMP_TYPE=$1
COMMIT_MSG=$2

if [ -z "$BUMP_TYPE" ]; then
    echo -e "${YELLOW}Usage: ./version.sh <major|minor|patch> <message>${NC}"
    echo ""
    echo "Examples:"
    echo "  ./version.sh patch \"Fixed layout overflow\""
    echo "  ./version.sh minor \"Added new feature\""
    echo "  ./version.sh major \"Breaking changes\""
    exit 1
fi

# Calculate new version
case $BUMP_TYPE in
    major)
        NEW_VERSION="$((MAJOR + 1)).0.0"
        ;;
    minor)
        NEW_VERSION="${MAJOR}.$((MINOR + 1)).0"
        ;;
    patch)
        NEW_VERSION="${MAJOR}.${MINOR}.$((PATCH + 1))"
        ;;
    *)
        echo -e "${RED}Error: Invalid bump type. Use: major, minor, or patch${NC}"
        exit 1
        ;;
esac

echo -e "${GREEN}New version: ${NEW_VERSION}${NC}"

# Update package.json
node -e "const fs = require('fs'); const pkg = JSON.parse(fs.readFileSync('package.json')); pkg.version = '${NEW_VERSION}'; fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');"

# Update CHANGELOG.md
CHANGELOG_ENTRY="## [${NEW_VERSION}] - $(date +%Y-%m-%d)

### ${BUMP_TYPE^} Changes
${COMMIT_MSG:-Version bump to ${NEW_VERSION}}
"

# Prepend to CHANGELOG.md
if [ -f "CHANGELOG.md" ]; then
    echo -e "${CHANGELOG_ENTRY}\n$(cat CHANGELOG.md)" > CHANGELOG.md
else
    echo -e "${CHANGELOG_ENTRY}" > CHANGELOG.md
fi

echo -e "${GREEN}✅ Version bumped to ${NEW_VERSION}${NC}"

# Git commit
git add package.json CHANGELOG.md
git commit -m "🔖 Release v${NEW_VERSION}: ${COMMIT_MSG:-Version bump}"
git tag -a "v${NEW_VERSION}" -m "Release v${NEW_VERSION}"

echo -e "${GREEN}✅ Git commit and tag created${NC}"
echo ""
echo -e "${BLUE}Next steps:${NC}"
echo "  1. Review changes: git show"
echo "  2. Push to remote: git push && git push --tags"
echo "  3. Or continue development: git reset --soft HEAD~1"
