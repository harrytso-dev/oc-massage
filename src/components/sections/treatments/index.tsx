import dynamic from "next/dynamic";

const variants = {
  default: dynamic(() => import("./TreatmentsDefault"), { loading: () => null }),
};

export default function Treatments({ variant }: { variant: string }) {
  const Component = variants[variant as keyof typeof variants] ?? variants.default;
  return <Component />;
}
