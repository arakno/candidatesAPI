# Candidate API Test Plan

## Test Cases for POST /candidates
- [ ] Test successful candidate creation with valid data
- [ ] Test validation - missing id returns 400
- [ ] Test validation - missing name returns 400  
- [ ] Test validation - missing skills returns 400
- [ ] Test validation - skills not an array returns 400

## Test Cases for GET /candidates/search
- [ ] Test search with valid skills returns best matching candidate
- [ ] Test search with no matching skills returns 404
- [ ] Test search with multiple candidates returns best match
- [ ] Test search with no skills parameter returns 400
- [ ] Test search with empty skills parameter returns 400

## Integration Tests
- [ ] Test full workflow: POST candidate then GET search
- [ ] Test multiple candidates with different skill matches

## Expected Behavior
- POST /candidates with {"id": "123", "name": "Jimmy Coder", "skills": ["JavaScript", "ES6", "nodejs", "express"]} should return 200
- GET /candidates/search?skills=JavaScript,express should return Jimmy Coder (2 skill matches)
