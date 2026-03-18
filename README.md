# OpenClaw + Supabase — Fresh Deployment

A ready-to-run deployment of [OpenClaw](https://openclaw.ai) with [Supabase](https://supabase.com) connected as the persistent database backend.

---

## What's included

| File | Purpose |
|---|---|
| `docker-compose.yml` | Runs the OpenClaw gateway (and CLI helper) via Docker |
| `.env.example` | Template for all required environment variables |
| `openclaw.json` | OpenClaw configuration with the Supabase skill enabled |

---

## Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (or Docker Engine + Compose v2)
- A [Supabase](https://supabase.com) project
- An LLM API key (Anthropic, OpenAI, or Gemini)

---

## Quick start

### 1 — Clone & configure environment

```bash
git clone https://github.com/ashgsemail-ai/openclaw-fresh-.git
cd openclaw-fresh-

cp .env.example .env
```

Open `.env` and fill in:

| Variable | Where to find it |
|---|---|
| `OPENCLAW_GATEWAY_TOKEN` | Generate with `openssl rand -hex 32` |
| `ANTHROPIC_API_KEY` | [console.anthropic.com](https://console.anthropic.com) |
| `SUPABASE_URL` | Supabase Dashboard → Settings → API → Project URL |
| `SUPABASE_SERVICE_KEY` | Supabase Dashboard → Settings → API → `service_role` key |
| `SUPABASE_ANON_KEY` | Supabase Dashboard → Settings → API → `anon` public key |

### 2 — Place the config file

Copy the included config into the directory that OpenClaw reads at startup:

```bash
mkdir -p config
cp openclaw.json config/openclaw.json
```

Edit `config/openclaw.json` to:
- Set the model(s) you want (`agents.defaults.model.primary`)
- Uncomment and configure the channel(s) you use (Telegram, Discord, Slack, etc.)

### 3 — Start the gateway

```bash
docker compose up -d openclaw-gateway
```

Pull the latest image first (recommended):

```bash
docker compose pull openclaw-gateway
docker compose up -d openclaw-gateway
```

### 4 — Open the Control UI

Navigate to **http://localhost:18789** in your browser.  
When prompted, enter the `OPENCLAW_GATEWAY_TOKEN` value from your `.env`.

Run `openclaw doctor` inside the container to verify everything is configured correctly:

```bash
docker compose run --rm openclaw-cli doctor
```

---

## Supabase skill

Once the gateway is running the agent can interact with your Supabase database directly.  
Example prompts:

```
List all tables in my Supabase project.
Insert a new row into the "users" table with name="Alice".
Run a SQL query: SELECT count(*) FROM orders WHERE status='pending';
```

The skill reads `SUPABASE_URL` and `SUPABASE_SERVICE_KEY` from the environment automatically.  
No additional setup is required beyond what is in `.env`.

---

## Connect a messaging channel

OpenClaw supports Telegram, Discord, Slack, WhatsApp, and [many more](https://docs.openclaw.ai/channels).  
To enable a channel, add its token to `.env` and uncomment the matching block in `config/openclaw.json`.

Example — Telegram:

1. Create a bot via [@BotFather](https://t.me/BotFather) and copy the token.
2. Add to `.env`:  
   ```
   TELEGRAM_BOT_TOKEN=123456:ABCDEF...
   ```
3. Uncomment in `config/openclaw.json`:
   ```json5
   channels: {
     telegram: {
       enabled: true,
       botToken: "${TELEGRAM_BOT_TOKEN}",
       dmPolicy: "pairing",
     },
   },
   ```
4. Restart the gateway: `docker compose restart openclaw-gateway`

---

## Useful commands

```bash
# View gateway logs
docker compose logs -f openclaw-gateway

# Run the OpenClaw CLI
docker compose run --rm openclaw-cli <command>

# Validate configuration
docker compose run --rm openclaw-cli doctor

# Send a test message
docker compose run --rm openclaw-cli agent --message "Hello from OpenClaw"

# Stop everything
docker compose down
```

---

## Updating OpenClaw

```bash
docker compose pull openclaw-gateway
docker compose up -d openclaw-gateway
```

---

## Directory layout

```
.
├── config/              # OpenClaw state & config (created on first run)
│   └── openclaw.json    # Main configuration file
├── workspace/           # Agent workspace (created on first run)
├── docker-compose.yml   # Docker Compose service definitions
├── .env.example         # Environment variable template
├── .env                 # Your local secrets (never commit this)
└── openclaw.json        # Config template — copy to config/openclaw.json
```

---

## Security notes

- Keep your `.env` file out of version control — it is listed in `.gitignore`.
- Use the strongest LLM model available to you to reduce prompt-injection risk.
- For public-facing deployments, see [OpenClaw security hardening](https://docs.openclaw.ai/gateway/security).

---

## References

- [OpenClaw documentation](https://docs.openclaw.ai)
- [OpenClaw Docker guide](https://docs.openclaw.ai/install/docker)
- [OpenClaw configuration reference](https://docs.openclaw.ai/gateway/configuration-reference)
- [Supabase documentation](https://supabase.com/docs)
