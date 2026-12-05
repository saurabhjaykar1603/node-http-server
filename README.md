# Node HTTP Server

A small Express server listening on port 5000 by default.

## Run locally

```sh
npm install
npm run dev
```

Open <http://localhost:5000> or <http://localhost:5000/health>.

Set `PORT` in the environment to use a different port.

## Test

```sh
npm test
```

## Build the production container

Docker must be installed and running.

```sh
npm run build
docker run --rm -p 5000:5000 node-http-server:production
```

GitHub Actions runs the tests for pushes and pull requests. On pushes to `main`, it also builds and publishes the production image to GitHub Container Registry (GHCR): `ghcr.io/saurabhjaykar1603/node-http-server`. The image is tagged `latest` and with the commit SHA. Since the GitHub repository is private, the image is private too.

## Pull request checks

When a pull request is opened, GitHub Actions runs the tests and builds the Docker image to check that the change is valid. Pull request runs do not publish the image. Publishing to GitHub Container Registry happens only after a push to `main`.
