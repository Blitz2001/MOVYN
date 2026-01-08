
export function JsonLd() {
    const schema = {
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        "name": "MOVYN - Apex Rehab & Wellness Centre",
        "description": "AI-Assisted Digital Physiotherapy Platform in Sri Lanka.",
        "url": "https://movyn.lk",
        "telephone": "+94705589138",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Apex Rehab & Wellness Centre",
            "addressLocality": "Madiwela",
            "addressRegion": "Kotte",
            "addressCountry": "LK"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": "6.8781", // Approximate Madiwela coords, should be verified
            "longitude": "79.9192"
        },
        "openingHoursSpecification": [
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday"
                ],
                "opens": "08:00",
                "closes": "20:00"
            }
        ],
        "founder": {
            "@type": "Person",
            "name": "Kalani Athapaththu",
            "jobTitle": "SLMC Registered Physiotherapist"
        },
        "medicalSpecialty": [
            "Physiotherapy",
            "Sports Medicine",
            "Rehabilitation",
            "Geriatric Physical Therapy"
        ]
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}
