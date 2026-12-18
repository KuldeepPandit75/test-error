// [ERR-TYP-07] Type Error: Type '{ name: string }' does not satisfy the constraint '{ id: number }'
function extractId<T extends { id: number }>(entity: T): number {
  return entity.id;
}

export const invalidEntityId = extractId({ name: "NoIdObject" });
