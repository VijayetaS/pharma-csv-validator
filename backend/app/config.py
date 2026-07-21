"""
Configuration loader for the Pharma CSV Validation Assistant backend.

Reads all required ICA and service settings from environment variables.
Copy backend/.env.example to backend/.env and fill in real values before
running the application.  Never hardcode credentials in source code.
"""

import os
from types import SimpleNamespace

from dotenv import load_dotenv

# Load .env file if present (development convenience — has no effect in
# production environments where variables are injected directly).
load_dotenv()


def _require(name: str) -> str:
    """Return the value of *name* from the environment, or raise clearly.

    Args:
        name: The name of the required environment variable.

    Returns:
        The string value of the environment variable.

    Raises:
        EnvironmentError: If the variable is absent or empty.
    """
    value = os.getenv(name, "").strip()
    if not value:
        raise EnvironmentError(
            f"Required environment variable '{name}' is not set. "
            "Copy backend/.env.example to backend/.env and fill in your values."
        )
    return value


def _optional(name: str, default: str = "") -> str:
    """Return the value of *name* from the environment, or *default*."""
    return os.getenv(name, default).strip()


# ---------------------------------------------------------------------------
# ICA / Watsonx settings
# ---------------------------------------------------------------------------
ICA_MCP_URL: str = _require("ICA_MCP_URL")
ICA_CONTEXT_ID: str = _require("ICA_CONTEXT_ID")
ICA_MCP_GATEWAY_TOKEN: str = _optional("ICA_MCP_GATEWAY_TOKEN")
ICA_CONTEXT_STUDIO_KEY: str = _optional("ICA_CONTEXT_STUDIO_KEY")
# Legacy token name kept for backward compatibility
ICA_MCP_TOKEN: str = _optional("ICA_MCP_TOKEN") or ICA_MCP_GATEWAY_TOKEN
ICA_WORKFLOW_URL: str = _optional("ICA_WORKFLOW_URL", "PENDING")
ICA_API_KEY: str = _require("ICA_API_KEY")
ICA_ASSISTANT_URL: str = (
    _optional("ICA_ASSISTANT_URL")
    or "https://servicesessentials.ibm.com"
       "/curatorai/apps/api/v1/assistants"
       "/e4d81382-e7b0-4db9-8fb1"
       "-1651332bff1d"
)

# ---------------------------------------------------------------------------
# Service ports (optional — defaults provided)
# ---------------------------------------------------------------------------
BACKEND_PORT: int = int(os.getenv("BACKEND_PORT", "8000"))
FRONTEND_PORT: int = int(os.getenv("FRONTEND_PORT", "3000"))

# ---------------------------------------------------------------------------
# settings — attribute-style access (used by ICAService and routes)
# ---------------------------------------------------------------------------
settings = SimpleNamespace(
    ICA_MCP_URL=ICA_MCP_URL,
    ICA_CONTEXT_ID=ICA_CONTEXT_ID,
    ICA_MCP_GATEWAY_TOKEN=ICA_MCP_GATEWAY_TOKEN,
    ICA_CONTEXT_STUDIO_KEY=ICA_CONTEXT_STUDIO_KEY,
    ICA_MCP_TOKEN=ICA_MCP_TOKEN,
    ICA_WORKFLOW_URL=ICA_WORKFLOW_URL,
    ICA_API_KEY=ICA_API_KEY,
    ICA_ASSISTANT_URL=ICA_ASSISTANT_URL,
    BACKEND_PORT=BACKEND_PORT,
    FRONTEND_PORT=FRONTEND_PORT,
)
