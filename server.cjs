const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

// Web Search Scraper (DuckDuckGo HTML interface for clean parsing)
async function searchWeb(query) {
  try {
    const cleanQuery = query + ' official website government notice';
    const url = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(cleanQuery)}`;
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });
    const html = await response.text();

    const results = [];
    const blocks = html.split('class="result results_links');
    
    for (let i = 1; i < Math.min(blocks.length, 6); i++) {
      const block = blocks[i];
      
      // Parse Link
      const linkMatch = block.match(/<a class="result__snippet"[^>]* href="([^"]*)"/);
      // Parse Title
      const titleMatch = block.match(/<a class="result__url"[^>]*>([\s\S]*?)<\/a>/);
      // Parse Snippet
      const snippetMatch = block.match(/<a class="result__snippet"[^>]*>([\s\S]*?)<\/a>/);
      
      let link = '';
      let title = '';
      let snippet = '';

      if (linkMatch) {
        link = linkMatch[1];
        // Decode DDG redirect url
        if (link.startsWith('/l/?')) {
          const urlParams = new URLSearchParams(link.split('?')[1]);
          const uddg = urlParams.get('uddg');
          if (uddg) link = decodeURIComponent(uddg);
        }
      }

      if (titleMatch) {
        title = titleMatch[1].replace(/<[^>]*>/g, '').trim();
      }

      if (snippetMatch) {
        snippet = snippetMatch[1].replace(/<[^>]*>/g, '').trim();
      } else {
        const tdSnippet = block.match(/<td class="result__snippet"[^>]*>([\s\S]*?)<\/td>/);
        if (tdSnippet) snippet = tdSnippet[1].replace(/<[^>]*>/g, '').trim();
      }

      if (link && title) {
        results.push({ title, link, snippet });
      }
    }
    return results;
  } catch (error) {
    console.error('Web search failed:', error);
    return [];
  }
}

// 1. Live Web Search Endpoint
app.get('/api/search', async (req, res) => {
  const query = req.query.q;
  if (!query) {
    return res.status(400).json({ error: 'Search query is required' });
  }
  const results = await searchWeb(query);
  res.json({ results });
});

// 2. Intelligent AI Agent Chat Endpoint (supports Gemini + Search Tool)
app.post('/api/chat', async (req, res) => {
  const { message, history, apiKey } = req.body;
  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  // Check if query implies a search for official dates, notices, or syllabus
  const needsSearch = /latest|notice|date|admit card|result|cutoff|official|syllabus|eligibility|csc|cgl|gate|jee/i.test(message);
  let searchContext = '';
  let searchResults = [];

  if (needsSearch) {
    searchResults = await searchWeb(message);
    if (searchResults.length > 0) {
      searchContext = `Here are the latest live search results from official/news sources for this query:\n` +
        searchResults.map((r, i) => `[${i+1}] ${r.title}\nSource Link: ${r.link}\nDetails: ${r.snippet}\n`).join('\n') +
        `\nUse this data to answer the user query accurately. Provide source links so they can cross-verify.`;
    }
  }

  // If a live Gemini API key is provided, execute content generation
  if (apiKey) {
    try {
      const prompt = `You are the AllInPrep AI Agent. You help students prepare for competitive exams in India.
      Always prioritize verified official government portals (upsc.gov.in, ssc.gov.in, jeemain.nta.nic.in, etc.) for exam details.
      
      User Message: ${message}
      
      ${searchContext ? `Search Tool Context:\n${searchContext}` : ''}
      
      Respond in clear, structured markdown. If you mention official links, format them as clickable Markdown links.`;

      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
      const response = await fetch(geminiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: { maxOutputTokens: 1200 }
        })
      });

      const data = await response.json();
      if (data.candidates && data.candidates[0].content.parts[0].text) {
        return res.json({
          answer: data.candidates[0].content.parts[0].text,
          searchResults
        });
      } else {
        throw new Error('Invalid response structure from Gemini API');
      }
    } catch (err) {
      console.error('Gemini API call failed, falling back to heuristic processor:', err.message);
    }
  }

  // Fallback / Standalone Heuristic Search Response (runs if no key or API limits hit)
  let responseText = '';
  if (searchResults.length > 0) {
    responseText = `### 🌐 Live Official Search Results\n\nI searched the web for official notices and government updates. Here is the latest verified information:\n\n` +
      searchResults.map((r, i) => `*   **[${r.title}](${r.link})**\n    ${r.snippet}`).join('\n\n') +
      `\n\n*Tip: Always double-check updates directly on official portals.*`;
  } else {
    responseText = `### AI Agent Response\n\nI couldn't perform a live search for this query right now. \n\nTo unlock unrestricted, high-fidelity AI Doubt Solving & Study Roadmap generation, please input your **Gemini API Key** in the settings tab at the top of the AI Assistant screen!`;
  }

  res.json({
    answer: responseText,
    searchResults
  });
});

// Database file configuration
const dbPath = path.join(__dirname, 'users_db.json');

// Initialize database file if it doesn't exist
if (!fs.existsSync(dbPath)) {
  fs.writeFileSync(dbPath, JSON.stringify({ users: [] }, null, 2));
}

function readDB() {
  try {
    const data = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return { users: [] };
  }
}

function writeDB(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

// 3. User Registration (Sign Up)
app.post('/api/auth/signup', (req, res) => {
  const { name, email, contactNumber, password } = req.body;
  if (!name || !email || !contactNumber || !password) {
    return res.status(400).json({ error: 'All fields (name, email, contactNumber, password) are required.' });
  }

  const db = readDB();
  
  // Check if email already registered
  const emailExists = db.users.some(u => u.email.toLowerCase() === email.toLowerCase());
  if (emailExists) {
    return res.status(400).json({ error: 'An account with this email address already exists.' });
  }

  // Check if contact number already registered
  const contactExists = db.users.some(u => u.contactNumber === contactNumber);
  if (contactExists) {
    return res.status(400).json({ error: 'An account with this contact number already registered.' });
  }

  // Create new user record
  const newUser = {
    id: 'usr_' + Date.now() + Math.random().toString(36).substr(2, 5),
    name,
    email: email.toLowerCase(),
    contactNumber,
    password, 
    createdAt: new Date().toISOString()
  };

  db.users.push(newUser);
  writeDB(db);

  // Exclude password in response
  const { password: _, ...userWithoutPassword } = newUser;
  res.status(201).json({
    message: 'User registered successfully!',
    user: userWithoutPassword
  });
});

// 4. User Sign In (Login)
app.post('/api/auth/login', (req, res) => {
  const { loginIdentifier, password } = req.body;
  if (!loginIdentifier || !password) {
    return res.status(400).json({ error: 'Login identifier (email/contact number) and password are required.' });
  }

  const db = readDB();

  // Search by either email or contact number
  const user = db.users.find(u => 
    u.email.toLowerCase() === loginIdentifier.toLowerCase() || 
    u.contactNumber === loginIdentifier
  );

  if (!user || user.password !== password) {
    return res.status(401).json({ error: 'Invalid email, contact number, or password.' });
  }

  const { password: _, ...userWithoutPassword } = user;
  res.json({
    message: 'Login successful!',
    user: userWithoutPassword
  });
});


app.listen(PORT, () => {
  console.log(`AllInPrep Backend running on http://localhost:${PORT}`);
});
