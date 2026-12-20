// Render only on editorial pages. React hoists an async script into <head>.
export default function PublisherScript() {
  const account = process.env.NEXT_PUBLIC_ADSENSE_ACCOUNT_ID || "ca-pub-8675047967209162";
  return (
    <script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${account}`}
      crossOrigin="anonymous"
    />
  );
}
