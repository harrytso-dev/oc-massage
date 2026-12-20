import dynamic from "next/dynamic";

const variants = {
  default: dynamic(() => import("./AboutDefault"), { loading: () => null }),
};

export default function About({ variant }: { variant: string }) {
  const Component = variants[variant as keyof typeof variants] ?? variants.default;
  return <Component />;
}
