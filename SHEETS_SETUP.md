# Connecting the Google Sheet

Every attempt, the Mistake Book and reading status are saved in one Google Sheet, so all devices show the same progress. Setup takes about 5 minutes, once.

## 1. Add the script

1. Open your GATE sheet → **Extensions → Apps Script**.
2. Delete everything in `Code.gs` and paste the full contents of [`google-apps-script/Code.gs`](google-apps-script/Code.gs).
3. Click **Save** (disk icon).

## 2. Set the PIN

1. In Apps Script, click the gear icon (**Project Settings**).
2. Under **Script Properties**, click **Add script property** (or **Edit script properties** if there are some already).
3. Property: `PIN`. Value: your PIN, 6 or more characters.
4. Click **Save script properties**.

The PIN lives only here and in your browsers. Never put it in the repository or in a chat. After 15 wrong tries in 15 minutes, all requests are refused for 15 minutes. To change it, edit this property; each device then asks for the new one.

## 3. Deploy

1. **Deploy → New deployment**. Click the gear next to "Select type" → **Web app**.
2. **Execute as:** Me. **Who has access:** Anyone.
3. Click **Deploy** → **Authorize access** → choose your account → **Advanced** → **Go to (project name)** → **Allow**. Google shows a warning because the script is your own and unverified.
4. Copy the **Web app URL**. It ends in `/exec`.

## 4. Put the URL in `config.json`

```json
{ "sheetsUrl": "https://script.google.com/macros/s/XXXXXXXX/exec" }
```

After the site is published again, open **Settings** on the site, enter the PIN and press **Check connection**.

The URL is public, but it neither reads nor writes anything without the PIN.

## Tabs (created by the script)

| Tab | One row per | Holds |
|---|---|---|
| **Attempts** | attempt | test, subject, topic, attempt number, score, accuracy, correct, wrong, not answered, negative marks, time |
| **Responses** | question of every attempt | type, marks, topic, your answer, correct answer or range, status, marks awarded, marked for review, time |
| **NoteStatus** | notes page, or Mistake Book question changed by hand | read, revise later; for questions: moved to open / fixed / removed, and your note |

- Do not rename the tabs or the header row. Sorting and filtering are fine.
- To delete an attempt, delete its row in **Attempts**. It then disappears from every device; its rows in **Responses** are ignored.

## If the script changes later

Paste the new code, save, then **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**. This keeps the same URL. A new deployment would create a new URL.
