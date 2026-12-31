import { getBatches } from "@/api/batches";
import { BatchSwitcher } from "./BatchSwitcher";

export async function BatchSwitcherLoader({ currentId }: { currentId: string }) {
  const { data } = await getBatches({ limit: 100 });
  return <BatchSwitcher currentId={currentId} options={data.map((b, i) => ({ id: b._id, label: `#${i + 1} ${b.title}` }))} />;
}
