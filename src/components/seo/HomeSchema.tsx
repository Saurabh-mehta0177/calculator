
const siteUrl = "https://smartmoneytools.xyz";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "SmartMoneyTools",
      url: siteUrl,
      description:
        "SmartMoneyTools provides free online financial calculators and money management tools."
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "SmartMoneyTools",
      publisher: {
        "@id": `${siteUrl}/#organization`
      },
      inLanguage: "en-IN"
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: `${siteUrl}/`,
      name: "Free Financial Calculators & Money Tools | SmartMoneyTools",
      description:
        "Calculate EMI, FD, RD, SIP, loans and investments with free online financial calculators.",
      isPartOf: {
        "@id": `${siteUrl}/#website`
      },
      about: {
        "@id": `${siteUrl}/#organization`
      },
      inLanguage: "en-IN"
    }
  ]
};

export default function HomeSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c")
      }}
    />
  );
}
