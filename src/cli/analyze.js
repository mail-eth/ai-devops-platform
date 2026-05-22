#!/usr/bin/env node

const MiMoClient = require('../lib/mimo-client');
const fs = require('fs');
const path = require('path');

// Get command line arguments
const args = process.argv.slice(2);
const command = args[0];
const filePath = args[1];

if (!process.env.MIMO_API_KEY) {
  console.error('❌ Error: MIMO_API_KEY not found in environment variables');
  console.log('Please set your MiMo API key:');
  console.log('  export MIMO_API_KEY=your_api_key_here');
  process.exit(1);
}

const client = new MiMoClient(process.env.MIMO_API_KEY);

async function reviewCodeFile(filePath) {
  try {
    console.log(`📝 Reading file: ${filePath}`);
    const code = fs.readFileSync(filePath, 'utf-8');
    const ext = path.extname(filePath).slice(1);
    const language = ext || 'javascript';

    console.log(`🤖 Analyzing ${language} code with MiMo AI...`);
    const review = await client.analyzeCode(code, language);

    console.log('\n' + '='.repeat(80));
    console.log('📊 CODE REVIEW RESULTS');
    console.log('='.repeat(80));
    console.log(review);
    console.log('='.repeat(80) + '\n');

    // Save review to file
    const reviewPath = filePath + '.review.md';
    fs.writeFileSync(reviewPath, `# Code Review\n\n**File:** ${filePath}\n**Date:** ${new Date().toISOString()}\n\n${review}`);
    console.log(`✅ Review saved to: ${reviewPath}`);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

async function generateDocs(filePath) {
  try {
    console.log(`📝 Reading file: ${filePath}`);
    const code = fs.readFileSync(filePath, 'utf-8');

    console.log(`🤖 Generating documentation with MiMo AI...`);
    const docs = await client.generateDocumentation(code, 'api');

    console.log('\n' + '='.repeat(80));
    console.log('📚 GENERATED DOCUMENTATION');
    console.log('='.repeat(80));
    console.log(docs);
    console.log('='.repeat(80) + '\n');

    // Save docs to file
    const docsPath = filePath + '.docs.md';
    fs.writeFileSync(docsPath, `# Documentation\n\n**File:** ${filePath}\n**Generated:** ${new Date().toISOString()}\n\n${docs}`);
    console.log(`✅ Documentation saved to: ${docsPath}`);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

// CLI interface
console.log('🚀 AI DevOps Platform CLI');
console.log('Powered by Xiaomi MiMo API\n');

if (!command || !filePath) {
  console.log('Usage:');
  console.log('  node src/cli/analyze.js review <file>     - Review code file');
  console.log('  node src/cli/analyze.js docs <file>       - Generate documentation');
  console.log('\nExamples:');
  console.log('  node src/cli/analyze.js review src/index.js');
  console.log('  node src/cli/analyze.js docs src/lib/mimo-client.js');
  process.exit(0);
}

if (!fs.existsSync(filePath)) {
  console.error(`❌ Error: File not found: ${filePath}`);
  process.exit(1);
}

// Execute command
(async () => {
  switch (command) {
    case 'review':
      await reviewCodeFile(filePath);
      break;
    case 'docs':
      await generateDocs(filePath);
      break;
    default:
      console.error(`❌ Unknown command: ${command}`);
      console.log('Available commands: review, docs');
      process.exit(1);
  }
})();
