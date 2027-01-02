# Brickey's apps

**Open it: <https://brickey8171.github.io/Launcher/>**

An app switcher for everything on [Brickey8171's GitHub Pages](https://brickey8171.github.io/). Open several apps at once and flip between them; each one stays exactly where you left it.

- **Bar at the bottom:** holds the apps that are running, in the order you opened them. Tap an icon to switch. On a computer it slides away while an app is open; move the mouse to the bottom edge to bring it back. On phones and tablets an open app fills the screen: swipe in from the left edge, or tap the small handle there, to bring the bar out.
- **Alt + ↑**, the browser's back button or "All apps" returns to the overview.
- **Windows or List:** the switch at the top changes between big app windows and a card list with favorites, recent apps and sorting. Your choice is remembered.
- **Folders:** tabs above the apps. Games, Tools and Media fill themselves by kind of app; in "Edit" they can be renamed, deleted or added to, and every app can be put in another one.
- **Profile:** the round picture shows play time, scores and trophies. The launcher counts the time an app is open and in view (`switcher-time`) and reads the scores from what the games save (`SCORES`, `TROPHIES`). A new game gets its play time by itself; its score needs a line in `SCORES`.
- **Backup:** Settings saves the data of all apps (localStorage and databases) in one file and loads it again, app by app. API keys are left out (`SECRET`). A new app is recognised if its entries start with its repo name; otherwise add a line to `OWNERS`, or it is listed under "Other".
- **Settings:** language, backup, version. The console look (`play.html`) is no longer offered there; whoever still uses it can switch back to the classic look.
- **Edit:** sort the home screen by dragging, and remove or add back apps. This is saved in each visitor's own browser.
- **Offline:** each app shows whether it works offline and whether this browser has saved it already. Opening an app once saves it. The switcher itself also opens offline after the first visit (`sw.js`).
- **Install it:** the Install button at the top adds the launcher as an app (Chrome, Edge and other Chromium browsers). On iPhone and iPad it shows the steps for Safari.
- **English and German:** follows the browser's language; the DE/EN button at the top switches it. German texts are in the `DE` list and each app's `de` line in `index.html`.
- **Direct links:** `https://brickey8171.github.io/Launcher/#Kiln` opens Kiln straight away.
- **New apps appear by themselves:** see below.

## Adding a new app

Make the repo public and switch on GitHub Pages. That's all: the launcher finds it within a few minutes, or straight away with the ↻ button in the list or by opening `https://brickey8171.github.io/Launcher/#RepoName`.

It reads the app's page and manifest and works out the rest:

| What | Where it comes from |
| --- | --- |
| Name | `apple-mobile-web-app-title`, or the page title up to the first dash or colon |
| Description | the repo's description on GitHub, or the page's `description`; German if the page has `lang="de"` |
| Icon | the largest icon in the manifest, or the page's own icon |
| Colours | the strongest colour in the icon, or `theme-color` |
| Category and symbols | the manifest's `categories`, the repo's topics and words in the description |
| Works offline | whether it has a service worker |
| Opens in its own tab | whether it uses a Spotify, Google, Discord or Microsoft login |

To change any of it, add a `launcher` part to the app's own manifest. Every line is optional:

```json
"launcher": {
  "name": "My app",
  "color": "#5fd3bc",
  "tile": "#15706b",
  "kind": "Game",
  "float": "star gem cloud",
  "about": "What it does, in one sentence.",
  "de": "Das Gleiche auf Deutsch.",
  "tab": false,
  "hide": false
}
```

`color` is the background, `tile` the window, `hide` keeps the app out of the launcher. Symbols for `float`: heart play bubble cat gem flame cloud star swap file image note person pencil mail fork carrot pot tag letter disc hedgehog cassette clock bolt leaf pin lock house book chart pad flower tulip bee coin lantern spark mushroom flag candle skull key potion lamp sword door shield block brick.

## Drifting symbols

Each app's `float` line names the symbols that drift about behind its window. The drawings are in `SYMBOLS` in `index.html`; `sky()` sets how many there are, their size and speed, `fields()` gives each one an area of its own so they never overlap, and `drift()` a random path in it that stays clear of texts and icons.

## Apps with a login

Some logins, like Spotify's, refuse to run inside another page. Give such an app `tab:true` in the `APPS` list and the launcher opens it in its own tab.

## Version

Settings show the version and whether a newer one is online. Raise `VERSION` in `index.html` with every change that goes online, otherwise nobody is told about it.

## Publish

In Settings, Pages, choose "Deploy from a branch", `main`, `/ (root)`. Every push to `main` updates the site.

## Change an app's name, category, colour or preview

Edit the `APPS` list near the top of the script in `index.html`. The big icons are `icons/big-<repo>.webp`. The pictures shown while an app opens are `previews/<repo>-wide.webp` (1920×1200) and `previews/<repo>-tall.webp` (portrait). Put a repo name in `HIDE` to leave it out.
