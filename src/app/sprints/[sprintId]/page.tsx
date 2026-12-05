import { notFound, redirect } from "next/navigation";
import { getSprint, sprints } from "@/content/registry";
import { SprintBoard } from "@/components/SprintBoard";

export function generateStaticParams() {
  return sprints.map((s) => ({ sprintId: s.id }));
}

export default async function SprintPage({ params }: { params: Promise<{ sprintId: string }> }) {
  const { sprintId } = await params;
  const sprint = getSprint(sprintId);
  if (!sprint) notFound();
  // A review sprint has no tickets, so there is no board: go to its lesson list.
  if (!sprint.tickets.length) redirect(`/sprints/${sprintId}/knowledge`);
  return <SprintBoard sprintId={sprintId} />;
}
