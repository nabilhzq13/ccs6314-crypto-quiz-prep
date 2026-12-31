#!/usr/bin/env bash
# Joins the files in src/ into one page, index.html
set -e
cd "$(dirname "$0")/src"
{ cat head.html; echo '{'; cat a_core.js b_ch123.js c_ch456.js d_ch7.js e_ch913.js z_engine.js; echo '}'; echo '</script></body></html>'; } > ../index.html
