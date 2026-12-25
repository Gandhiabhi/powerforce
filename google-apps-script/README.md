# Google Sheet Quote Webhook (Apps Script)

Use `Code.gs` in this folder when setting up a client's Google Sheet for quote form submissions.

## Setup Steps

1. Open the client's Google Sheet and go to **Extensions → Apps Script**.
2. Replace the default code in `Code.gs` with the contents of `google-apps-script/Code.gs`.
3. Click **Save**.
4. Click **Deploy → New deployment** (or **Manage deployments → Edit → New version** if updating an existing one):
   - **Select type**: `Web app`
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
5. Click **Deploy**, authorize the script when prompted, and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).
6. Set that URL in your hosting environment variables / `.env`:
   ```env
   GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/your-deployment-id/exec
   ```
