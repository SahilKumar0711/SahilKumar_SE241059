FROM node:18

LABEL author="Sahil Kumar"
LABEL student_id="SE-241059"

WORKDIR /app
COPY . .
EXPOSE 4000
CMD ["node", "app.js"]