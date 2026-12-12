import { ScrollViewStyleReset, useServerDocumentContext } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

const brandFonts = `
@font-face{font-family:Montserrat;src:url(/fonts/montserrat.woff) format('woff');font-weight:100 900;font-display:swap;}
@font-face{font-family:"Fonolingua Sans";src:url(/fonts/fonolingua-sans.woff) format('woff');font-weight:200 900;font-display:swap;}
`;

export default function Root({ children }: PropsWithChildren) {
  const { bodyAttributes, bodyNodes, htmlAttributes, headNodes } = useServerDocumentContext();

  return (
    <html {...htmlAttributes} lang="fr-CA">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Fonolingua</title>
        <link rel="icon" href="/fonolingua-favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <ScrollViewStyleReset />
        <style>{brandFonts}</style>
        {headNodes}
      </head>
      <body {...bodyAttributes}>{children}{bodyNodes}</body>
    </html>
  );
}
