const Title = ({ text, variant }: { text: string, variant: string }) => {
  const Tag = variant as any;

  return (<>
    <Tag className={`pl-2 pt-6 ${variant === 'h1' ? 'text-4xl pb-4' : 'text-3xl pb-2'}`}>
      {text}
    </Tag>
    <hr className={`border-1 border-[var(--light-accent)] dark:border-[var(--dark-accent)] ${variant != 'h1' && 'opacity-50 max-w-[90%]'}`} />
  </>);
}

export default Title;
