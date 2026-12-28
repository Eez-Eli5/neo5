export function SiteFont({ weights }: { weights: string }) {
  return (
    <link
      rel="stylesheet"
      href={`https://fonts.googleapis.com/css2?family=Poppins:wght@${weights}&display=swap`}
      precedence="neo5-font"
    />
  );
}
