import { Server } from './server';

require('dotenv').config();

var apm = require('elastic-apm-node').start({
serviceName: process.env.ELASTIC_APM_SERVICE_NAME,
// Use if APM Server requires a secret token
secretToken: process.env.ELASTIC_APM_SECRET_TOKEN,
// Set the custom APM Server URL (default: http://localhost:8200)
serverUrl: process.env.ELASTIC_APM_SERVER_URL,
// Set the service environment
environment: process.env.ELASTIC_APM_ENVIRONMENT
})

const server: Server = new Server();
server.startServer();
server.stopServer();
