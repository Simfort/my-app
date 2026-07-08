
FROM node:alpine AS build

COPY package.json package.json
RUN npm install
COPY . .

RUN npm run build

FROM node:alpine AS runner

COPY --from=build /.next/standalone ./
COPY --from=build /public ./public

ENV PORT=3001
EXPOSE 3001

CMD ["npm run start"]