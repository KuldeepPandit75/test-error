// [ERR-TYP-04] Type Error (Medium): Type '{ name: string }' does not satisfy constraint '{ id: number }'
function extractId<T extends { id: number }>(entity: T): number {
  return entity.id;
}

export const invalidEntityId = extractId({ name: "NoIdObject" });
