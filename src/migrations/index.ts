import * as initial from "./initial";

export const migrations = [{ name: "initial", up: initial.up, down: initial.down }];
