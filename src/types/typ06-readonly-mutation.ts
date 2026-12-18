// [ERR-TYP-06] Fixed: cannot assign to a readonly property.
// Instead of mutating the immutable record, return a new object with the updated field.
interface ImmutableRecord {
  readonly id: string;
  label: string;
}

export function mutateRecord(record: ImmutableRecord): ImmutableRecord {
  return {
    ...record,
    id: "new-id",
  };
}
