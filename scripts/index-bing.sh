#!/usr/bin/env bash
set -euo pipefail

# Configuration
HOST="medya.dev"
KEY="" # Replace with your own generated key from https://www.bing.com/indexnow/getstarted
KEY_LOCATION="https://${HOST}/${KEY}.txt"
SITEMAP_INDEX_URL="https://${HOST}/sitemap-index.xml"

echo "Fetching sitemap index from ${SITEMAP_INDEX_URL}..."

# 1. Extract child sitemap URLs from sitemap-index.xml
CHILD_SITEMAPS=()
while IFS= read -r line; do
  CHILD_SITEMAPS+=("$line")
done < <(curl -sL "$SITEMAP_INDEX_URL" | grep -oE '<loc>[^<]+</loc>' | sed -e 's/<loc>//g' -e 's/<\/loc>//g')

if [ ${#CHILD_SITEMAPS[@]} -eq 0 ]; then
  echo "Error: No child sitemaps found at ${SITEMAP_INDEX_URL}."
  exit 1
fi

# 2. Fetch page URLs from each child sitemap
URLS=()
for sitemap in "${CHILD_SITEMAPS[@]}"; do
  echo "Reading child sitemap: ${sitemap}..."
  while IFS= read -r page_url; do
    URLS+=("$page_url")
  done < <(curl -sL "$sitemap" | grep -oE '<loc>[^<]+</loc>' | sed -e 's/<loc>//g' -e 's/<\/loc>//g')
done

if [ ${#URLS[@]} -eq 0 ]; then
  echo "Error: No page URLs found inside child sitemaps."
  exit 1
fi

echo ""
echo "Found ${#URLS[@]} URLs. Preparing to index:"

# 3. Print each URL and build the JSON array
URL_LIST=""
for url in "${URLS[@]}"; do
  echo "  -> Indexing: ${url}"
  URL_LIST="${URL_LIST}\"${url}\","
done

# Remove trailing comma
URL_LIST="${URL_LIST%,}"

# 4. Construct JSON payload matching the IndexNow bulk submission spec
PAYLOAD=$(cat <<EOF
{
  "host": "${HOST}",
  "key": "${KEY}",
  "keyLocation": "${KEY_LOCATION}",
  "urlList": [${URL_LIST}]
}
EOF
)

echo ""
echo "Submitting bulk request to IndexNow..."

# 5. Send POST request and print HTTP status code
HTTP_STATUS=$(curl -s -o /dev/stderr -w "%{http_code}" -X POST "https://api.indexnow.org/IndexNow" \
  -H "Content-Type: application/json; charset=utf-8" \
  -d "$PAYLOAD")

echo ""
echo "Response HTTP Status: ${HTTP_STATUS}"
