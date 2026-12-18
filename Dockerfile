# [ERR-CFG-07] Configuration Error: Invalid Dockerfile base, missing COPY source, invalid EXPOSE port
FROM node:18-alpine
WORKDIR /app
COPY ./dist-missing /app/dist
EXPOSE notaport
CMD ["npm", "run", "nonexistent-start"]
