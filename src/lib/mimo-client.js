require('dotenv').config();
const axios = require('axios');

class MiMoClient {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseURL = 'https://api.xiaomimimo.com/v1';
  }

  async analyzeCode(code, language = 'javascript') {
    try {
      const response = await axios.post(`${this.baseURL}/chat/completions`, {
        model: 'mimo-v2-pro',
        messages: [
          {
            role: 'system',
            content: 'You are an expert code reviewer. Analyze code for bugs, security issues, performance problems, and best practices.'
          },
          {
            role: 'user',
            content: `Review this ${language} code and provide detailed feedback:\n\n${code}`
          }
        ],
        temperature: 0.3,
        max_tokens: 2000
      }, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('MiMo API Error:', error.response?.data || error.message);
      throw error;
    }
  }

  async optimizePipeline(pipelineConfig) {
    try {
      const response = await axios.post(`${this.baseURL}/chat/completions`, {
        model: 'mimo-v2-pro',
        messages: [
          {
            role: 'system',
            content: 'You are a DevOps expert. Analyze CI/CD pipelines and suggest optimizations for speed, cost, and reliability.'
          },
          {
            role: 'user',
            content: `Analyze this CI/CD pipeline configuration and suggest optimizations:\n\n${JSON.stringify(pipelineConfig, null, 2)}`
          }
        ],
        temperature: 0.4,
        max_tokens: 3000
      }, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('MiMo API Error:', error.response?.data || error.message);
      throw error;
    }
  }

  async analyzeIncident(logs, metrics) {
    try {
      const response = await axios.post(`${this.baseURL}/chat/completions`, {
        model: 'mimo-v2-pro',
        messages: [
          {
            role: 'system',
            content: 'You are a site reliability engineer. Analyze logs and metrics to identify root causes and suggest remediation.'
          },
          {
            role: 'user',
            content: `Analyze this incident:\n\nLogs:\n${logs}\n\nMetrics:\n${JSON.stringify(metrics, null, 2)}\n\nProvide root cause analysis and remediation steps.`
          }
        ],
        temperature: 0.2,
        max_tokens: 2500
      }, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('MiMo API Error:', error.response?.data || error.message);
      throw error;
    }
  }

  async generateDocumentation(code, type = 'api') {
    try {
      const response = await axios.post(`${this.baseURL}/chat/completions`, {
        model: 'mimo-v2-pro',
        messages: [
          {
            role: 'system',
            content: 'You are a technical writer. Generate clear, comprehensive documentation from code.'
          },
          {
            role: 'user',
            content: `Generate ${type} documentation for this code:\n\n${code}`
          }
        ],
        temperature: 0.5,
        max_tokens: 3000
      }, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('MiMo API Error:', error.response?.data || error.message);
      throw error;
    }
  }
}

module.exports = MiMoClient;
