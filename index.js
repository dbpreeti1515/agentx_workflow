const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
  }
});

app.use(express.json());

// Basic Route
app.get('/', (req, res) => {
  res.send('AgentX New Backend is Running');
});

const QueryExpansionAgent = require('./agents/QueryExpansionAgent');
const ScrapingAgent = require('./agents/ScrapingAgent');
const ClassificationAgent = require('./agents/ClassificationAgent');

const queryExpander = new QueryExpansionAgent();
const scraper = new ScrapingAgent();
const classifier = new ClassificationAgent();

// Socket.io basic connection
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);
  
  socket.on('start-pipeline', async (data) => {
    const { keywords, location } = data;
    socket.emit('log', { message: `Pipeline started for ${keywords} in ${location}` });

    try {
      // 1. Expansion
      const queries = await queryExpander.expand(keywords, location);
      socket.emit('log', { message: `Generated ${queries.length} localized queries.` });

      // 2. Scraping
      const companies = await scraper.scrape(queries);
      socket.emit('log', { message: `Found ${companies.length} companies. Starting classification...` });

      // 3. Classification
      const leads = [];
      for (const company of companies) {
        const classified = await classifier.classify(company);
        if (classified.isVerifiedCompany) {
          leads.push(classified);
          socket.emit('new-lead', classified);
        } else {
          socket.emit('log', {
            message: `Discarded ${company.name}: needs 2 source URLs and at least 3 ICP matches.`,
          });
        }
      }

      socket.emit('log', { message: `Pipeline complete. ${leads.length} leads processed.` });
    } catch (error) {
      socket.emit('log', { message: `Error: ${error.message}`, type: 'error' });
    }
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/agentx-new';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('MongoDB connection error (Server will still run):', err);
  });

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
