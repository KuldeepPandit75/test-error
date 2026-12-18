// [ERR-TYP-06] Type Error: Cannot assign to 'id' because it is a read-only property
interface ImmutableRecord {
  readonly id: string;
  label: string;
}

export function mutateRecord(record: ImmutableRecord): void {
  record.id = "new-id";
}
