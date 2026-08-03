# OctoFit Tracker Frontend

The React 19 presentation tier runs with Vite on port `5173`.

## API configuration

Set `VITE_CODESPACE_NAME` in `octofit-tracker/frontend/.env.local` when running in GitHub Codespaces:

```text
VITE_CODESPACE_NAME=your-codespace-name
```

The application then uses `https://your-codespace-name-8000.app.github.dev` for API requests. When `VITE_CODESPACE_NAME` is unset, it safely uses `http://localhost:8000` instead.
