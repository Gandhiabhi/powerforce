export interface VertivCatalogDetail {
  about: string;
  features: string[];
  specs: Array<[string, string]>;
}

export const vertivCatalogSpecs: Record<string, VertivCatalogDetail> = {
  "liebert-exs-10-80kva": {
    about:
      "Compact design and improved performances. The new Liebert® EXS™ is a monolithic transformer-free UPS which brings exceptional features for mission-critical applications. Its extraordinary double conversion efficiency up to 96.2% ensures...",
    features: ["Financial and Insurance", "Data Center/Colocation/Hosting", "Retail and Wholesale"],
    specs: [
      ["Vertiv Catalog Title", "Liebert® EXS™ 10-80kVA"],
      ["Models", "Liebert® EXS™ 10-20kVA"],
      ["Power Rating", "10, 15, 20kVA"],
      ["Input Voltage Range", "380/400/415 (three-phase + N + PE)"],
      ["Output Voltage Range", "380/400/415 (three-phase + N + PE) or 220/230/240"],
      ["Efficiency", "Up to 99.3%"],
      ["Height", "1300 mm"],
      ["Width", "335 mm"],
      ["Depth", "650 mm"],
      ["Weight", "85 kgs"],
      [
        "Key Features / Applications",
        "Financial and Insurance; Data Center/Colocation/Hosting; Retail and Wholesale",
      ],
    ],
  },
  "vertiv-liebert-ita2-ups-1-3-kva": {
    about:
      "The Vertiv™ Liebert® ITA2 (1-3 kVA) series is a full-featured transformer-free UPS designed to offer compact, efficient, and reliable power to modern sensitive electronic equipment.",
    features: [
      "Vertiv™ Liebert® ITA2 1 kVA",
      "Vertiv™ Liebert® ITA2 2 kVA",
      "Vertiv™ Liebert® ITA2 3 kVA",
      "Vertiv-liebert-ita2-1-3-kva-manual",
    ],
    specs: [
      ["Vertiv Catalog Title", "Vertiv™ Liebert® ITA2 UPS 1-3 kVA"],
      ["Models", "Vertiv™ Liebert® ITA2 1 kVA"],
      ["Power Rating", "1 kVA"],
      ["Input Voltage Range", "176 Vac to 288 Vac at full load"],
      ["Output Voltage Range", "220 Vac/230"],
      ["Efficiency", "92%"],
      ["Height", "85 mm"],
      ["Width", "430 mm"],
      ["Depth", "400 mm"],
      ["Weight", "15.6 Kg"],
      [
        "Key Features / Applications",
        "Vertiv™ Liebert® ITA2 1 kVA; Vertiv™ Liebert® ITA2 2 kVA; Vertiv™ Liebert® ITA2 3 kVA; Vertiv-liebert-ita2-1-3-kva-manual",
      ],
    ],
  },
  "vertiv-trinergy-3-phase-large-ups-1500-2000-kw-400v-ce": {
    about:
      "The Vertiv™ Trinergy™ UPS is a high-capacity UPS with maximized reliability and resilience, modular architecture, and high efficiency. It is ideal for the demanding requirements of large-scale applications such as AI. It can handle rapid...",
    features: [
      "MAXIMIZED RELIABILITY & RESILIENCE: It is designed to endure extreme electrical challenges and ensure continuous power quality and availability.",
      "EMPOWERING HIGH-DENSITY APPLICATIONS: It delivers more power in a single block, ideal to support large-scale data centers for Artificial Intelligence (AI) and High-Performance Computing (HPC) applications.",
      "MULTI-MODULE DESIGN: Deploy modular power and scale with ease and speed to meet your needs.",
      "ENERGY SOURCE INTEGRATION: This UPS supports integration of various energy and backup power sources, such as lithium-ion and nickel-zinc.",
      "INCREASED EFFICIENCY: With up to 99% efficiency in dynamic online mode, it combines continuous availability and cost saving.",
      "GLOBAL AVAILABILITY: It is designed, manufactured, and tested for worldwide availability.",
      "Data Center/Colocation/Hosting",
      "Manufacturing",
    ],
    specs: [
      ["Vertiv Catalog Title", "Vertiv™ Trinergy™ 3-Phase Large UPS 1500-2000 kW 400V CE"],
      ["Models", "Vertiv™ Trinergy™ UPS 1500 kW CE 400V 3-Phase Modular Large UPS"],
      ["Power Rating", "1500kVA/1500kW"],
      ["Input Voltage Range", "400 (340 to 460), 3Ph+PE or 3Ph+N+PE​"],
      ["Output Voltage Range", "400 (380 to 415 selectable), 3Ph+PE or 3Ph+N+PE"],
      ["Efficiency", "≥ 97% Double Conversion VFI​ ≥ 99% Dynamic Online Mode"],
      ["Wiring", "Three and four wire electrical compatibility"],
      ["Height", "2013 mm"],
      ["Width", "4150 mm"],
      ["Depth", "1050 mm"],
      ["Weight", "4200 kgs"],
      [
        "Key Features / Applications",
        "MAXIMIZED RELIABILITY & RESILIENCE: It is designed to endure extreme electrical challenges and ensure continuous power quality and availability.; EMPOWERING HIGH-DENSITY APPLICATIONS: It delivers more power in a single block, ideal to support large-scale data centers for Artificial Intelligence (AI) and High-Performance Computing (HPC) applications.; MULTI-MODULE DESIGN: Deploy modular power and scale with ease and speed to meet your needs.; ENERGY SOURCE INTEGRATION: This UPS supports integration of various energy and backup power sources, such as lithium-ion and nickel-zinc.; INCREASED EFFICIENCY: With up to 99% efficiency in dynamic online mode, it combines continuous availability and cost saving.",
      ],
    ],
  },
  "vertiv-powerups-9000-high-performance-modular-ups-1250-1800kw-ce": {
    about:
      "The Vertiv™ PowerUPS 9000 is a high-power density, energy-efficient, and compact UPS system. It is designed to support IT applications for high-density applications, including space-constrained environments. It is available globally in UL...",
    features: [
      "FULL AI MODULE OPTION: Enable full charger capacity, smooth continuous power transfer, and full load sharing between mains and battery, providing advanced power smoothing.",
      "FAULT-RIDE THROUGH (FRT) CAPABILITY: Allow data centers to remain stable during grid disturbances.",
      "INNOVATIVE UPS CONTROL FEATURES: Include Battery Shield and Input Power Smoothing for UPS control of AI loads.",
      "HIGH EFFICIENCY: Achieve up to 97.5% double conversion efficiency and up to 99% with dynamic online mode.",
      "COMPACT FOOTPRINT: Manage space constraint while meeting increasing data center power demands with room to prefabricated deployment.",
      "IDEAL FOR HIGH-DENSITY APPLICATIONS: Support large-scale data centers.",
      "Banking, Financial and Insurance",
      "Data Center/Colocation/Hosting",
    ],
    specs: [
      [
        "Vertiv Catalog Title",
        "Vertiv™ PowerUPS 9000: High Performance, Modular UPS 1250-1800kW CE",
      ],
      ["Models", "Vertiv™ PowerUPS 9000 UPS 1250kW CE"],
      ["Power Rating", "1250kW"],
      ["Input Voltage Range", "305-478"],
      ["Output Voltage Range", "380/400/415"],
      ["Efficiency", "Up to 97.5%"],
      ["Wiring", "3Ph + N + PE"],
      ["Height", "2000 mm"],
      ["Width", "2000mm"],
      ["Depth", "1000 mm"],
      ["Weight", "1729 kgs w/o BFD | 2026 kgs with BFD"],
      [
        "Key Features / Applications",
        "FULL AI MODULE OPTION: Enable full charger capacity, smooth continuous power transfer, and full load sharing between mains and battery, providing advanced power smoothing.; FAULT-RIDE THROUGH (FRT) CAPABILITY: Allow data centers to remain stable during grid disturbances.; INNOVATIVE UPS CONTROL FEATURES: Include Battery Shield and Input Power Smoothing for UPS control of AI loads.; HIGH EFFICIENCY: Achieve up to 97.5% double conversion efficiency and up to 99% with dynamic online mode.; COMPACT FOOTPRINT: Manage space constraint while meeting increasing data center power demands with room to prefabricated deployment.",
      ],
    ],
  },
  "vertiv-liebert-apm2-30-600kw": {
    about:
      "Introducing a next-generation modular and transformerless UPS design, Vertiv™ Liebert® APM2, a feature-rich high-power density UPS that brings exceptional and innovative features for mission-critical applications. Powered by latest...",
    features: [
      "Data Center/Colocation/Hosting",
      "Fire/Alarm/Security",
      "Manufacturing",
      "Transportation",
      "Seamlessly operates up to 50 °C with auto-derating above 40 °C",
      "Large, Intuitive 9-inch full color touchscreen HMI",
    ],
    specs: [
      ["Vertiv Catalog Title", "Vertiv™ Liebert® APM2 30-600kW"],
      ["Models", "Liebert® APM2 30-120 kW"],
      ["Power Rating", "30-120 kW"],
      ["Input Voltage Range", "380/400/415 V (3-phase 4-wire + N + PE)"],
      ["Output Voltage Range", "380/400/415 V (three-phase + N + PE)"],
      ["Efficiency", "up 97% in double conversion mode; >99% eco-mode"],
      ["Height", "1600 mm"],
      ["Width", "600 mm"],
      ["Depth", "800 mm"],
      ["Weight", "380 kg"],
      [
        "Key Features / Applications",
        "Data Center/Colocation/Hosting; Fire/Alarm/Security; Manufacturing; Transportation; Seamlessly operates up to 50 °C with auto-derating above 40 °C",
      ],
    ],
  },
  "vertiv-liebert-apm-plus": {
    about:
      "Introducing the all-new Liebert® APM Plus, a scalable, high-density, transformer-free UPS that delivers double conversion efficiency up to 97%, as well as impressive performance at a competitive operating cost compared to other UPS...",
    features: [
      "Banking, Financial and Insurance",
      "Retail and Wholesale",
      "Professional Services",
      "Data Center/Colocation/Hosting",
      "Liebert® APM Plus 50-250kVA",
    ],
    specs: [
      ["Vertiv Catalog Title", "Vertiv™ Liebert® APM Plus"],
      ["Models", "Liebert® APM Plus 50-250kVA"],
      ["Power Rating", "50-250kW"],
      ["Input Voltage Range", "380 / 400 / 415"],
      ["Output Voltage Range", "380 / 400 / 415"],
      ["Efficiency", "up 97% in double conversion mode; >99% eco-mode"],
      ["Height", "2000 mm"],
      ["Width", "600 mm"],
      ["Depth", "850 mm"],
      ["Weight", "447 kg"],
      [
        "Key Features / Applications",
        "Banking, Financial and Insurance; Retail and Wholesale; Professional Services; Data Center/Colocation/Hosting; Liebert® APM Plus 50-250kVA",
      ],
    ],
  },
  "vertiv-energycore-lithium-ion-battery-cabinets": {
    about:
      "The Vertiv™ EnergyCore Li5 and Li7 battery systems deliver high-density, lithium-ion energy storage designed for modern data centers. Purpose-built for critical backup and AI compute loads, they provide 10–15 years of reliable performance...",
    features: [
      "LOWER TCO: Its 10 to 15-year life span reduces replacements and operating costs.",
      "AI LOAD READY: It offers real-time State of Charge (SoC) for accurate runtime.",
      "SPACE-SAVING: Compact cabinets free up white space.",
      "FAST DEPLOYMENT: It is factory-built and pre-populated for quick installs.",
      "RELIABLE SAFETY: It is UL 9540A-tested with built-in protection.",
      "Data Center/Colocation/Hosting",
    ],
    specs: [
      ["Vertiv Catalog Title", "Vertiv™ EnergyCore Lithium-Ion Battery Cabinets"],
      ["Models", "Vertiv™ EnergyCore Li5 Lithium-Ion Battery Cabinet"],
      ["Power Rating", "146 kW - 263 kW"],
      ["Output Voltage Range", "17.3 kWh-31.1 kWh"],
      ["Height", "2000 mm"],
      ["Width", "600 mm"],
      ["Depth", "750 mm"],
      ["Weight", "400-590 kg"],
      [
        "Key Features / Applications",
        "LOWER TCO: Its 10 to 15-year life span reduces replacements and operating costs.; AI LOAD READY: It offers real-time State of Charge (SoC) for accurate runtime.; SPACE-SAVING: Compact cabinets free up white space.; FAST DEPLOYMENT: It is factory-built and pre-populated for quick installs.; RELIABLE SAFETY: It is UL 9540A-tested with built-in protection.",
      ],
    ],
  },
  "liebert-gxtmt-lx-3-x-3-10kva": {
    about:
      "The Liebert® GXTMT+ LX (3 X 3) is designed to be the most compact and reliable UPS. It's best-in-class efficiency, robustness, and simplified installation & operations offers protection and continuous power to your mission-critical...",
    features: [
      "True Online Double-conversion UPS",
      "Embraces the latest DSP processor which guarantees high performance",
      "Output power factor 0.9",
      "Active input power factor correction in all phases",
      "50 Hz/60 Hz frequency converter mode",
      "ECO mode operation for energy saving (ECO)",
      "Emergency power-off function (EPO)",
      "Generator compatible",
    ],
    specs: [
      ["Vertiv Catalog Title", "Liebert® GXTMT+ LX (3 X 3) 10KVA"],
      [
        "Key Features / Applications",
        "True Online Double-conversion UPS; Embraces the latest DSP processor which guarantees high performance; Output power factor 0.9; Active input power factor correction in all phases; 50 Hz/60 Hz frequency converter mode",
      ],
    ],
  },
  "vertiv-powerups-6000-industrial-6-200kva-400v-single-and-three-phase-ups": {
    about:
      "The Vertiv™ PowerUPS 6000 Industrial UPS system redefines versatility for C&I applications like manufacturing, transportation, logistics, cement, and oil and gas with a compact, single- or three-phase design (6–200 kVA). Engineered for...",
    features: [
      "C&I APPLICATIONS: It is an industrial grade UPS built on decades of global reliability and quality in Commercial & Industrial critical power applications.",
      "OPTIMAL PERFORMANCE: With an IP42 protection rating, it provides high performance even in harsh environmental conditions.",
      "RELIABLE OPERATION: It is designed for uninterrupted operational continuity with advanced IGBT technology.",
      "COMPACT FOOTPRINT: Its space-saving design makes it ideal for tight or space constrained locations.",
      "HIGH AVAILABILITY: Easily scale power capacity to meet growing demands while maintaining flexibility with a variety of compatible battery energy storage solutions.",
      "HIGH EFFICIENCY: The Vertiv™ PowerUPS 6000 Industrial delivers remarkable efficiency, which reduces energy consumption and drives greater operational cost savings.",
      "Chemical/Petrochemical (excl. Oil & Gas)",
      "Construction and Engineering",
    ],
    specs: [
      [
        "Vertiv Catalog Title",
        "Vertiv™ PowerUPS 6000 Industrial, 6-200kVA, 400V, Single and Three Phase UPS",
      ],
      ["Models", "Vertiv™ PowerUPS 6000 Industrial UPS, 6-40kVA, (1-Phase) 220V or (3-Phase) 400V"],
      ["Height", "1710 mm"],
      ["Width", "600 mm"],
      ["Depth", "850 mm"],
      ["Weight", "410-514kg / 430-523kg"],
      [
        "Key Features / Applications",
        "C&I APPLICATIONS: It is an industrial grade UPS built on decades of global reliability and quality in Commercial & Industrial critical power applications.; OPTIMAL PERFORMANCE: With an IP42 protection rating, it provides high performance even in harsh environmental conditions.; RELIABLE OPERATION: It is designed for uninterrupted operational continuity with advanced IGBT technology.; COMPACT FOOTPRINT: Its space-saving design makes it ideal for tight or space constrained locations.; HIGH AVAILABILITY: Easily scale power capacity to meet growing demands while maintaining flexibility with a variety of compatible battery energy storage solutions.",
      ],
    ],
  },
  "vertiv-liebert-gxe-6000va-ups": {
    about:
      "The Vertiv™ Liebert® GXE UPS is an online double conversion single phase UPS which offers power protection in an affordable and efficient system with deployment and operation flexibility. The unity output power factor (1.0) of the...",
    features: [
      "Remote monitoring capabilities with the optional network management cards or Vertiv Power Insight free download software",
      "Easy to manage and expand, thanks to its graphical and color LCD, hot-swappable user replaceable internal batteries, a flexible rack/tower form factor or the scalable runtime adding external battery cabinets",
      "Optimized energy consumption with its high efficiency in online mode (up to 94%) or the ECO model for even higher efficiency (up to 98%)",
      "Multiple remote monitoring options",
      "Easy to manage and expand",
      "Optimized energy consumption",
      "Full-color graphic LCD with gravity sensing orientation",
    ],
    specs: [
      ["Vertiv Catalog Title", "Vertiv™ Liebert® GXE 6000VA UPS"],
      [
        "Key Features / Applications",
        "Remote monitoring capabilities with the optional network management cards or Vertiv Power Insight free download software; Easy to manage and expand, thanks to its graphical and color LCD, hot-swappable user replaceable internal batteries, a flexible rack/tower form factor or the scalable runtime adding external battery cabinets; Optimized energy consumption with its high efficiency in online mode (up to 94%) or the ECO model for even higher efficiency (up to 98%); Multiple remote monitoring options; Easy to manage and expand",
      ],
    ],
  },
  "liebert-exm2": {
    about:
      "Vertiv™ Liebert® EXM2 is a monolithic UPS designed to address the rising need of highly reliable and efficient UPS for next-gen mid-size critical applications. Liebert EXM2 is equipped with three modes of operation and coupled with...",
    features: [
      "Banking, Financial and Insurance",
      "Data Center/Colocation/Hosting",
      "Manufacturing",
      "Retail and Wholesale",
      "Professional Services",
      "Transportation",
    ],
    specs: [
      ["Vertiv Catalog Title", "Liebert EXM2"],
      ["Models", "Liebert EXM2 100 kVA"],
      ["Input Voltage", "380 / 400 / 415"],
      ["Height", "1600 mm"],
      ["Width", "600 mm"],
      ["Depth", "850 mm"],
      ["Weight", "315 kgs"],
      [
        "Key Features / Applications",
        "Banking, Financial and Insurance; Data Center/Colocation/Hosting; Manufacturing; Retail and Wholesale; Professional Services",
      ],
    ],
  },
  "liebert-apm-30kw-300kw": {
    about:
      "The Liebert APM is the compact UPS system designed to protect small medium computer rooms, with maximum energy efficiency in minimum footprint. It features Flexpower technology, which incorporates distributed intelligence and scalable...",
    features: ["Banking, Financial and Insurance", "Retail and Wholesale"],
    specs: [
      ["Vertiv Catalog Title", "Liebert APM 30kW - 300kW"],
      ["Models", "Liebert APM 30kW - 150kW"],
      ["Power Rating", "30-150kVA"],
      ["Input Voltage", "380/400/415Vac, 3-phase and 4 -wire"],
      ["Output Voltage", "380/400/415Vac, 3-phase and 4 -wire"],
      ["Efficiency", "96% (On line mode), Up to 98% (Eco mode)"],
      ["Height", "2000 mm"],
      ["Width", "600 mm"],
      ["Depth", "1100 mm"],
      ["Weight", "263 kg"],
      ["Key Features / Applications", "Banking, Financial and Insurance; Retail and Wholesale"],
    ],
  },
  "liebert-apm-400kw-600kw": {
    about:
      "The Liebert APM UPS series is a transformer-free, on-line intuitive system that offers peak, top-notch availability and enables you to quickly increase the capacity without powering down or compromising on the connected equipment; all in...",
    features: [
      "Banking, Financial and Insurance",
      "Data Center/Colocation/Hosting",
      "Retail and Wholesale",
    ],
    specs: [
      ["Vertiv Catalog Title", "Liebert APM 400kW - 600kW"],
      ["Models", "Liebert APM 400-600 kVA"],
      ["Power Rating", "400-600 kW"],
      ["Input Voltage", "380/400/415 (three-phase and sharing neutral with"],
      ["Output Voltage", "380/400/415"],
      ["Height", "2000 mm"],
      ["Width", "1800 mm"],
      ["Depth", "1000 mm"],
      ["Weight", "928 kg - 1100kg"],
      [
        "Key Features / Applications",
        "Banking, Financial and Insurance; Data Center/Colocation/Hosting; Retail and Wholesale",
      ],
    ],
  },
  "liebert-hipulse-u-30kva-500kva": {
    about:
      "The Liebert Hipulse-UTM offers a reliable, scalable and user-friendly solution to ensure availability of various critical applications. The Liebert Hipulse-UTM offers protection to your investment, and provide lower cost of ownership...",
    features: ["Liebert HIPULSE-U 30kVA - 500kVA Brochure"],
    specs: [
      ["Vertiv Catalog Title", "Liebert HIPULSE-U 30kVA - 500kVA"],
      ["Key Features / Applications", "Liebert HIPULSE-U 30kVA - 500kVA Brochure"],
    ],
  },
  "liebert-gxt-mt-1-2-3kva": {
    about:
      "Liebert GXT MT+ Series systems is true double conversion online UPS systems designed to provide with a capacity of 1/2/3 kVA. Liebert GXT MT+ units feature total isolation of the load from the mains - isolating input and output sections,...",
    features: ["Data Center/Colocation/Hosting", "Construction and Engineering", "Manufacturing"],
    specs: [
      ["Vertiv Catalog Title", "Liebert GXT MT+ 1/2/3Kva"],
      ["Models", "GXT MT + CX 1 kVA"],
      ["Height", "220 mm"],
      ["Width", "145 mm"],
      ["Depth", "282 mm"],
      ["Weight", "9.8 kgs"],
      [
        "Key Features / Applications",
        "Data Center/Colocation/Hosting; Construction and Engineering; Manufacturing",
      ],
    ],
  },
  "liebert-gxt-mt-3x1-10-20kva": {
    about:
      "Liebert GXT MT+ Series systems is true double conversion online UPS systems designed to provide with a capacity of 6/10/20 kVA. Liebert GXT MT+ units feature total isolation of the load from the mains - isolating input and output sections...",
    features: [
      "IGBT Based Rectifier.",
      "True Online Double Conversion with DSP Control Technology for High Performance and Reliability.",
      "New Graphical LCD Display Provides UPS Data, Alarms and Helps in faults diagnostics and trouble shooting.",
      "Double Conversion Efficiency upto 90%.",
      "Active Input Power Factor Correction 0.99.",
    ],
    specs: [
      ["Vertiv Catalog Title", "Liebert GXT MT+ 3x1 10/20kVA"],
      [
        "Key Features / Applications",
        "IGBT Based Rectifier.; True Online Double Conversion with DSP Control Technology for High Performance and Reliability.; New Graphical LCD Display Provides UPS Data, Alarms and Helps in faults diagnostics and trouble shooting.; Double Conversion Efficiency upto 90%.; Active Input Power Factor Correction 0.99.",
      ],
    ],
  },
  "liebert-gxt-mt-ex-6kva-10kva": {
    about:
      "The Liebert® GXT MT+ EX 6-10 kVA is a transformer-free UPS designed to deliver compact, efficient, and reliable power for modern electronic devices. Its double-conversion online design ensures continuous, high-quality power even when the...",
    features: [
      "Ideal for critical applications such as IT and communication equipment, VoIP, small to medium data centers, server rooms, ATMs and more.",
      "IGBT Based Rectifier",
      "True Online Double Conversion with DSP Control Technology for High",
      "Performance and Reliability",
      "Graphical LCD Display Provides UPS Data, Alarms and Helps in faults diagnostics and trouble shooting",
    ],
    specs: [
      ["Vertiv Catalog Title", "Liebert® GXT MT+ EX 6kVA/10kVA"],
      [
        "Key Features / Applications",
        "Ideal for critical applications such as IT and communication equipment, VoIP, small to medium data centers, server rooms, ATMs and more.; IGBT Based Rectifier; True Online Double Conversion with DSP Control Technology for High; Performance and Reliability; Graphical LCD Display Provides UPS Data, Alarms and Helps in faults diagnostics and trouble shooting",
      ],
    ],
  },
  "liebert-aps-5kva-20kva": {
    about:
      "With the Liebert APS, you can maintain flexibility for the future and ensure the availability of your critical systems– all without sacrfiicing cost or energy efficiency.",
    features: ["Banking, Financial and Insurance", "Retail and Wholesale"],
    specs: [
      ["Vertiv Catalog Title", "Liebert APS 5kVA - 20kVA"],
      ["Models", "10 bay (No Transformer)!"],
      ["Input Voltage", "Depends on the 0/13 loading"],
      ["Output Voltage", "200/208/220/230/240 V AC"],
      ["Efficiency", "5/4.5, 10/9.5/13.5"],
      ["Height", "920"],
      ["Width", "440"],
      ["Depth", "712"],
      ["Key Features / Applications", "Banking, Financial and Insurance; Retail and Wholesale"],
    ],
  },
  "liebert-s600e-20kva": {
    about:
      "The Liebert S600E is a fully-digital, highly reliable, double conversion UPS solution that delivers clean and consistent power. This highly efficient solution is ideal for various deployments, whether it is IT racks, network closets,...",
    features: [
      "Data Center/Colocation/Hosting",
      "Liebert® S600E 10-20kVA User Manual.pdf",
      "Liebert ® S600E 10-20KVA (3in-3out) Brochure",
    ],
    specs: [
      ["Vertiv Catalog Title", "Liebert S600E, 20KVA"],
      [
        "Key Features / Applications",
        "Data Center/Colocation/Hosting; Liebert® S600E 10-20kVA User Manual.pdf; Liebert ® S600E 10-20KVA (3in-3out) Brochure",
      ],
    ],
  },
  "liebert-sx-60kva-200kva": {
    about:
      "Liebert SX™ features a full IGBT double conversion technology allowing it to provide extraordinary savings on installation and running costs, while at the same time providing first class load protection.",
    features: ["Liebert SX 60kVA", "Liebert SX 100kVA", "Liebert SX 80kVA", "Liebert SX 120kVA"],
    specs: [
      ["Vertiv Catalog Title", "Liebert SX 60kVA - 200kVA"],
      ["Models", "Liebert SX 60kVA"],
      ["Power Rating", "60kVA"],
      ["Input Voltage", "400 (3 ph + N(1))"],
      ["Output Voltage", "400 (380/415 Selectable, 3ph+N)"],
      ["Height", "1900 mm"],
      ["Width", "1900 mm"],
      ["Depth", "900 mm"],
      ["Weight", "400 kgs"],
      [
        "Key Features / Applications",
        "Liebert SX 60kVA; Liebert SX 100kVA; Liebert SX 80kVA; Liebert SX 120kVA",
      ],
    ],
  },
  "vertiv-hpl-lithium-ion-battery-energy-storage-system": {
    about:
      "Designed by data center experts for data center users, the Vertiv™ HPL battery cabinet brings you cutting edge lithium-ion battery technology to provide compelling savings on total cost of ownership, with longer battery life, lower...",
    features: ["Vertiv-HPL-Lithium-ion-DS-EN-NA-SL-70383-R0221-WEB.pdf"],
    specs: [
      ["Vertiv Catalog Title", "Vertiv™ HPL Lithium-Ion Battery Energy Storage System"],
      ["Key Features / Applications", "Vertiv-HPL-Lithium-ion-DS-EN-NA-SL-70383-R0221-WEB.pdf"],
    ],
  },
  "liebert-hipulse-ex-80kva-200kva": {
    about:
      "Hipulse-EX is carefully designed to maximize the availability of your critical loads to ensure that your business is protected against power failure or power quality problems. From reliability to availability, from scalability to...",
    features: [
      "Liebert HIPULSE EX 80kVA",
      "Liebert HIPULSE EX 120kVA",
      "Liebert HIPULSE EX 200kVA",
      "Liebert Hipulse EX 80-200kVA - Brochure - India English",
    ],
    specs: [
      ["Vertiv Catalog Title", "Liebert HIPULSE-EX 80kVA - 200kVA"],
      ["Models", "Liebert HIPULSE EX 80kVA"],
      ["Power Rating", "80kVA"],
      ["Input Voltage Range", "380/400/415Vac 3P-4Wire"],
      ["Output Voltage Range", "380/400/415V – 3 Phase with Neutral"],
      ["Height", "1900 mm"],
      ["Width", "900 mm"],
      ["Depth", "875 mm"],
      ["Weight", "750 kgs"],
      [
        "Key Features / Applications",
        "Liebert HIPULSE EX 80kVA; Liebert HIPULSE EX 120kVA; Liebert HIPULSE EX 200kVA; Liebert Hipulse EX 80-200kVA - Brochure - India English",
      ],
    ],
  },
  "liebert-apm-18kw-90kw": {
    about:
      "Prevent power interruptions and ensure the future flexibility and efficiency of your data center infrastructure with Liebert APM UPS.",
    features: [
      "Liebert APM 18kW",
      "Liebert APM 36kW",
      "Liebert® APM 18–90kVA - Brochure - India English",
    ],
    specs: [
      ["Vertiv Catalog Title", "Liebert APM 18kW - 90kW"],
      ["Models", "Liebert APM 18kW"],
      ["Power Rating", "18kW"],
      ["Input Voltage", "380/400/415Vac, 3-phase and 4 -wire"],
      ["Output Voltage", "380/400/415Vac, 3-phase and 4-wire"],
      ["Height", "2000 mm"],
      ["Width", "600 mm"],
      ["Depth", "1100 mm"],
      ["Weight", "228 kgs"],
      [
        "Key Features / Applications",
        "Liebert APM 18kW; Liebert APM 36kW; Liebert® APM 18–90kVA - Brochure - India English",
      ],
    ],
  },
  "vertiv-hpl-p1": {
    about:
      "The Vertiv™ HPL P1 is engineered to provide safe, reliable, and cost-effective high-power energy that improves critical infrastructure performance over traditional value-regulated lead-acid systems. The Vertiv HPL P1 offers powerful...",
    features: ["Vertiv HPL P1 Lithium-ion-Battery Energy Storage System Data Sheet"],
    specs: [
      ["Vertiv Catalog Title", "Vertiv™ HPL P1"],
      [
        "Key Features / Applications",
        "Vertiv HPL P1 Lithium-ion-Battery Energy Storage System Data Sheet",
      ],
    ],
  },
  "liebert-network-power-switch-i-and-ii": {
    about:
      "The NPS-I and NPS-II switches allow instantaneous transfer of load between two power sources. It can be used to ensure complete redundancy of power supply up to the last piece of wire. It useful in many applications where redundant power...",
    features: [
      "Data Center/Colocation/Hosting",
      "Liebert Network Power Switch I and II - NPS I R31",
      "Liebert Network Power Switch I and II - NPS I R32",
    ],
    specs: [
      ["Vertiv Catalog Title", "Liebert Network Power Switch I and II"],
      ["Models", "Liebert Network Power Switch I and II - NPS I R31"],
      ["Power Rating", "NPS I R31"],
      ["Efficiency", "> 99%"],
      ["Height", "132 mm"],
      ["Width", "440 mm"],
      ["Depth", "450mm"],
      ["Weight", "15 kg"],
      [
        "Key Features / Applications",
        "Data Center/Colocation/Hosting; Liebert Network Power Switch I and II - NPS I R31; Liebert Network Power Switch I and II - NPS I R32",
      ],
    ],
  },
  "liebert-network-power-switch": {
    about:
      "Vertiv's Liebert NPS provides rapid switching between two independent AC power sources, for uninterrupted operation of critical electronic equipment. Liebert NPS proven power switching technology allows dual AC power paths all the way up...",
    features: ["Data Center/Colocation/Hosting", "13_Liebert NPS_INDIA"],
    specs: [
      ["Vertiv Catalog Title", "Liebert Network Power Switch"],
      ["Key Features / Applications", "Data Center/Colocation/Hosting; 13_Liebert NPS_INDIA"],
    ],
  },
  "ibmu-battery-monitoring-unit": {
    about:
      "Introducing the IBMU, an Intelligent Battery Monitoring Unit designed to optimize the battery performance and improve reliability without placing your critical operations in jeopardy due to potentially deteriorated cell. The IBMU monitors...",
    features: [
      "Manufacturing",
      "Professional Services",
      "Retail and Wholesale",
      "Banking, Financial and Insurance",
    ],
    specs: [
      ["Vertiv Catalog Title", "IBMU Battery Monitoring Unit"],
      [
        "Key Features / Applications",
        "Manufacturing; Professional Services; Retail and Wholesale; Banking, Financial and Insurance",
      ],
    ],
  },
  "liebert-apm-ups-30-600-kw": {
    about:
      "The Liebert APM is a versatile and modular, transformer-free UPS designed to operate with a maximum energy efficiency of up to 96.3% for the protection of medium to large-sized business-critical applications.",
    features: ["Banking, Financial and Insurance", "Transportation"],
    specs: [
      ["Vertiv Catalog Title", "Liebert APM UPS, 30-600 kW"],
      ["Key Features / Applications", "Banking, Financial and Insurance; Transportation"],
    ],
  },
  "liebert-gxt-mt-1x1-6-10kva": {
    about:
      "Liebert GXT MT+ 6kVA is a full featured transformer free UPS designed to offer compact efficient and reliable power to power thirsty modern electronic gadgets.",
    features: [
      "IGBT Based Rectifier",
      "True Online Double Conversion with DSP Control Technology for High Performance and Reliability.",
      "New Graphical LCD Display Provides UPS Data, Alarms and Helps in Fault Diagnostics and Troubleshooting.",
      "Double Conversion Efficiency up to 91%.",
      "Active Input Power Factor Correction 0.99.",
    ],
    specs: [
      ["Vertiv Catalog Title", "Liebert GXT MT+ 1x1 6/10kVA"],
      [
        "Key Features / Applications",
        "IGBT Based Rectifier; True Online Double Conversion with DSP Control Technology for High Performance and Reliability.; New Graphical LCD Display Provides UPS Data, Alarms and Helps in Fault Diagnostics and Troubleshooting.; Double Conversion Efficiency up to 91%.; Active Input Power Factor Correction 0.99.",
      ],
    ],
  },
  "liebert-gxt-mt-cx-16a": {
    about:
      "Liebert GXT MT+ CX 16A is a true on-line UPS that delivers continuous, high-quality AC power to connected equipment with no interruption when transferring to battery. It provides protection from blackouts, Brownouts, sags, surges or noise...",
    features: [
      "IGBT Based Rectifier",
      "True Online Double Conversion with DSP Control Technology for High Performance and Reliability.",
      "New Graphical LCD Display Provides UPS Data, Alarms and Helps in faults diagnostic and trouble shooting.",
      "Double Conversion Efficiency upto 92%.",
      "Active Input Power Factor Correction 0.99.",
      "Remote monitoring is available through USB/RS232 and optional via dry contacts and SNMP",
      "The monitoring option software support TCP/IP with event log and analysis function",
      "Self-diagnosis and protection enable the auto shutdown of the client terminal or server auto shutdown of the client terminal or server under abnormal mains supply or when battery is over discharged",
      "Vertiv™ Liebert® IntelliSlot™ RDU120 Card (optional): allows remote monitoring through RJ45 & manages multiple UPS from anywhere through internet",
      "Data logging real time dynamic graphs of UPS data, warning notification via audible alarm, broadcast, mobile message, e-mail & SNMP traps",
      "Also supports optional environmental monitoring detector for temperature, humidity and smoke. Password security protection and remote access management",
    ],
    specs: [
      ["Vertiv Catalog Title", "Liebert GXT MT+ CX 16A"],
      ["Models", "GXT MT+ CX 16A"],
      ["Height", "333 mm"],
      ["Width", "145 mm"],
      ["Depth", "282 mm"],
      ["Weight", "5.6"],
      [
        "Key Features / Applications",
        "Remote monitoring is available through USB/RS232 and optional via dry contacts and SNMP; The monitoring option software support TCP/IP with event log and analysis function; Self-diagnosis and protection enable the auto shutdown of the client terminal or server auto shutdown of the client terminal or server under abnormal mains supply or when battery is over discharged; Vertiv™ Liebert® IntelliSlot™ RDU120 Card (optional): allows remote monitoring through RJ45 & manages multiple UPS from anywhere through internet; Data logging real time dynamic graphs of UPS data, warning notification via audible alarm, broadcast, mobile message, e-mail & SNMP traps",
      ],
    ],
  },
  "liebert-gxt-mtx-6kva": {
    about:
      "Liebert GXT MTX+ 6 kVA is a full featured Transformer based UPS designed to offer compact efficient and reliable power thirsty modern electronic gadgets.",
    features: [
      "IGBT Based Rectifier.",
      "True Online Double Conversion with DSP Control Technology for High Performance and Reliability.",
      "New Graphical LCD Display Provides UPS Data, Alarms and Helps in Fault Diagnostics and Troubleshooting.",
      "Double Conversion Efficiency up to 84%.",
      "ECO Mode Efficiency up to 94%.",
      "Active Input Power Factor Correction 0.99.",
    ],
    specs: [
      ["Vertiv Catalog Title", "Liebert GXT MTX+ 6KVA"],
      [
        "Key Features / Applications",
        "IGBT Based Rectifier.; True Online Double Conversion with DSP Control Technology for High Performance and Reliability.; New Graphical LCD Display Provides UPS Data, Alarms and Helps in Fault Diagnostics and Troubleshooting.; Double Conversion Efficiency up to 84%.; ECO Mode Efficiency up to 94%.",
      ],
    ],
  },
  "liebert-ita2-ups": {
    about: "Liebert ITA2 UPS Product Family Liebert ITA2 UPS Find Sales Contact",
    features: [],
    specs: [
      ["Vertiv Catalog Title", "Liebert ITA2 UPS"],
      ["Models", "ITA-05k00AL1102P00/ITA-05k00AE1102P00"],
      ["Height", "85 mm"],
      ["Width", "430 mm"],
      ["Depth", "450 mm"],
      ["Weight", "11 kgs"],
    ],
  },
  "liebert-s600d-3x1-10-20kva": {
    about:
      "The Liebert S600 is a fully-digital, highly reliable, double conversion UPS solution that delivers clean and consistent power. This highly efficient solution is ideal for various deployments, whether it's IT racks, network closets,...",
    features: ["S600 user manual_v2.pdf", "Liebert S600-BR-EN-IN.pdf"],
    specs: [
      ["Vertiv Catalog Title", "Liebert S600D 3x1 10/20kVA"],
      ["Models", "10KVA"],
      ["Power Rating", "10kVA (3in - 1out)"],
      ["Input Voltage Range", "176 -288VAC at 100% load; 100VAC - 288VAC at 50% l"],
      ["Output Voltage Range", "220/230/240VAC (single phase)"],
      ["Height", "700 mm"],
      ["Width", "550 mm"],
      ["Depth", "620 mm"],
      ["Weight", "138 kgs"],
      ["Key Features / Applications", "S600 user manual_v2.pdf; Liebert S600-BR-EN-IN.pdf"],
    ],
  },
  "liebert-gxt-mt-cxi": {
    about:
      "Liebert® GXT MT+ CXi Series systems is true double conversion online UPS systems designed to provide with a capacity of 1/2/3 kVA. Liebert® GXT MT+ CXi units feature complete protection of the load against mains abnormalities, and making...",
    features: [
      "IGBT-based rectifier and inverter",
      "True Online Double Conversion with DSP control technology for high performance and reliability.",
      "New graphical LCD display provides UPS data, alarms, and helps in fault diagnostics and troubleshooting.",
      "Double conversion efficiency up to 90%.",
      "Active input power factor correction of 0.99.",
    ],
    specs: [
      ["Vertiv Catalog Title", "Liebert® GXT MT + CXi"],
      [
        "Key Features / Applications",
        "IGBT-based rectifier and inverter; True Online Double Conversion with DSP control technology for high performance and reliability.; New graphical LCD display provides UPS data, alarms, and helps in fault diagnostics and troubleshooting.; Double conversion efficiency up to 90%.; Active input power factor correction of 0.99.",
      ],
    ],
  },
  "liebert-gxt-mt-cx4-1k-sb-1-kva": {
    about:
      "Liebert® GXT MT+ CX4 1K SB systems is true double conversion online UPS systems designed to provide with a capacity of 1 kVA with inbuilt battery. Liebert GXT MT+ CX4 1K SB unit feature total isolation of the load from the mains -...",
    features: [
      "IGBT Based Rectifier.",
      "True Online Double Conversion with DSP Control Technology for High Performance and Reliability.",
      "New Graphical LCD Display Provides UPS Data, Alarms and Helps in faults diagnostics and trouble shooting.",
      "Double Conversion Efficiency upto 89%.",
      "Active Input Power Factor Correction 0.99.",
    ],
    specs: [
      ["Vertiv Catalog Title", "Liebert® GXT MT+ CX4 1K SB - 1 kVA"],
      ["Models", "GXT MT+ CX4 1K SB"],
      ["Height", "220 mm"],
      ["Width", "145 mm"],
      ["Depth", "397 mm"],
      ["Weight", "17 kg"],
      [
        "Key Features / Applications",
        "IGBT Based Rectifier.; True Online Double Conversion with DSP Control Technology for High Performance and Reliability.; New Graphical LCD Display Provides UPS Data, Alarms and Helps in faults diagnostics and trouble shooting.; Double Conversion Efficiency upto 89%.; Active Input Power Factor Correction 0.99.",
      ],
    ],
  },
  "liebert-powerbank-600-rt-3-x-1": {
    about:
      "In today's dynamic world, it is not enough for enterprises to have basic power protection. With digital trends constantly emerging and transforming the way you do business, business continuity is all the more vital. You simply cannot...",
    features: ["Powerbank RT 600_User Manual.pdf", "800x600-vertiv-liebert-ita2-rear.jpg"],
    specs: [
      ["Vertiv Catalog Title", "Liebert® Powerbank 600 RT 3 X 1"],
      [
        "Key Features / Applications",
        "Powerbank RT 600_User Manual.pdf; 800x600-vertiv-liebert-ita2-rear.jpg",
      ],
    ],
  },
  "vertiv-liebert-af4": {
    about:
      'Vertiv proudly introduces its first product line-up "Vertiv™ Liebert® AF4" an Active Harmonic Filter (AHF) to cater to the present industrial needs.',
    features: ["UM-IN-EN-AF4-V1-23-07 User Manual", "BR-IN-EN-AF4-V1-23-07"],
    specs: [
      ["Vertiv Catalog Title", "Vertiv™ Liebert® AF4"],
      ["Models", "100 A"],
      ["Height", "1000 / 1325 mm"],
      ["Width", "600 mm / 700 mm"],
      ["Depth", "640 mm / 750 mm"],
      ["Weight", "138 kg / 190 kg"],
      ["Key Features / Applications", "UM-IN-EN-AF4-V1-23-07 User Manual; BR-IN-EN-AF4-V1-23-07"],
    ],
  },
  "vertiv-liebert-gxe-6000": {
    about: "Vertiv™ Liebert® GXE 6000 Product Family Vertiv™ Liebert® GXE 6000 Find Sales Contact",
    features: [
      "Banking, Financial and Insurance",
      "Manufacturing",
      "Retail and Wholesale",
      "Transportation",
    ],
    specs: [
      ["Vertiv Catalog Title", "Vertiv™ Liebert® GXE 6000"],
      [
        "Key Features / Applications",
        "Banking, Financial and Insurance; Manufacturing; Retail and Wholesale; Transportation",
      ],
    ],
  },
  "vertiv-liebert-gxt-mt-ex-ups": {
    about: "Essential and Affordable UPS for High Performance Power Protection",
    features: [
      "Vertiv™ Liebert® GXT MT+ EX 2 kVA",
      "Vertiv™ Liebert® GXT MT+ EX 1 kVA",
      "Vertiv™ Liebert® GXT MT+ EX 3 kVA",
      "Final UM-IN(EX)-EN-GXTMTEX-V1-23-06",
    ],
    specs: [
      ["Vertiv Catalog Title", "Vertiv™ Liebert® GXT MT+ EX UPS"],
      ["Models", "Vertiv™ Liebert® GXT MT+ EX 2 kVA"],
      ["Height", "220 mm"],
      ["Width", "145 mm"],
      ["Depth", "397 mm"],
      ["Weight", "17 kg | 6.8 kg"],
      [
        "Key Features / Applications",
        "Vertiv™ Liebert® GXT MT+ EX 2 kVA; Vertiv™ Liebert® GXT MT+ EX 1 kVA; Vertiv™ Liebert® GXT MT+ EX 3 kVA; Final UM-IN(EX)-EN-GXTMTEX-V1-23-06",
      ],
    ],
  },
  "vertiv-liebert-ita2-30-40-kva": {
    about:
      "The Vertiv™ Liebert® ITA2 UPS offers economical, efficient and reliable three-phase power for critical loads under 40kVA. Use in a rackmount or tower configuration. This intelligent UPS has scalable battery runtimes, a high power factor,...",
    features: [
      "Banking, Financial and Insurance",
      "Data Center/Colocation/Hosting",
      "Manufacturing",
      "Retail and Wholesale",
    ],
    specs: [
      ["Vertiv Catalog Title", "Vertiv™ Liebert® ITA2 30 - 40 kVA"],
      ["Models", "ITA-05k00AL1102P00"],
      ["Power Rating", "5kVA"],
      ["Input Voltage", "220/230/240VAC 1-Phase, 2 Wire"],
      ["Output Voltage", "220/230/240 (1-phase)"],
      ["Efficiency", "Up to 95.5%"],
      [
        "Key Features / Applications",
        "Banking, Financial and Insurance; Data Center/Colocation/Hosting; Manufacturing; Retail and Wholesale",
      ],
    ],
  },
  "vertiv-liebert-mtp-ups": {
    about:
      "Introducing Vertiv Liebert MTP UPS, the ultimate power protection solution with its cutting-edge features and high performance, the Vertiv Liebert MTP UPS is the answer to all your critical power needs. With high efficiency and a compact...",
    features: [
      "Financial and Insurance",
      "Data Center/Colocation/Hosting",
      "Manufacturing",
      "Professional Services",
      "Retail and Wholesale",
      "Transportation",
    ],
    specs: [
      ["Vertiv Catalog Title", "Vertiv™ Liebert® MTP UPS"],
      [
        "Key Features / Applications",
        "Financial and Insurance; Data Center/Colocation/Hosting; Manufacturing; Professional Services; Retail and Wholesale",
      ],
    ],
  },
  "vertiv-powernexus-mv-ups-outdoor-medium-voltage-ups": {
    about:
      "The Vertiv™ PowerNexus MV UPS is an outdoor-rated, medium-voltage system that combines medium-voltage UPS, fault ride-through, and AI power smoothing in a single platform engineered to integrate with long-duration energy storage systems....",
    features: [
      "AI LOAD MANAGEMENT: Power smoothing reduces rapid load fluctuations to minimize grid disturbances.",
      "WHITE SPACE RECOVERY: All power conversion moves outdoors, allowing operators to recover valuable indoor building area for revenue-generating IT equipment.",
      "FAULT RIDE-THROUGH: It offers Fault Ride-Through, power smoothing, harmonic compensation, and reactive power support capabilities to protect both the facility and the grid from AI workload transients.",
      "PEAK EFFICIENCY AT SCALE: It provides up to 98.5% on-grid efficiency from line-interactive topology, reducing energy waste and operating costs at AI-scale power densities.",
      "REDUCED RELIANCE ON DIESEL GENERATORS: Long-duration battery-backed operation can reduce diesel-generator backup needs, supporting energy efficiency goals and helping lower operating costs.",
      "SIMPLIFIED AND FASTER DEPLOYMENT: A single-vendor skid architecture helps reduce coordination complexity across UPS, batteries, and other powertrain components, supporting faster deployment timelines.",
      "Data Center/Colocation/Hosting",
    ],
    specs: [
      ["Vertiv Catalog Title", "Vertiv™ PowerNexus MV UPS: Outdoor Medium-Voltage UPS"],
      [
        "Key Features / Applications",
        "AI LOAD MANAGEMENT: Power smoothing reduces rapid load fluctuations to minimize grid disturbances.; WHITE SPACE RECOVERY: All power conversion moves outdoors, allowing operators to recover valuable indoor building area for revenue-generating IT equipment.; FAULT RIDE-THROUGH: It offers Fault Ride-Through, power smoothing, harmonic compensation, and reactive power support capabilities to protect both the facility and the grid from AI workload transients.; PEAK EFFICIENCY AT SCALE: It provides up to 98.5% on-grid efficiency from line-interactive topology, reducing energy waste and operating costs at AI-scale power densities.; REDUCED RELIANCE ON DIESEL GENERATORS: Long-duration battery-backed operation can reduce diesel-generator backup needs, supporting energy efficiency goals and helping lower operating costs.",
      ],
    ],
  },
};

const vertivSlugAliases: Record<string, string> = {
  "vertiv-liebert-ita2": "vertiv-liebert-ita2-ups-1-3-kva",
  "vertiv-trinergy-cube": "vertiv-trinergy-3-phase-large-ups-1500-2000-kw-400v-ce",
  "vertiv-powerups-9000": "vertiv-powerups-9000-high-performance-modular-ups-1250-1800kw-ce",
  "vertiv-liebert-exm2": "liebert-exm2",
  "vertiv-liebert-apm2": "vertiv-liebert-apm2-30-600kw",
  "vertiv-energycore-lithium-ion": "vertiv-energycore-lithium-ion-battery-cabinets",
  "liebert-aps": "liebert-aps-5kva-20kva",
  "liebert-hipulse-u": "liebert-hipulse-u-30kva-500kva",
  "vertiv-powerups-9000-modular":
    "vertiv-powerups-9000-high-performance-modular-ups-1250-1800kw-ce",
  "liebert-apm": "liebert-apm-ups-30-600-kw",
  "liebert-gxt-mt-plus-cx": "liebert-gxt-mt-cx-16a",
  "liebert-gxt-mt-plus-20-kva": "liebert-gxt-mt-3x1-10-20kva",
  "liebert-ita2-5-20-kva": "liebert-ita2-ups",
  "liebert-80-enet": "liebert-sx-60kva-200kva",
  "vertiv-hpl-lithium-ion": "vertiv-hpl-lithium-ion-battery-energy-storage-system",
  "liebert-apm-150-300": "liebert-apm-30kw-300kw",
  "vertiv-battery-monitoring-unit": "ibmu-battery-monitoring-unit",
  "liebert-apm-30-150": "liebert-apm-18kw-90kw",
  "liebert-gxt-mt-plus-1-3-kva": "liebert-gxt-mt-1-2-3kva",
  "liebert-gxt-mt-plus-6-10-kva": "liebert-gxt-mt-1x1-6-10kva",
  "liebert-hipulse-e": "liebert-hipulse-ex-80kva-200kva",
  "liebert-powerbank-600": "liebert-powerbank-600-rt-3-x-1",
};

export function findVertivCatalogDetails(
  slug: string,
  name: string,
): VertivCatalogDetail | undefined {
  const norm = (s: string) =>
    s
      .toLowerCase()
      .replace(/[®™]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  const aliasKey = vertivSlugAliases[slug];
  if (aliasKey && vertivCatalogSpecs[aliasKey]) return vertivCatalogSpecs[aliasKey];
  if (vertivCatalogSpecs[slug]) return vertivCatalogSpecs[slug];
  const targetName = norm(name);
  if (vertivCatalogSpecs[targetName]) return vertivCatalogSpecs[targetName];
  return undefined;
}
