FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY backend/ ./backend/
COPY static/ ./static/
COPY data/ ./data/

CMD ["sh", "-c", "gunicorn --bind 0.0.0.0:${PORT:-3000} --chdir backend app:app"]
