# Node HTTP Server

A small Express server listening on port 5000 by default.

## Run locally

```sh
npm install
npm run dev
```

Open <http://localhost:5000> or <http://localhost:5000/health>.

Set `PORT` in the environment to use a different port.

## GitHub Actions

The CI workflow installs dependencies and checks the server JavaScript syntax whenever code is pushed or a pull request is opened.
