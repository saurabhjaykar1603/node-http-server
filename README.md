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

The GitHub Actions workflow runs the tests and builds the production Docker image on every push and pull request. It does not publish or deploy the image.
