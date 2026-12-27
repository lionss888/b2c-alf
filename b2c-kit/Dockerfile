FROM node:26-bookworm

WORKDIR /b2c-kit

COPY package.json package-lock.json ./
RUN npm ci
RUN npx playwright install --with-deps chromium webkit

COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]
