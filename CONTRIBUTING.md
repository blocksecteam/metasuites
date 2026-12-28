# Contributing

thanks for your interest in contributing to MetaSuites! Please take a moment to review this document before submitting a pull request.

## Important

When submitting a pull request (PR), please ensure that it is merged into the `develop` branch rather than the `main` branch.

## Cloning the repository

To start contributing to the project, clone it to your local machine using git:

```shell
git clone https://github.com/blocksecteam/metasuites.git --recurse-submodules
```

## Installing Node.js

Use Node.js 24.24.x. With [nvm](https://github.com/nvm-sh/nvm#installing-and-updating), run these commands from the repository root to install and select the version specified in `.nvmrc`:

```shell
nvm install
nvm use
node -v
```

You can also install Node.js 24.24.x using [fnm](https://github.com/Schniz/fnm) or from the [official website](https://nodejs.org).

## Installing yarn

```shell
npm install -g yarn
```

## Installing dependencies

Once in the project's root directory, run the following command to install the project's dependencies:

```shell
yarn install
```

## Running the test suite

you may run `yarn start` to locally debug the interface in the production environment.Please note that do not run yarn dev locally, as it will request the API of BlockSec's development environment, which is internal-use only.

```shell
yarn start
```

## Running Linting

You can run the linter by itself with `yarn lint`.

## Changing dependencies

Whenever you change dependencies (adding, removing, or updating, either in `package.json` or `yarn.lock`), `yarn.lock` must be kept up-to-date.

## Building

### Chrome and Firefox

- Build the project to the `/dist/*` folder with `yarn build:prod` or `yarn build-firefox:prod`.

```shell
# chrome
yarn build:prod
# firefox
yarn build-firefox:prod
# safari
yarn build-safari:prod
xcrun safari-web-extension-converter --macos-only /path/to/metasuites/dist/safari-extension
```

### Safari

Install Xcode (for building the Safari package)

To build the extension for distribution, or to run it locally for testing purposes, follow these steps:

```shell
# step 1
yarn build-safari:prod
# step 2
xcrun safari-web-extension-converter --macos-only /path/to/metasuites/dist/safari-extension
```

For more information on building and debugging Safari extensions, see the [official documentation](https://developer.apple.com/documentation/safariservices/safari_web_extensions/).
