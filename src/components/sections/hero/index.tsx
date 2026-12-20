import dynamic from "next/dynamic";

const variants = {
  default: dynamic(() => import("./HeroDefault"), { loading: () => null }),
};

export default function Hero({ variant }: { variant: string }) {
  const Component = variants[variant as keyof typeof variants] ?? variants.default;
  return <Component />;
}
