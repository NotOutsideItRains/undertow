# Undertow in one container: the Node server, ffmpeg, yt-dlp (for videos) and binimum/hifi-api
# (the TIDAL backend, which Undertow starts itself, one process per account).
#
#   docker build -t undertow .
#   docker run -p 7000:7000 -v undertow-data:/data undertow
#
# Everything that changes at runtime (users, TIDAL logins, caches) lives in /data. Mount a volume there.

# --- fetch the TIDAL backend at a pinned commit, so builds are repeatable ---------------------------
FROM debian:bookworm-slim AS hifi-src
ARG HIFI_API_REPO=https://github.com/binimum/hifi-api
ARG HIFI_API_REF=bf46988bff97bd2609a4fe92c91b573b60c41b8f
RUN apt-get update && apt-get install -y --no-install-recommends git ca-certificates \
 && git init -q /hifi-api && cd /hifi-api \
 && git fetch -q --depth 1 "$HIFI_API_REPO" "$HIFI_API_REF" && git checkout -q FETCH_HEAD \
 && rm -rf .git .github tests

# --- the image ---------------------------------------------------------------------------------------
FROM node:26-bookworm-slim
ARG APP_VERSION=dev
ENV NODE_ENV=production APP_VERSION=$APP_VERSION PORT=7000
RUN apt-get update \
 && apt-get install -y --no-install-recommends ffmpeg python3 python3-venv ca-certificates tini \
 && rm -rf /var/lib/apt/lists/*
WORKDIR /app

# python environments: yt-dlp for videos (pinned in tools/venv-requirements.txt) and hifi-api
COPY tools/venv-requirements.txt /tmp/venv-requirements.txt
COPY --from=hifi-src /hifi-api /app/hifi-api
RUN python3 -m venv /app/venv \
 && /app/venv/bin/pip install --no-cache-dir -q -r /tmp/venv-requirements.txt \
 && python3 -m venv /app/hifi-api/.venv \
 && /app/hifi-api/.venv/bin/pip install --no-cache-dir -q -r /app/hifi-api/requirements.txt \
 && rm -rf /root/.cache /tmp/venv-requirements.txt

COPY server.mjs ./
COPY lib ./lib
COPY web ./web
COPY web-mono ./web-mono
COPY downloads ./downloads
COPY monochrome-port ./monochrome-port
COPY connect ./connect
COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh && mkdir -p /data && chown node:node /data

USER node
VOLUME /data
EXPOSE 7000
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||7000)+'/').then(r=>process.exit(r.status<500?0:1),()=>process.exit(1))"
ENTRYPOINT ["/usr/bin/tini", "--", "docker-entrypoint.sh"]
CMD ["node", "server.mjs"]
