# Candidate API Testing Task

## Steps to Complete
- [x] Set up Node.js environment with nvm
- [x] Install Express dependency 
- [ ] Start the server
- [ ] Test POST /candidates with provided data
- [ ] Test GET /candidates/search with skills query
- [ ] Verify expected behavior matches requirements
- [ ] Clean up and document results

## Test Data
- POST /candidates with: {"id": "123", "name": "Jimmy Coder", "skills": ["JavaScript", "ES6", "nodejs", "express"]}
- GET /candidates/search?skills=JavaScript,express

## Expected Results
- POST should return 200 status
- GET should return Jimmy Coder (best match with 2 skills)
