#!/usr/bin/env python3
"""MCP Server wrapping notebooklm-py for RPC-based NotebookLM access.

Exposes 32 tools covering all SDK modules:
  notebooks, sources, chat, notes, artifacts, research, settings, sharing.
"""

import asyncio
import json
from typing import Any

from fastmcp import FastMCP
from notebooklm import NotebookLMClient

mcp = FastMCP("NotebookLM RPC Server")

# ── helpers ──────────────────────────────────────────────────────────
_client: NotebookLMClient | None = None
_client_lock = asyncio.Lock()


async def _get_client() -> NotebookLMClient:
    global _client
    async with _client_lock:
        if _client is None:
            client = await NotebookLMClient.from_storage()
            _client = await client.__aenter__()
        return _client


def _serialize(obj: Any) -> str:
    """Best-effort JSON serialization of SDK return values."""
    if obj is None:
        return "null"
    try:
        return json.dumps(obj, default=str, ensure_ascii=False, indent=2)
    except Exception:
        return str(obj)


# ═══════════════════════════════════════════════════════════════════
# NOTEBOOKS  (7 tools)
# ═══════════════════════════════════════════════════════════════════

@mcp.tool()
async def notebook_list() -> str:
    """List all notebooks in the authenticated NotebookLM account."""
    client = await _get_client()
    notebooks = await client.notebooks.list()
    return _serialize(notebooks)


@mcp.tool()
async def notebook_create(title: str) -> str:
    """Create a new notebook with the given title."""
    client = await _get_client()
    result = await client.notebooks.create(title)
    return _serialize(result)


@mcp.tool()
async def notebook_delete(notebook_id: str) -> str:
    """Delete a notebook by its ID."""
    client = await _get_client()
    await client.notebooks.delete(notebook_id)
    return json.dumps({"status": "deleted", "notebook_id": notebook_id})


@mcp.tool()
async def notebook_get(notebook_id: str) -> str:
    """Get notebook details by ID."""
    client = await _get_client()
    result = await client.notebooks.get(notebook_id)
    return _serialize(result)


@mcp.tool()
async def notebook_rename(notebook_id: str, new_title: str) -> str:
    """Rename a notebook."""
    client = await _get_client()
    result = await client.notebooks.rename(notebook_id, new_title)
    return _serialize(result)


@mcp.tool()
async def notebook_get_summary(notebook_id: str) -> str:
    """Get raw summary text for a notebook."""
    client = await _get_client()
    result = await client.notebooks.get_summary(notebook_id)
    return _serialize(result)


@mcp.tool()
async def notebook_get_description(notebook_id: str) -> str:
    """Get AI-generated summary and suggested topics for a notebook."""
    client = await _get_client()
    result = await client.notebooks.get_description(notebook_id)
    return _serialize(result)


# ═══════════════════════════════════════════════════════════════════
# SOURCES  (8 tools)
# ═══════════════════════════════════════════════════════════════════

@mcp.tool()
async def source_list(notebook_id: str) -> str:
    """List all sources in a notebook."""
    client = await _get_client()
    result = await client.sources.list(notebook_id)
    return _serialize(result)


@mcp.tool()
async def source_add_url(notebook_id: str, url: str) -> str:
    """Add a URL source to a notebook."""
    client = await _get_client()
    result = await client.sources.add_url(notebook_id, url)
    return _serialize(result)


@mcp.tool()
async def source_add_text(notebook_id: str, title: str, content: str) -> str:
    """Add a plain-text source to a notebook."""
    client = await _get_client()
    result = await client.sources.add_text(notebook_id, title, content)
    return _serialize(result)


@mcp.tool()
async def source_get(notebook_id: str, source_id: str) -> str:
    """Get details of a specific source."""
    client = await _get_client()
    result = await client.sources.get(notebook_id, source_id)
    return _serialize(result)


@mcp.tool()
async def source_delete(notebook_id: str, source_id: str) -> str:
    """Delete a source from a notebook."""
    client = await _get_client()
    await client.sources.delete(notebook_id, source_id)
    return json.dumps({"status": "deleted", "notebook_id": notebook_id, "source_id": source_id})


@mcp.tool()
async def source_rename(notebook_id: str, source_id: str, new_title: str) -> str:
    """Rename a source."""
    client = await _get_client()
    result = await client.sources.rename(notebook_id, source_id, new_title)
    return _serialize(result)


@mcp.tool()
async def source_get_guide(notebook_id: str, source_id: str) -> str:
    """Get AI-generated summary and keywords for a specific source (Source Guide)."""
    client = await _get_client()
    result = await client.sources.get_guide(notebook_id, source_id)
    return _serialize(result)


@mcp.tool()
async def source_get_fulltext(notebook_id: str, source_id: str) -> str:
    """Get the full indexed text content of a source."""
    client = await _get_client()
    result = await client.sources.get_fulltext(notebook_id, source_id)
    return _serialize(result)


# ═══════════════════════════════════════════════════════════════════
# CHAT  (4 tools)
# ═══════════════════════════════════════════════════════════════════

@mcp.tool()
async def chat_ask(notebook_id: str, question: str) -> str:
    """Ask a question to the notebook's AI and get a response."""
    client = await _get_client()
    result = await client.chat.ask(notebook_id, question)
    return _serialize(result)


@mcp.tool()
async def chat_get_history(notebook_id: str, limit: int = 20) -> str:
    """Get conversation history from the API."""
    client = await _get_client()
    result = await client.chat.get_history(notebook_id, limit=limit)
    return _serialize(result)


@mcp.tool()
async def chat_configure(
    notebook_id: str,
    goal: str | None = None,
    response_length: str | None = None,
    custom_prompt: str | None = None,
) -> str:
    """Configure chat persona and response settings for a notebook.

    Args:
        notebook_id: The notebook ID.
        goal: ChatGoal - DEFAULT, CUSTOM, or LEARNING_GUIDE.
        response_length: Response length setting.
        custom_prompt: Custom system prompt (when goal is CUSTOM).
    """
    client = await _get_client()
    result = await client.chat.configure(
        notebook_id,
        goal=goal,
        response_length=response_length,
        custom_prompt=custom_prompt,
    )
    return _serialize(result)


@mcp.tool()
async def chat_set_mode(notebook_id: str, mode: str) -> str:
    """Set chat mode using predefined configurations.

    Args:
        notebook_id: The notebook ID.
        mode: Predefined ChatMode - DEFAULT, LEARNING_GUIDE, CONCISE, or DETAILED.
    """
    client = await _get_client()
    result = await client.chat.set_mode(notebook_id, mode)
    return _serialize(result)


# ═══════════════════════════════════════════════════════════════════
# NOTES  (5 tools)
# ═══════════════════════════════════════════════════════════════════

@mcp.tool()
async def note_list(notebook_id: str) -> str:
    """List all text notes in a notebook."""
    client = await _get_client()
    result = await client.notes.list(notebook_id)
    return _serialize(result)


@mcp.tool()
async def note_get(notebook_id: str, note_id: str) -> str:
    """Get a specific note by ID."""
    client = await _get_client()
    result = await client.notes.get(notebook_id, note_id)
    return _serialize(result)


@mcp.tool()
async def note_create(notebook_id: str, title: str = "New Note", content: str = "") -> str:
    """Create a new note in a notebook."""
    client = await _get_client()
    result = await client.notes.create(notebook_id, title=title, content=content)
    return _serialize(result)


@mcp.tool()
async def note_update(notebook_id: str, note_id: str, content: str, title: str) -> str:
    """Update a note's content and title."""
    client = await _get_client()
    result = await client.notes.update(notebook_id, note_id, content=content, title=title)
    return _serialize(result)


@mcp.tool()
async def note_delete(notebook_id: str, note_id: str) -> str:
    """Delete a note from a notebook."""
    client = await _get_client()
    await client.notes.delete(notebook_id, note_id)
    return json.dumps({"status": "deleted", "notebook_id": notebook_id, "note_id": note_id})


# ═══════════════════════════════════════════════════════════════════
# ARTIFACTS  (4 tools)
# ═══════════════════════════════════════════════════════════════════

@mcp.tool()
async def artifact_list(notebook_id: str) -> str:
    """List all artifacts in a notebook (audio, video, reports, quizzes, etc.)."""
    client = await _get_client()
    result = await client.artifacts.list(notebook_id)
    return _serialize(result)


@mcp.tool()
async def artifact_delete(notebook_id: str, artifact_id: str) -> str:
    """Delete an artifact from a notebook."""
    client = await _get_client()
    await client.artifacts.delete(notebook_id, artifact_id)
    return json.dumps({"status": "deleted", "notebook_id": notebook_id, "artifact_id": artifact_id})


@mcp.tool()
async def artifact_generate_audio(
    notebook_id: str,
    language: str = "en",
    instructions: str | None = None,
) -> str:
    """Generate an Audio Overview (podcast) for a notebook.

    Args:
        notebook_id: The notebook ID.
        language: Language code (default: "en").
        instructions: Custom instructions for audio generation.

    Returns:
        GenerationStatus with task_id for polling.
    """
    client = await _get_client()
    result = await client.artifacts.generate_audio(
        notebook_id, language=language, instructions=instructions,
    )
    return _serialize(result)


@mcp.tool()
async def artifact_generate_report(
    notebook_id: str,
    report_format: str = "BRIEFING_DOC",
    language: str = "en",
    custom_prompt: str | None = None,
) -> str:
    """Generate a report artifact (BRIEFING_DOC, STUDY_GUIDE, BLOG_POST, or CUSTOM).

    Args:
        notebook_id: The notebook ID.
        report_format: BRIEFING_DOC, STUDY_GUIDE, BLOG_POST, or CUSTOM.
        language: Language code (default: "en").
        custom_prompt: Custom prompt (when report_format is CUSTOM).

    Returns:
        GenerationStatus with task_id for polling.
    """
    from notebooklm.types import ReportFormat
    fmt_map = {
        "BRIEFING_DOC": ReportFormat.BRIEFING_DOC,
        "STUDY_GUIDE": ReportFormat.STUDY_GUIDE,
        "BLOG_POST": ReportFormat.BLOG_POST,
        "CUSTOM": ReportFormat.CUSTOM,
    }
    fmt = fmt_map.get(report_format.upper(), ReportFormat.BRIEFING_DOC)
    client = await _get_client()
    result = await client.artifacts.generate_report(
        notebook_id, report_format=fmt, language=language, custom_prompt=custom_prompt,
    )
    return _serialize(result)


# ═══════════════════════════════════════════════════════════════════
# RESEARCH  (2 tools)
# ═══════════════════════════════════════════════════════════════════

@mcp.tool()
async def research_start(
    notebook_id: str,
    query: str,
    source: str = "web",
    mode: str = "fast",
) -> str:
    """Start a research session (web or drive search).

    Args:
        notebook_id: The notebook ID.
        query: The research query.
        source: "web" or "drive".
        mode: "fast" or "deep" (deep only for web).

    Returns:
        Dictionary with task_id and initial status.
    """
    client = await _get_client()
    result = await client.research.start(notebook_id, query, source=source, mode=mode)
    return _serialize(result)


@mcp.tool()
async def research_poll(notebook_id: str) -> str:
    """Poll for research results.

    Returns:
        Dictionary with status, query, sources, and summary.
    """
    client = await _get_client()
    result = await client.research.poll(notebook_id)
    return _serialize(result)


# ═══════════════════════════════════════════════════════════════════
# SETTINGS  (1 tool)
# ═══════════════════════════════════════════════════════════════════

@mcp.tool()
async def settings_get_language() -> str:
    """Get the current output language setting."""
    client = await _get_client()
    result = await client.settings.get_output_language()
    return _serialize(result)


# ═══════════════════════════════════════════════════════════════════
# SHARING  (1 tool)
# ═══════════════════════════════════════════════════════════════════

@mcp.tool()
async def sharing_get_status(notebook_id: str) -> str:
    """Get current sharing configuration for a notebook."""
    client = await _get_client()
    result = await client.sharing.get_status(notebook_id)
    return _serialize(result)


# ── entrypoint ───────────────────────────────────────────────────────
if __name__ == "__main__":
    mcp.run(transport="stdio")
