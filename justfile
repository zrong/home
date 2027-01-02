set shell := ["bash", "-euo", "pipefail", "-c"]

dev:
    hugo server -D --port 1314 --baseURL http://localhost:1314/

build:
    hugo

deploy:
    bash ../.agents/skills/mysite/scripts/run-ops deploy home --apply

deploy-preview:
    bash ../.agents/skills/mysite/scripts/run-ops deploy home --dry-run

[positional-arguments]
push-index *args:
    #!/usr/bin/env bash
    set -euo pipefail
    if [[ $# -gt 1 || ( $# -eq 1 && "${1:-}" != --dry-run ) ]]; then
        echo "用法：just push-index [--dry-run]" >&2
        exit 2
    fi
    if [[ ! -f public/index.json ]]; then
        echo "找不到 public/index.json，请先运行 just build" >&2
        exit 1
    fi

    runtime="$PWD/../outputs/tmp/aid-index"
    export UV_PROJECT_ENVIRONMENT="$runtime/home/runtime"
    export UV_CACHE_DIR="$PWD/../outputs/tmp/uv-cache"
    export PYTHONPYCACHEPREFIX="$runtime/bytecode"

    config="${AID_CONFIG:-}"
    if [[ -z "$config" && ! -f agent_config.toml && -f ../agent_config.toml ]]; then
        config=../agent_config.toml
    fi
    exec uv run --locked --project ../.agents/skills/mysite/workflows/aid/scripts aid --non-interactive \
        ${config:+--config "$config"} search rebuild --site home --file public/index.json "$@"

deploy-all: deploy push-index
    @echo "[OK] home 部署 + 索引推送完成"
