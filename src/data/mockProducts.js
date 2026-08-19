/**
 * OGXAI ProductIQ - Industrial Product Catalog Mock Database
 * Represents realistic parsed, enriched, validated industrial products.
 */

export const mockProducts = [
  {
    id: "abb-m3bp",
    name: "ABB M3BP",
    subtitle: "Industrial 3-Phase Induction Motor",
    brand: "ABB",
    model: "M3BP 160 MLA 4",
    category: "Electric Motor",
    productType: "3-Phase Induction Motor",
    application: "Heavy Industrial Machinery & Pumps",
    status: "Validated", // Validated | Needs Review | Failed
    score: 94,
    sourceDocument: "ABB_Motor_Catalog_Rev4.pdf",
    sourceFileSize: "2.4 MB",
    sourcePageCount: 48,
    uploadedAt: "2026-08-16T14:20:00Z",
    updatedAt: "2026-08-17T09:45:00Z",
    description: "High-performance cast iron 3-phase induction motor engineered for demanding harsh-environment industrial process applications with high operational efficiency.",
    intelligenceMetrics: {
      completeness: 95,
      accuracy: 96,
      consistency: 92,
      sourceCoverage: 91,
      aiConfidence: 94,
    },
    overview: {
      brand: "ABB",
      model: "M3BP 160 MLA 4",
      frameSize: "160 MLA",
      poles: "4 Poles",
      category: "Electric Motor",
      productType: "3-Phase Induction Motor",
      application: "Industrial Machinery & Processing",
      coolingMethod: "IC411 (Totally Enclosed Fan Cooled)",
      mountingType: "IM B3 (Foot-mounted)",
      insulationClass: "Class F (Temp rise Class B)"
    },
    specifications: [
      {
        id: "spec-1",
        field: "Rated Output Power",
        key: "power",
        value: "7.5 kW (10 HP)",
        confidence: 98,
        status: "verified", // verified | suggested | review | rejected
        isAiEnriched: false,
        source: {
          document: "ABB_Motor_Catalog_Rev4.pdf",
          page: 12,
          snippet: "Rated output at 50 Hz: 7.5 kW (10.0 HP), continuous duty S1 according to IEC 60034-1.",
          boundingBox: { x: 140, y: 320, width: 280, height: 42 }
        }
      },
      {
        id: "spec-2",
        field: "Rated Voltage",
        key: "voltage",
        value: "400/690 V (Delta/Star)",
        confidence: 97,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "ABB_Motor_Catalog_Rev4.pdf",
          page: 12,
          snippet: "Operating voltage nominal range: 400 V Delta / 690 V Star ±10%, 50 Hz.",
          boundingBox: { x: 140, y: 365, width: 260, height: 38 }
        }
      },
      {
        id: "spec-3",
        field: "Operating Frequency",
        key: "frequency",
        value: "50 Hz",
        confidence: 96,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "ABB_Motor_Catalog_Rev4.pdf",
          page: 12,
          snippet: "Standard design frequency: 50 Hz base grid operation.",
          boundingBox: { x: 140, y: 410, width: 210, height: 35 }
        }
      },
      {
        id: "spec-4",
        field: "Phase Configuration",
        key: "phase",
        value: "3 Phase (3~)",
        confidence: 99,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "ABB_Motor_Catalog_Rev4.pdf",
          page: 4,
          snippet: "Cast iron 3-phase low voltage squirrel cage induction motor architecture.",
          boundingBox: { x: 80, y: 190, width: 320, height: 36 }
        }
      },
      {
        id: "spec-5",
        field: "Ingress Protection (IP)",
        key: "ipRating",
        value: "IP55 (Standard) / IP65 (Optional)",
        confidence: 95,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "ABB_Motor_Catalog_Rev4.pdf",
          page: 18,
          snippet: "Enclosure protection rating: IP55 standard execution according to IEC 60034-5.",
          boundingBox: { x: 140, y: 510, width: 310, height: 40 }
        }
      },
      {
        id: "spec-6",
        field: "Rated Speed (RPM)",
        key: "rpm",
        value: "1475 RPM",
        confidence: 78,
        status: "suggested",
        isAiEnriched: true,
        enrichmentReason: "Estimated from synchronous 1500 RPM (4 poles @ 50 Hz) and standard 1.67% slip coefficient for 7.5kW IE3 motors.",
        source: {
          document: "AI Synthesis Engine",
          page: null,
          snippet: "AI inferred slip-corrected operating rotational speed based on 4-pole synchronous baseline.",
          boundingBox: null
        }
      },
      {
        id: "spec-7",
        field: "Efficiency Class",
        key: "efficiency",
        value: "IE3 Premium Efficiency (90.4%)",
        confidence: 91,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "ABB_Motor_Catalog_Rev4.pdf",
          page: 14,
          snippet: "Full load efficiency rating complies with IEC 60034-30-1: IE3 Premium (90.4%).",
          boundingBox: { x: 140, y: 580, width: 340, height: 45 }
        }
      },
      {
        id: "spec-8",
        field: "Full Load Current",
        key: "current",
        value: "14.2 A @ 400V",
        confidence: 93,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "ABB_Motor_Catalog_Rev4.pdf",
          page: 13,
          snippet: "Rated current IN: 14.2 A at 400 V Delta connection, power factor cos φ = 0.84.",
          boundingBox: { x: 140, y: 640, width: 290, height: 40 }
        }
      },
      {
        id: "spec-9",
        field: "Starting Torque Ratio",
        key: "torqueRatio",
        value: "2.8 x Tn",
        confidence: 84,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "ABB_Motor_Catalog_Rev4.pdf",
          page: 13,
          snippet: "Breakaway starting torque: T_start / T_nominal = 2.8.",
          boundingBox: { x: 140, y: 690, width: 230, height: 35 }
        }
      },
      {
        id: "spec-10",
        field: "Thermal Protection",
        key: "thermalProtection",
        value: "PTC Thermistors (150°C)",
        confidence: 72,
        status: "suggested",
        isAiEnriched: true,
        enrichmentReason: "Detected standard ABB frame 160 MLA factory default protection sensor option.",
        source: {
          document: "AI Synthesis Engine",
          page: null,
          snippet: "Inferred from accessory matrix section 6.2 for frame 160 MLA configuration.",
          boundingBox: null
        }
      }
    ],
    aiEnrichments: [
      {
        id: "enrich-1",
        specKey: "rpm",
        field: "Rated Speed (RPM)",
        suggestedValue: "1475 RPM",
        confidence: 78,
        reason: "Derived from synchronous speed calculation: Ns = (120 * 50 Hz) / 4 Poles = 1500 RPM. Calculated typical slip of 1.67% at nominal 7.5kW load yields 1475 RPM.",
        actionStatus: "pending", // pending | accepted | rejected
        warning: "Requires human verification against exact rotor slip datasheet."
      },
      {
        id: "enrich-2",
        specKey: "thermalProtection",
        field: "Thermal Protection",
        suggestedValue: "PTC Thermistors (150°C)",
        confidence: 72,
        reason: "Source document omitted winding sensor code. ABB Process Performance standard for Frame 160 MLA includes 3x PTC thermistors embedded in stator slots.",
        actionStatus: "pending",
        warning: "Verify client motor variant ordering code prefix."
      }
    ],
    validation: {
      overallStatus: "PASSED_WITH_WARNINGS", // PASSED | PASSED_WITH_WARNINGS | FAILED
      summary: "Rule engine passed 8 mandatory electrical & mechanical constraints. 2 AI-enriched fields require human confirmation.",
      checks: [
        { id: "val-1", field: "Rated Output Power", status: "passed", message: "Power rating 7.5 kW conforms to IEC standard frame sizes for 160MLA." },
        { id: "val-2", field: "Voltage & Frequency", status: "passed", message: "400/690 V @ 50 Hz matches international low-voltage grid standards." },
        { id: "val-3", field: "Ingress Protection", status: "passed", message: "IP55 format verified against IEC 60034-5 specification syntax." },
        { id: "val-4", field: "Efficiency Rating", status: "passed", message: "IE3 classification verified with efficiency curve >= 90.4% at 100% load." },
        { id: "val-5", field: "Rated Speed (RPM)", status: "warning", message: "RPM was synthesized via AI pole-frequency slip model. Human verification required." },
        { id: "val-6", field: "Thermal Protection", status: "warning", message: "PTC sensor specification was inferred from accessory catalogue." }
      ]
    }
  },
  {
    id: "siemens-1le1",
    name: "Siemens 1LE1",
    subtitle: "SIMOTICS GP Low-Voltage General Purpose Motor",
    brand: "Siemens",
    model: "1LE1001-1DB2",
    category: "Electric Motor",
    productType: "Low Voltage Aluminum Housing Motor",
    application: "Pumps, Fans, Conveyor Systems",
    status: "Needs Review",
    score: 91,
    sourceDocument: "Siemens_1LE1_Catalog_D81.pdf",
    sourceFileSize: "4.1 MB",
    sourcePageCount: 84,
    uploadedAt: "2026-08-16T11:15:00Z",
    updatedAt: "2026-08-16T17:30:00Z",
    description: "Compact aluminum-housed SIMOTICS GP motor designed for standard industrial duty cycles with flexible terminal box orientation and high energy efficiency.",
    intelligenceMetrics: {
      completeness: 89,
      accuracy: 94,
      consistency: 90,
      sourceCoverage: 88,
      aiConfidence: 91,
    },
    overview: {
      brand: "Siemens",
      model: "1LE1001-1DB2",
      frameSize: "160M",
      poles: "4 Poles",
      category: "Electric Motor",
      productType: "Aluminum Housing Induction Motor",
      application: "Industrial Automation & HVAC",
      coolingMethod: "IC411 Self-cooled",
      mountingType: "IM B5 (Flange-mounted)",
      insulationClass: "Class 155 (F) utilized to 130 (B)"
    },
    specifications: [
      {
        id: "s-spec-1",
        field: "Rated Output Power",
        key: "power",
        value: "11.0 kW (15 HP)",
        confidence: 97,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "Siemens_1LE1_Catalog_D81.pdf",
          page: 24,
          snippet: "Motor rated capacity: 11 kW at 50 Hz, 4-pole synchronous design.",
          boundingBox: { x: 120, y: 210, width: 260, height: 36 }
        }
      },
      {
        id: "s-spec-2",
        field: "Rated Voltage",
        key: "voltage",
        value: "400 V / 690 V",
        confidence: 95,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "Siemens_1LE1_Catalog_D81.pdf",
          page: 24,
          snippet: "Operating supply: 400 V Delta / 690 V Star, 50 Hz.",
          boundingBox: { x: 120, y: 250, width: 240, height: 34 }
        }
      },
      {
        id: "s-spec-3",
        field: "Rated Speed (RPM)",
        key: "rpm",
        value: "1470 RPM",
        confidence: 76,
        status: "suggested",
        isAiEnriched: true,
        enrichmentReason: "Calculated based on 1500 RPM synchronous speed and 2.0% slip for Siemens 160M series.",
        source: {
          document: "AI Synthesis Engine",
          page: null,
          snippet: "Calculated from pole configuration and standard slip characteristics.",
          boundingBox: null
        }
      },
      {
        id: "s-spec-4",
        field: "Ingress Protection (IP)",
        key: "ipRating",
        value: "IP55",
        confidence: 98,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "Siemens_1LE1_Catalog_D81.pdf",
          page: 6,
          snippet: "Standard degree of protection according to EN 60034-5: IP55.",
          boundingBox: { x: 120, y: 310, width: 280, height: 35 }
        }
      },
      {
        id: "s-spec-5",
        field: "Efficiency Class",
        key: "efficiency",
        value: "IE2 High Efficiency",
        confidence: 68,
        status: "review",
        isAiEnriched: true,
        enrichmentReason: "Datasheet is ambiguous between IE2 and IE3 regional options. Flagged for review.",
        source: {
          document: "Siemens_1LE1_Catalog_D81.pdf",
          page: 28,
          snippet: "Efficiency standard rating options include IE2 and IE3 depending on order suffix.",
          boundingBox: { x: 120, y: 380, width: 330, height: 42 }
        }
      }
    ],
    aiEnrichments: [
      {
        id: "s-enrich-1",
        specKey: "rpm",
        field: "Rated Speed (RPM)",
        suggestedValue: "1470 RPM",
        confidence: 76,
        reason: "Derived from synchronous speed of 1500 RPM with standard 2.0% slip for 11kW frame size 160M.",
        actionStatus: "pending",
        warning: "Confirm against exact order code test certificate."
      },
      {
        id: "s-enrich-2",
        specKey: "efficiency",
        field: "Efficiency Class",
        suggestedValue: "IE2 High Efficiency",
        confidence: 68,
        reason: "Base model identifier defaults to IE2 in source table 3.1.",
        actionStatus: "pending",
        warning: "Ambiguous order option. May require customer input."
      }
    ],
    validation: {
      overallStatus: "PASSED_WITH_WARNINGS",
      summary: "Rule engine passed electrical tolerances. 2 AI suggestions require human validation.",
      checks: [
        { id: "s-val-1", field: "Power Specification", status: "passed", message: "11 kW verified against Siemens 1LE1 frame guide." },
        { id: "s-val-2", field: "Efficiency Verification", status: "warning", message: "IE2 vs IE3 designation is ambiguous in source document." },
        { id: "s-val-3", field: "Rated Speed (RPM)", status: "warning", message: "AI suggested value based on slip model." }
      ]
    }
  },
  {
    id: "weg-w22",
    name: "WEG W22",
    subtitle: "Premium Efficiency Cast Iron Industrial Motor",
    brand: "WEG",
    model: "W22 IE3 132M",
    category: "Electric Motor",
    productType: "Severe Duty Cast Iron Motor",
    application: "Mining, Petrochemical, Cement Mills",
    status: "Validated",
    score: 96,
    sourceDocument: "WEG_W22_Technical_Guide.pdf",
    sourceFileSize: "5.8 MB",
    sourcePageCount: 64,
    uploadedAt: "2026-08-15T08:30:00Z",
    updatedAt: "2026-08-16T12:10:00Z",
    description: "Severe-duty cast iron induction motor engineered to exceed worldwide efficiency standards while offering exceptional mechanical strength and low vibration levels.",
    intelligenceMetrics: {
      completeness: 98,
      accuracy: 98,
      consistency: 96,
      sourceCoverage: 95,
      aiConfidence: 96,
    },
    overview: {
      brand: "WEG",
      model: "W22 IE3 132M",
      frameSize: "132M",
      poles: "2 Poles",
      category: "Electric Motor",
      productType: "Cast Iron Severe Duty Motor",
      application: "Continuous Heavy Industrial",
      coolingMethod: "IC411 (TEFC)",
      mountingType: "IM B35 (Foot & Flange)",
      insulationClass: "Class F (80K temp rise)"
    },
    specifications: [
      {
        id: "w-spec-1",
        field: "Rated Output Power",
        key: "power",
        value: "7.5 kW",
        confidence: 99,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "WEG_W22_Technical_Guide.pdf",
          page: 8,
          snippet: "Nominal output: 7.5 kW (10 HP) at 50 Hz continuous rating.",
          boundingBox: { x: 110, y: 180, width: 280, height: 35 }
        }
      },
      {
        id: "w-spec-2",
        field: "Rated Voltage",
        key: "voltage",
        value: "380/660 V",
        confidence: 98,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "WEG_W22_Technical_Guide.pdf",
          page: 8,
          snippet: "Voltage ratings: 380 V Delta / 660 V Star, 50 Hz.",
          boundingBox: { x: 110, y: 220, width: 250, height: 34 }
        }
      },
      {
        id: "w-spec-3",
        field: "Rated Speed (RPM)",
        key: "rpm",
        value: "2930 RPM",
        confidence: 96,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "WEG_W22_Technical_Guide.pdf",
          page: 8,
          snippet: "Synchronous speed 3000 RPM, rated operating speed 2930 RPM.",
          boundingBox: { x: 110, y: 260, width: 310, height: 36 }
        }
      },
      {
        id: "w-spec-4",
        field: "Ingress Protection (IP)",
        key: "ipRating",
        value: "IP66 / IPW66",
        confidence: 97,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "WEG_W22_Technical_Guide.pdf",
          page: 15,
          snippet: "Severe duty seal system providing IP66 rating standard.",
          boundingBox: { x: 110, y: 320, width: 290, height: 38 }
        }
      },
      {
        id: "w-spec-5",
        field: "Efficiency Class",
        key: "efficiency",
        value: "IE3 Premium Efficiency (90.1%)",
        confidence: 98,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "WEG_W22_Technical_Guide.pdf",
          page: 9,
          snippet: "Meets IEC 60034-30-1 Premium Efficiency level IE3.",
          boundingBox: { x: 110, y: 380, width: 320, height: 40 }
        }
      }
    ],
    aiEnrichments: [],
    validation: {
      overallStatus: "PASSED",
      summary: "100% of critical specifications verified directly against source datasheet with no unconfirmed AI enrichments.",
      checks: [
        { id: "w-val-1", field: "All Attributes", status: "passed", message: "All mechanical and electrical parameters matched verified source tables." },
        { id: "w-val-2", field: "Harmonics & Standards", status: "passed", message: "Conforms to IEC 60034-1 duty criteria S1." }
      ]
    }
  },
  {
    id: "schneider-atv630",
    name: "Schneider ATV630",
    subtitle: "Altivar Process 630 Variable Speed Drive",
    brand: "Schneider Electric",
    model: "ATV630U75N4",
    category: "Variable Speed Drive",
    productType: "Low Voltage AC Inverter",
    application: "Pumping & Fluid Management Systems",
    status: "Validated",
    score: 95,
    sourceDocument: "Schneider_Altivar_ATV630_Datasheet.pdf",
    sourceFileSize: "3.2 MB",
    sourcePageCount: 32,
    uploadedAt: "2026-08-14T16:40:00Z",
    updatedAt: "2026-08-15T10:00:00Z",
    description: "Industrial process-oriented variable speed inverter drive with embedded energy monitoring and asset management intelligence for pumps and fans.",
    intelligenceMetrics: {
      completeness: 96,
      accuracy: 97,
      consistency: 94,
      sourceCoverage: 93,
      aiConfidence: 95,
    },
    overview: {
      brand: "Schneider Electric",
      model: "ATV630U75N4",
      frameSize: "Size 3",
      poles: "N/A (Inverter)",
      category: "Variable Speed Drive",
      productType: "3-Phase AC Frequency Drive",
      application: "Water & Wastewater, Process Fluid Handling",
      coolingMethod: "Forced Convection Fan",
      mountingType: "Wall Mount / Cabinet",
      insulationClass: "IP21 / UL Type 1"
    },
    specifications: [
      {
        id: "sch-1",
        field: "Motor Power (kW)",
        key: "power",
        value: "7.5 kW (Normal Duty) / 5.5 kW (Heavy Duty)",
        confidence: 99,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "Schneider_Altivar_ATV630_Datasheet.pdf",
          page: 2,
          snippet: "Apparent motor shaft power: 7.5 kW normal duty, 5.5 kW heavy duty.",
          boundingBox: { x: 90, y: 160, width: 340, height: 35 }
        }
      },
      {
        id: "sch-2",
        field: "Supply Voltage",
        key: "voltage",
        value: "380...480 V (-15...+10%)",
        confidence: 98,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "Schneider_Altivar_ATV630_Datasheet.pdf",
          page: 2,
          snippet: "3-phase 380 to 480 V line voltage 50/60 Hz tolerance range.",
          boundingBox: { x: 90, y: 200, width: 310, height: 32 }
        }
      },
      {
        id: "sch-3",
        field: "Continuous Output Current",
        key: "current",
        value: "16.5 A @ 400V (Normal Duty)",
        confidence: 97,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "Schneider_Altivar_ATV630_Datasheet.pdf",
          page: 3,
          snippet: "Nominal output current In: 16.5 A continuous at 4 kHz switching.",
          boundingBox: { x: 90, y: 240, width: 330, height: 36 }
        }
      },
      {
        id: "sch-4",
        field: "Embedded Protocol Support",
        key: "protocols",
        value: "Ethernet IP, Modbus TCP, Modbus Serial",
        confidence: 96,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "Schneider_Altivar_ATV630_Datasheet.pdf",
          page: 4,
          snippet: "Dual RJ45 Ethernet ports with Modbus TCP and EtherNet/IP native.",
          boundingBox: { x: 90, y: 310, width: 350, height: 38 }
        }
      }
    ],
    aiEnrichments: [],
    validation: {
      overallStatus: "PASSED",
      summary: "All drive electrical specs and communication protocol configurations verified directly from OEM datasheet.",
      checks: [
        { id: "sch-val-1", field: "Power/Voltage Matched", status: "passed", message: "Nominal rating matches frame 3 enclosure criteria." }
      ]
    }
  },
  {
    id: "danfoss-fc302",
    name: "Danfoss VLT FC 302",
    subtitle: "High-Performance AutomationDrive",
    brand: "Danfoss",
    model: "FC-302P11KT5",
    category: "Variable Speed Drive",
    productType: "Modular AC Frequency Converter",
    application: "Packaging, Material Handling, Cranes",
    status: "Needs Review",
    score: 88,
    sourceDocument: "Danfoss_FC302_Design_Guide.pdf",
    sourceFileSize: "6.4 MB",
    sourcePageCount: 112,
    uploadedAt: "2026-08-13T10:15:00Z",
    updatedAt: "2026-08-14T15:20:00Z",
    description: "Modular high-performance industrial drive with built-in functional safety (STO SIL 3) and synchronous reluctance motor control capabilities.",
    intelligenceMetrics: {
      completeness: 86,
      accuracy: 92,
      consistency: 87,
      sourceCoverage: 84,
      aiConfidence: 88,
    },
    overview: {
      brand: "Danfoss",
      model: "FC-302P11KT5",
      frameSize: "B3 Enclosure",
      poles: "N/A",
      category: "Variable Speed Drive",
      productType: "Modular Frequency Converter",
      application: "Conveyor, Crane, Extruders",
      coolingMethod: "Back-channel Cooling Fan",
      mountingType: "Wall Mount / Panel",
      insulationClass: "IP55 / NEMA 12"
    },
    specifications: [
      {
        id: "dan-1",
        field: "Rated Motor Power",
        key: "power",
        value: "11.0 kW (15 HP)",
        confidence: 96,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "Danfoss_FC302_Design_Guide.pdf",
          page: 38,
          snippet: "High overload nominal motor power: 11 kW at 400 V AC.",
          boundingBox: { x: 100, y: 190, width: 310, height: 35 }
        }
      },
      {
        id: "dan-2",
        field: "Functional Safety",
        key: "safety",
        value: "Safe Torque Off (STO) PL d / SIL 2",
        confidence: 79,
        status: "suggested",
        isAiEnriched: true,
        enrichmentReason: "FC 302 base model provides STO SIL 2; higher SIL 3 requires MCB 152 safety card option. Marked for review.",
        source: {
          document: "AI Synthesis Engine",
          page: null,
          snippet: "Inferred safety baseline rating without optional extension module.",
          boundingBox: null
        }
      }
    ],
    aiEnrichments: [
      {
        id: "dan-enrich-1",
        specKey: "safety",
        field: "Functional Safety",
        suggestedValue: "Safe Torque Off (STO) PL d / SIL 2",
        confidence: 79,
        reason: "Base FC 302 chassis includes dual-channel STO conforming to EN ISO 13849-1 PL d.",
        actionStatus: "pending",
        warning: "Check if customer ordered optional MCB 152 safety module."
      }
    ],
    validation: {
      overallStatus: "PASSED_WITH_WARNINGS",
      summary: "Core power parameters verified. Safety classification option requires confirmation.",
      checks: [
        { id: "dan-val-1", field: "Safety Module", status: "warning", message: "Safety module configuration inferred by AI." }
      ]
    }
  },
  {
    id: "atlas-copco-ga37",
    name: "Atlas Copco GA 37+",
    subtitle: "Oil-Injected Rotary Screw Compressor",
    brand: "Atlas Copco",
    model: "GA 37+ Pack (8.5 bar)",
    category: "Compressor",
    productType: "Rotary Screw Industrial Air Compressor",
    application: "Plant Compressed Air Supply",
    status: "Validated",
    score: 97,
    sourceDocument: "Atlas_Copco_GA30_37_Brochure.pdf",
    sourceFileSize: "3.7 MB",
    sourcePageCount: 28,
    uploadedAt: "2026-08-12T09:00:00Z",
    updatedAt: "2026-08-13T11:45:00Z",
    description: "Premium oil-injected rotary screw air compressor engineered with state-of-the-art compression elements and integrated Elektronikon Touch smart controller.",
    intelligenceMetrics: {
      completeness: 99,
      accuracy: 98,
      consistency: 97,
      sourceCoverage: 96,
      aiConfidence: 97,
    },
    overview: {
      brand: "Atlas Copco",
      model: "GA 37+ Pack (8.5 bar)",
      frameSize: "Integrated Canopy",
      poles: "N/A",
      category: "Compressor",
      productType: "Oil-Injected Rotary Screw",
      application: "Industrial Compressed Air",
      coolingMethod: "Air-cooled with aftercooler",
      mountingType: "Floor Skid Mounted",
      insulationClass: "Sound insulated enclosure (67 dB)"
    },
    specifications: [
      {
        id: "ac-1",
        field: "Motor Power Rating",
        key: "power",
        value: "37.0 kW (50 HP)",
        confidence: 99,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "Atlas_Copco_GA30_37_Brochure.pdf",
          page: 14,
          snippet: "Installed motor power: 37 kW / 50 hp IE3 high efficiency motor.",
          boundingBox: { x: 130, y: 220, width: 330, height: 35 }
        }
      },
      {
        id: "ac-2",
        field: "Free Air Delivery (FAD)",
        key: "fad",
        value: "115.8 l/s (245.4 cfm) @ 8.5 bar",
        confidence: 98,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "Atlas_Copco_GA30_37_Brochure.pdf",
          page: 14,
          snippet: "Free air delivery performance according to ISO 1217 Annex C: 115.8 l/s at 8.5 bar(e).",
          boundingBox: { x: 130, y: 270, width: 390, height: 42 }
        }
      },
      {
        id: "ac-3",
        field: "Noise Level",
        key: "noise",
        value: "67 dB(A) ± 3 dB",
        confidence: 95,
        status: "verified",
        isAiEnriched: false,
        source: {
          document: "Atlas_Copco_GA30_37_Brochure.pdf",
          page: 15,
          snippet: "Sound pressure level measured at 1 m distance: 67 dB(A).",
          boundingBox: { x: 130, y: 340, width: 320, height: 35 }
        }
      }
    ],
    aiEnrichments: [],
    validation: {
      overallStatus: "PASSED",
      summary: "Full thermodynamic capacity and acoustic parameters validated against ISO 1217 standards.",
      checks: [
        { id: "ac-val-1", field: "FAD Delivery", status: "passed", message: "Complies with ISO 1217 Annex C measurement bounds." }
      ]
    }
  }
];

export const sampleUploadFiles = [
  {
    name: "ABB_Motor_Catalog_Rev4.pdf",
    size: "2.4 MB",
    type: "application/pdf",
    brand: "ABB",
    model: "M3BP 160 MLA 4",
    category: "Electric Motor",
    targetId: "abb-m3bp"
  },
  {
    name: "Siemens_1LE1_Catalog_D81.pdf",
    size: "4.1 MB",
    type: "application/pdf",
    brand: "Siemens",
    model: "1LE1001-1DB2",
    category: "Electric Motor",
    targetId: "siemens-1le1"
  },
  {
    name: "WEG_W22_Technical_Guide.pdf",
    size: "5.8 MB",
    type: "application/pdf",
    brand: "WEG",
    model: "W22 IE3 132M",
    category: "Electric Motor",
    targetId: "weg-w22"
  }
];

export const mockDashboardStats = {
  totalProducts: 1248,
  totalProductsChange: "+12.5%",
  processedCount: 1180,
  processedChange: "+18.2%",
  avgScore: 92.4,
  avgScoreChange: "+4.2%",
  needsReviewCount: 68,
  needsReviewChange: "-12.1%",
  weeklyProcessingData: [
    { day: "Mon", processed: 142, enriched: 98, validated: 135 },
    { day: "Tue", processed: 185, enriched: 130, validated: 172 },
    { day: "Wed", processed: 210, enriched: 165, validated: 198 },
    { day: "Thu", processed: 178, enriched: 124, validated: 169 },
    { day: "Fri", processed: 245, enriched: 192, validated: 232 },
    { day: "Sat", processed: 110, enriched: 85, validated: 104 },
    { day: "Sun", processed: 110, enriched: 80, validated: 106 },
  ],
  qualityMetrics: [
    { metric: "Completeness", value: 94, fullMark: 100 },
    { metric: "Accuracy", value: 96, fullMark: 100 },
    { metric: "Consistency", value: 92, fullMark: 100 },
    { metric: "Source Coverage", value: 90, fullMark: 100 },
    { metric: "AI Confidence", value: 93, fullMark: 100 },
  ],
  statusDistribution: [
    { name: "Validated", value: 82, count: 1024, color: "#10B981" },
    { name: "Needs Review", value: 15, count: 187, color: "#F59E0B" },
    { name: "Failed", value: 3, count: 37, color: "#EF4444" },
  ],
  topEnrichedFields: [
    { field: "Rated RPM / Slip", count: 412, confidenceAvg: 81 },
    { field: "Thermal Protection Sensor", count: 345, confidenceAvg: 76 },
    { field: "Efficiency IE Subclass", count: 289, confidenceAvg: 88 },
    { field: "Mounting Flange Dimension", count: 234, confidenceAvg: 84 },
    { field: "Ingress Protection (IP)", count: 190, confidenceAvg: 93 },
  ]
};
