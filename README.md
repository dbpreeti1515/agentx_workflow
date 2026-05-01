# AgentX B2B Lead Verification Dashboard

AgentX is a full-stack, real-time B2B lead generation and verification platform. It automates the process of finding, scraping, and classifying business leads using AI-driven agents, while providing a clean, responsive interface to view, filter, and export verified leads.

## 🚀 Features

- **Automated Lead Pipeline**: Utilizes specialized backend agents for Query Expansion, Web Scraping, and Lead Classification.
- **Real-Time Data Streams**: Powered by Socket.io, the dashboard receives real-time logs and live data as leads are scraped and verified by the backend.
- **Strict Verification Criteria**: Leads are only surfaced if they pass rigorous checks (e.g., matching multiple Ideal Customer Profile (ICP) signals and having multiple verified source URLs).
- **Interactive Dashboard**: View leads in a modern Grid or Table view. Filter by Country, Industry, Size, and Verification status.
- **Data Export**: One-click export of verified leads to a CSV format for use in CRM systems.

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS for responsive and premium UI design
- **Real-Time**: `socket.io-client` for live pipeline monitoring

### Backend
- **Server**: Node.js with Express.js
- **Database**: MongoDB (via Mongoose)
- **Real-Time Engine**: `socket.io` for streaming logs and leads to the client
- **Agent Architecture**: Modular agent files (`QueryExpansionAgent.js`, `ScrapingAgent.js`, `ClassificationAgent.js`)

## 📂 Project Structure

```text
agentx-new/
├── agents/                 # Backend agent modules for the lead pipeline
├── frontend/               # React frontend application
│   ├── src/
│   │   ├── components/     # Reusable UI components (Header, LeadCard, etc.)
│   │   ├── data/           # Initial mock data and data store
│   │   ├── Dashboard.jsx   # Main dashboard view
│   │   └── App.jsx         # Frontend entry point
│   ├── package.json        # Frontend dependencies
│   ├── vite.config.js      # Vite configuration
│   └── tailwind.config.js  # Tailwind CSS configuration
├── .env                    # Backend environment variables
├── index.js                # Main Express server and socket initialization
└── package.json            # Root configuration and scripts
```

## ⚙️ Getting Started

### Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- [MongoDB](https://www.mongodb.com/) (running locally or a cloud instance)

### Installation

1. **Clone the repository and navigate to the project folder:**
   ```bash
   cd agentx-new
   ```

2. **Install backend dependencies:**
   ```bash
   npm install
   ```

3. **Install frontend dependencies:**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

### Environment Variables

If not already present, create a `.env` file in the root directory and define the following variables:
```env
PORT=5001
MONGO_URI=mongodb://localhost:27017/agentx-new
```
*(Add any required API keys for scraping or agent authentication if applicable)*

### Running the Application

The project uses concurrently defined scripts in the root `package.json` to make running both servers easy.

**Start both backend and frontend:**
You can run these in two separate terminal tabs from the root directory:

**Tab 1 (Backend):**
```bash
npm run dev
```

**Tab 2 (Frontend):**
```bash
npm run client:dev
```

Once started:
- The **Frontend Dashboard** will be accessible at: `http://localhost:3001`
- The **Backend API/Socket Server** will run on: `http://localhost:5001`

## 🧩 How the Agent Pipeline Works

1. **Query Expansion (`QueryExpansionAgent`)**: Takes user inputs (like "Debt Collection" and "Belgium") and expands them into a wide variety of specific search queries to maximize reach.
2. **Scraping (`ScrapingAgent`)**: Takes the generated queries and finds potential company URLs from the web.
3. **Classification (`ClassificationAgent`)**: Analyzes the scraped data to verify if it fits the Ideal Customer Profile (ICP). If the company matches at least 3 ICP criteria and has 2+ source URLs, it is emitted to the frontend as a verified lead.

## 🤝 Contributing
Contributions, issues, and feature requests are welcome. Feel free to check the issues page if you want to contribute.
