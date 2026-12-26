
FROM node:lts
WORKDIR /usr/src/app
COPY client ./
RUN npm install

# Install React Testing Library
RUN npm install --save-dev @testing-library/react @testing-library/dom

# Typescript
RUN npm install --save-dev @testing-library/react @testing-library/dom @types/react @types/react-dom

# Update package.json
RUN npm install --save-dev
EXPOSE 3000
CMD npm start
