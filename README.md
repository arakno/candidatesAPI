To solve your Node.js coding exercise, you need to build a REST API (using Express) that supports adding candidates and searching for the best candidate match given a set of skills—all in memory, with clear response status codes and strict input validation.

Requirements Overview
POST /candidates: Add a candidate (JSON: { id, name, skills }). Respond with 2xx.

GET /candidates/search?skills=skillA,skillB: Find and return the candidate with the most skills in the query. Respond with 200 and candidate object or 404 if no match.

Data is in-memory; no persistent storage.

Return 400 if syntax/parameters are wrong, never respond with 5xx.

Each candidate has a unique id.