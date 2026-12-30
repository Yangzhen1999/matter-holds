# Matter holds

[Explore the studio](https://yangzhen1999.github.io/matter-holds/)

Matter holds is an interactive design studio for climbing volumes. Browse the collection, compare dimensions, and try different shapes, colors and finishes in 3D.

## Using the studio

- **Collection** opens a volume family. **Catalog** lets you search for a specific model.
- **Explore** opens the editor. Drag to rotate a volume and adjust its dimensions in centimeters.
- **Order** opens your selection on this device. The site stores selections in the browser and does not send orders or take payments.

The preview is intended for design exploration. Confirm manufacturing dimensions, materials and mounting details separately.

## Local preview

The site uses HTML, CSS, JavaScript and WebGL. No build step or package installation is needed. From the repository directory, run

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/). Check both the home screen and editor in a WebGL-capable browser.

## Publishing

GitHub Pages serves the root of the `main` branch. Keep `index.html`, `app.js`, `style.css` and `matter-lettering.jpg` together so that relative paths work under the project URL.
