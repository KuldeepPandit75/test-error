// [ERR-TYP-07] Fixed: the argument now satisfies the `{ id: number }` constraint.
function extractId<T extends { id: number }>(entity: T): number {
  return entity.id;
}

export const invalidEntityId = extractId({ id: 42, name: "NoIdObject" });
