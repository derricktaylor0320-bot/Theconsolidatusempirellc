# Founders Three Collection

Emblems for the founders logo and anything tied to the number three. New
uploads live in this folder and register as logo IDs `600`–`610` in
`client/src/lib/logoCatalog.ts`.

Legacy founders / trident-three crests keep their original IDs (`142`–`145`,
`216`, `222`) and now use the same **Founders Three Collection** section so
every founders and number-three mark sits together in the logo picker and on
the Canvas gallery.

When adding another design:

1. Put its image in this folder with a descriptive lowercase filename.
2. Add its metadata to `shared/foundersThree.ts`.
3. Import and map the image in `client/src/lib/logoCatalog.ts`.
4. Add its `alt` string to `shared/logoNames.ts`.
