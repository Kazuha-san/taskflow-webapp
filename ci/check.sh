set -e
if [ -f backend/requirements.txt ]; then
  echo "== dependencies"
  pip install -q -r backend/requirements.txt
  pip check
  echo "== regression tests (all days so far)"
  (cd backend && python -m pytest -q)
fi
if [ -f backend/main.py ]; then
  echo "== smoke test: the API really starts"
  (cd backend && exec python -m uvicorn main:app --port 8000 >/tmp/api.log 2>&1) &
  pid=$!
  for i in $(seq 20); do curl -sf localhost:8000/api/health >/dev/null && break; sleep 0.5; done
  curl -sf localhost:8000/api/health >/dev/null || { cat /tmp/api.log; exit 1; }
  if curl -sf localhost:8000/openapi.json | grep -q '"/api/tasks"'; then
    curl -sf localhost:8000/api/tasks >/dev/null || { cat /tmp/api.log; exit 1; }
  fi
  kill $pid; wait $pid || true
fi
if [ -f frontend/index.html ]; then
  echo "== static page"
  for f in styles.css app.js; do
    if grep -q "$f" frontend/index.html && [ -d frontend ] && [ ! -f frontend/$f ]; then echo "note: $f not built yet"; fi
  done
  for f in frontend/*.js; do if [ -f "$f" ]; then node --check "$f"; fi; done
fi
if [ -f web/package.json ]; then
  echo "== React build"
  (cd web && npm install --no-audit --no-fund && npm run build && test -f dist/index.html)
  (cd web && npm audit --audit-level=critical) || echo "warning: npm audit reported issues"
fi
if [ -f web/src/TaskForm.jsx ]; then
  echo "== end to end: add a task in a real browser"
  pip install -q playwright
  (cd backend && TASKS_DB=/tmp/e2e.db exec python -m uvicorn main:app --port 8000 >/tmp/api.log 2>&1) &
  api=$!
  (cd web && exec node_modules/.bin/vite --port 5173 --strictPort >/tmp/web.log 2>&1) &
  web=$!
  python ci/e2e.py || { cat /tmp/web.log; tail -n 15 /tmp/api.log; exit 1; }
  kill $api $web
fi
echo OK
