const express = require('express');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const contactsRoutes = require('./routes/contacts.routes');
const { getInfo } = require('./controllers/contacts.controller');

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

app.get('/', getInfo);
app.use('/api/contacts', contactsRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;