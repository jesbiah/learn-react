
FROM node:lts
WORKDIR /usr/src/app
COPY client ./
RUN npm install
CMD npm start
