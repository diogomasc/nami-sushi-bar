import { readdirSync } from 'node:fs';
import { URL } from 'node:url';
import { dishes } from '../src/menu/menu-data.ts';

test('os pratos têm identificadores únicos e uma foto existente', () => {
  const photos = new Set(
    readdirSync(new URL('../public/food/', import.meta.url), { withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name),
  );
  const ids = dishes.map((dish) => dish.id);

  expect(ids.length).toBeGreaterThan(0);
  expect(new Set(ids).size).toBe(ids.length);
  expect(ids.filter((id) => !photos.has(`${id}.jpg`))).toEqual([]);
});
