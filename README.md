# Jorr

A demo store for home gym equipment. *Jorr* is the Bangla word for force, and every product is named after an everyday Bangla word: a foam roller is a *beron* (rolling pin), a tractor tyre is a *chaka* (wheel).

**Live:** https://shrohan2003.github.io/jorr/ (also at https://jorr-gym.netlify.app)

![Home page](docs/home.jpg)

| Room planner | Bag by weight | Phone |
| --- | --- | --- |
| ![Planner](docs/build.jpg) | ![Bag](docs/bag.jpg) | ![Phone](docs/phone.jpg) |

Jorr is a concept project, not a real shop. Checkout works from start to finish, but confirming shows a message instead of placing an order. Nothing typed into the form is sent or stored.

## What it does

- **Room planner.** Set the size of a room in feet, pick equipment and see it drawn to scale with a running total. The plan lives in the address bar, so it can be shared as a link.
- **Filter by muscle** on a body map, by training goal, price, or whether one person can carry it.
- **A bag with weight.** The bar in the header loads plates as the bag fills, and delivery is charged by the kilogram.
- **Bundle prices.** Four different things take 5% off, six take 10%.
- 28 products with options, stock states, search with instant results, and a saved list.
- **Night mode** is the default, with a day mode one click away in the header. The choice is saved and applied before the page is drawn.

## Main decisions

**The planner uses a simple packing rule.** Areas go in largest first, each into the free corner closest to the back wall, turned sideways if needed. It is not the best possible packing, but it is fast, always gives the same answer and is easy to explain. The door's swing is treated as an obstacle. Tests check that nothing overlaps or leaves the room.

**Plans and filters are kept in the URL, not in component state.** Reload, back button and sharing work without extra code. A small hook, `useUrlState`, keeps the page responsive while the router catches up. Values from the URL are checked, so an edited link cannot break the page.

**The body map is not the only way to pick a muscle.** Each muscle also has a normal button, so keyboards and screen readers get the same feature.

**Prices are calculated in one place.** `totals()` in `src/lib/bag.ts` is used by the planner, the bag and the checkout, so they can never disagree.

**Every page is real HTML.** A short script renders all routes after the build. Pages show content before JavaScript runs, and unknown URLs return a true 404.

## Structure

```
src/data        products
src/lib         bag, delivery, filters, planner, saved state
src/components  shared parts, including the body map and room plan
src/pages       one file per page
src/test        bag, planner, filter and checkout tests
scripts         prerendering
```

## Run it

Needs Node 22 or newer.

```bash
npm install
npm run dev        # development
npm test           # tests
npm run build      # production build in dist/
npm run preview    # view the build
```

## Credits

Every photo is listed with its source in [PHOTOS.md](PHOTOS.md). Typefaces: [Big Shoulders](https://github.com/xotypeco/big_shoulders) and [Instrument Sans](https://github.com/Instrument/instrument-sans), both under the SIL Open Font License. The taka sign comes from [Anek](https://github.com/EkType/Anek), same licence.

Designed and built by [Shanjidul Hasan Rohan](https://shanjidul-rohan.netlify.app/). Code under the MIT licence.
