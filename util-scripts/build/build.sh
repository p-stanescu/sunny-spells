#!/usr/bin/env bash

set -euo pipefail

environment_file="$1"
shift

# Export the selected file to the build command and its child processes.
set -a
source "$environment_file"
set +a

exec "$@"
