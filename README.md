# Manivasagam S — Software Developer Portfolio

## Run locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. (Optional) Start Ollama locally with embedding and chat models:
   ```bash
   ollama pull nomic-embed-text
   ollama pull llama3.2
   ollama serve
   ```
   If Ollama is unavailable, the portfolio chat falls back to keyword search and answers from the portfolio content.

3. Run the Next.js app:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

4. Run Storybook component workshop:
   ```bash
   npm run storybook
   ```
   Open `http://localhost:6006`.

## Deploy to Vercel

Import the repository into Vercel and deploy it as a Next.js project with the default build settings.

The chat works without Ollama by using its portfolio-content fallback. To enable Ollama responses in production, deploy Ollama somewhere reachable over HTTPS and add these environment variables in the Vercel project settings:

- `OLLAMA_BASE_URL`: the public base URL of the Ollama service (do not use `localhost` on Vercel).
- `OLLAMA_MODEL`: chat model name (defaults to `llama3.2`).
- `OLLAMA_EMBED_MODEL`: embedding model name (defaults to `nomic-embed-text`).

Pull both configured models on the Ollama host. Keep any service credentials in Vercel environment variables, not in source control.

The contact form delivers messages to the portfolio email using Resend. Add these environment variables in Vercel:

- `RESEND_API_KEY`: an API key from your Resend account.
- `CONTACT_FROM_EMAIL`: a sender address on a domain verified with Resend.

The form replies to the visitor using their submitted email address. Until these variables are configured, it displays a direct email link instead of pretending the message was sent.
