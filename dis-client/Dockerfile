FROM node:20 as build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

ARG DF_BACK_URL

ENV VITE_BACK_URL=$DF_BACK_URL

RUN npm run build

FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

CMD ["nginx", "-g", "daemon off;"]