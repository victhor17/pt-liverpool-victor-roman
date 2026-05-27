import FullScreenCard from "@/app/components/FullScreenCard";

import ClientP from "@/app/Client";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: number }>;
}) {
  const { id } = await params;

  return (
    <>
      <ClientP>
        <FullScreenCard id={id} />
      </ClientP>
    </>
  );
}
