# Node.js CI/CD Demo

[![CI](https://github.com/saurabhjaykar1603/node-http-server/actions/workflows/ci.yml/badge.svg)](https://github.com/saurabhjaykar1603/node-http-server/actions/workflows/ci.yml)

A small Express HTTP server for learning how a CI/CD pipeline works with GitHub Actions and Docker. The project keeps the app simple so you can focus on what happens after you commit and push code.

## What this project demonstrates

- Run automated tests for changes in a pull request.
- Build a Docker image and verify it can be created.
- Publish the production image to GitHub Container Registry (GHCR) when code is pushed to `main`.
- Tag the image as `latest` and with the commit SHA so a specific build can be identified.

The workflow publishes the image; it does not automatically deploy it to a VM. A VM deployment, Nginx configuration, and autoscaling are separate next steps.

## The app

The Express server listens on port `5000` by default:

- `GET /` returns a greeting.
- `GET /health` returns `{ "status": "ok" }`.

## Run locally

Requirements: Node.js 24 or later.

```sh
npm ci
npm run dev
```

Open <http://localhost:5000> or <http://localhost:5000/health>.

To use a different port, set the `PORT` environment variable before starting the app.

## Run the tests

```sh
npm test
```

The tests check the greeting and health endpoint.

## Build and run the Docker image locally

Requirements: Docker Engine or Docker Desktop running.

```sh
npm run build
docker run --rm -p 5000:5000 node-http-server:production
```

Then open <http://localhost:5000/health>.

## What GitHub Actions does

The workflow is in `.github/workflows/ci.yml`.

| Event | Workflow steps |
|---|---|
| Pull request | Check out code, set up Node.js, install dependencies, run tests, and build the Docker image. The image is not published. |
| Push to `main` | Run tests, log in to GHCR using the workflow token, then build and publish the Docker image with `latest` and commit-SHA tags. |

The published image name is `ghcr.io/saurabhjaykar1603/node-http-server`.

## Main files

- `server.js` — Express routes and server startup.
- `test/server.test.js` — Automated endpoint tests.
- `Dockerfile` — Instructions for packaging the production app image.
- `.github/workflows/ci.yml` — GitHub Actions CI and image-publishing workflow.
