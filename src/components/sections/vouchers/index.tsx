import dynamic from "next/dynamic";

const variants = {
  default: dynamic(() => import("./VouchersDefault"), { loading: () => null }),
};

export default function Vouchers({ variant }: { variant: string }) {
  const Component = variants[variant as keyof typeof variants] ?? variants.default;
  return <Component />;
}
