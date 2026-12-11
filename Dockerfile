FROM node:24-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production
COPY start.mjs ./start.mjs
USER node
STOPSIGNAL SIGTERM
CMD ["node", "start.mjs"]
