# Bible Study Tracker API — CST-391 Milestone 3

This is the **Bible Study Tracker** back-end for Milestone 3. It is **not** the MusicAPI from Activity 1. The schema and design match the Milestone 1 proposal.

## Install and run (Windows / VS Code)

1. Open this folder in VS Code.
2. Run `npm install` in the terminal.
3. Open MySQL Workbench and execute `database/schema.sql` (optionally `database/seed.sql`).
4. Copy `.env.example` to `.env`. Put your actual local MySQL password in `.env` (do not commit this file).
5. Run `npm run dev`.
6. Use Postman to import `postman/BibleStudyTracker.postman_collection.json`.
7. Start with `GET http://localhost:5001/api/studies`.

## API endpoints

| Method | URL | Description |
| --- | --- | --- |
| GET | `/api/studies` | List saved Bible studies |
| GET | `/api/studies/:id` | Read one study |
| POST | `/api/studies` | Create a study |
| PUT | `/api/studies/:id` | Replace all editable fields |
| DELETE | `/api/studies/:id` | Delete a study |

Sample POST/PUT JSON:

```json
{
  "title": "Romans 8 Study",
  "scriptureReference": "Romans 8:1-17",
  "topic": "Life in the Spirit",
  "studyDate": "2026-11-29",
  "notes": "Notes from my study.",
  "isComplete": false
}
```

POST requires a title, scriptureReference, and studyDate. Other fields default to blank/false. PUT replaces the record, so send the complete object. Invalid values return HTTP 400, missing records HTTP 404.

## Postman recording sequence for Milestone 3

1. GET `/api/studies` to show initial records.
2. POST `/api/studies` and note the new `studyId`.
3. GET `/api/studies/:id` for the new ID and show it exists.
4. PUT `/api/studies/:id` with a changed title and `isComplete: true`.
5. GET `/api/studies/:id` again to show the changes.
6. DELETE `/api/studies/:id`.
7. GET `/api/studies/:id` again to show `404 Not Found`.
8. In MySQL Workbench, execute `SELECT * FROM bible_study_tracker.BibleStudy ORDER BY StudyID;` at appropriate points to show the record inserted, updated, and deleted.

For the screencast you **must** run the API locally and verify these requests: this ZIP is source code and documentation, not proof of a completed execution.

## GitHub

Create a new GitHub repository for this milestone (do not use your MusicAPI repository unless your instructor directs you to). Push this folder without `.env` and `node_modules`.

```powershell
git init
git add .
git commit -m "Build Bible Study Tracker REST API"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```
