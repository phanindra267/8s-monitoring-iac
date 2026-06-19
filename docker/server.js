
const express = require('express');
const client = require('prom-client');

const app = express();
const PORT = 8080;

// Create a Registry to register the metrics
const register = new client.Registry();

// Add a default label which is added to all metrics
register.setDefaultLabels({
  app: 'sample-monitoring-app'
});

// Enable the collection of default metrics
client.collectDefaultMetrics({ register });

// Define a custom counter metric
const httpRequestCounter = new client.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route']
});
register.registerMetric(httpRequestCounter);

// Middleware to count requests
app.use((req, res, next) => {
  httpRequestCounter.inc({ method: req.method, route: req.path });
  next();
});

app.get('/', (req, res) => {
  res.send('Hello from sample app!');
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Expose the metrics endpoint
app.get('/metrics', async (req, res) => {
  res.setHeader('Content-Type', register.contentType);
  res.send(await register.metrics());
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
