const express = require('express');
const MiMoClient = require('./lib/mimo-client');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Initialize MiMo client
const mimoClient = new MiMoClient(process.env.MIMO_API_KEY);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Code review endpoint
app.post('/api/review-code', async (req, res) => {
  try {
    const { code, language } = req.body;
    
    if (!code) {
      return res.status(400).json({ error: 'Code is required' });
    }

    console.log(`Reviewing ${language || 'javascript'} code...`);
    const review = await mimoClient.analyzeCode(code, language);
    
    res.json({
      success: true,
      review: review,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Code review error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Pipeline optimization endpoint
app.post('/api/optimize-pipeline', async (req, res) => {
  try {
    const { pipeline } = req.body;
    
    if (!pipeline) {
      return res.status(400).json({ error: 'Pipeline configuration is required' });
    }

    console.log('Optimizing CI/CD pipeline...');
    const optimization = await mimoClient.optimizePipeline(pipeline);
    
    res.json({
      success: true,
      optimization: optimization,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Pipeline optimization error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Incident analysis endpoint
app.post('/api/analyze-incident', async (req, res) => {
  try {
    const { logs, metrics } = req.body;
    
    if (!logs) {
      return res.status(400).json({ error: 'Logs are required' });
    }

    console.log('Analyzing incident...');
    const analysis = await mimoClient.analyzeIncident(logs, metrics || {});
    
    res.json({
      success: true,
      analysis: analysis,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Incident analysis error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Documentation generation endpoint
app.post('/api/generate-docs', async (req, res) => {
  try {
    const { code, type } = req.body;
    
    if (!code) {
      return res.status(400).json({ error: 'Code is required' });
    }

    console.log(`Generating ${type || 'api'} documentation...`);
    const docs = await mimoClient.generateDocumentation(code, type);
    
    res.json({
      success: true,
      documentation: docs,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Documentation generation error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Start server
app.listen(port, () => {
  console.log(`🚀 AI DevOps Platform running on http://localhost:${port}`);
  console.log(`📊 API endpoints:`);
  console.log(`   POST /api/review-code`);
  console.log(`   POST /api/optimize-pipeline`);
  console.log(`   POST /api/analyze-incident`);
  console.log(`   POST /api/generate-docs`);
  console.log(`\n✨ Powered by Xiaomi MiMo API`);
});

module.exports = app;
