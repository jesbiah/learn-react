FROM node:22
WORKDIR /usr/src/app
# RUN pip install -r requirements.txt
COPY . /usr/src/app
CMD http-server