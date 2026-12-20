import dynamic from "next/dynamic";

const variants = {
  default: dynamic(() => import("./ReviewsDefault"), { loading: () => null }),
};

export default function Reviews({ variant }: { variant: string }) {
  const Component = variants[variant as keyof typeof variants] ?? variants.default;
  return <Component />;
}
