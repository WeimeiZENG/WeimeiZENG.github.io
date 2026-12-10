// content.js — Weimei Zeng 个人网站的全部内容。
// 字段说明见技能的 references/content-model.md。sources 里的 M/I 编号对应 _work/ 里的资料池和采访记录（不会显示在网站上）。
// 注意：这个文件会随网站一起发布，任何人都能下载。不公开的信息不要写进来。

window.SITE = {
  meta: {
    languages: ["en", "de", "zh"],
    review: ["de"],
    target: {
      role: { en: "AI product manager / AI process design", de: "AI Product Manager / AI-Prozessdesign", zh: "AI 产品经理 / AI 流程设计" }
    },
    style: "halley-rose",
    layout: "compact",
    sections: ["stories", "experience", "skills", "documents", "about"],
    updated: "2026-12-09"
  },

  basics: {
    name: "Weimei Zeng",
    label: {
      en: "Process Owner & Product Analyst",
      de: "Process Owner & Product Analyst",
      zh: "流程负责人兼产品分析师"
    },
    headline: {
      en: "I turn complex enterprise sales processes into reliable products — and increasingly into AI workflows that people can trust.",
      de: "Ich mache aus komplexen Vertriebsprozessen im Konzern verlässliche Produkte – und immer öfter KI-Workflows, denen Menschen vertrauen können.",
      zh: "我把复杂的企业销售流程做成可靠的产品，也越来越多地做成让人信得过的 AI 工作流。"
    },
    image: "assets/img/avatar.jpg",
    email: { value: "zengweimei@hotmail.com" },
    location: { city: { en: "Stuttgart", de: "Stuttgart", zh: "斯图加特" }, countryCode: "DE" },
    cv: { en: "assets/docs/cv-en.pdf", de: "assets/docs/cv-de.pdf", zh: "assets/docs/cv-zh.pdf" }
  },

  work: [
    {
      id: "dekra",
      short: "DEKRA",
      name: "DEKRA SE",
      url: "https://www.dekra.com",
      position: { en: "Process Owner & Product Analyst", de: "Process Owner & Product Analyst", zh: "流程负责人兼产品分析师" },
      type: "Vollzeit",
      location: { en: "Stuttgart", de: "Stuttgart", zh: "斯图加特" },
      startDate: "2023-05",
      summary: {
        en: "Business side of the global CRM product team: product development across the sales process, from accounts and contacts to opportunities, quotes and contracts — 30+ projects since 2023.",
        de: "Fachseite im globalen CRM-Produktteam: Produktentwicklung entlang des Vertriebsprozesses, von Accounts und Kontakten bis zu Opportunities, Angeboten und Verträgen – über 30 Projekte seit 2023.",
        zh: "在全球 CRM 产品团队中代表业务方：负责从客户、联系人到商机、报价和合同的整条销售流程的产品开发，2023 年以来参与了 30 多个项目。"
      },
      highlights: [
        {
          en: "Built a global quote management product from scratch; now live in 6 countries, with processing time reduced by up to 67%",
          de: "Globales Angebotsmanagement von null aufgebaut; heute in 6 Ländern live, Bearbeitungszeit um bis zu 67 % verkürzt",
          zh: "从零搭建全球报价管理产品，现已在 6 个国家上线，处理时间最多缩短 67%"
        },
        {
          en: "Process owner for opportunities, quotes and contracts since 2025",
          de: "Seit 2025 Process Owner für Opportunities, Angebote und Verträge",
          zh: "2025 年起担任商机、报价和合同流程的负责人"
        },
        {
          en: "Designed the human-in-the-loop process for an AI quoting workflow and evaluated AI agents for sales",
          de: "Human-in-the-Loop-Prozess für einen KI-Angebotsworkflow gestaltet und KI-Agenten für den Vertrieb bewertet",
          zh: "为 AI 报价工作流设计人工审核流程，并评估销售场景中的 AI 智能体"
        }
      ],
      skills: ["process-design", "product-ownership", "requirements", "uat", "agile", "data-analysis", "stakeholders", "compliance", "crm"],
      stories: ["quote-product", "process-data-loop", "ai-in-sales", "compliance-by-design"],
      sources: ["M01", "M02", "M13", "M15", "M16", "M17", "I17", "I22", "I24", "I35"]
    },
    {
      id: "applause",
      short: "Applause",
      name: "Applause GmbH",
      url: "https://www.applause.com",
      position: { en: "Intern, Sales Operations", de: "Praktikantin Sales Operations", zh: "销售运营实习生" },
      type: "Praktikum",
      location: { en: "Berlin", de: "Berlin", zh: "柏林" },
      startDate: "2022-02",
      endDate: "2022-08",
      summary: {
        en: "Sales operations for the European headquarters of a crowdtesting company.",
        de: "Sales Operations in der Europazentrale eines Crowdtesting-Unternehmens.",
        zh: "在一家众包测试公司的欧洲总部做销售运营。"
      },
      highlights: [
        {
          en: "Supported sales forecasting, KPI tracking and meeting preparation",
          de: "Vertriebsprognosen, KPI-Tracking und Meeting-Vorbereitung unterstützt",
          zh: "支持销售预测、KPI 跟踪和会议准备"
        },
        {
          en: "Streamlined the use of CRM and other sales tools and improved internal sales processes",
          de: "Nutzung von CRM und weiteren Vertriebstools vereinfacht und interne Vertriebsprozesse verbessert",
          zh: "简化 CRM 等销售工具的使用，改进销售部门的内部流程"
        }
      ],
      skills: ["data-analysis", "process-design", "crm", "stakeholders"],
      quotes: ["q-applause"],
      sources: ["M02", "M03"]
    },
    {
      id: "iris",
      short: "IRIS",
      name: "IRIS – Intelligent Research in Sponsoring",
      url: "https://www.iris.sport",
      position: { en: "Intern, Sales & Marketing", de: "Praktikantin Sales & Marketing", zh: "销售与市场实习生" },
      type: "Praktikum",
      location: { en: "Cologne", de: "Köln", zh: "科隆" },
      startDate: "2021-07",
      endDate: "2021-09",
      summary: {
        en: "Sales and marketing support at a sports-sponsoring analytics company (CEMS internship abroad).",
        de: "Vertriebs- und Marketingunterstützung bei einem Analyseunternehmen für Sportsponsoring (CEMS-Auslandspraktikum).",
        zh: "在一家体育赞助数据分析公司支持销售和市场工作（CEMS 海外实习）。"
      },
      highlights: [
        {
          en: "Led the evaluation of website lead-tracking tools; the company switched supplier based on my recommendation",
          de: "Bewertung von Website-Lead-Tracking-Tools geleitet; das Unternehmen wechselte auf meine Empfehlung den Anbieter",
          zh: "主导网站潜在客户跟踪工具的评估，公司根据我的建议更换了供应商"
        },
        {
          en: "Built CRM workflows, reports and dashboards",
          de: "CRM-Workflows, Reports und Dashboards erstellt",
          zh: "搭建 CRM 工作流、报表和看板"
        }
      ],
      skills: ["crm", "data-analysis", "stakeholders"],
      sources: ["M02", "M04", "M09"]
    },
    {
      id: "hilti",
      short: "Hilti",
      name: "Hilti",
      position: { en: "Student consultant", de: "Studentische Beraterin", zh: "学生顾问" },
      type: { en: "Student consulting project (CEMS)", de: "Studentisches Beratungsprojekt (CEMS)", zh: "学生咨询项目（CEMS）" },
      location: { en: "Helsinki", de: "Helsinki", zh: "赫尔辛基" },
      startDate: "2021-01",
      endDate: "2021-05",
      summary: {
        en: "CEMS business project with Hilti in Finland.",
        de: "CEMS-Business-Projekt mit Hilti in Finnland.",
        zh: "与 Hilti 芬兰合作的 CEMS 企业项目。"
      },
      highlights: [
        {
          en: "Developed a framework to improve productivity in the direct-sales function · grade A",
          de: "Framework zur Produktivitätssteigerung im Direktvertrieb entwickelt · Note A",
          zh: "为直销团队设计提升生产力的框架 · 成绩 A"
        }
      ],
      skills: ["process-design", "stakeholders"],
      sources: ["M02", "M06", "M07", "M09", "I37"]
    }
  ],

  education: [
    {
      id: "cologne",
      short: { en: "M.Sc. Cologne", de: "M.Sc. Köln", zh: "科隆大学硕士" },
      institution: { en: "University of Cologne", de: "Universität zu Köln", zh: "科隆大学" },
      url: "https://www.uni-koeln.de",
      studyType: { en: "Master of Science", de: "Master of Science", zh: "理学硕士" },
      area: { en: "International Management (CEMS MIM)", de: "International Management (CEMS MIM)", zh: "国际管理（CEMS MIM）" },
      startDate: "2019-10",
      endDate: "2022-09",
      score: { value: { en: "1.5", de: "1,5", zh: "1.5" }, scale: "DE" },
      honors: [
        { en: "CEMS Master's in International Management, awarded December 2022", de: "CEMS Master's in International Management, verliehen im Dezember 2022", zh: "CEMS 国际管理硕士，2022 年 12 月授予" },
        { en: "Exchange semester at Aalto University, Helsinki (2021)", de: "Auslandssemester an der Aalto University, Helsinki (2021)", zh: "芬兰赫尔辛基 Aalto 大学交换（2021）" }
      ],
      thesis: {
        title: "Augmented Reality – An Experimental Study",
        grade: { en: "1.7", de: "1,7", zh: "1.7" },
        story: "thesis-ar"
      },
      skills: ["research-methods"],
      stories: ["thesis-ar"],
      sources: ["M01", "M06", "M07", "M09", "M10"]
    },
    {
      id: "gdufs",
      short: { en: "B.A. Guangzhou", de: "B.A. Guangzhou", zh: "广外本科" },
      institution: { en: "Guangdong University of Foreign Studies", de: "Guangdong University of Foreign Studies", zh: "广东外语外贸大学" },
      url: "https://www.gdufs.edu.cn",
      studyType: { en: "Bachelor", de: "Bachelor", zh: "学士" },
      area: { en: "Business Administration", de: "Betriebswirtschaftslehre", zh: "工商管理" },
      startDate: "2015-09",
      endDate: "2019-06",
      score: { value: { en: "3.91 / 4.0", de: "3,91 / 4,0", zh: "3.91 / 4.0" }, scale: "GPA" },
      honors: [
        { en: "Exchange year at Audencia Business School, Nantes (2017–2018)", de: "Austauschjahr an der Audencia Business School, Nantes (2017–2018)", zh: "法国南特 Audencia 商学院交换（2017–2018）" },
        {
          en: "Thesis: a classification model for early warning of financial distress in listed IT companies (principal component analysis + linear discriminant analysis; 82.35% correctly classified on the study sample)",
          de: "Abschlussarbeit: Klassifikationsmodell zur Früherkennung finanzieller Schieflagen börsennotierter IT-Unternehmen (Hauptkomponentenanalyse + lineare Diskriminanzanalyse; 82,35 % korrekt klassifiziert in der Untersuchungsstichprobe)",
          zh: "毕业论文：信息技术业上市公司财务困境预警的分类模型（主成分分析 + 线性判别分析，在研究样本上判别正确率 82.35%）"
        }
      ],
      sources: ["M01", "M05", "M08", "M11", "I36"]
    }
  ],

  projects: [],

  journey: [
    { name: "GDUFS", place: { en: "Guangzhou", de: "Guangzhou", zh: "中国 · 广州" }, years: "2015–2019", label: { en: "Bachelor's", de: "Bachelor", zh: "本科" } },
    { name: "Audencia", place: { en: "Nantes", de: "Nantes", zh: "法国 · 南特" }, years: "2017–2018", label: { en: "Exchange", de: "Austausch", zh: "交换" } },
    { name: "Uni Köln", place: { en: "Cologne", de: "Köln", zh: "德国 · 科隆" }, years: "2019–2022", label: { en: "Master's", de: "Master", zh: "硕士" } },
    { name: "Aalto", place: { en: "Helsinki", de: "Helsinki", zh: "芬兰 · 赫尔辛基" }, years: "2021", label: { en: "Exchange", de: "Austausch", zh: "交换" } },
    { name: "DEKRA", place: { en: "Stuttgart", de: "Stuttgart", zh: "德国 · 斯图加特" }, years: "2023–", label: { en: "Product", de: "Produkt", zh: "产品" } }
  ],

  milestones: [
    {
      date: "2019-06",
      label: { en: "2019", de: "2019", zh: "2019" },
      title: { en: "B.A. Business Administration", de: "B.A. Betriebswirtschaftslehre", zh: "工商管理本科毕业" },
      text: { en: "Guangdong University of Foreign Studies", de: "Guangdong University of Foreign Studies", zh: "广东外语外贸大学" }
    },
    {
      date: "2022-09",
      label: { en: "2022", de: "2022", zh: "2022" },
      title: { en: "CEMS Master's in International Management", de: "CEMS Master's in International Management", zh: "CEMS 国际管理硕士毕业" },
      text: { en: "University of Cologne", de: "Universität zu Köln", zh: "科隆大学" }
    },
    {
      date: "2023-05",
      label: { en: "2023", de: "2023", zh: "2023" },
      title: { en: "Joined DEKRA", de: "Einstieg bei DEKRA", zh: "加入 DEKRA" },
      text: { en: "Product development across the sales process, and a new global quote product from scratch", de: "Produktentwicklung entlang des Vertriebsprozesses und ein neues globales Angebotsprodukt von null an", zh: "负责整条销售流程的产品开发，并从零开始做新的全球报价产品" },
      story: "quote-product"
    },
    {
      date: "2025-01",
      label: { en: "2025", de: "2025", zh: "2025" },
      title: { en: "Process owner", de: "Process Owner", zh: "成为流程负责人" },
      text: { en: "Opportunities, quotes and contracts; first AI evaluations", de: "Opportunities, Angebote und Verträge; erste KI-Bewertungen", zh: "负责商机、报价和合同流程；开始主导 AI 评估" },
      story: "process-data-loop"
    },
    {
      date: "2026-10",
      label: { en: "2026", de: "2026", zh: "2026" },
      title: { en: "AI in production", de: "KI im Produktivbetrieb", zh: "AI 投入生产" },
      text: { en: "Quote product live in 6 countries; AI quoting workflow in production", de: "Angebotsprodukt in 6 Ländern live; KI-Angebotsworkflow im Produktivbetrieb", zh: "报价产品在 6 个国家上线；AI 报价工作流投入生产使用" },
      story: "ai-in-sales"
    }
  ],

  stories: [
    {
      id: "quote-product",
      parent: "dekra",
      kind: "work",
      featured: true,
      title: {
        en: "From zero to a global quote product",
        de: "Von null zum globalen Angebotsprodukt",
        zh: "从零到一的全球报价产品"
      },
      standfirst: {
        en: "I was hired to build a global quote management product in Salesforce — from the first concept to rollouts across countries and business lines.",
        de: "Ich wurde eingestellt, um ein globales Angebotsmanagement in Salesforce aufzubauen – vom ersten Konzept bis zu Rollouts in vielen Ländern und Geschäftsbereichen.",
        zh: "我被招进公司，就是为了在 Salesforce 里搭建全球报价管理产品：从最初的概念，一直到在各个国家和业务线上线。"
      },
      role: {
        en: "Process owner & product analyst (business side of the product team)",
        de: "Process Owner & Product Analyst (Fachseite im Produktteam)",
        zh: "流程负责人兼产品分析师（产品团队中的业务方）"
      },
      period: { start: "2023-05" },
      problem: {
        en: "Each country and business line quoted in its own way, in local tools. Sales had no consistent, transparent path from opportunity to quote.",
        de: "Jedes Land und jeder Geschäftsbereich erstellte Angebote auf eigene Weise und in lokalen Tools. Dem Vertrieb fehlte ein einheitlicher, transparenter Weg von der Opportunity zum Angebot.",
        zh: "每个国家、每条业务线都用自己的方式、在本地工具里做报价，销售从商机到报价没有统一、透明的路径。"
      },
      actions: [
        {
          en: "Designed the new quoting process and service taxonomy, and refined the foundation with the delivery team before any rollout.",
          de: "Den neuen Angebotsprozess und die Leistungstaxonomie entworfen und die Basislösung vor dem ersten Rollout mit dem Delivery-Team verfeinert.",
          zh: "设计新的报价流程和服务分类体系，并在第一次上线前和交付团队一起打磨基础方案。"
        },
        {
          en: "Built test plans — functional, negative, regression, end-to-end and usability — so the foundation would hold for every later rollout.",
          de: "Testpläne erstellt – funktional, negativ, Regression, End-to-End und Usability –, damit die Basis für alle späteren Rollouts trägt.",
          zh: "制定全面的测试计划，包括功能、反向、回归、端到端和可用性测试，确保基础方案经得起之后的每一次上线。"
        },
        {
          en: "Ran fit/gap analyses to decide the rollout sequence, and led rollouts end to end: local requirements, templates, UAT and go/no-go input.",
          de: "Fit-Gap-Analysen für die Rollout-Reihenfolge durchgeführt und Rollouts durchgängig geleitet: lokale Anforderungen, Vorlagen, UAT und Go/No-Go-Empfehlung.",
          zh: "通过差距分析决定上线顺序，并全程主导上线：本地需求、模板、用户验收测试，以及是否上线的评估意见。"
        },
        {
          en: "Kept improving the product after go-live and extended it towards contracts and orders.",
          de: "Das Produkt nach dem Go-live laufend verbessert und in Richtung Verträge und Aufträge erweitert.",
          zh: "上线后持续优化产品，并把它延伸到合同和订单环节。"
        }
      ],
      outcome: {
        en: "The product is live in 6 countries, and processing time has been reduced by up to 67%.",
        de: "Das Produkt ist in 6 Ländern live, die Bearbeitungszeit wurde um bis zu 67 % verkürzt.",
        zh: "产品已在 6 个国家上线，处理时间最多缩短了 67%。"
      },
      metrics: [
        { value: "6", label: { en: "countries live", de: "Länder live", zh: "个国家上线" }, sources: ["I35"] },
        { value: { en: "up to −67%", de: "bis zu −67 %", zh: "最多 −67%" }, label: { en: "processing time", de: "Bearbeitungszeit", zh: "处理时间" }, sources: ["M01", "I16"] }
      ],
      media: [
        {
          src: "assets/img/stories/quote-flow.svg",
          type: "image",
          alt: {
            en: "Illustrative diagram: concept, foundation, fit/gap analysis, country rollouts and continuous improvement",
            de: "Illustrative Grafik: Konzept, Basislösung, Fit-Gap-Analyse, Länder-Rollouts und laufende Verbesserung",
            zh: "示意图：概念、基础方案、差距分析、各国上线和持续优化"
          },
          caption: {
            en: "How the product grew — illustrative, not a real system",
            de: "Wie das Produkt gewachsen ist – illustrativ, kein echtes System",
            zh: "产品是怎样一步步长起来的（示意图，非真实系统）"
          }
        }
      ],
      skills: ["process-design", "product-ownership", "requirements", "uat", "stakeholders", "crm"],
      sources: ["M01", "M13", "M15", "M16", "M17", "I16", "I24", "I35"]
    },
    {
      id: "process-data-loop",
      parent: "dekra",
      kind: "work",
      featured: true,
      title: {
        en: "Process → product → data → better process",
        de: "Prozess → Produkt → Daten → besserer Prozess",
        zh: "流程 → 产品 → 数据 → 更好的流程"
      },
      standfirst: {
        en: "My work runs in a loop: design the process, build it into the product, measure it with data, and use that data to improve the process again.",
        de: "Meine Arbeit ist ein Kreislauf: Prozess gestalten, ins Produkt bringen, mit Daten messen – und mit diesen Daten den Prozess wieder verbessern.",
        zh: "我的工作是一个闭环：设计流程，做进产品，用数据衡量，再用这些数据改进流程。"
      },
      role: {
        en: "Process owner for opportunities, quotes and contracts",
        de: "Process Owner für Opportunities, Angebote und Verträge",
        zh: "商机、报价和合同流程负责人"
      },
      period: { start: "2023-05" },
      problem: {
        en: "A global CRM grows complex: too many mandatory fields, duplicated local processes and uneven data quality across regions.",
        de: "Ein globales CRM wird schnell komplex: zu viele Pflichtfelder, doppelte lokale Prozesse und ungleiche Datenqualität zwischen den Regionen.",
        zh: "全球 CRM 很容易变得复杂：必填字段太多，各地流程重复，各地区的数据质量参差不齐。"
      },
      actions: [
        {
          en: "Defined KPIs for core sales processes and built dashboards to monitor them across all regions.",
          de: "KPIs für zentrale Vertriebsprozesse definiert und Dashboards aufgebaut, um sie in allen Regionen zu überwachen.",
          zh: "为核心销售流程定义 KPI，并搭建看板，监测所有地区的表现。"
        },
        {
          en: "Analysed problem areas and worked with subsidiaries in every region to fix root causes. Example: the share of open opportunities past their close date fell from about 40% to 20% within one quarter.",
          de: "Problemfelder analysiert und mit Gesellschaften in allen Regionen an den Ursachen gearbeitet. Beispiel: Der Anteil offener Opportunities mit überschrittenem Abschlussdatum sank innerhalb eines Quartals von etwa 40 % auf 20 %.",
          zh: "分析问题所在，和各地区的子公司一起从根源上解决。例如：超过关闭日期仍未关闭的商机比例，在一个季度内从约 40% 降到 20%。"
        },
        {
          en: "Consolidated local opportunity processes into one global model, and simplified screens based on field usage and user surveys.",
          de: "Lokale Opportunity-Prozesse zu einem globalen Modell zusammengeführt und Masken auf Basis von Feldnutzung und Nutzerumfragen vereinfacht.",
          zh: "把各地的商机流程整合成一个全球模型，并根据字段使用情况和用户调研简化页面。"
        },
        {
          en: "Migrated legacy automation to modern flows, deciding what to keep or retire, without disrupting daily operations.",
          de: "Alte Automatisierungen auf moderne Flows migriert und entschieden, was bleibt und was wegfällt – ohne den Tagesbetrieb zu stören.",
          zh: "把旧的自动化迁移到新的流程工具，逐个决定保留还是淘汰，同时不影响日常运营。"
        },
        {
          en: "Fixed data issues at the source — for example, traced a recurring data overwrite to an upstream integration job instead of patching the CRM.",
          de: "Datenprobleme an der Quelle gelöst – zum Beispiel ein wiederkehrendes Überschreiben von Daten bis zu einem vorgelagerten Integrationsjob zurückverfolgt, statt im CRM nachzubessern.",
          zh: "从源头解决数据问题：比如把一个反复出现的数据被覆盖问题，追查到上游的集成任务，而不是在 CRM 里打补丁。"
        }
      ],
      outcome: {
        en: "Clearer processes, a simpler CRM and data that regions can steer by.",
        de: "Klarere Prozesse, ein schlankeres CRM und Daten, mit denen die Regionen steuern können.",
        zh: "流程更清晰，CRM 更简洁，各地区也有了可以用来管理业务的数据。"
      },
      metrics: [
        { value: { en: "~40% → 20%", de: "~40 % → 20 %", zh: "约 40% → 20%" }, label: { en: "overdue opportunities, in one quarter", de: "überfällige Opportunities, in einem Quartal", zh: "超期未关闭商机，一个季度内" }, sources: ["I34", "I35"] }
      ],
      media: [
        {
          src: "assets/img/stories/data-loop.svg",
          type: "image",
          alt: {
            en: "Illustrative diagram of a loop: process, product, data, improve",
            de: "Illustrative Grafik eines Kreislaufs: Prozess, Produkt, Daten, Verbesserung",
            zh: "示意图：流程、产品、数据、改进组成的闭环"
          },
          caption: {
            en: "The loop I work in — illustrative",
            de: "Der Kreislauf, in dem ich arbeite – illustrativ",
            zh: "我的工作闭环（示意图）"
          }
        }
      ],
      skills: ["process-design", "data-analysis", "stakeholders", "crm"],
      sources: ["M01", "M13", "M15", "M16", "I22", "I34", "I35"]
    },
    {
      id: "ai-in-sales",
      parent: "dekra",
      kind: "work",
      featured: true,
      title: {
        en: "Putting AI into sales processes — with humans in the loop",
        de: "KI im Vertriebsprozess – mit Menschen im Loop",
        zh: "把 AI 用进销售流程，并让人留在环节里"
      },
      standfirst: {
        en: "Since 2025 I've been evaluating and shipping AI in sales processes — and deciding where it should not be used.",
        de: "Seit 2025 bewerte und bringe ich KI in Vertriebsprozesse – und entscheide auch, wo sie nicht eingesetzt werden sollte.",
        zh: "从 2025 年起，我一直在评估 AI、把 AI 用进销售流程，也判断哪些地方不该用 AI。"
      },
      role: {
        en: "Process owner & product analyst; business lead for AI evaluations",
        de: "Process Owner & Product Analyst; fachliche Leitung der KI-Bewertungen",
        zh: "流程负责人兼产品分析师；AI 评估的业务负责人"
      },
      period: { start: "2025-07" },
      problem: {
        en: "Quote requests arrive through several channels. Handling them manually is slow, but careless automation would damage master data and customer trust.",
        de: "Angebotsanfragen kommen über mehrere Kanäle. Manuell ist das langsam, doch unbedachte Automatisierung würde Stammdaten und Kundenvertrauen beschädigen.",
        zh: "报价请求从多个渠道进来。人工处理很慢，但草率的自动化会损害主数据和客户的信任。"
      },
      actions: [
        {
          en: "Designed the human-in-the-loop process for an AI quoting workflow by treating the AI like a new team member: a swimlane diagram with the AI, inside sales, sales reps and approvers, scenario by scenario. Humans confirm lead conversion (it becomes master data), approve account matches (no new duplicates), decide quote assignment (routing knowledge isn't in the system) and send the quote — the AI never sends quotes on its own.",
          de: "Den Human-in-the-Loop-Prozess für einen KI-Angebotsworkflow gestaltet und die KI dabei wie ein neues Teammitglied behandelt: ein Swimlane-Diagramm mit KI, Innendienst, Vertrieb und Freigebenden, Szenario für Szenario. Menschen bestätigen die Lead-Konvertierung (daraus werden Stammdaten), geben Account-Zuordnungen frei (keine neuen Dubletten), entscheiden über die Zuweisung des Angebots (das Wissen dafür steht nicht im System) und versenden das Angebot – die KI verschickt nie selbst ein Angebot.",
          zh: "为 AI 报价工作流设计人工审核流程，把 AI 当作一名新同事：画出 AI、内部销售、销售代表和审批人的泳道图，逐个场景定义分工。由人来确认线索转化（因为会变成主数据）、审核客户匹配（避免新增重复客户）、决定报价分配给谁（这些经验不在系统里），并发送报价。AI 从不自己把报价发给客户。"
        },
        {
          en: "Helped choose the model with evidence: from issues I found in testing, I defined what the evaluation had to look at; our developers then ran an automated comparison of 6 models × 10 cases × 3 runs, scoring technical reliability and content quality separately. The decision went to the most reliable model, and the test surfaced a failure pattern that earlier tests had missed.",
          de: "Die Modellwahl mit Evidenz unterstützt: Aus Problemen, die ich im Test gefunden hatte, habe ich festgelegt, worauf die Bewertung achten muss; unsere Entwickler führten dann einen automatisierten Vergleich mit 6 Modellen × 10 Fällen × 3 Durchläufen durch, getrennt nach technischer Zuverlässigkeit und inhaltlicher Qualität. Die Entscheidung fiel auf das zuverlässigste Modell, und der Test deckte ein Fehlermuster auf, das frühere Tests übersehen hatten.",
          zh: "用证据帮助选模型：根据我在测试中发现的问题，定义评估要重点看什么；开发同事据此跑了 6 个模型 × 10 个案例 × 3 次的自动对比，把技术可靠性和内容质量分开打分。最后选了最可靠的模型，测试还发现了一个之前的测试漏掉的故障模式。"
        },
        {
          en: "Supported the production launch and hypercare, and built the token-cost estimate and usage forecast.",
          de: "Den Produktivstart und die Hypercare begleitet und die Token-Kostenschätzung sowie die Nutzungsprognose erstellt.",
          zh: "支持生产上线和上线后的密集支持，并做了 token 成本估算和用量预测。"
        },
        {
          en: "Evaluated an AI agent inside the CRM and a voice-capture tool with side-by-side scorecards: retrieval, analysis, record creation, usability, data quality and limitations.",
          de: "Einen KI-Agenten im CRM und ein Tool für Spracherfassung mit direkten Vergleichs-Scorecards bewertet: Abruf, Analyse, Datensatzanlage, Usability, Datenqualität und Grenzen.",
          zh: "用并列对比的评分卡，评估 CRM 里的 AI 智能体和一款语音录入工具：信息检索、分析、创建记录、易用性、数据质量和局限。"
        },
        {
          en: "For one automation case, assessed an AI-agent approach and recommended rule-based automation instead: fully automated, more stable and cheaper.",
          de: "Für einen Automatisierungsfall einen KI-Agenten-Ansatz geprüft und stattdessen regelbasierte Automatisierung empfohlen: vollautomatisch, stabiler und günstiger.",
          zh: "在一个自动化场景中评估了 AI 智能体方案，最后建议改用规则自动化：完全自动、更稳定，也更便宜。"
        }
      ],
      outcome: {
        en: "The AI quoting workflow is in production and cuts handling time per request by about 80% (estimate). What I learned: a fixed workflow with prompts is often the right first step — predictable, fast and auditable. Agents earn their place where the path can't be fixed in advance.",
        de: "Der KI-Angebotsworkflow ist im Produktivbetrieb und verkürzt die Bearbeitungszeit pro Anfrage um etwa 80 % (Schätzung). Meine Erkenntnis: Ein fester Workflow mit Prompts ist oft der richtige erste Schritt – vorhersehbar, schnell und nachvollziehbar. Agenten lohnen sich dort, wo sich der Weg nicht vorab festlegen lässt.",
        zh: "AI 报价工作流已经投入生产，每个请求的处理时间缩短约 80%（估计）。我的体会：固定流程加提示词往往是正确的第一步，结果可预测、速度快、可追溯；智能体适合那些无法事先定好路径的场景。"
      },
      metrics: [
        { value: { en: "~80%", de: "~80 %", zh: "约 80%" }, label: { en: "less handling time per request (estimate)", de: "weniger Bearbeitungszeit pro Anfrage (Schätzung)", zh: "每个请求的处理时间减少（估计）" }, sources: ["I18", "I33", "I35"] },
        { value: "4", label: { en: "human checkpoints", de: "menschliche Kontrollpunkte", zh: "个人工审核点" }, sources: ["I12"] }
      ],
      media: [
        {
          src: "assets/img/stories/ai-hitl-swimlane.svg",
          type: "image",
          alt: {
            en: "Illustrative swimlane diagram: the customer requests a quote, the AI workflow interprets it and drafts the quote, a sales rep confirms the data, reviews, approves and sends it",
            de: "Illustratives Swimlane-Diagramm: Der Kunde fragt ein Angebot an, der KI-Workflow interpretiert die Anfrage und erstellt den Entwurf, ein Vertriebsmitarbeiter bestätigt die Daten, prüft, gibt frei und versendet",
            zh: "示意泳道图：客户发来报价请求，AI 工作流理解请求并起草报价，销售确认数据、审核、批准并发送"
          },
          caption: {
            en: "Where people stay in the loop — simplified and illustrative, not a real system",
            de: "Wo Menschen im Loop bleiben – vereinfacht und illustrativ, kein echtes System",
            zh: "人在哪些环节把关（简化示意图，非真实系统）"
          }
        }
      ],
      skills: ["ai-workflows", "hitl", "llm-eval", "process-design", "requirements", "uat", "crm"],
      sources: ["M01", "M15", "M16", "M17", "M20", "I05", "I11", "I12", "I15", "I18", "I23", "I33", "I35"]
    },
    {
      id: "compliance-by-design",
      parent: "dekra",
      kind: "work",
      featured: false,
      title: {
        en: "Compliance-aware process design",
        de: "Prozessdesign mit Blick auf Compliance",
        zh: "把合规设计进流程"
      },
      standfirst: {
        en: "Turning legal requirements into processes that people can actually run every day.",
        de: "Rechtliche Anforderungen in Prozesse übersetzen, die im Alltag wirklich funktionieren.",
        zh: "把法律要求变成大家每天真正能执行的流程。"
      },
      role: {
        en: "Process owner; business lead for the sanctions-screening rollout",
        de: "Process Owner; fachliche Leitung beim Rollout des Sanktionslisten-Screenings",
        zh: "流程负责人；制裁名单筛查上线的业务负责人"
      },
      period: { start: "2024-01" },
      problem: {
        en: "Compliance requirements such as sanctions screening, data protection and data retention only work if they fit into the daily sales process.",
        de: "Compliance-Anforderungen wie Sanktionslisten-Screening, Datenschutz und Aufbewahrungsfristen funktionieren nur, wenn sie in den täglichen Vertriebsprozess passen.",
        zh: "制裁名单筛查、数据保护、数据保留这些合规要求，只有融入日常销售流程才能真正落地。"
      },
      actions: [
        {
          en: "Turned an EU sanctions-screening requirement into a working CRM process — screening, match validation, flagging and downstream impact — with runbooks and training.",
          de: "Eine EU-Anforderung zum Sanktionslisten-Screening in einen funktionierenden CRM-Prozess übersetzt – Screening, Treffervalidierung, Kennzeichnung und Folgeprozesse – mit Ablaufbeschreibungen und Schulungen.",
          zh: "把欧盟制裁名单筛查的要求落地成 CRM 里可执行的流程：筛查、匹配验证、标记和下游影响，并配套操作手册和培训。"
        },
        {
          en: "Designed access and sharing processes with GDPR in mind.",
          de: "Zugriffs- und Freigabeprozesse unter Berücksichtigung der DSGVO gestaltet.",
          zh: "在设计访问和共享流程时把 GDPR 考虑进去。"
        },
        {
          en: "Defined business rules for data deletion and retention together with Legal.",
          de: "Gemeinsam mit der Rechtsabteilung fachliche Regeln für Datenlöschung und Aufbewahrung definiert.",
          zh: "和法务一起定义数据删除和保留的业务规则。"
        }
      ],
      outcome: {
        en: "Compliance built into the process instead of added on top.",
        de: "Compliance als Teil des Prozesses statt als Zusatz obendrauf.",
        zh: "合规成为流程的一部分，而不是事后加上去的额外步骤。"
      },
      skills: ["compliance", "process-design", "stakeholders"],
      sources: ["M01", "M15", "M16", "M17", "I35"]
    },
    {
      id: "building-with-ai",
      kind: "personal",
      featured: false,
      title: {
        en: "Building with AI myself",
        de: "Selbst mit KI bauen",
        zh: "自己动手用 AI 做东西"
      },
      standfirst: {
        en: "A RAG assistant, a habit app and a new way of doing product work.",
        de: "Ein RAG-Assistent, eine Gewohnheits-App und eine neue Art, Produktarbeit zu machen.",
        zh: "一个 RAG 问答助手、一个习惯打卡 App，以及一种新的产品工作方式。"
      },
      role: { en: "Builder, in my own time", de: "Selbst gebaut, in meiner Freizeit", zh: "业余时间自己做的" },
      period: { start: "2026-09" },
      problem: {
        en: "To design AI products well, I want to understand how they are built — not only how they are specified.",
        de: "Um KI-Produkte gut zu gestalten, will ich verstehen, wie sie gebaut werden – nicht nur, wie man sie spezifiziert.",
        zh: "想把 AI 产品设计好，我希望理解它们是怎样做出来的，而不只是会写需求。"
      },
      actions: [
        {
          en: "Built a RAG assistant in Python that answers questions about product-team ways of working: 8 knowledge documents, embeddings in a vector database, retrieval and re-ranking. Built for my own use.",
          de: "Einen RAG-Assistenten in Python gebaut, der Fragen zur Arbeitsweise von Produktteams beantwortet: 8 Wissensdokumente, Embeddings in einer Vektordatenbank, Retrieval und Re-Ranking. Für den eigenen Gebrauch.",
          zh: "用 Python 做了一个 RAG 问答助手，回答关于产品团队工作方法的问题：8 份知识文档，向量化后存进向量数据库，检索后再重新排序。自己在用。"
        },
        {
          en: "Built Little Days (Xiaorizi), a 24-day habit app for Android: requirements first, then built with AI coding tools, with tests and automatic builds.",
          de: "Little Days (Xiaorizi) gebaut, eine 24-Tage-Gewohnheits-App für Android: zuerst die Anforderungen, dann mit KI-Coding-Tools umgesetzt, mit Tests und automatischen Builds.",
          zh: "做了“小日子”（英文名 Little Days），一个 24 天的安卓习惯打卡 App：先写需求文档，再用 AI 编程工具做出来，带测试和自动打包。"
        },
        {
          en: "At work, product delivery is shifting: developers prototype fast with coding agents; I validate the prototype with stakeholders, then turn it into requirements and check them against the process before build and test.",
          de: "Im Job verändert sich die Produktentwicklung: Entwickler bauen mit Coding-Agenten schnell Prototypen; ich validiere sie mit den Stakeholdern, leite daraus die Anforderungen ab und prüfe sie gegen den Prozess, bevor gebaut und getestet wird.",
          zh: "在工作中，产品交付方式也在变：开发者用 AI 编程工具快速做出原型，我拿原型和业务方确认，再整理成需求文档，对照流程检查后才进入开发和测试。"
        }
      ],
      outcome: {
        en: "Hands-on understanding of retrieval, prompts and AI-assisted development — which makes me a better partner for engineers.",
        de: "Praktisches Verständnis von Retrieval, Prompts und KI-gestützter Entwicklung – das macht mich zu einer besseren Partnerin für Entwickler.",
        zh: "亲手理解了检索、提示词和 AI 辅助开发，这让我和工程师合作得更好。"
      },
      media: [
        {
          src: "assets/img/stories/xiaorizi-app-en.jpg",
          type: "image",
          alt: {
            en: "Home screen of the Little Days habit app (English version) with sleep, meal and exercise tiles",
            de: "Startbildschirm der Gewohnheits-App Little Days (englische Version) mit Kacheln für Schlaf, Essen und Bewegung",
            zh: "“小日子”App 首页（英文版），有睡眠、饮食和运动的打卡方块"
          },
          caption: {
            en: "Little Days: one tap per habit",
            de: "Little Days: ein Tipp pro Gewohnheit",
            zh: "“小日子”：点一下就完成打卡"
          }
        },
        {
          src: "https://github.com/WeimeiZENG/Advent-Calendar-for-Healthy-Routine",
          type: "link",
          alt: { en: "Little Days on GitHub", de: "Little Days auf GitHub", zh: "“小日子”的 GitHub 仓库" },
          caption: { en: "Code and requirements on GitHub", de: "Code und Anforderungen auf GitHub", zh: "GitHub 上的代码和需求文档" }
        }
      ],
      skills: ["rag", "python", "ai-workflows", "requirements"],
      sources: ["M18", "M19", "I06", "I07", "I08"]
    },
    {
      id: "thesis-ar",
      parent: "cologne",
      kind: "thesis",
      featured: false,
      title: {
        en: "Does AR change how we judge product quality?",
        de: "Verändert AR, wie wir Produktqualität beurteilen?",
        zh: "AR 会改变我们对产品质量的判断吗？"
      },
      standfirst: {
        en: "Master's thesis: an experiment comparing products shown in augmented reality with the real thing.",
        de: "Masterarbeit: ein Experiment, das Produkte in Augmented Reality mit dem echten Produkt vergleicht.",
        zh: "硕士论文：一项对比 AR 展示和真实商品的实验。"
      },
      role: { en: "Master's thesis", de: "Masterarbeit", zh: "硕士论文" },
      period: { start: "2022-03", end: "2022-09" },
      problem: {
        en: "Retailers increasingly use AR to help customers judge products. Does it change how people perceive product quality compared with seeing the real product?",
        de: "Händler setzen zunehmend AR ein, damit Kunden Produkte beurteilen können. Verändert das die wahrgenommene Produktqualität im Vergleich zum echten Produkt?",
        zh: "零售商越来越多地用 AR 帮顾客判断商品。和看实物相比，AR 会改变人们对产品质量的感知吗？"
      },
      actions: [
        {
          en: "Built a conceptual model from the literature, with narrative transportation as mediator and Big Five personality traits as moderators.",
          de: "Aus der Literatur ein Modell entwickelt, mit narrativer Transportation als Mediator und den Big-Five-Persönlichkeitsmerkmalen als Moderatoren.",
          zh: "根据文献建立概念模型：以叙事传输为中介变量，大五人格为调节变量。"
        },
        {
          en: "Ran an experiment with 157 participants, randomly assigned to an AR or a real-product condition.",
          de: "Ein Experiment mit 157 Teilnehmenden durchgeführt, zufällig einer AR- oder einer Realprodukt-Bedingung zugewiesen.",
          zh: "做了一项 157 人参与的实验，随机分到 AR 组和实物组。"
        },
        {
          en: "Coded open answers and tested the hypotheses with ordinal regression, ANOVA and moderated mediation analysis in SPSS.",
          de: "Offene Antworten kodiert und die Hypothesen mit ordinaler Regression, ANOVA und moderierter Mediationsanalyse in SPSS geprüft.",
          zh: "对开放式回答进行编码，并在 SPSS 中用有序回归、方差分析和调节中介分析检验假设。"
        }
      ],
      outcome: {
        en: "Perceived quality in AR was comparable to the real product, so AR can stand in for physical presentation. Grade 1.7.",
        de: "Die wahrgenommene Qualität in AR war mit dem echten Produkt vergleichbar – AR kann die physische Präsentation also ersetzen. Note 1,7.",
        zh: "AR 组和实物组对质量的感知相当，说明 AR 可以替代实物展示。论文成绩 1.7。"
      },
      metrics: [
        { value: "157", label: { en: "participants", de: "Teilnehmende", zh: "名参与者" }, sources: ["M10"] }
      ],
      skills: ["research-methods", "data-analysis"],
      sources: ["M06", "M10"]
    }
  ],

  skills: [
    {
      id: "process-design",
      name: { en: "Process design & KPIs", de: "Prozessdesign & KPIs", zh: "流程设计与 KPI" },
      category: "business",
      core: true,
      summary: {
        en: "From a student consulting project at Hilti to owning global sales processes at DEKRA.",
        de: "Vom studentischen Beratungsprojekt bei Hilti bis zur Verantwortung für globale Vertriebsprozesse bei DEKRA.",
        zh: "从 Hilti 的学生咨询项目，到在 DEKRA 负责全球销售流程。"
      }
    },
    {
      id: "product-ownership",
      name: { en: "Product ownership", de: "Product Ownership", zh: "产品负责" },
      category: "business",
      core: true,
      summary: {
        en: "Requirements, backlog, UAT and rollouts for a global CRM product; Professional Scrum Product Owner II.",
        de: "Anforderungen, Backlog, UAT und Rollouts für ein globales CRM-Produkt; Professional Scrum Product Owner II.",
        zh: "为全球 CRM 产品做需求、待办列表、用户验收测试和上线；持有 Professional Scrum Product Owner II 证书。"
      }
    },
    {
      id: "ai-workflows",
      name: { en: "AI workflow design & evaluation", de: "KI-Workflow-Design & Bewertung", zh: "AI 工作流设计与评估" },
      category: "ai",
      core: true,
      summary: {
        en: "Human-in-the-loop design, model evaluation and cost forecasting at work; RAG and AI-assisted builds in my own time.",
        de: "Human-in-the-Loop-Design, Modellbewertung und Kostenprognosen im Job; RAG und KI-gestützte Eigenprojekte in der Freizeit.",
        zh: "工作中做人工审核设计、模型评估和成本预测；业余时间做 RAG 和 AI 辅助开发的项目。"
      }
    },
    {
      id: "data-analysis",
      name: { en: "Data analysis & dashboards", de: "Datenanalyse & Dashboards", zh: "数据分析与看板" },
      category: "data",
      core: true,
      summary: {
        en: "From statistical models in both theses to KPI dashboards that steer sales processes across regions.",
        de: "Von statistischen Modellen in beiden Abschlussarbeiten bis zu KPI-Dashboards, mit denen Vertriebsprozesse über Regionen hinweg gesteuert werden.",
        zh: "从两篇毕业论文里的统计模型，到用来管理各地区销售流程的 KPI 看板。"
      }
    },
    { id: "requirements", name: { en: "Requirements engineering", de: "Requirements Engineering", zh: "需求工程" }, category: "business" },
    { id: "uat", name: { en: "Testing & UAT", de: "Tests & UAT", zh: "测试与用户验收" }, category: "business" },
    { id: "agile", name: { en: "Scrum & SAFe", de: "Scrum & SAFe", zh: "Scrum 与 SAFe" }, category: "business" },
    { id: "stakeholders", name: { en: "Stakeholder alignment", de: "Stakeholder-Abstimmung", zh: "干系人协调" }, category: "business" },
    { id: "compliance", name: { en: "Compliance-aware process design (GDPR, EU AI Act, sanctions screening)", de: "Compliance-bewusstes Prozessdesign (DSGVO, EU AI Act, Sanktionslisten)", zh: "有合规意识的流程设计（GDPR、欧盟 AI 法案、制裁名单筛查）" }, category: "business" },
    { id: "hitl", name: { en: "Human-in-the-loop design", de: "Human-in-the-Loop-Design", zh: "人工审核环节设计" }, category: "ai" },
    { id: "llm-eval", name: { en: "LLM evaluation", de: "LLM-Evaluierung", zh: "大模型评估" }, category: "ai" },
    { id: "rag", name: "RAG", category: "ai" },
    { id: "python", name: { en: "Python (basics)", de: "Python (Grundlagen)", zh: "Python（基础）" }, category: "engineering" },
    { id: "research-methods", name: { en: "Experimental research & statistics", de: "Experimentelle Forschung & Statistik", zh: "实验研究与统计" }, category: "research" },
    { id: "crm", name: { en: "CRM (Salesforce)", de: "CRM (Salesforce)", zh: "CRM（Salesforce）" }, category: "tools" }
  ],

  languages: [
    { language: { en: "Chinese (Mandarin, Cantonese)", de: "Chinesisch (Mandarin, Kantonesisch)", zh: "中文（普通话、粤语）" }, cefr: "native" },
    { language: { en: "English", de: "Englisch", zh: "英语" }, cefr: "C1", use: { en: "Working language", de: "Arbeitssprache", zh: "工作语言" } },
    { language: { en: "German", de: "Deutsch", zh: "德语" }, cefr: "B2" }
  ],

  certificates: [
    { id: "cert-agentforce", name: "Salesforce Certified Agentforce Specialist", issuer: "Salesforce", document: "doc-badge-agentforce", sources: ["M01", "I32"] },
    { id: "cert-pspo2", name: "Professional Scrum Product Owner II (PSPO II)", issuer: "Scrum.org", document: "doc-badge-pspo2", sources: ["M01", "I32"] },
    { id: "cert-google-data", name: "Google Data Analytics", issuer: "Google", sources: ["M02"] }
  ],

  awards: [],

  publications: [],

  quotes: [
    {
      id: "q-applause",
      text: {
        en: "“She always found excellent solutions for any problems which arose.”",
        de: "„Sie fand stets hervorragende Lösungen für alle auftretenden Probleme.“",
        zh: "“对于出现的任何问题，她总能找到出色的解决方案。”"
      },
      original: "en",
      author: "Applause GmbH",
      authorTitle: { en: "Internship reference, 2022", de: "Praktikumszeugnis, 2022", zh: "实习证明，2022 年" },
      consent: "not-needed",
      sources: ["M03"]
    }
  ],

  documents: [
    {
      id: "doc-badge-agentforce",
      title: { en: "Agentforce Specialist badge", de: "Agentforce-Specialist-Badge", zh: "Agentforce Specialist 徽章" },
      kind: "certificate",
      visibility: "public",
      file: "assets/img/badges/agentforce-specialist.png",
      thumbnail: "assets/img/badges/agentforce-specialist.png"
    },
    {
      id: "doc-badge-pspo2",
      title: { en: "PSPO II badge", de: "PSPO-II-Badge", zh: "PSPO II 徽章" },
      kind: "certificate",
      visibility: "public",
      file: "assets/img/badges/pspo-ii.png",
      thumbnail: "assets/img/badges/pspo-ii.png"
    }
  ],

  about: {
    text: {
      en: "I grew up in Guangdong and studied in France, Germany and Finland before settling in Stuttgart. What keeps me curious is the loop between how people work and the systems they work in — and lately, how AI changes both. Off-screen I hike, travel and write.",
      de: "Aufgewachsen bin ich in Guangdong, studiert habe ich in Frankreich, Deutschland und Finnland, bevor ich in Stuttgart angekommen bin. Mich fasziniert das Zusammenspiel zwischen der Art, wie Menschen arbeiten, und den Systemen, mit denen sie arbeiten – und seit Kurzem, wie KI beides verändert. Abseits des Bildschirms wandere, reise und schreibe ich.",
      zh: "我在广东长大，在法国、德国和芬兰读过书，后来定居斯图加特。让我一直保持好奇的，是人们的工作方式和他们所用系统之间的相互作用，以及最近 AI 怎样同时改变着这两者。工作之外，我喜欢徒步、旅行和写作。"
    },
    interests: [
      { en: "Hiking", de: "Wandern", zh: "徒步" },
      { en: "Travel", de: "Reisen", zh: "旅行" },
      { en: "Writing", de: "Schreiben", zh: "写作" }
    ],
    sources: ["M01", "M02", "I19", "I30", "I35"]
  },

  contact: {
    cta: {
      en: "I'd be glad to hear from you.",
      de: "Ich freue mich auf Ihre Nachricht.",
      zh: "期待你的消息。"
    },
    showEmail: true
  },

  ui: {}
};
