import dynamic from "next/dynamic";

const variants = {
  default: dynamic(() => import("./ContactDefault"), { loading: () => null }),
};

export default function Contact({ variant }: { variant: string }) {
  const Component = variants[variant as keyof typeof variants] ?? variants.default;
  return <Component />;
}
