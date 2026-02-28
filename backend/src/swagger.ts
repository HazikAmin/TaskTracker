
import swaggerJSDoc from 'swagger-jsdoc';
const options = { definition: { openapi: '3.0.0', info: { title: 'TaskTrackr API', version: '1.0.0' }, servers: [{ url: '/api' }] }, apis: ['./src/routes/*.ts'] };
export const specs = swaggerJSDoc(options);
