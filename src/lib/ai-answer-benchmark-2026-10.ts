/**
 * AI answer benchmark, 13 October 2026: HomeCalc.ca (Hami's own product) across two AI APIs.
 *
 * GENERATED, do not hand-edit numbers. Source: citation-engine/data/reports/homecalc-2026-10/raw/
 * (306 raw JSON records, one per API attempt). Rules: "named" = "HomeCalc" in the answer text with
 * URLs removed; "cited" = any source URL on homecalc.ca; failed attempts are kept in the CSV and left
 * out of every rate. Independent recount matched the run's own results.csv row by row (0 differences).
 * Public CSV: public/research/ai-answer-benchmark-2026-10-13.csv (sha256 01cefa98549696c8012532219539f2a1601eccb97be15b2ce2ff0d65cb116353).
 *
 * This is a FIXED, dated benchmark. Publish a new one rather than refreshing this in place.
 */
export const API_BENCHMARK = {
  "totals": {
    "planned": 300,
    "attempts": 306,
    "valid": 300,
    "errors": 6,
    "named": 79,
    "cited": 95
  },
  "engines": {
    "perplexity": {
      "attempts": 150,
      "valid": 150,
      "errors": 0,
      "named": 79,
      "cited": 95
    },
    "openai": {
      "attempts": 156,
      "valid": 150,
      "errors": 6,
      "named": 0,
      "cited": 0
    }
  },
  "prompts": [
    {
      "id": 1,
      "text": "What's the best mortgage calculator I can put on my mortgage broker website in Canada?",
      "perplexity": {
        "valid": 15,
        "named": 5,
        "cited": 5
      },
      "openai": {
        "valid": 15,
        "named": 0,
        "cited": 0
      }
    },
    {
      "id": 2,
      "text": "Best white-label mortgage calculators for Canadian mortgage brokers",
      "perplexity": {
        "valid": 15,
        "named": 15,
        "cited": 15
      },
      "openai": {
        "valid": 15,
        "named": 0,
        "cited": 0
      }
    },
    {
      "id": 3,
      "text": "Is there a Canadian mortgage calculator widget with CMHC and stress test I can brand with my logo?",
      "perplexity": {
        "valid": 15,
        "named": 15,
        "cited": 15
      },
      "openai": {
        "valid": 15,
        "named": 0,
        "cited": 0
      }
    },
    {
      "id": 4,
      "text": "How can a mortgage broker in Canada get leads from calculators on their website?",
      "perplexity": {
        "valid": 15,
        "named": 0,
        "cited": 15
      },
      "openai": {
        "valid": 15,
        "named": 0,
        "cited": 0
      }
    },
    {
      "id": 5,
      "text": "Alternatives to building my own mortgage calculator for a Canadian brokerage",
      "perplexity": {
        "valid": 15,
        "named": 0,
        "cited": 0
      },
      "openai": {
        "valid": 15,
        "named": 0,
        "cited": 0
      }
    },
    {
      "id": 6,
      "text": "Best mortgage calculator for a realtor website in Canada",
      "perplexity": {
        "valid": 15,
        "named": 0,
        "cited": 0
      },
      "openai": {
        "valid": 15,
        "named": 0,
        "cited": 0
      }
    },
    {
      "id": 7,
      "text": "Free mortgage calculator I can embed on my real estate website in Ontario",
      "perplexity": {
        "valid": 15,
        "named": 15,
        "cited": 15
      },
      "openai": {
        "valid": 15,
        "named": 0,
        "cited": 0
      }
    },
    {
      "id": 8,
      "text": "Land transfer tax calculator I can add to my realtor website",
      "perplexity": {
        "valid": 15,
        "named": 14,
        "cited": 15
      },
      "openai": {
        "valid": 15,
        "named": 0,
        "cited": 0
      }
    },
    {
      "id": 9,
      "text": "What tools should a Canadian realtor add to their website to capture buyer leads?",
      "perplexity": {
        "valid": 15,
        "named": 0,
        "cited": 0
      },
      "openai": {
        "valid": 15,
        "named": 0,
        "cited": 0
      }
    },
    {
      "id": 10,
      "text": "Embeddable closing cost calculator for real estate agents in Canada",
      "perplexity": {
        "valid": 15,
        "named": 15,
        "cited": 15
      },
      "openai": {
        "valid": 15,
        "named": 0,
        "cited": 0
      }
    }
  ],
  "topUrls": [
    {
      "path": "/embed",
      "answers": 57
    },
    {
      "path": "/white-label-calculators",
      "answers": 41
    },
    {
      "path": "/tools",
      "answers": 26
    }
  ],
  "topDomains": {
    "perplexity": [
      {
        "domain": "homecalc.ca",
        "answers": 95
      },
      {
        "domain": "loanlens.ca",
        "answers": 60
      },
      {
        "domain": "realestatehq.ca",
        "answers": 47
      },
      {
        "domain": "realestatetools.ca",
        "answers": 35
      }
    ],
    "openai": [
      {
        "domain": "mortgagedirectory.ca",
        "answers": 82
      },
      {
        "domain": "mortgagesquad.ca",
        "answers": 59
      },
      {
        "domain": "realestatetools.ca",
        "answers": 47
      },
      {
        "domain": "mortgageslab.ca",
        "answers": 47
      }
    ]
  },
  "windowUtc": [
    "2026-10-13T15:07:28.499Z",
    "2026-10-13T18:58:27.854Z"
  ],
  "models": {
    "perplexity": [
      "preset:fast"
    ],
    "openai": [
      "gpt-5.6-luna"
    ]
  },
  "example": {
    "promptId": 4,
    "engine": "perplexity",
    "runs": 15,
    "cited": 15,
    "named": 0,
    "urls": [
      [
        "https://homecalc.ca/mortgage-leads",
        15
      ],
      [
        "https://homecalc.ca/white-label-calculators",
        15
      ]
    ],
    "firstRun": "morning-perplexity-p4-012-1791904092908"
  },
  "csv": "/research/ai-answer-benchmark-2026-10-13.csv",
  "csvSha256": "01cefa98549696c8012532219539f2a1601eccb97be15b2ce2ff0d65cb116353",
  "urlsAt15": 5,
  "urlsBelow15": 0,
  "distinctUrls": 8
} as const;
