import { useState, type FormEvent } from "react";
import {
  Badge,
  Button,
  Field,
  Input,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  Spinner,
} from "@betterone/ui";
import { Icon } from "@betterone/ui/icons";
import {
  itemDetails,
  STOCK_STATUS_LABEL,
  stockStatus,
  type CatalogItem,
} from "../../../shared/catalog";
import { formatKs } from "../lib/format";

const STATUS_BADGE = {
  "in-stock": "success",
  "low-stock": "warning",
  "out-of-stock": "destructive",
} as const;

/** Fields a staff member can change here. Stock quantity changes go through stock movements. */
export type ItemEdit = Pick<CatalogItem, "name" | "price" | "cost" | "reorderLevel">;

type Errors = Partial<Record<keyof ItemEdit, string>>;

function validate(v: Record<keyof ItemEdit, string>): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Enter a name";
  for (const key of ["price", "cost", "reorderLevel"] as const) {
    if (v[key].trim() === "" || !/^\d+$/.test(v[key].trim()))
      e[key] = "Enter a whole number, 0 or more";
  }
  return e;
}

/** One small metric (Figma: Molecules/Stat Tile). */
function StatTile({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex min-w-0 flex-col gap-0.5 rounded-md border border-border p-3">
      <dt className="type-caption-regular text-muted-foreground">{label}</dt>
      <dd className="type-heading-h4 text-foreground tabular-nums">{value}</dd>
    </div>
  );
}

/** Label / value line (Figma: Molecules/Key Value Row). */
function KeyValue({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-1 type-body-small">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right text-foreground">{value}</dd>
    </div>
  );
}

function EditForm({
  item,
  onCancel,
  onSave,
}: {
  item: CatalogItem;
  onCancel: () => void;
  onSave: (edit: ItemEdit) => Promise<void>;
}) {
  const d = itemDetails(item);
  const [values, setValues] = useState({
    name: d.name,
    price: String(d.price),
    cost: String(d.cost),
    reorderLevel: String(d.reorderLevel),
  });
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);
  const set = (key: keyof typeof values) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = (Object.keys(values) as (keyof typeof values)[]).find((k) => found[k]);
    if (first) {
      e.currentTarget.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setSaving(true);
    try {
      await onSave({
        name: values.name.trim(),
        price: Number(values.price),
        cost: Number(values.cost),
        reorderLevel: Number(values.reorderLevel),
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form noValidate onSubmit={submit} className="flex flex-1 flex-col gap-4">
      <Field label="Name" error={errors.name} required>
        <Input name="name" value={values.name} onChange={set("name")} />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Selling price (Ks)" error={errors.price} required>
          <Input name="price" inputMode="numeric" value={values.price} onChange={set("price")} />
        </Field>
        <Field label="Valuation rate (Ks)" error={errors.cost} required>
          <Input name="cost" inputMode="numeric" value={values.cost} onChange={set("cost")} />
        </Field>
      </div>
      <Field
        label="Reorder at"
        hint="At or below this quantity the item shows as low stock."
        error={errors.reorderLevel}
        required
      >
        <Input
          name="reorderLevel"
          inputMode="numeric"
          value={values.reorderLevel}
          onChange={set("reorderLevel")}
        />
      </Field>
      <SheetFooter>
        <Button type="button" variant="outline" onClick={onCancel} disabled={saving}>
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={saving}
          leadingIcon={
            saving ? <Spinner size="sm" aria-hidden="true" /> : <Icon name="floppy-disk" />
          }
        >
          {saving ? "Saving…" : "Save changes"}
        </Button>
      </SheetFooter>
    </form>
  );
}

function SheetBody({
  item,
  editing,
  setEditing,
  onSave,
}: {
  item: CatalogItem;
  editing: boolean;
  setEditing: (on: boolean) => void;
  onSave: ItemDetailSheetProps["onSave"];
}) {
  const d = itemDetails(item);
  const status = stockStatus(item);
  return (
    <>
      <SheetHeader className="flex-row items-center gap-4 pr-0">
        <div className="grid size-18 shrink-0 place-items-center overflow-hidden rounded-lg border border-border bg-secondary text-secondary-foreground">
          {d.image ? (
            <img src={d.image} alt="" className="size-full object-cover" />
          ) : (
            <Icon name="package" size="lg" />
          )}
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <SheetTitle className="truncate type-heading-h3 text-foreground">
            {editing ? `Edit ${d.name}` : d.name}
          </SheetTitle>
          <SheetDescription className="sr-only">Stock and valuation details</SheetDescription>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{d.sku}</Badge>
            <Badge variant={STATUS_BADGE[status]}>{STOCK_STATUS_LABEL[status]}</Badge>
          </div>
        </div>
      </SheetHeader>

      {editing ? (
        <EditForm
          item={item}
          onCancel={() => setEditing(false)}
          onSave={async (edit) => {
            await onSave(item, edit);
            setEditing(false);
          }}
        />
      ) : (
        <>
          <dl className="grid grid-cols-3 gap-2">
            <StatTile label="On hand" value={d.qty} />
            <StatTile label="Reserved" value={d.reserved} />
            <StatTile label="Reorder at" value={d.reorderLevel} />
          </dl>
          <section aria-labelledby="item-details-heading" className="flex flex-col gap-1">
            <h3 id="item-details-heading" className="type-label-semibold text-foreground">
              Details
            </h3>
            <dl>
              <KeyValue label="Group" value={d.group} />
              <KeyValue label="Warehouse" value={d.warehouse} />
              <KeyValue label="Unit" value={d.unit} />
              <KeyValue label="Valuation rate" value={formatKs(d.cost)} />
              <KeyValue label="Selling price" value={formatKs(d.price)} />
            </dl>
          </section>
          <SheetFooter>
            <SheetClose asChild>
              <Button variant="outline">Close</Button>
            </SheetClose>
            <Button leadingIcon={<Icon name="pencil-simple" />} onClick={() => setEditing(true)}>
              Edit item
            </Button>
          </SheetFooter>
        </>
      )}
    </>
  );
}

export interface ItemDetailSheetProps {
  /** The item to show; `null` closes the sheet. */
  item: CatalogItem | null;
  onOpenChange: (open: boolean) => void;
  /** Saves changes. Resolve when stored; reject to keep the form open. */
  onSave: (item: CatalogItem, edit: ItemEdit) => Promise<void>;
}

/**
 * One item's stock and valuation details in a right-hand Sheet (Figma: Organisms/Item Detail Sheet).
 * "Edit item" switches the sheet to a form for name, prices and reorder level.
 */
export function ItemDetailSheet({
  item,
  onOpenChange,
  onSave,
}: ItemDetailSheetProps) {
  const [editingSku, setEditingSku] = useState<string | null>(null);
  const editing = item !== null && editingSku === item.sku;

  return (
    <Sheet
      open={item !== null}
      onOpenChange={(open) =>
        open ? onOpenChange(true) : (setEditingSku(null), onOpenChange(false))
      }
    >
      {item ? (
        <SheetContent showClose={false} className="gap-5 overflow-y-auto">
          <SheetBody
            item={item}
            editing={editing}
            setEditing={(on) => setEditingSku(on ? item.sku : null)}
            onSave={onSave}
          />
        </SheetContent>
      ) : null}
    </Sheet>
  );
}
