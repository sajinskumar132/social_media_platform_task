import swaggerJSDoc from "swagger-jsdoc";

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'MySQL API with Swagger',
      version: '1.0.0',
      description: 'API documentation for Node.js + MySQL project'
    },
    servers: [
      { url: 'http://localhost:5000' }
    ]
  },
  apis: ['../index.js'],
};

const swaggerDocs = swaggerJSDoc(swaggerOptions);

export default swaggerDocs