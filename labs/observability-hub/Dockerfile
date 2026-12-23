FROM python:3.12-slim
WORKDIR /app
COPY labs/observability-hub/hub.py labs/observability-hub/hub.py
COPY public/observability-hub/index.html public/observability-hub/index.html
USER 65534:65534
EXPOSE 8090
CMD ["python","-u","labs/observability-hub/hub.py","--container"]
