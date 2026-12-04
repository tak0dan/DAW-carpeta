# DWEC — Desenvolupament d'aplicacions web en entorn client

*English: Web application development on the client side*

**Academic year:** 2026/27

> Course portal card is displayed as 'DWECpres'.

## Folder structure

| Folder | What goes here |
|---|---|
| `Class_Material/` | Slides, notes and other material from class |
| `Homework/` | Assigned homework |
| `Practices/` | Practice exercises |
| `Projects/` | Projects, in the required format |
| `Original_Material/` | Source material in its original format |
| `Translated_Material/` | My translations of that material |
| `Classmate_Solutions/` | Solution examples made by classmates |
| `My_Solutions/` | My own solutions |

## Homework tree

`Homework/dwec<unit>/p<practice>/` holds the statement and my work for each task; `pn/` holds exam material.

| Task | Folder | State |
|---|---|---|
| dwec1p2: MDN Learn tasks | `Homework/dwec1/p2/` | solved |
| dwec1p3: refactor and unit tests | `Homework/dwec1/p3/` | solved |
| dwec1p4: exam-type exercise | `Homework/dwec1/p4/` | solved |
| dwec1 exam material | `Homework/dwec1/pn/` | |
| dwec2p1: arrays and functions | `Homework/dwec2/p1/` | solved |
| dwec2p2: array methods | `Homework/dwec2/p2/` | statement only |
| dwec2p3: search in array of objects | `Homework/dwec2/p3/` | solved |
| dwec2p4: regular expressions | `Homework/dwec2/p4/` | statement only |
| dwec2 exam preparation | `Homework/dwec2/pn/` | |

The `*.bundle` files keep the Git history of tasks that were their own repositories
(`git clone file.bundle folder`).

## Existing material

| Path | Contents |
|---|---|
| `dwec-shared/` | Shared class material (extracted from `dwec-shared.zip`: `jsinfo.2025-10.zip`, `common/`, `dwec0-prev/`, `dwec1-js/`) |
| `sync/` | OneDrive sync tooling for the teacher's folder (`./sync/dwec help`); `sync/dwec-shared-onedrive` is a committed symlink to the synced copy |
| `shared` | Loose HTML file from earlier setup |

## How the folders relate

All eight folders form one workflow:

1. **`Class_Material/`** — material received in class (the starting point).
2. **`Original_Material/`** — that material kept in its **original format**; never edited.
3. **`Translated_Material/`** — **your translations**, derived from `Original_Material/` (the originals stay untouched).
4. **`Practices/`** — exercises based on that material; your own attempts go to **`My_Solutions/`**.
5. **`Classmate_Solutions/`** — solution examples made by classmates, to compare against **`My_Solutions/`**.
6. **`Homework/`** — assigned, graded work · **`Projects/`** — larger final projects pulling everything together.

**Related:** `dwec-shared/` holds class-wide resources (jsinfo.2025-10, `common/`, `dwec0-prev/`, `dwec1-js/`) shared by everyone — the starting point for `Practices/`. Builds directly on `../../DAW_1/LM/` (HTML/CSS/JS) and pairs with the sibling `../Web-Interface-Design/` (visual design).

See also: [../README.md](../README.md) (DAW_2 index) · [../../README.md](../../README.md) (full repository structure).
