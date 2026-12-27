FROM node:26-bookworm

WORKDIR /b2c-kit

ENV PLAYWRIGHT_BROWSERS_PATH=/ms-playwright

COPY package.json package-lock.json ./
RUN npm ci \
  && sha256sum package-lock.json | awk '{ print $1 }' > node_modules/.b2c-kit-lock-hash
RUN npx playwright install --with-deps chromium webkit

COPY docker-entrypoint.sh /usr/local/bin/b2c-kit-entrypoint.sh
RUN chmod +x /usr/local/bin/b2c-kit-entrypoint.sh

COPY . .

EXPOSE 5173

ENTRYPOINT ["/usr/local/bin/b2c-kit-entrypoint.sh"]
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]
