export default function Contents({ children }: Readonly<{ children: React.ReactNode }>) {
  return <main className="flex w-full flex-1 flex-col">{children}</main>;
}
