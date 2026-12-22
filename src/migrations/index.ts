import * as initial from "./initial";
import * as articles from "./articles";

export const migrations = [
  { name: "initial", up: initial.up, down: initial.down },
  { name: "articles", up: articles.up, down: articles.down },
];
