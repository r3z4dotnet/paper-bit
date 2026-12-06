# Paper Bits

![](https://files.catbox.moe/ieis2b.svg)

Opinionated read-me generator tool for Hack Club ships

![](https://files.catbox.moe/mq8o7o.png)

try it now: [reztheperson.github.io/paper-bit](https://reztheperson.github.io/paper-bit/)

## Add your own templates

- fork this repo
- run `git clone <your fork link>`
- create a file in the folder `templates` called `<incrementing no>-<template name>.toml` eg `12-angular-js.toml`
- look at other templates inside `templates` to understand the general format (dw its simple)
- fill your template
- run it using the steps in the next section to make sure its correctly formated
- run `git add . && git commit -m "add <template name> template" && git push -u origin main`
- create a pull request :D

## Develop on it

- install bun
- run `bun i`
- run `bun run dev`
- open [localhost:5173](http://localhost:5173)
