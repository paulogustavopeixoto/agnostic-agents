'use strict';
// Public entry point: merges the exports of every module in this package.
module.exports = Object.assign(
  {},
  require('./src/deepSeek.js'),
  require('./src/openAi.js'),
);
