#!/bin/sh
set -eu
cd "$(dirname "$0")"
mkdir -p build
export TMPDIR="$PWD/build"
clang++ -O3 -std=c++20 -pthread -Wall -Wextra render.cpp -o render
