import { LabSwitcher } from "./LabSwitcher";

export const metadata = {
  title: "Design Lab",
};

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <LabSwitcher />
    </>
  );
}
