import Title from "@/components/Title";
import content from "@/assets/content.json"
import ContentBlock from "@/components/ContentBlock";
import Image from "next/image";

export default function Home() {
  return <>
    <Title text={content.home.title} variant="h1" />
    <Image src="/logo.png" alt="ArtEngine" width={350} height={350} className="float-end ml-4" priority={true} />
    <ContentBlock>
      {content.home.description}
    </ContentBlock>
    <Title text={content.home.features.title} variant="h2" />
    <ContentBlock>
      {content.home.features.list.map((item, i) => <div key={i} className="pb-2">* {item}</div>)}
    </ContentBlock>
    <ContentBlock>
      {content.home.end}
    </ContentBlock>
  </>;
}
