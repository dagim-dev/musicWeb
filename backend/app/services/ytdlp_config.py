from typing import Any


def build_ydl_opts(extra: dict[str, Any] | None = None) -> dict[str, Any]:
    # Leave YouTube's player_client unset: yt-dlp's defaults track which clients
    # still return audio, while a pinned list goes stale and breaks downloads.
    opts: dict[str, Any] = {
        "quiet": True,
        "no_warnings": True,
        # yt-dlp only looks for deno by default; also allow Node.
        "js_runtimes": {"deno": {}, "node": {}},
    }

    if extra:
        opts.update(extra)

    return opts
