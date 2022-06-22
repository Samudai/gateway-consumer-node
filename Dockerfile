FROM node:18-alpine AS BUILD_IMAGE
RUN apk update && apk add bash git && rm -rf /var/cache/apk/*

WORKDIR /app

COPY . .

# install dependencies
RUN npm install

FROM node:18-alpine

WORKDIR /app

ENV PORT 5001
EXPOSE 5001

# copy from build image
COPY --from=BUILD_IMAGE /app .

CMD ["npm", "start"]
