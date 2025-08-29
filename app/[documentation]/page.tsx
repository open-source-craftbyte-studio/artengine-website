import Title from "@/components/Title";

export async function generateStaticParams() {
  return [
    { documentation: 'about' },
  ];
}

export default function Home() {
  return <>
    <Title text="Documentation" variant="h1"/>
    <div className="p-2 pt-6 text-xs">Test</div>
  </>;
}
