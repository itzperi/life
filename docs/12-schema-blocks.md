# JSON-LD schema blocks

Extracted from the built pages (content of 2026-12-30). Every page carries the EmploymentAgency node and a WebPage node with a speakable selector; page types add BreadcrumbList, Service, FAQPage, HowTo, ItemList, Article, Person, AboutPage or ContactPage. FAQPage includes only questions whose answers contain no unconfirmed facts. No Review or AggregateRating markup is used.

Validate after launch with https://validator.schema.org and https://search.google.com/test/rich-results.

## /

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EmploymentAgency",
      "@id": "https://www.lifelinecrew.in/#org",
      "name": "Lifeline Crew",
      "alternateName": [
        "Lifeline Placements",
        "Life Line Placements"
      ],
      "url": "https://www.lifelinecrew.in/",
      "telephone": "+919962299076",
      "email": "lifelineplacements@gmail.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.lifelinecrew.in/assets/logo-512.png",
        "width": 512,
        "height": 512
      },
      "image": "https://www.lifelinecrew.in/assets/og-default.png",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Chennai",
        "addressRegion": "Tamil Nadu",
        "addressCountry": "IN",
        "streetAddress": "4th Floor, Nelson Towers, A Wing, No. 51/117, Nelson Manickam Road, Aminjikarai",
        "postalCode": "600029"
      },
      "hasMap": "https://www.google.com/maps/search/?api=1&query=Life%20Line%20Placements%2C%20Nelson%20Towers%2C%20Nelson%20Manickam%20Road%2C%20Aminjikarai%2C%20Chennai%20600029",
      "areaServed": [
        {
          "@type": "State",
          "name": "Tamil Nadu",
          "containedInPlace": {
            "@type": "Country",
            "name": "India"
          }
        },
        {
          "@type": "City",
          "name": "Chennai"
        },
        {
          "@type": "City",
          "name": "Kanchipuram"
        },
        {
          "@type": "City",
          "name": "Chengalpattu"
        },
        {
          "@type": "City",
          "name": "Tiruvallur"
        },
        {
          "@type": "City",
          "name": "Coimbatore"
        },
        {
          "@type": "City",
          "name": "Tiruppur"
        },
        {
          "@type": "City",
          "name": "Erode"
        },
        {
          "@type": "City",
          "name": "Salem"
        },
        {
          "@type": "City",
          "name": "Namakkal"
        },
        {
          "@type": "City",
          "name": "Karur"
        },
        {
          "@type": "City",
          "name": "Madurai"
        },
        {
          "@type": "City",
          "name": "Dindigul"
        },
        {
          "@type": "City",
          "name": "Tiruchirappalli"
        },
        {
          "@type": "City",
          "name": "Thanjavur"
        },
        {
          "@type": "City",
          "name": "Tirunelveli"
        },
        {
          "@type": "City",
          "name": "Nagercoil"
        },
        {
          "@type": "City",
          "name": "Thoothukudi"
        },
        {
          "@type": "City",
          "name": "Vellore"
        },
        {
          "@type": "City",
          "name": "Hosur"
        },
        {
          "@type": "City",
          "name": "Krishnagiri"
        },
        {
          "@type": "City",
          "name": "Cuddalore"
        },
        {
          "@type": "City",
          "name": "Viluppuram"
        },
        {
          "@type": "City",
          "name": "Kallakurichi"
        },
        {
          "@type": "City",
          "name": "Tiruvannamalai"
        },
        {
          "@type": "City",
          "name": "Ranipet"
        },
        {
          "@type": "City",
          "name": "Tirupathur"
        },
        {
          "@type": "City",
          "name": "Dharmapuri"
        },
        {
          "@type": "City",
          "name": "Nilgiris"
        },
        {
          "@type": "City",
          "name": "Perambalur"
        },
        {
          "@type": "City",
          "name": "Ariyalur"
        },
        {
          "@type": "City",
          "name": "Mayiladuthurai"
        },
        {
          "@type": "City",
          "name": "Nagapattinam"
        },
        {
          "@type": "City",
          "name": "Tiruvarur"
        },
        {
          "@type": "City",
          "name": "Pudukkottai"
        },
        {
          "@type": "City",
          "name": "Sivaganga"
        },
        {
          "@type": "City",
          "name": "Ramanathapuram"
        },
        {
          "@type": "City",
          "name": "Virudhunagar"
        },
        {
          "@type": "City",
          "name": "Theni"
        },
        {
          "@type": "City",
          "name": "Tenkasi"
        }
      ],
      "description": "Lifeline Crew is a Chennai-based manpower supply agency. It supplies contract and bulk manpower to employers across Tamil Nadu: accounts, admin, HR, reception and telecalling staff, housekeeping staff, house maids, hostel wardens, pickers, packers, helpers, staff nurses and elder care staff.",
      "founder": {
        "@id": "https://www.lifelinecrew.in/about/#founder"
      },
      "knowsAbout": [
        "Contract staffing",
        "Bulk hiring",
        "Housekeeping staff",
        "House maids",
        "Hostel wardens",
        "Pickers and packers",
        "Helpers",
        "Accounts staff",
        "Admin staff",
        "HR staff",
        "Receptionists",
        "Telecallers",
        "Staff nurses",
        "Elder care staff"
      ],
      "knowsLanguage": [
        "en",
        "ta"
      ],
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": "+919962299076",
          "contactType": "sales",
          "areaServed": "IN",
          "availableLanguage": [
            "English",
            "Tamil"
          ]
        },
        {
          "@type": "ContactPoint",
          "telephone": "+919962299076",
          "contactType": "customer service",
          "url": "https://wa.me/919962299076",
          "areaServed": "IN",
          "availableLanguage": [
            "English",
            "Tamil"
          ]
        }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Staffing services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Contract staffing",
              "url": "https://www.lifelinecrew.in/services/contract-staffing/"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Bulk hiring",
              "url": "https://www.lifelinecrew.in/services/bulk-hiring/"
            }
          }
        ]
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://www.lifelinecrew.in/#website",
      "url": "https://www.lifelinecrew.in/",
      "name": "Lifeline Crew",
      "alternateName": [
        "Lifeline Placements",
        "Life Line Placements"
      ],
      "inLanguage": "en-IN",
      "publisher": {
        "@id": "https://www.lifelinecrew.in/#org"
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://www.lifelinecrew.in/#webpage",
      "url": "https://www.lifelinecrew.in/",
      "name": "Manpower Supply Agency in Tamil Nadu | Lifeline Crew",
      "description": "Contract and bulk manpower in Tamil Nadu: accounts, admin, HR, reception, telecallers, housekeeping, maids, wardens, pickers, packers, helpers. WhatsApp us.",
      "inLanguage": "en-IN",
      "isPartOf": {
        "@id": "https://www.lifelinecrew.in/#website"
      },
      "about": {
        "@id": "https://www.lifelinecrew.in/#org"
      },
      "dateModified": "2026-12-30",
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://www.lifelinecrew.in/assets/og-default.png"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          "h1",
          ".summary"
        ]
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How much does a manpower agency charge in Chennai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For contract staff, agencies add a monthly service charge to wages, PF and ESI, plus 18% GST. Published market charges run from about 5% to 15% or more on top of wages. Rates depend on role, headcount and duration. Lifeline Crew's fee is quoted in writing for each requirement before you commit. WhatsApp your role for a written quote."
          }
        },
        {
          "@type": "Question",
          "name": "How fast can Lifeline Crew supply staff?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Speed depends on the role, the location and the wage offered. Helpers, packers and housekeeping staff near Chennai usually join faster than accounts, HR or telecalling staff, who often serve a notice period. Our turnaround: 48 hours for helpers and 7 days for skilled roles. Send the role, headcount, location and joining date on WhatsApp and we will give you a date in writing."
          }
        },
        {
          "@type": "Question",
          "name": "Do you do bulk hiring?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Lifeline Crew handles bulk hiring of helpers, packers, pickers, housekeeping staff, telecallers and office staff across Tamil Nadu, from our Chennai office. Tell us the roles, headcount per shift, wage and joining date. Our bulk hiring checklist explains what to prepare before the drive starts."
          }
        },
        {
          "@type": "Question",
          "name": "What is the replacement guarantee?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "If a person leaves or does not suit the work, the agency sends someone else. On contract orders this cover normally runs for the life of the contract, so ask how fast a replacement arrives and how empty shifts are deducted. Lifeline Crew's replacement terms are set out in writing with every quote."
          }
        },
        {
          "@type": "Question",
          "name": "Which roles does Lifeline Crew supply?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Office roles: accounts, admin, HR, reception and telecalling staff. Support roles: housekeeping staff, house maids, hostel wardens, pickers, packers and helpers. Care roles: staff nurses and elder care staff. We supply them on contract or in bulk, for orders of five or more people. We do not recruit for technical or skilled trade posts."
          }
        },
        {
          "@type": "Question",
          "name": "What documents do I need to hire through an agency?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For contract staffing you sign a service agreement and share your work-order details. If the contractor has 50 or more contract workers, it needs a licence under the OSH Code, and you may have principal-employer duties. Workers bring identity, address and bank documents. We send a checklist with every quote."
          }
        },
        {
          "@type": "Question",
          "name": "Which agency supplies housekeeping, security, BPO and factory staff in Chennai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Lifeline Crew supplies housekeeping staff, telecallers for BPOs, office staff, and helpers and packers for factories in Chennai and across Tamil Nadu. Security guards are different: only agencies holding a PSARA licence may supply them, so ask any agency for that licence. WhatsApp +91 99622 99076 with your requirement."
          }
        }
      ]
    },
    {
      "@type": "HowTo",
      "@id": "https://www.lifelinecrew.in/#howto",
      "name": "How to hire staff through Lifeline Crew",
      "totalTime": "P7D",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Send the requirement",
          "text": "WhatsApp or call +91 99622 99076 with the role, how many people, the location and the date you need them."
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Get a written quote",
          "text": "We confirm wages, shifts, the contract length and our charges in writing. Turnaround: 48 hours for helpers and 7 days for skilled roles."
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Interview shortlisted people",
          "text": "We screen candidates against your checklist and send profiles. You interview and select."
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Joining and follow-up",
          "text": "We coordinate documents and joining day. Replacement terms if someone leaves: set out in writing with every quote."
        }
      ]
    }
  ]
}
```

## /roles/housekeeping-staff/

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EmploymentAgency",
      "@id": "https://www.lifelinecrew.in/#org",
      "name": "Lifeline Crew",
      "alternateName": [
        "Lifeline Placements",
        "Life Line Placements"
      ],
      "url": "https://www.lifelinecrew.in/",
      "telephone": "+919962299076",
      "email": "lifelineplacements@gmail.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.lifelinecrew.in/assets/logo-512.png",
        "width": 512,
        "height": 512
      },
      "image": "https://www.lifelinecrew.in/assets/og-default.png",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Chennai",
        "addressRegion": "Tamil Nadu",
        "addressCountry": "IN",
        "streetAddress": "4th Floor, Nelson Towers, A Wing, No. 51/117, Nelson Manickam Road, Aminjikarai",
        "postalCode": "600029"
      },
      "hasMap": "https://www.google.com/maps/search/?api=1&query=Life%20Line%20Placements%2C%20Nelson%20Towers%2C%20Nelson%20Manickam%20Road%2C%20Aminjikarai%2C%20Chennai%20600029",
      "areaServed": {
        "@type": "State",
        "name": "Tamil Nadu",
        "containedInPlace": {
          "@type": "Country",
          "name": "India"
        }
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://www.lifelinecrew.in/roles/housekeeping-staff/#webpage",
      "url": "https://www.lifelinecrew.in/roles/housekeeping-staff/",
      "name": "Housekeeping Staff Suppliers in Tamil Nadu | Lifeline Crew",
      "description": "Contract housekeeping staff for offices, factories, hospitals, hotels and apartments across Tamil Nadu. Order 5 or more people. WhatsApp +91 99622 99076 now.",
      "inLanguage": "en-IN",
      "isPartOf": {
        "@id": "https://www.lifelinecrew.in/#website"
      },
      "about": {
        "@id": "https://www.lifelinecrew.in/#org"
      },
      "dateModified": "2026-12-30",
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://www.lifelinecrew.in/assets/og-default.png"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          "h1",
          ".summary"
        ]
      },
      "breadcrumb": {
        "@id": "https://www.lifelinecrew.in/roles/housekeeping-staff/#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.lifelinecrew.in/roles/housekeeping-staff/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.lifelinecrew.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Roles",
          "item": "https://www.lifelinecrew.in/roles/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Housekeeping staff",
          "item": "https://www.lifelinecrew.in/roles/housekeeping-staff/"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://www.lifelinecrew.in/roles/housekeeping-staff/#service",
      "name": "Housekeeping Staff Supply for Companies in Tamil Nadu",
      "serviceType": "Manpower supply",
      "description": "Lifeline Crew supplies housekeeping staff to offices, factories, hospitals, hotels and apartment complexes across Tamil Nadu. You can order cleaners, pantry staff, washroom attendants and crew leads, on contract or as one bulk order. Helpers can join in 48 hours once the requirement is agreed in writing. Send the site type, area and shift timings for a quote.",
      "provider": {
        "@id": "https://www.lifelinecrew.in/#org"
      },
      "areaServed": {
        "@type": "State",
        "name": "Tamil Nadu"
      },
      "audience": {
        "@type": "BusinessAudience",
        "name": "Employers ordering five or more staff"
      },
      "url": "https://www.lifelinecrew.in/roles/housekeeping-staff/"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the smallest housekeeping order you take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We work with organisations that need five or more people at one time, for example an office floor, a factory canteen block or an apartment complex. For fewer people, tell us anyway: if you have several sites nearby, the combined headcount may be enough to plan a crew and relief cover."
          }
        },
        {
          "@type": "Question",
          "name": "Does the price include cleaning materials?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Only if you ask for it. A manpower quote covers wages, statutory dues, the service charge and GST. Chemicals, consumables, machines and uniforms should appear as separate lines, so you can see whether a cheap total has simply left them out. Our own charge is quoted in writing for each requirement before you commit."
          }
        },
        {
          "@type": "Question",
          "name": "What happens when a cleaner is absent?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "On contract orders, agree a relief plan before the start date: how many trained relief people are named, by what time a replacement reaches the site, and how unfilled shifts are deducted from the invoice. Replacement terms for people who leave are set out in writing with every quote."
          }
        },
        {
          "@type": "Question",
          "name": "Can housekeeping staff also do security duty?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Guarding a premises is a licensed activity. Only an agency holding a PSARA licence may supply guards, so a housekeeping crew should not be asked to control gates or check bags. Keep the two contracts separate, even if the same facility manager runs both."
          }
        }
      ]
    }
  ]
}
```

## /services/contract-staffing/

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EmploymentAgency",
      "@id": "https://www.lifelinecrew.in/#org",
      "name": "Lifeline Crew",
      "alternateName": [
        "Lifeline Placements",
        "Life Line Placements"
      ],
      "url": "https://www.lifelinecrew.in/",
      "telephone": "+919962299076",
      "email": "lifelineplacements@gmail.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.lifelinecrew.in/assets/logo-512.png",
        "width": 512,
        "height": 512
      },
      "image": "https://www.lifelinecrew.in/assets/og-default.png",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Chennai",
        "addressRegion": "Tamil Nadu",
        "addressCountry": "IN",
        "streetAddress": "4th Floor, Nelson Towers, A Wing, No. 51/117, Nelson Manickam Road, Aminjikarai",
        "postalCode": "600029"
      },
      "hasMap": "https://www.google.com/maps/search/?api=1&query=Life%20Line%20Placements%2C%20Nelson%20Towers%2C%20Nelson%20Manickam%20Road%2C%20Aminjikarai%2C%20Chennai%20600029",
      "areaServed": {
        "@type": "State",
        "name": "Tamil Nadu",
        "containedInPlace": {
          "@type": "Country",
          "name": "India"
        }
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://www.lifelinecrew.in/services/contract-staffing/#webpage",
      "url": "https://www.lifelinecrew.in/services/contract-staffing/",
      "name": "Contract Staffing Services in Tamil Nadu | Lifeline",
      "description": "Contract office staff, housekeeping, pickers, packers and helpers on our payroll across Tamil Nadu. We handle wages, PF, ESI and replacements. WhatsApp us.",
      "inLanguage": "en-IN",
      "isPartOf": {
        "@id": "https://www.lifelinecrew.in/#website"
      },
      "about": {
        "@id": "https://www.lifelinecrew.in/#org"
      },
      "dateModified": "2026-12-30",
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://www.lifelinecrew.in/assets/og-default.png"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          "h1",
          ".summary"
        ]
      },
      "breadcrumb": {
        "@id": "https://www.lifelinecrew.in/services/contract-staffing/#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.lifelinecrew.in/services/contract-staffing/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.lifelinecrew.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": "https://www.lifelinecrew.in/services/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Contract staffing",
          "item": "https://www.lifelinecrew.in/services/contract-staffing/"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://www.lifelinecrew.in/services/contract-staffing/#service",
      "name": "Contract staffing",
      "serviceType": "Contract staffing",
      "description": "Contract staffing means the workers you need stay on the Lifeline Crew payroll while they work at your site under your supervision. We pay wages, PF and ESI, keep attendance and wage records, and send you one monthly invoice. If someone leaves or stays absent, we send a replacement. It suits all our roles: accounts, admin, HR, reception, telecalling, housekeeping, house maids, hostel wardens, pickers, packers, helpers, staff nurses and elder care staff. First batches can be ready within 48 hours for helpers and 7 days for skilled roles.",
      "provider": {
        "@id": "https://www.lifelinecrew.in/#org"
      },
      "areaServed": {
        "@type": "State",
        "name": "Tamil Nadu"
      },
      "audience": {
        "@type": "BusinessAudience",
        "name": "Employers in Tamil Nadu"
      },
      "url": "https://www.lifelinecrew.in/services/contract-staffing/",
      "availableChannel": {
        "@type": "ServiceChannel",
        "serviceUrl": "https://wa.me/919962299076",
        "servicePhone": {
          "@type": "ContactPoint",
          "telephone": "+919962299076"
        }
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is contract staffing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Contract staffing is a manpower supply model where the agency employs the workers and deploys them at the client's site. The agency pays wages, PF and ESI and bills the client monthly, while the client directs the daily work. Lifeline Crew supplies contract staff to employers across Tamil Nadu."
          }
        },
        {
          "@type": "Question",
          "name": "Who pays PF and ESI for contract workers?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In contract staffing, Lifeline Crew pays the PF and ESI contributions for workers on its payroll and shows them on the monthly invoice. As principal employer you should still ask for the challans every month, because the law can hold you responsible if the contractor does not pay."
          }
        },
        {
          "@type": "Question",
          "name": "Can contract workers become permanent later?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Many employers use contract staffing as a trial and later move good workers onto their own payroll. Conversion terms are agreed in writing before the worker starts, so there are no surprises. Tell us at the start if you expect to convert people after a set period."
          }
        },
        {
          "@type": "Question",
          "name": "Does a manpower contractor need a licence?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Under the OSH Code, which took effect on 21 Nov 2025, a contractor deploying 50 or more contract workers needs a contract labour licence (as of Nov 2026). Ask any agency for its licence and its PF and ESI registration numbers before you sign, and check that monthly challans match the headcount."
          }
        }
      ]
    }
  ]
}
```

## /industries/manufacturing/

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EmploymentAgency",
      "@id": "https://www.lifelinecrew.in/#org",
      "name": "Lifeline Crew",
      "alternateName": [
        "Lifeline Placements",
        "Life Line Placements"
      ],
      "url": "https://www.lifelinecrew.in/",
      "telephone": "+919962299076",
      "email": "lifelineplacements@gmail.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.lifelinecrew.in/assets/logo-512.png",
        "width": 512,
        "height": 512
      },
      "image": "https://www.lifelinecrew.in/assets/og-default.png",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Chennai",
        "addressRegion": "Tamil Nadu",
        "addressCountry": "IN",
        "streetAddress": "4th Floor, Nelson Towers, A Wing, No. 51/117, Nelson Manickam Road, Aminjikarai",
        "postalCode": "600029"
      },
      "hasMap": "https://www.google.com/maps/search/?api=1&query=Life%20Line%20Placements%2C%20Nelson%20Towers%2C%20Nelson%20Manickam%20Road%2C%20Aminjikarai%2C%20Chennai%20600029",
      "areaServed": {
        "@type": "State",
        "name": "Tamil Nadu",
        "containedInPlace": {
          "@type": "Country",
          "name": "India"
        }
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://www.lifelinecrew.in/industries/manufacturing/#webpage",
      "url": "https://www.lifelinecrew.in/industries/manufacturing/",
      "name": "Factory Helpers and Packers Supply in TN | Lifeline Crew",
      "description": "Contract helpers, packers, housekeeping and time-office staff for factories in Ambattur, Gummidipoondi, Sriperumbudur, Hosur and Coimbatore. WhatsApp us today.",
      "inLanguage": "en-IN",
      "isPartOf": {
        "@id": "https://www.lifelinecrew.in/#website"
      },
      "about": {
        "@id": "https://www.lifelinecrew.in/#org"
      },
      "dateModified": "2026-12-30",
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://www.lifelinecrew.in/assets/og-default.png"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          "h1",
          ".summary"
        ]
      },
      "breadcrumb": {
        "@id": "https://www.lifelinecrew.in/industries/manufacturing/#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.lifelinecrew.in/industries/manufacturing/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.lifelinecrew.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Industries",
          "item": "https://www.lifelinecrew.in/industries/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Manufacturing",
          "item": "https://www.lifelinecrew.in/industries/manufacturing/"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://www.lifelinecrew.in/industries/manufacturing/#service",
      "name": "Factory Manpower Supply: Helpers, Packers and Housekeeping",
      "serviceType": "Manpower supply and recruitment",
      "description": "Lifeline Crew supplies contract and bulk manpower to factories in Tamil Nadu: production helpers, loading helpers, packers, housekeeping crews and hostel wardens, with time-office, HR, accounts and admin staff for the plant office. We work with engineering, automobile, electronics, garment, pharma, plastics and food units. Requests come from Ambattur, Sriperumbudur and Gummidipoondi near Chennai, from Hosur, and from Coimbatore, Tiruppur and Salem. Our turnaround is 48 hours for helpers and 7 days for skilled roles. WhatsApp or call +91 99622 99076 with your shift plan and headcount.",
      "provider": {
        "@id": "https://www.lifelinecrew.in/#org"
      },
      "areaServed": {
        "@type": "State",
        "name": "Tamil Nadu"
      },
      "audience": {
        "@type": "BusinessAudience",
        "name": "Manufacturing employers"
      },
      "url": "https://www.lifelinecrew.in/industries/manufacturing/",
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Manufacturing roles",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Production helpers supply"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Loading helpers supply"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Stores helpers supply"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Packing staff supply"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Carton and label packers supply"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Dispatch helpers supply"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Shop-floor housekeeping staff supply"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Canteen cleaners supply"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Hostel wardens supply"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Time-office assistants supply"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "HR executives supply"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Accounts assistants supply"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Admin assistants supply"
            }
          }
        ]
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can you supply helpers and packers on a contract basis?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Helpers, packers and housekeeping staff are the roles most factories take on contract. They work on our payroll, and we handle wages, PF, ESI and attendance records while your team directs the work. Our turnaround is 48 hours for helpers and 7 days for skilled roles. Share the shift timings, wage and number of heads, and we confirm availability before you commit."
          }
        },
        {
          "@type": "Question",
          "name": "Do we need a contract labour licence if we use your workers?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on numbers. Under the OSH Code, the 50-worker threshold applies to the contractor, so a contractor deploying 50 or more contract workers needs a licence (as of Nov 2026). State rules may add details. As principal employer, keep copies of the contractor's licence, wage records and PF and ESI challans."
          }
        },
        {
          "@type": "Question",
          "name": "How fast can you replace a helper who stops coming?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "People who vanish without notice are a real problem in factories, especially in the first month. Replacement terms for contract helpers and packers are set out in writing with every quote. Agree on one or two standby names for each shift in the order itself, so one absence does not stop the work. Tell us the same day a worker goes missing, not at month end."
          }
        },
        {
          "@type": "Question",
          "name": "Which factory roles do you not supply?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We supply helpers, packers, housekeeping staff, hostel wardens and plant office staff. We do not recruit people to run machines or do skilled trade work. If your order needs both, use a trade recruiter for the skilled posts and send us the support crew, with the same start date for everyone."
          }
        },
        {
          "@type": "Question",
          "name": "What wages should we offer factory helpers?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The floor is the Tamil Nadu minimum wage for your industry schedule, revised from 1 April 2026 (TN Labour Department, as of Nov 2026). Above that, the local market decides. Helpers in the Ambattur and Sriperumbudur belts usually expect more than helpers in Salem or Madurai. Free food, transport or accommodation often matter as much as the cash figure."
          }
        }
      ]
    }
  ]
}
```

## /cities/kanchipuram/

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EmploymentAgency",
      "@id": "https://www.lifelinecrew.in/#org",
      "name": "Lifeline Crew",
      "alternateName": [
        "Lifeline Placements",
        "Life Line Placements"
      ],
      "url": "https://www.lifelinecrew.in/",
      "telephone": "+919962299076",
      "email": "lifelineplacements@gmail.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.lifelinecrew.in/assets/logo-512.png",
        "width": 512,
        "height": 512
      },
      "image": "https://www.lifelinecrew.in/assets/og-default.png",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Chennai",
        "addressRegion": "Tamil Nadu",
        "addressCountry": "IN",
        "streetAddress": "4th Floor, Nelson Towers, A Wing, No. 51/117, Nelson Manickam Road, Aminjikarai",
        "postalCode": "600029"
      },
      "hasMap": "https://www.google.com/maps/search/?api=1&query=Life%20Line%20Placements%2C%20Nelson%20Towers%2C%20Nelson%20Manickam%20Road%2C%20Aminjikarai%2C%20Chennai%20600029",
      "areaServed": {
        "@type": "State",
        "name": "Tamil Nadu",
        "containedInPlace": {
          "@type": "Country",
          "name": "India"
        }
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://www.lifelinecrew.in/cities/kanchipuram/#webpage",
      "url": "https://www.lifelinecrew.in/cities/kanchipuram/",
      "name": "Manpower Supply in Sriperumbudur and Oragadam | Lifeline",
      "description": "Helpers, packers, pickers, housekeeping crews, hostel wardens and office staff for plants in Sriperumbudur, Irungattukottai and Oragadam, sent from Chennai.",
      "inLanguage": "en-IN",
      "isPartOf": {
        "@id": "https://www.lifelinecrew.in/#website"
      },
      "about": {
        "@id": "https://www.lifelinecrew.in/#org"
      },
      "dateModified": "2026-12-30",
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://www.lifelinecrew.in/assets/og-default.png"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          "h1",
          ".summary"
        ]
      },
      "breadcrumb": {
        "@id": "https://www.lifelinecrew.in/cities/kanchipuram/#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.lifelinecrew.in/cities/kanchipuram/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.lifelinecrew.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Cities",
          "item": "https://www.lifelinecrew.in/cities/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Kanchipuram",
          "item": "https://www.lifelinecrew.in/cities/kanchipuram/"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://www.lifelinecrew.in/cities/kanchipuram/#service",
      "name": "Contract and Bulk Manpower Supply in Kanchipuram District",
      "serviceType": "Manpower supply and recruitment",
      "description": "Lifeline Crew supplies contract and bulk manpower to plants in Sriperumbudur, Irungattukottai and Oragadam, and to employers in Kanchipuram town. Typical orders are factory helpers, packers, pickers for parts warehouses, housekeeping crews, wardens for worker hostels, and time-office and accounts staff. We work from our Chennai office in Aminjikarai, about an hour's drive from the SIPCOT estates, and fill orders within 48 hours for helpers and 7 days for skilled roles. Plant HR teams in the Sriperumbudur belt can WhatsApp or call +91 99622 99076.",
      "provider": {
        "@id": "https://www.lifelinecrew.in/#org"
      },
      "areaServed": {
        "@type": "City",
        "name": "Kanchipuram",
        "containedInPlace": {
          "@type": "State",
          "name": "Tamil Nadu"
        }
      },
      "url": "https://www.lifelinecrew.in/cities/kanchipuram/"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can you supply staff to Oragadam and Sriperumbudur from Chennai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, we serve the Sriperumbudur, Irungattukottai and Oragadam estates from our Chennai office in Aminjikarai, which is about an hour away by road. People travel to the plant for selection or join directly on the company bus route. Orders for Kanchipuram district are filled within 48 hours for helpers and 7 days for skilled roles."
          }
        },
        {
          "@type": "Question",
          "name": "Can you provide wardens and housekeeping for a women workers' hostel in Sriperumbudur?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We supply women wardens, a deputy for weekly offs, and cleaners for rooms, corridors and washrooms. Tell us the number of residents, the shift pattern of the plant, and the room and food terms for a resident warden."
          }
        },
        {
          "@type": "Question",
          "name": "Do contract helpers for Oragadam plants come with PF and ESI?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, on a contract order the workers are on our payroll, and we handle their PF and ESI contributions, wage slips and attendance records while they work at your plant. Our service charge for contract staffing is quoted in writing for each requirement before you commit, plus GST."
          }
        },
        {
          "@type": "Question",
          "name": "Do you also supply packers and housekeeping to vendor units around Oragadam?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Component makers and logistics yards near the big plants often need 10 to 30 people for packing, material movement and cleaning, without the hostels that large companies run. We look within bus distance: Walajabad, Padappai, Sriperumbudur town and nearby villages. Share the shift timings and the nearest bus stop."
          }
        }
      ]
    }
  ]
}
```

## /guides/staffing-cost-tamil-nadu/

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EmploymentAgency",
      "@id": "https://www.lifelinecrew.in/#org",
      "name": "Lifeline Crew",
      "alternateName": [
        "Lifeline Placements",
        "Life Line Placements"
      ],
      "url": "https://www.lifelinecrew.in/",
      "telephone": "+919962299076",
      "email": "lifelineplacements@gmail.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.lifelinecrew.in/assets/logo-512.png",
        "width": 512,
        "height": 512
      },
      "image": "https://www.lifelinecrew.in/assets/og-default.png",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Chennai",
        "addressRegion": "Tamil Nadu",
        "addressCountry": "IN",
        "streetAddress": "4th Floor, Nelson Towers, A Wing, No. 51/117, Nelson Manickam Road, Aminjikarai",
        "postalCode": "600029"
      },
      "hasMap": "https://www.google.com/maps/search/?api=1&query=Life%20Line%20Placements%2C%20Nelson%20Towers%2C%20Nelson%20Manickam%20Road%2C%20Aminjikarai%2C%20Chennai%20600029",
      "areaServed": {
        "@type": "State",
        "name": "Tamil Nadu",
        "containedInPlace": {
          "@type": "Country",
          "name": "India"
        }
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://www.lifelinecrew.in/guides/staffing-cost-tamil-nadu/#webpage",
      "url": "https://www.lifelinecrew.in/guides/staffing-cost-tamil-nadu/",
      "name": "Cost of Contract Staffing in Tamil Nadu: 2026 Breakdown",
      "description": "What a contract worker really costs in Tamil Nadu: wages, PF, ESI, bonus, gratuity, service charge and GST, with a worked example. WhatsApp us for a quote.",
      "inLanguage": "en-IN",
      "isPartOf": {
        "@id": "https://www.lifelinecrew.in/#website"
      },
      "about": {
        "@id": "https://www.lifelinecrew.in/#org"
      },
      "dateModified": "2026-12-30",
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://www.lifelinecrew.in/assets/og-default.png"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          "h1",
          ".summary"
        ]
      },
      "breadcrumb": {
        "@id": "https://www.lifelinecrew.in/guides/staffing-cost-tamil-nadu/#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.lifelinecrew.in/guides/staffing-cost-tamil-nadu/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.lifelinecrew.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Guides",
          "item": "https://www.lifelinecrew.in/guides/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "How Much Does Contract Staffing Cost in Tamil Nadu? (2026)",
          "item": "https://www.lifelinecrew.in/guides/staffing-cost-tamil-nadu/"
        }
      ]
    },
    {
      "@type": "Article",
      "@id": "https://www.lifelinecrew.in/guides/staffing-cost-tamil-nadu/#article",
      "headline": "How Much Does Contract Staffing Cost in Tamil Nadu? (2026)",
      "description": "What a contract worker really costs in Tamil Nadu: wages, PF, ESI, bonus, gratuity, service charge and GST, with a worked example. WhatsApp us for a quote.",
      "datePublished": "2026-11-12",
      "dateModified": "2026-12-30",
      "author": {
        "@id": "https://www.lifelinecrew.in/#org"
      },
      "reviewedBy": {
        "@id": "https://www.lifelinecrew.in/about/#founder"
      },
      "publisher": {
        "@id": "https://www.lifelinecrew.in/#org"
      },
      "mainEntityOfPage": "https://www.lifelinecrew.in/guides/staffing-cost-tamil-nadu/",
      "image": "https://www.lifelinecrew.in/assets/og-default.png",
      "inLanguage": "en-IN",
      "about": {
        "@type": "Thing",
        "name": "manpower cost tamil nadu"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How much does a manpower agency charge in Chennai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For contract staff, agencies add a monthly service charge on top of wages and statutory dues, plus 18% GST. Published market charges run from about 5% to 15% or more of wages. Rates depend on role, volume and duration. Lifeline Crew's fee: quoted in writing for each requirement before you commit. Send your role on WhatsApp for a written quote."
          }
        },
        {
          "@type": "Question",
          "name": "Is GST charged on the full invoice or only the service charge?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For manpower supply, GST at 18% is generally charged on the full value billed, including the wages reimbursed, not only on the agency's service charge. Most registered businesses can claim input tax credit on it. Confirm the treatment for your business with your GST adviser before you compare quotes."
          }
        },
        {
          "@type": "Question",
          "name": "Do contract workers get PF and ESI?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. PF and ESI apply to contract workers just as to direct employees, subject to the wage limits. The agency, as the employer, deducts the employee share, adds the employer share and deposits both. As principal employer, you should check monthly challans, because unpaid dues can become your liability."
          }
        }
      ]
    }
  ]
}
```

## /about/

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EmploymentAgency",
      "@id": "https://www.lifelinecrew.in/#org",
      "name": "Lifeline Crew",
      "alternateName": [
        "Lifeline Placements",
        "Life Line Placements"
      ],
      "url": "https://www.lifelinecrew.in/",
      "telephone": "+919962299076",
      "email": "lifelineplacements@gmail.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.lifelinecrew.in/assets/logo-512.png",
        "width": 512,
        "height": 512
      },
      "image": "https://www.lifelinecrew.in/assets/og-default.png",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Chennai",
        "addressRegion": "Tamil Nadu",
        "addressCountry": "IN",
        "streetAddress": "4th Floor, Nelson Towers, A Wing, No. 51/117, Nelson Manickam Road, Aminjikarai",
        "postalCode": "600029"
      },
      "hasMap": "https://www.google.com/maps/search/?api=1&query=Life%20Line%20Placements%2C%20Nelson%20Towers%2C%20Nelson%20Manickam%20Road%2C%20Aminjikarai%2C%20Chennai%20600029",
      "areaServed": {
        "@type": "State",
        "name": "Tamil Nadu",
        "containedInPlace": {
          "@type": "Country",
          "name": "India"
        }
      }
    },
    {
      "@type": "AboutPage",
      "@id": "https://www.lifelinecrew.in/about/#webpage",
      "url": "https://www.lifelinecrew.in/about/",
      "name": "About Lifeline Crew | Manpower Agency, Aminjikarai, Chennai",
      "description": "Who we are: Lifeline Crew, a contract and bulk manpower supply agency in Aminjikarai, Chennai, serving employers across Tamil Nadu. Call +91 99622 99076.",
      "inLanguage": "en-IN",
      "isPartOf": {
        "@id": "https://www.lifelinecrew.in/#website"
      },
      "about": {
        "@id": "https://www.lifelinecrew.in/#org"
      },
      "dateModified": "2026-12-30",
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://www.lifelinecrew.in/assets/og-default.png"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          "h1",
          ".summary"
        ]
      },
      "breadcrumb": {
        "@id": "https://www.lifelinecrew.in/about/#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.lifelinecrew.in/about/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.lifelinecrew.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "About",
          "item": "https://www.lifelinecrew.in/about/"
        }
      ]
    },
    {
      "@type": "Person",
      "@id": "https://www.lifelinecrew.in/about/#founder",
      "name": "V. Arun Kumar",
      "jobTitle": "Head of Lifeline Crew",
      "worksFor": {
        "@id": "https://www.lifelinecrew.in/#org"
      },
      "hasCredential": {
        "@type": "EducationalOccupationalCredential",
        "credentialCategory": "degree",
        "name": "B.Sc"
      },
      "knowsAbout": [
        "Recruitment",
        "Contract staffing",
        "Manpower supply in Tamil Nadu"
      ]
    }
  ]
}
```
