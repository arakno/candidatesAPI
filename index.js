const express = require('express');
const app = express();
app.use(express.json());

let candidates = [];

app.post('/candidates', (req, res) => {
  const { id, name, skills } = req.body || {};
  if (!id || !name || !Array.isArray(skills)) {
    return res.status(400).end();
  }
  candidates.push({ id, name, skills });
  res.status(200).end();
});

app.get('/candidates/search', (req, res) => {
  const { skills } = req.query;
  if (!skills) return res.status(400).end();

  const skillList = skills.split(',').filter(Boolean);
  if (skillList.length === 0) return res.status(400).end();

  let bestCandidate = null;
  let bestMatch = 0;
  for (const candidate of candidates) {
    const matchCount = candidate.skills.filter(skill => skillList.includes(skill)).length;
    if (matchCount > bestMatch) {
      bestMatch = matchCount;
      bestCandidate = candidate;
    }
  }
  if (bestMatch === 0) return res.status(404).end();
  res.status(200).json(bestCandidate);
});

// Handle not found and errors (no 5xx output)
app.use((req, res) => res.status(404).end());
app.use((err, req, res, next) => res.status(400).end());

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
