
FROM node:lts
WORKDIR /usr/src/app
COPY client ./
RUN npm install
EXPOSE 3000
CMD npm start
