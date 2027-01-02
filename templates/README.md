# Templates of Jaz Design

Everything under "Start something new" in Jaz Design comes from this folder. What is added here is seen in every JazDesk, without a new version: at most an hour later, or the next time
Jaz Design is opened. (From the version after 1.6.0.)

## Add one, in three steps

1. In Jaz Design open the canvas, give it its real name, and choose **Export canvas file** in its menu. The file goes to your Downloads, with its picture in it.
2. In a copy of this repository, run one line: the file, the line under its name, and what it is for.

   ```powershell
   node templates/add.mjs "$HOME\Downloads\Forma.jazdesign" "Twenty sign-in pages" Website
   ```

   It checks every rule below. A template that breaks one is **not added**, and you are told what to change.
3. Commit and push.

   ```powershell
   git add templates; git commit -m "Add the Forma template"; git push
   ```

To replace one, export it again under the same name and run the same line: it keeps its place and its id.

| I want to | Command |
|---|---|
| put it first | the same line with `--first` at the end |
| put it before another one | `--before Aldera` (or `--after Aldera`) |
| take one out | `node templates/add.mjs --remove Forma` |
| add a second one with a name that is there already | the same line with `--new` at the end |
| check all of them | `node templates/add.mjs --check` |
| change the order, a name or a line | edit `templates.json`, then `--check` |

## The rules

**Checked by the command.** Nothing that breaks one of these gets in.

| | |
|---|---|
| Name | The invented company or thing it shows, such as "Aldera". At most 24 letters. No "Canvas 5", "copy", "test", "QA", "plain", "new" |
| Line under it | What it is, in at most 32 letters, no point at the end: "Real estate website" |
| What it is for | `Website`, `App`, `Dashboard`, `Poster` or `Board` |
| Photos | Only from Unsplash, Pexels, Pixabay or Openverse, free for any use, with where they are from written in the file (JazDesk does that when AI searches for them). No photos of your own, from Google or from another website |
| Companies | Invented. No real brand, logo or copy of a real website. A real name that is only mentioned ("Pay with PayPal") needs `--allow "PayPal"` |
| People | Nothing of a real person. Email addresses end with `.example` or `@example.com` |
| Links | None to real websites |
| Files | No videos, documents or other files in it |
| Size | The file at most 6 MB, one photo at most 1.5 MB. Its picture is 800 by 500 (WebP, at most 120 KB) |
| Pages | All finished, each with a name of its own, in the frame of their website or app with its design system |

**Checked by you**, before you run the command. Open it in **Preview** and say yes to all of it:

- [ ] It looks better than half of the templates that are here. If not, it does not go in.
- [ ] It is right on a computer, a tablet and a phone: nothing is cut off, nothing runs over the side.
- [ ] Every button, link, menu and form does something. Nothing says "Lorem ipsum", "undefined" or "NaN".
- [ ] Words can be read everywhere, also over photos, and in dark and light parts.
- [ ] Phone numbers and street addresses are invented.
- [ ] No photo shows a brand large enough to read, or a person in a way they might mind.
- [ ] It is not a second one of something that is here already.
- [ ] The best ones stand first: put it where it belongs, not at the end by habit.

## What is in this folder

- `templates.json`: the list, in the order people see it.
- Each template has an id of 16 letters and numbers, such as `9cf8a90fed3b8c1e`. The command makes it once and it never changes, also when the name does. Never write or change one by hand.
- `files/`: the canvas file of each, called after its id, as Jaz Design exports it. Anyone may download one and open it with **Import a canvas file**.
- `pictures/`: the picture on its card.
- `add.mjs`: the command. It needs only [Node.js](https://nodejs.org) 20 or newer.

A list for templates from another place has this same form. JazDesk reads only the places that are built into it.
