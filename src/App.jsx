import React, { useState } from 'react'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedIndustry, setSelectedIndustry] = useState(null)
  const [showContactForm, setShowContactForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    product: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    
    // Google Apps Script Web App URL
    const scriptURL = 'https://script.google.com/macros/s/AKfycbw4Py5UzwRxjAHbeYRd9rPbaFwF_bvODT_YSE7sMYR_BOBQA8GkBsaSAH530QYKxzINMA/exec'
    
    try {
      // Send data to Google Sheets
      const response = await fetch(scriptURL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })
      
      // Show success message
      setIsSubmitted(true)
      
      // Reset form after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false)
        setFormData({
          name: '',
          email: '',
          phone: '',
          product: '',
          message: ''
        })
      }, 5000)
      
    } catch (error) {
      console.error('Error submitting form:', error)
      alert('There was an error submitting your request. Please try again or contact us directly.')
    }
  }

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const industryDetails = {
    electronics: {
      title: "Electronics & Appliances",
      description: "Comprehensive EAC certification services for electronic devices and household appliances entering the EAEU market.",
      keyProducts: [
        "Household Appliances (e.g., refrigerators, washing machines, ovens, vacuum cleaners)",
        "Lighting Equipment (lamps, fixtures, LED lights)",
        "Electrical Hand Tools (drills, saws, electric screwdrivers)",
        "Computer and Telecommunication Equipment (computers, printers, scanners, telephones)",
        "Electronic Musical Instruments and Consumer Electronics"
      ],
      regulations: [
        "TR CU 004/2011: Safety Requirements for Low Voltage Equipment",
        "TR CU 020/2011: Electromagnetic Compatibility (EMC) of Technical Means",
        "TR CU 037/2016: Restriction of Hazardous Substances (RoHS) in Electrical and Electronic Equipment"
      ],
      services: [
        "Identification of applicable EAEU technical regulations (TR CU 004, 020, 037)",
        "Preparation of technical documentation and compliance dossier",
        "Product testing for electrical safety, EMC, and hazardous substances (RoHS)",
        "Drafting and submission of Declarations or Certificates of Conformity",
        "Guidance on affixing EAC mark on products, packaging, and documentation",
        "End-to-end advisory support throughout the EAC certification process"
      ],
      image: "/i1.png"
    },
    machinery: {
      title: "Machinery & Equipment",
      description: "Expert EAC certification services for machinery and industrial equipment ensuring compliance with EAEU technical regulations.",
      keyProducts: [
        "Woodworking Machines (household and industrial)",
        "Agricultural Machinery and Tractors",
        "Mechanized Tools and Workshop Equipment",
        "Construction Machinery and Earthmoving Equipment",
        "Mining Equipment and Conveyors",
        "Diesel Generators and Power Units",
        "Metalworking Machinery (milling, sawing, grinding tools)",
        "Welding Equipment",
        "Forklifts and Loading Machines",
        "Printing Machines and Industrial Automation Equipment",
        "Equipment for Trade, Catering, and Gastronomy",
        "Specialized equipment such as cranes, elevators, turbines, and railway infrastructure"
      ],
      regulations: [
        "TR CU 010/2011: Safety of Machinery and Equipment (general safety requirements)",
        "TR CU 031/2012: Safety of Agricultural and Forestry Vehicles and Trailers",
        "Other relevant TR CU regulations for specific machinery types (e.g., railway transport, elevators)"
      ],
      services: [
        "Identification of applicable EAEU technical regulations for machinery and equipment",
        "Preparation of technical documentation, safety assessments, and compliance dossiers",
        "Product testing including mechanical safety, explosion hazard, noise protection, fire hazard, and electromagnetic compatibility if applicable",
        "Drafting and submission of Declarations or Certificates of Conformity for machinery",
        "Guidance on affixing the EAC mark on machinery and related documentation",
        "End-to-end advisory support through the entire EAC certification process, including factory audits and production inspections"
      ],
      image: "/i2.png"
    },
    automotive: {
      title: "Automotive & Transport",
      description: "Complete EAC certification solutions for automotive and transport products ensuring compliance with EAEU safety and environmental standards.",
      keyProducts: [
        "Passenger Cars and Commercial Vehicles",
        "Automotive Spare Parts and Components",
        "Tires, Batteries, and Auto Electrical Equipment",
        "Motorcycles, Scooters, and Mopeds",
        "Agricultural and Forestry Tractors and Trailers",
        "Specialized Transport Equipment (buses, trailers, off-road vehicles)"
      ],
      regulations: [
        "TR CU 018/2011: Safety of Wheeled Vehicles (covers vehicle safety requirements)",
        "TR CU 020/2011: Electromagnetic Compatibility (EMC)",
        "TR CU 027/2012: Biodiversity Safety in Automotive Fuels",
        "TR CU 037/2016: Restriction on Hazardous Substances (RoHS) in automotive electrical/electronic equipment",
        "TR CU 010/2011: Safety of Machinery and Equipment (relevant for automotive machines and assembly lines)"
      ],
      services: [
        "Identification of relevant EAEU technical regulations for automotive products",
        "Preparation of complete technical documentation, declarations, or certificates for automotive safety and emission compliance",
        "Product testing in accredited laboratories for safety, emissions, EMC, and hazardous substances",
        "Support with vehicle type approval and spare parts certification",
        "Guidance on affixing the EAC mark correctly on vehicles, components, and packaging",
        "End-to-end assistance through the whole certification and renewal process"
      ],
      image: "/i3.png"
    },
    building: {
      title: "Building Materials",
      description: "Comprehensive EAC and GOST certification services for construction and building materials ensuring safety, quality, and regulatory compliance in the EAEU market.",
      keyProducts: [
        "Portland Cement, Slag Cement, Alumina",
        "Concrete and Mortar Mixes",
        "Construction Tiles, Ceramic and Porcelain",
        "Wood and Plastic Construction Products (doors, windows, panels)",
        "Floor Coverings (laminate, parquet, linoleum, tiles)",
        "Paints, Enamels, Varnishes, and Coatings",
        "Roofing Materials (metal, shingles, membranes)",
        "Insulation and Thermal Protection Materials",
        "Structural Steel and Metal Products",
        "Various Construction Elements and Finishing Materials"
      ],
      regulations: [
        "General Safety and Quality Regulations under EAEU Technical Regulations",
        "Fire Safety Certification and State Registration for certain materials",
        "GOST Certification and GOST Declaration as compulsory standards in Russia alongside EAC where applicable",
        "Sanitary and Hygienic Requirements for Construction and Finishing Materials"
      ],
      services: [
        "Product identification and classification under relevant EAEU technical regulations and GOST standards",
        "Preparation of technical dossiers including product descriptions, drawings, test records, and manuals",
        "Laboratory testing for fire safety, chemical composition, durability, and quality parameters",
        "Issuance of EAC certificates, EAC declarations, and GOST certificates depending on product category",
        "Support for State Registration Certification for sanitary and ecological compliance",
        "Guidance on correct marking with EAC and GOST marks on products and packaging",
        "End-to-end advisory and process management for market entry and ongoing compliance"
      ],
      image: "/i4.png"
    },
    toys: {
      title: "Toys & Children's Products",
      description: "Specialized EAC certification services for toys and children's products ensuring strict safety, quality, and hygiene standards for the EAEU market.",
      keyProducts: [
        "Children's Toys (intended for play by children under 14)",
        "Children's Clothing and Footwear",
        "Baby Food and Dairy Products for Young Children",
        "Childcare Articles (baby cribs, strollers, high chairs)",
        "Children's Furniture",
        "Sports and Playground Equipment for Children",
        "Personal Care Products for Children",
        "Child Safety Products (car seats, safety gates, helmets)",
        "Child-Friendly Electronics",
        "Toys with Electric Motors and Battery-Powered Toys"
      ],
      regulations: [
        "TR CU 008/2011: On Safety of Toys – Key regulation covering mechanical, chemical, and hygiene safety for toys, mandatory certification required",
        "TR EEU 042/2018: On Safety of Children's Playgrounds – Covers playground equipment like swings, slides, sandboxes",
        "TR CU 033/2013: On Safety of Milk and Milk Products – Pertains to baby food and dairy products for children",
        "TR EEU 044/2017: On Safety of Packaged Potable Water, including water for children's nutrition"
      ],
      certificationProcess: [
        "Mandatory EAC certification (certificate, not declaration) for toys and most children's products before entering EAEU markets",
        "Testing in accredited labs for safety parameters (mechanical strength, toxicity, flammability, hygiene)",
        "Product labeling must include EAC mark and Russian language instructions and warnings",
        "Risk assessment based on the age category and materials used",
        "Includes evaluation of packaging, instructions, and warning labels"
      ],
      services: [
        "Identification of applicable regulations for specific products",
        "Preparation and submission of compliance documentation",
        "Coordination of testing and laboratory analysis",
        "Drafting and registration of EAC Certificates of Conformity",
        "Assistance with product labeling and marking requirements",
        "End-to-end advisory and support throughout the certification process"
      ],
      image: "/i5.png"
    },
    ppe: {
      title: "Personal Protective Equipment",
      description: "Expert EAC certification for personal protective equipment ensuring worker safety and regulatory compliance across the EAEU market.",
      keyProducts: [
        "Protective Clothing and Suits (against mechanical, chemical, thermal, radiation hazards)",
        "Protective Gloves and Gauntlets",
        "Protective Footwear (oil-resistant, acid-resistant, anti-slip, thermal insulation)",
        "Safety Helmets and Headgear",
        "Eye and Face Protection (safety glasses, face shields)",
        "Respiratory Protection Equipment (filtering and insulating types)",
        "Hearing Protection Devices (earplugs, earmuffs)",
        "High Visibility Clothing",
        "Specialized PPE for electric arc, radiation, static electricity protection",
        "Comprehensive PPE Kits and Dermatological PPE"
      ],
      regulations: [
        "TR CU 019/2011: Safety of Personal Protective Equipment",
        "Mandates PPE products provide necessary protection against mechanical, chemical, radiation, temperature, electrical, biological, and other hazards",
        "Requires testing, factory inspections, and proper labeling",
        "Certification schemes vary by product risk and production scale"
      ],
      certificationProcess: [
        "Identification of applicable EAEU regulation and product risk category",
        "Preparation and submission of technical documentation, risk assessments, and test reports",
        "Testing in accredited laboratories for safety and performance parameters",
        "Factory audits for serial production approval",
        "Issuance of EAC Certificate of Conformity with required marking guidelines",
        "Registration in the official EAEU accreditation register essential for market access"
      ],
      benefits: [
        "Legal market access to all EAEU member states (Russia, Belarus, Kazakhstan, Armenia, Kyrgyzstan)",
        "Assurance of protection for workers against identified hazards",
        "Consumer and regulatory authority confidence in product safety and quality",
        "Compliance with harmonized EAEU safety requirements, reducing trade barriers"
      ],
      image: "/i6.png"
    },
    industrial: {
      title: "Industrial & Chemical Products",
      description: "Comprehensive EAC certification services for industrial and chemical products ensuring safety, environmental compliance, and regulatory adherence across the EAEU market.",
      keyProducts: [
        "Industrial Chemicals and Raw Materials",
        "Petrochemical Products and Fuels",
        "Mineral Fertilizers and Additives",
        "Paints, Varnishes, Adhesives, and Sealants",
        "Lubricants, Coolants, and Hydraulic Fluids",
        "Cleaning and Detergent Products",
        "Polymer and Plastic Raw Materials",
        "Medicines and Pharmaceutical Related Chemicals",
        "Specialty Chemicals for Industrial Applications"
      ],
      regulations: [
        "TR EEU 041/2017: On Safety of Chemical Products - establishes unified safety requirements, comparable to REACH in the EU",
        "TR CU 013/2011: Safety of Gasoline, Diesel, and Fuel Oil",
        "TR EEU 036/2016: Safety of Liquefied Hydrocarbon Gases",
        "TR EEU 045/2017: Safety of Mineral Oil Products",
        "TR EEU 039/2016: Safety of Mineral Fertilizers",
        "Other specific technical regulations depending on the product category"
      ],
      certificationProcess: [
        "Mandatory EAC certification or declaration depending on product risk and category",
        "Testing in accredited laboratories for safety, chemical composition, emissions, and environmental impact",
        "Comprehensive documentation including product description, safety data sheets (SDS), technical data, test reports",
        "State Registration may be required for certain chemicals with restricted or hazardous substances",
        "Proper labeling and EAC marking according to technical regulations and national standards"
      ],
      benefits: [
        "Ensures compliance with harmonized EAEU chemical safety regulations protecting health and environment",
        "Facilitates free trade and market access across Russia, Belarus, Kazakhstan, Armenia, and Kyrgyzstan",
        "Builds trust with regulatory authorities and consumers for safe chemical handling and use"
      ],
      image: "/i7.png"
    },
    furniture: {
      title: "Furniture & Home Goods",
      description: "Expert EAC certification for furniture and home goods ensuring safety, quality, and regulatory compliance across the EAEU market.",
      keyProducts: [
        "Household and office furniture including beds, chairs, tables, wardrobes, cabinets",
        "Children's furniture such as cribs and desks",
        "Mattresses and upholstered furniture",
        "Furniture for public spaces like schools and railway stations",
        "Home accessories and furnishings",
        "Lighting products integrated with furniture",
        "Doors, windows, and related construction fixtures",
        "Floor coverings and coatings"
      ],
      regulations: [
        "TR CU 025/2012: Safety of Furniture – covers mechanical strength, chemical safety, fire resistance, hygiene, and electrical safety where applicable",
        "Additional regulations for electrical components like TR CU 004/2011 (Low Voltage) and TR CU 020/2011 (EMC) when relevant",
        "Excludes furniture for medical, dental, veterinary, aviation, marine, rail, antique, or second-hand furniture"
      ],
      certificationProcess: [
        "Product classification based on characteristics like design, application, and technical specs",
        "Testing in accredited laboratories for mechanical, chemical, hygienic, fire, and electrical safety",
        "Issuance of EAC Certification or Declaration depending on product and production scale",
        "Proper labeling with EAC mark, assembly instructions, and manuals in Russian or an official EEU language",
        "Certification valid from 1 to 5 years according to product and certification type"
      ],
      benefits: [
        "Ensures compliance with unified EAEU safety standards protecting consumers and environment",
        "Facilitates legal and smooth market access across Russia, Belarus, Kazakhstan, Armenia, and Kyrgyzstan",
        "Increases trust and acceptance among consumers and regulatory authorities",
        "Simplifies customs clearance and reduces trade barriers"
      ],
      image: "/i8.png"
    },
    medical: {
      title: "Medical Devices",
      description: "Comprehensive EAC certification and state registration services for medical devices ensuring safety, quality, and regulatory compliance across the EAEU healthcare market.",
      keyProducts: [
        "Diagnostic Equipment (imaging, lab devices, analyzers)",
        "Medical Consumables (syringes, dressings, catheters)",
        "Therapeutic Devices and Rehabilitation Equipment",
        "Prosthetics and Orthopedic Devices",
        "Sterilization and Disinfection Equipment",
        "In-vitro Diagnostic Medical Devices",
        "Medical Software and Monitoring Equipment"
      ],
      regulations: [
        "Medical devices in the EAEU are regulated under a comprehensive framework including classification into 4 risk classes:",
        "Class 1: Low potential hazard (e.g., microscopes, scales)",
        "Class 2a: Moderate risk (e.g., laboratory equipment, lenses)",
        "Class 2b: High risk (e.g., defibrillators, X-ray machines)",
        "Class 3: Very high risk (implants, cardiac catheters)",
        "Certification follows the Rules of the Eurasian Economic Union (EEU) on Medical Products and Supplies"
      ],
      certificationProcess: [
        "State Registration is a prerequisite to market medical devices in EAEU",
        "Preparation of technical documentation, risk analysis, clinical and toxicological investigations",
        "Laboratory testing for safety, quality, and performance",
        "Review by the authorized body and approval based on risk class",
        "Issuance of Certificate of State Registration valid indefinitely in all EEU states",
        "Devices marked with special EAC MED mark, denoting compliance with EEU regulations"
      ],
      requirements: [
        "Must have an authorized representative within the EAEU",
        "Documents required include technical files, clinical data, risk assessments, labeling, and instructions in Russian or official languages",
        "Testing includes electromagnetic compatibility, biocompatibility, clinical safety, and more"
      ],
      benefits: [
        "Legal access to the combined market of Russia, Belarus, Kazakhstan, Armenia, and Kyrgyzstan",
        "Assurance of compliance with harmonized EEU medical safety standards",
        "Increased trust among healthcare providers and patients",
        "Facilitates customs clearance and regulatory acceptance"
      ],
      image: "/i9.png"
    }
  }

  return (
    <div className="app">
      {/* Navigation Header */}
      <header className="header">
        <div className="container">
          <nav className="navbar">
            <div className="logo">
              <img src="/2.png.png" alt="Logo" />
            </div>

            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
              <span></span>
              <span></span>
              <span></span>
            </button>

            <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
              <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
              <li><a href="#why-eac" onClick={() => setMenuOpen(false)}>Why EAC</a></li>
              <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
              <li><a href="#industries" onClick={() => setMenuOpen(false)}>Industries</a></li>
              <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
            </ul>

            <a href="#contact" className="tickets-btn">Get Quote</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="hero" id="home">
        <div className="container">
          <div className="hero-content">
            <div className="hero-left">
              <div className="hero-text">
                <div className="hero-badge">
                  Eurasian Conformity
                </div>
                <h1 className="hero-title">
                  EAC Mark: Your Gateway to Safe and Compliant Products in the EAEU
                </h1>
                <p className="hero-subtitle">
                  Ensuring your products meet rigorous safety and quality standards for seamless access across all Eurasian Economic Union markets.
                </p>
                <div className="hero-footer">
                  <div className="hero-stats">
                    <div className="stat-item">
                      <svg className="check-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="#9EF2A5" strokeWidth="2"/>
                        <path d="M8 12l3 3 5-5" stroke="#9EF2A5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <h3>Eurasian Conformity</h3>
                    </div>
                    <div className="stat-item">
                      <svg className="check-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="#9EF2A5" strokeWidth="2"/>
                        <path d="M8 12l3 3 5-5" stroke="#9EF2A5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <h3>Eurasian Conformity</h3>
                    </div>
                    <div className="stat-item">
                      <svg className="check-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="#9EF2A5" strokeWidth="2"/>
                        <path d="M8 12l3 3 5-5" stroke="#9EF2A5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <h3>Eurasian Conformity</h3>
                    </div>
                    <div className="stat-item">
                      <svg className="check-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="#9EF2A5" strokeWidth="2"/>
                        <path d="M8 12l3 3 5-5" stroke="#9EF2A5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <h3>Eurasian Conformity</h3>
                    </div>
                  </div>
                </div>
                <div className="hero-buttons">
                  <button onClick={() => setShowContactForm(true)} className="btn-primary">
                    Get a Free Quote 
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  <button onClick={() => setShowContactForm(true)} className="btn-secondary">
                    Contact Us
                  </button>
                </div>
              </div>
            </div>

            <div className="hero-right">
              <div className="hero-image-container">
                <img src="/EEURASIAN CONFORMITY.png" alt="EAEU Conformity" className="hero-image" />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Why EAC Section */}
      <section className="why-eac" id="why-eac">
        <div className="container">
          <h2 className="section-title">Why EAC Mark Certification Matters</h2>
          <p className="section-description">
            The EAC mark is not just a regulatory formality—it is your key to the Eurasian Economic Union (EAEU) market and a trusted symbol of quality, safety, and compliance recognized across multiple countries.
          </p>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <rect x="8" y="8" width="32" height="32" rx="4" stroke="#9EF2A5" strokeWidth="2"/>
                  <path d="M16 24l6 6 10-10" stroke="#9EF2A5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="feature-title">Mandatory Compliance</h3>
              <p className="feature-description">
                Required for a broad range of products sold in the five EAEU member countries: Russia, Belarus, Kazakhstan, Armenia, and Kyrgyzstan.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <path d="M24 8l-4 8h-8l6 6-2 8 8-4 8 4-2-8 6-6h-8z" stroke="#9EF2A5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="feature-title">Safety Standards</h3>
              <p className="feature-description">
                Indicates compliance with essential EAEU technical regulations for product safety, health, and environmental protection.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="24" r="16" stroke="#9EF2A5" strokeWidth="2"/>
                  <path d="M16 24h16M24 16v16" stroke="#9EF2A5" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <h3 className="feature-title">Free Movement</h3>
              <p className="feature-description">
                Enables free movement of products across all EAEU member states without trade barriers or additional certification requirements.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <rect x="10" y="12" width="28" height="24" rx="2" stroke="#9EF2A5" strokeWidth="2"/>
                  <path d="M18 20h12M18 28h8" stroke="#9EF2A5" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <h3 className="feature-title">Rigorous Certification</h3>
              <p className="feature-description">
                Unlike CE's self-declaration for many products, EAC certification often involves product testing, technical assessment, and sometimes factory inspections by accredited bodies.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="16" r="6" stroke="#9EF2A5" strokeWidth="2"/>
                  <path d="M12 36c0-6 5.4-10 12-10s12 4 12 10" stroke="#9EF2A5" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <h3 className="feature-title">Consumer Trust</h3>
              <p className="feature-description">
                The EAC mark builds consumer confidence in product safety and regulatory compliance across the EAEU market.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <path d="M8 24h12l4-8 4 16 4-8h12" stroke="#9EF2A5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="feature-title">Streamlined Trade</h3>
              <p className="feature-description">
                Facilitates smooth customs clearance and reduces regulatory obstacles when entering the EAEU market with fully compliant products.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries We Serve Section */}
      <section className="industries-section" id="industries">
        <div className="container">
          <h2 className="section-title">Industries We Serve</h2>
          <p className="section-description">
            Our EAC Mark certification services support diverse industries across the EAEU market, ensuring compliance and market access.
          </p>

          {!selectedIndustry ? (
            <div className="industries-grid">
              <div className="industry-card" onClick={() => setSelectedIndustry('electronics')}>
                <div className="industry-icon">
                  <img src="/i1.png" alt="Electronics & Appliances" className="industry-image" />
                </div>
                <h3 className="industry-title">Electronics & Appliances</h3>
              </div>

            <div className="industry-card" onClick={() => setSelectedIndustry('machinery')}>
              <div className="industry-icon">
                <img src="/i2.png" alt="Machinery & Equipment" className="industry-image" />
              </div>
              <h3 className="industry-title">Machinery & Equipment</h3>
            </div>

            <div className="industry-card" onClick={() => setSelectedIndustry('automotive')}>
              <div className="industry-icon">
                <img src="/i3.png" alt="Automotive & Transport" className="industry-image" />
              </div>
              <h3 className="industry-title">Automotive & Transport</h3>
            </div>

            <div className="industry-card" onClick={() => setSelectedIndustry('building')}>
              <div className="industry-icon">
                <img src="/i4.png" alt="Building Materials" className="industry-image" />
              </div>
              <h3 className="industry-title">Building Materials</h3>
            </div>

            <div className="industry-card" onClick={() => setSelectedIndustry('toys')}>
              <div className="industry-icon">
                <img src="/i5.png" alt="Toys & Children's Products" className="industry-image" />
              </div>
              <h3 className="industry-title">Toys & Children's Products</h3>
            </div>

            <div className="industry-card" onClick={() => setSelectedIndustry('ppe')}>
              <div className="industry-icon">
                <img src="/i6.png" alt="Personal Protective Equipment" className="industry-image" />
              </div>
              <h3 className="industry-title">Personal Protective Equipment</h3>
            </div>

            <div className="industry-card" onClick={() => setSelectedIndustry('industrial')}>
              <div className="industry-icon">
                <img src="/i7.png" alt="Industrial & Chemical Products" className="industry-image" />
              </div>
              <h3 className="industry-title">Industrial & Chemical Products</h3>
            </div>

            <div className="industry-card" onClick={() => setSelectedIndustry('furniture')}>
              <div className="industry-icon">
                <img src="/i8.png" alt="Furniture & Home Goods" className="industry-image" />
              </div>
              <h3 className="industry-title">Furniture & Home Goods</h3>
            </div>

            <div className="industry-card" onClick={() => setSelectedIndustry('medical')}>
              <div className="industry-icon">
                <img src="/i9.png" alt="Medical Devices" className="industry-image" />
              </div>
              <h3 className="industry-title">Medical Devices</h3>
            </div>
          </div>
          ) : (
            <div className="industry-detail">
              <button className="back-button" onClick={() => setSelectedIndustry(null)}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M12 16L6 10L12 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Back to Industries
              </button>
              
              <div className="detail-content">
                <div className="detail-content-inner">
                  <div className="detail-header">
                    <div className="detail-icon">
                      <img src={industryDetails[selectedIndustry]?.image} alt={industryDetails[selectedIndustry]?.title} className="industry-image" />
                    </div>
                    <h2 className="detail-title">{industryDetails[selectedIndustry]?.title}</h2>
                  </div>
                
                <p className="detail-description">{industryDetails[selectedIndustry]?.description}</p>
                
                {industryDetails[selectedIndustry]?.keyProducts && (
                  <div className="detail-list">
                    <h3 className="list-title">Key Products:</h3>
                    <ul className="services-list">
                      {industryDetails[selectedIndustry]?.keyProducts.map((item, index) => (
                        <li key={index}>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="10" stroke="#9EF2A5" strokeWidth="2"/>
                            <path d="M8 12l3 3 5-5" stroke="#9EF2A5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {industryDetails[selectedIndustry]?.regulations && (
                  <div className="detail-list">
                    <h3 className="list-title">Applicable Technical Regulations:</h3>
                    <ul className="services-list">
                      {industryDetails[selectedIndustry]?.regulations.map((item, index) => (
                        <li key={index}>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="10" stroke="#9EF2A5" strokeWidth="2"/>
                            <path d="M8 12l3 3 5-5" stroke="#9EF2A5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {industryDetails[selectedIndustry]?.certificationProcess && (
                  <div className="detail-list">
                    <h3 className="list-title">Certification Requirements & Process:</h3>
                    <ul className="services-list">
                      {industryDetails[selectedIndustry]?.certificationProcess.map((item, index) => (
                        <li key={index}>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="10" stroke="#9EF2A5" strokeWidth="2"/>
                            <path d="M8 12l3 3 5-5" stroke="#9EF2A5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {industryDetails[selectedIndustry]?.requirements && (
                  <div className="detail-list">
                    <h3 className="list-title">Requirements for Manufacturers:</h3>
                    <ul className="services-list">
                      {industryDetails[selectedIndustry]?.requirements.map((item, index) => (
                        <li key={index}>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="10" stroke="#9EF2A5" strokeWidth="2"/>
                            <path d="M8 12l3 3 5-5" stroke="#9EF2A5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {industryDetails[selectedIndustry]?.services && (
                  <div className="detail-list">
                    <h3 className="list-title">Services Provided:</h3>
                    <ul className="services-list">
                      {industryDetails[selectedIndustry]?.services.map((item, index) => (
                        <li key={index}>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="10" stroke="#9EF2A5" strokeWidth="2"/>
                            <path d="M8 12l3 3 5-5" stroke="#9EF2A5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {industryDetails[selectedIndustry]?.benefits && (
                  <div className="detail-list">
                    <h3 className="list-title">Benefits:</h3>
                    <ul className="services-list">
                      {industryDetails[selectedIndustry]?.benefits.map((item, index) => (
                        <li key={index}>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="10" stroke="#9EF2A5" strokeWidth="2"/>
                            <path d="M8 12l3 3 5-5" stroke="#9EF2A5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                <button className="quote-button" onClick={() => { setSelectedIndustry(null); setShowContactForm(true); }}>
                  Get Free Quote
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose EAC Section */}
      <section className="why-choose-section">
        <div className="why-choose-container">
          <h2 className="why-choose-title">Why EAC Certification is Important?</h2>
          
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <path d="M24 4L6 14V22C6 33 13 43 24 44C35 43 42 33 42 22V14L24 4Z" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M16 24L22 30L34 18" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="benefit-title">Unlock Market Access Across the EAEU</h3>
              <p className="benefit-description">EAC certification enables seamless entry into the entire Eurasian Economic Union, including Russia, Belarus, Kazakhstan, Armenia, and Kyrgyzstan—eliminating trade barriers and reducing customs delays.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="20" r="8" stroke="#9EF2A5" strokeWidth="2.5"/>
                  <path d="M8 40C8 31 15 24 24 24C33 24 40 31 40 40" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M30 16L34 12L38 16" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="benefit-title">Ensure Compliance & Build Trust</h3>
              <p className="benefit-description">Demonstrate your commitment to safety, quality, and regulatory standards, boosting customer confidence and establishing your brand as a trusted name in the region.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <path d="M6 14L24 4L42 14V30L24 40L6 30V14Z" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M24 4V40M6 14L24 24L42 14" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="benefit-title">Streamline Your Supply Chain</h3>
              <p className="benefit-description">One certification allows your products to circulate freely throughout all EAEU member countries, saving time and costs associated with multiple certifications.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <rect x="8" y="12" width="32" height="28" rx="2" stroke="#9EF2A5" strokeWidth="2.5"/>
                  <path d="M8 20H40M16 12V8M32 12V8" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M18 28L22 32L30 24" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="benefit-title">Reduce Regulatory Risks and Penalties</h3>
              <p className="benefit-description">Meet mandatory technical regulations effortlessly, avoiding fines, product recalls, and market entry barriers.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="24" r="16" stroke="#9EF2A5" strokeWidth="2.5"/>
                  <path d="M24 8V24L32 28" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M38 10L42 6M42 10L38 6" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="benefit-title">Enhance Product Credibility</h3>
              <p className="benefit-description">Display the recognized EAC mark to reassure customers and partners about your product's safety, quality, and compliance.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <circle cx="18" cy="18" r="12" stroke="#9EF2A5" strokeWidth="2.5"/>
                  <path d="M28 28L40 40" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M14 18H22M18 14V22" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </div>
              <h3 className="benefit-title">Save Time & Money</h3>
              <p className="benefit-description">Simplify certification procedures with a single process that covers multiple markets, accelerating your go-to-market strategy.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <path d="M24 44C35.046 44 44 35.046 44 24C44 12.954 35.046 4 24 4C12.954 4 4 12.954 4 24C4 35.046 12.954 44 24 44Z" stroke="#9EF2A5" strokeWidth="2.5"/>
                  <path d="M16 18L24 10L32 18M24 10V32" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="benefit-title">Ensure Long-term Market Presence</h3>
              <p className="benefit-description">Maintain continuous compliance and enjoy ongoing access to one of the fastest-growing markets in Eurasia.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <path d="M8 24L18 34L40 12" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="24" cy="24" r="18" stroke="#9EF2A5" strokeWidth="2.5"/>
                  <path d="M24 4L28 8M40 16L36 20" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="benefit-title">Gain Competitive Advantage</h3>
              <p className="benefit-description">EAC certification demonstrates your product's compliance with stringent safety and quality standards, giving you a competitive edge in the rapidly expanding Eurasian Economic Union market and helping you stand out from uncertified competitors.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="services-section" id="services">
        <div className="services-container">
          <h2 className="services-title">Our EAC Certification Services</h2>
          <p className="services-intro">
            We provide comprehensive, end-to-end EAC certification solutions designed to help your products gain seamless access to the Eurasian Economic Union (EAEU) market. Our expert team guides you at every step, ensuring compliance and fast market entry.
          </p>
          
          <h3 className="services-subtitle">Services We Offer:</h3>
          
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <path d="M12 8H36C38 8 40 10 40 12V36C40 38 38 40 36 40H12C10 40 8 38 8 36V12C8 10 10 8 12 8Z" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M16 8V4M32 8V4M8 16H40" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="24" cy="28" r="6" stroke="#9EF2A5" strokeWidth="2.5"/>
                </svg>
              </div>
              <h4 className="service-name">Regulation Identification</h4>
              <p className="service-description">We help you determine the specific EAEU technical regulations applicable to your product categories across diverse industries.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <path d="M28 4H12C10 4 8 6 8 8V40C8 42 10 44 12 44H36C38 44 40 42 40 40V16L28 4Z" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M28 4V16H40M16 24H32M16 32H32M16 16H20" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h4 className="service-name">Documentation Preparation</h4>
              <p className="service-description">Complete and accurate preparation of technical dossiers, compliance files, and product documentation in accordance with EAEU requirements.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <path d="M24 44C35.046 44 44 35.046 44 24C44 12.954 35.046 4 24 4C12.954 4 4 12.954 4 24C4 35.046 12.954 44 24 44Z" stroke="#9EF2A5" strokeWidth="2.5"/>
                  <path d="M24 16V24L30 28" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M18 8L14 4M30 8L34 4" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </div>
              <h4 className="service-name">Product Testing Coordination</h4>
              <p className="service-description">Liaise with accredited EAEU laboratories for all necessary product safety, quality, and performance testing including electrical safety, chemical compliance, mechanical and fire safety.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <rect x="8" y="12" width="32" height="32" rx="2" stroke="#9EF2A5" strokeWidth="2.5"/>
                  <path d="M16 12V8C16 6 18 4 20 4H28C30 4 32 6 32 8V12" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M18 24L22 28L30 20" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h4 className="service-name">Certification Application</h4>
              <p className="service-description">Manage submission, follow-up, and approval processes with authorized EAEU certification bodies for obtaining Certificates or Declarations of Conformity.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <rect x="4" y="8" width="40" height="32" rx="2" stroke="#9EF2A5" strokeWidth="2.5"/>
                  <path d="M4 18H44M12 8V4M36 8V4" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round"/>
                  <circle cx="16" cy="28" r="3" stroke="#9EF2A5" strokeWidth="2.5"/>
                  <circle cx="24" cy="28" r="3" stroke="#9EF2A5" strokeWidth="2.5"/>
                  <circle cx="32" cy="28" r="3" stroke="#9EF2A5" strokeWidth="2.5"/>
                </svg>
              </div>
              <h4 className="service-name">Factory Audits & Inspections</h4>
              <p className="service-description">Facilitate required manufacturing site inspections and audits to ensure ongoing compliance for serial production.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <rect x="12" y="8" width="24" height="36" rx="2" stroke="#9EF2A5" strokeWidth="2.5"/>
                  <path d="M16 16H32M16 22H28M16 28H32M16 34H24" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round"/>
                  <circle cx="36" cy="12" r="6" stroke="#9EF2A5" strokeWidth="2.5"/>
                  <path d="M33 12L35 14L39 10" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h4 className="service-name">Marking and Labeling Guidance</h4>
              <p className="service-description">Provide instructions on correct usage of the EAC mark on your product, packaging, and documentation to guarantee legal conformity.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <path d="M24 4V12M24 36V44M12 24H4M44 24H36" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round"/>
                  <circle cx="24" cy="24" r="12" stroke="#9EF2A5" strokeWidth="2.5"/>
                  <path d="M20 20L24 24L28 20" stroke="#9EF2A5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h4 className="service-name">Renewal & Compliance Support</h4>
              <p className="service-description">Continuous support for certificate renewals, regulatory updates, and re-certification to maintain uninterrupted market access.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Partner Section */}
      <section className="partner-section">
        <div className="partner-container">
          <h2 className="partner-title">Why Partner With Eurotech?</h2>
          
          <div className="partner-content-wrapper">
            <div className="partner-left">
              <div className="stair-card">
                <div className="stair-number">01</div>
                <div>
                  <h3 className="stair-title">Proven Expertise</h3>
                  <p className="stair-description">Proven expertise navigating the EAEU certification landscape</p>
                </div>
              </div>

              <div className="stair-card">
                <div className="stair-number">02</div>
                <div>
                  <h3 className="stair-title">Fast & Efficient</h3>
                  <p className="stair-description">Fast, efficient, and transparent certification process management</p>
                </div>
              </div>

              <div className="stair-card">
                <div className="stair-number">03</div>
                <div>
                  <h3 className="stair-title">Cross-Industry Experience</h3>
                  <p className="stair-description">Cross-industry experience covering electronics, machinery, medical devices, toys, chemicals, construction, automotive, and more</p>
                </div>
              </div>

              <div className="stair-card">
                <div className="stair-number">04</div>
                <div>
                  <h3 className="stair-title">Personalized Consultancy</h3>
                  <p className="stair-description">Personalized consultancy tailored to your product and business needs</p>
                </div>
              </div>

              <div className="stair-card">
                <div className="stair-number">05</div>
                <div>
                  <h3 className="stair-title">Commitment to Success</h3>
                  <p className="stair-description">Commitment to ensuring your successful market entry and regulatory compliance</p>
                </div>
              </div>
            </div>

              <div className="partner-right">
                <div className="partner-logo-container">
                  <img src="/2.png.png" alt="EuroTech Logo" className="partner-logo partner-logo-eurotech" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/3/36/EAC-black-on-white.gif" alt="EAC Logo" className="partner-logo partner-logo-eac" />
                </div>
              </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section with Embedded Form */}
      <section className="cta-section">
        <div className="cta-container-full">
          <h2 className="cta-title">Ready to expand your business across the Eurasian Economic Union?</h2>
          <p className="cta-subtitle">Contact us today to get started with your EAC certification journey.</p>
          
          <div className="cta-form-grid">
            {/* Left Side - Contact Info */}
            <div className="cta-left">
              <div className="cta-info-card">
                <h3 className="cta-info-title">Get in Touch</h3>
                <div className="cta-contact-items">
                  <div className="cta-contact-item">
                    <div className="cta-icon cta-icon-blue">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div>
                      <p className="cta-contact-label">Email us at</p>
                      <a href="mailto:n.khatri@eurotechworld.net" className="cta-contact-value">
                        n.khatri@eurotechworld.net
                      </a>
                    </div>
                  </div>
                  <div className="cta-contact-item">
                    <div className="cta-icon cta-icon-green">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div>
                      <p className="cta-contact-label">Call us now</p>
                      <a href="tel:+919056544487" className="cta-contact-value">
                        +91 90565 44487
                      </a>
                    </div>
                  </div>
                  <div className="cta-contact-item">
                    <div className="cta-icon cta-icon-whatsapp">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill="currentColor"/>
                      </svg>
                    </div>
                    <div>
                      <p className="cta-contact-label">WhatsApp us</p>
                      <a href="https://wa.me/919056544487" target="_blank" rel="noopener noreferrer" className="cta-contact-value">
                        +91 90565 44487
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="cta-benefits-card">
                <h4 className="cta-benefits-title">Why Choose Us?</h4>
                <ul className="cta-benefits-list">
                  <li className="cta-benefit-item">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M16.667 5L7.5 14.167 3.333 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span>Expert knowledge across all industries</span>
                  </li>
                  <li className="cta-benefit-item">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M16.667 5L7.5 14.167 3.333 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span>Fast turnaround times</span>
                  </li>
                  <li className="cta-benefit-item">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M16.667 5L7.5 14.167 3.333 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span>Comprehensive support throughout</span>
                  </li>
                  <li className="cta-benefit-item">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M16.667 5L7.5 14.167 3.333 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span>Competitive pricing</span>
                  </li>
                </ul>
              </div>

              <div className="cta-connect-card">
                <h4 className="cta-connect-title">Connect With Us</h4>
                <div className="cta-connect-options">
                  <a href="https://wa.me/919056544487" target="_blank" rel="noopener noreferrer" className="cta-connect-option">
                    <div className="cta-connect-icon cta-connect-whatsapp">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill="currentColor"/>
                      </svg>
                    </div>
                    <div className="cta-connect-content">
                      <h5>WhatsApp Chat</h5>
                      <p>Instant messaging support</p>
                    </div>
                  </a>
                  
                  <a href="tel:+919056544487" className="cta-connect-option">
                    <div className="cta-connect-icon cta-connect-call">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div className="cta-connect-content">
                      <h5>Direct Call</h5>
                      <p>Speak with our experts</p>
                    </div>
                  </a>
                  
                  <a href="https://mail.google.com/mail/?view=cm&fs=1&to=damnart.seo@gmail.com&su=EAC%20Certification%20Inquiry&body=Hello%2C%0A%0AI%20am%20interested%20in%20learning%20more%20about%20EAC%20certification%20services.%20Please%20provide%20me%20with%20more%20information.%0A%0AThank%20you!" target="_blank" rel="noopener noreferrer" className="cta-connect-option">
                    <div className="cta-connect-icon cta-connect-email">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-.904.732-1.636 1.636-1.636h.91L12 10.09l9.454-6.269h.91c.904 0 1.636.732 1.636 1.636z"/>
                      </svg>
                    </div>
                    <div className="cta-connect-content">
                      <h5>Email Us</h5>
                      <p>Send detailed inquiries</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="cta-right">
              <h3 className="cta-form-title">Get Your Free Quote</h3>
              
              {isSubmitted ? (
                <div className="cta-success">
                  <div className="cta-success-icon">
                    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                      <circle cx="32" cy="32" r="30" fill="#10B981" opacity="0.1"/>
                      <circle cx="32" cy="32" r="24" stroke="#10B981" strokeWidth="3"/>
                      <path d="M20 32l8 8 16-16" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h4 className="cta-success-title">Thank You for Your Request!</h4>
                  <p className="cta-success-text">
                    Your quote request has been successfully submitted. Our certification experts will review your requirements and get back to you within 24 hours.
                  </p>
                  
                  <div className="success-info-cards">
                    <div className="success-info-card">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <div>
                        <p className="success-info-label">Email Confirmation</p>
                        <p className="success-info-value">Check your inbox</p>
                      </div>
                    </div>
                    
                    <div className="success-info-card">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="#3b82f6" strokeWidth="2"/>
                        <path d="M12 6v6l4 2" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                      <div>
                        <p className="success-info-label">Response Time</p>
                        <p className="success-info-value">Within 24 hours</p>
                      </div>
                    </div>
                  </div>

                  <div className="success-actions">
                    <p className="success-actions-text">Need immediate assistance?</p>
                    <div className="success-contact-options">
                      <a href="https://wa.me/919056544487" target="_blank" rel="noopener noreferrer" className="success-contact-btn whatsapp-btn">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill="currentColor"/>
                        </svg>
                        WhatsApp
                      </a>
                      <a href="tel:+919056544487" target="_blank" rel="noopener noreferrer" className="success-contact-btn call-btn">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        Call Now
                      </a>
                    </div>
                  </div>
                  
                  <button onClick={() => setIsSubmitted(false)} className="success-close-btn">
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="cta-form">
                  <div className="cta-form-row">
                    <div className="cta-form-group">
                      <label htmlFor="cta-name" className="cta-label">Name *</label>
                      <input
                        type="text"
                        id="cta-name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleFormChange}
                        className="cta-input"
                        placeholder="Your full name"
                      />
                    </div>
                    <div className="cta-form-group">
                      <label htmlFor="cta-email" className="cta-label">Email *</label>
                      <input
                        type="email"
                        id="cta-email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleFormChange}
                        className="cta-input"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="cta-form-group">
                    <label htmlFor="cta-phone" className="cta-label">Phone *</label>
                    <input
                      type="tel"
                      id="cta-phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleFormChange}
                      className="cta-input"
                      placeholder="Your phone number"
                    />
                  </div>

                  <div className="cta-form-group">
                    <label htmlFor="cta-product" className="cta-label">Description of Product *</label>
                    <textarea
                      id="cta-product"
                      name="product"
                      required
                      rows="4"
                      value={formData.product}
                      onChange={handleFormChange}
                      className="cta-textarea"
                      placeholder="Please describe your product, its intended use, and any specific requirements..."
                    />
                  </div>

                  <div className="cta-form-group">
                    <label htmlFor="cta-message" className="cta-label">Additional Information</label>
                    <textarea
                      id="cta-message"
                      name="message"
                      rows="3"
                      value={formData.message}
                      onChange={handleFormChange}
                      className="cta-textarea"
                      placeholder="Any additional details or questions..."
                    />
                  </div>

                  <button type="submit" className="cta-submit">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M18 2L9 11M18 2l-7 16-2-7-7-2 16-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Get Free Quote
                  </button>

                  <p className="cta-privacy">
                    Fields marked * are required. We respect your privacy and will never share your information.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="contact">
        <div className="footer-container">
          <div className="footer-top">
            <div className="footer-column footer-about">
              <img src="/2.png.png" alt="EAC Certification" className="footer-logo" />
              <p className="footer-description">
                Your trusted partner for EAEU market access. We help businesses navigate EAC certification requirements and achieve compliance across all industries in Russia, Belarus, Kazakhstan, Armenia, and Kyrgyzstan.
              </p>
              <div className="footer-social">
                <a href="#" className="footer-social-icon" aria-label="Website">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 1C5.03 1 1 5.03 1 10s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm0 16c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z" fill="currentColor"/>
                    <path d="M10 5c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5z" fill="currentColor"/>
                  </svg>
                </a>
                <a href="mailto:n.khatri@eurotechworld.net" className="footer-social-icon" aria-label="Email">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M3 4h14c1.1 0 2 .9 2 2v8c0 1.1-.9 2-2 2H3c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <path d="M3 6l7 5 7-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </a>
              </div>
            </div>

            <div className="footer-column">
              <h3 className="footer-heading">Our Services</h3>
              <div className="footer-links">
                <a href="#services" className="footer-link">Regulation Identification</a>
                <a href="#services" className="footer-link">Documentation Preparation</a>
                <a href="#services" className="footer-link">Product Testing Coordination</a>
                <a href="#services" className="footer-link">Certification Application</a>
                <a href="#services" className="footer-link">Factory Audits & Inspections</a>
                <a href="#services" className="footer-link">Marking & Labeling Guidance</a>
                <a href="#services" className="footer-link">Renewal & Compliance Support</a>
              </div>
            </div>

            <div className="footer-column">
              <h3 className="footer-heading">Contact Us</h3>
              <div className="footer-contact">
                <a href="mailto:n.khatri@eurotechworld.net" className="footer-contact-item">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M3 4h14c1.1 0 2 .9 2 2v8c0 1.1-.9 2-2 2H3c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                    <path d="M3 6l7 5 7-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  <span>n.khatri@eurotechworld.net</span>
                </a>
                <a href="tel:+919056544487" className="footer-contact-item">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M18 13.5c-1.3 0-2.5-.2-3.7-.6-.3-.1-.6 0-.9.2l-2.2 2.2c-2.8-1.4-5.1-3.8-6.5-6.5l2.2-2.2c.3-.3.4-.6.2-.9C6.7 4.5 6.5 3.3 6.5 2c0-.6-.4-1-1-1h-3c-.6 0-1 .4-1 1 0 9.4 7.6 17 17 17 .6 0 1-.4 1-1v-3c0-.6-.4-1-1-1z" fill="currentColor"/>
                  </svg>
                  <span>+919056544487</span>
                </a>
                <div className="footer-contact-item">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 2C6.13 2 3 5.13 3 9c0 5.25 7 11 7 11s7-5.75 7-11c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
                  </svg>
                  <span>Eurasian Economic Union</span>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-copyright">© 2024 EAC Mark Certification Services. All rights reserved.</p>
            
            <a href="https://www.damnart.com/" target="_blank" rel="noopener noreferrer" className="footer-created-by">
              <p className="created-by-text">Created by</p>
              <img src="/l8.png" alt="Damnart" className="created-by-logo" />
              <p className="created-by-description">Digital Advertisement Marketing Network<br />Partner company of Eurotech World</p>
            </a>
            
            <div className="footer-legal">
              <a href="https://www.eurotechworld.net/privacy-policy" className="footer-legal-link">Privacy Policy</a>
              <a href="https://www.eurotechworld.net/terms-conditions" className="footer-legal-link">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="modal-overlay" onClick={() => setShowContactForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowContactForm(false)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <div className="modal-grid">
              {/* Left Side - Contact Info */}
              <div className="modal-left">
                <div className="modal-info-card">
                  <h3 className="modal-info-title">Get in Touch</h3>
                  <div className="modal-contact-items">
                    <div className="modal-contact-item">
                      <div className="modal-icon modal-icon-blue">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <div>
                        <p className="modal-contact-label">Email us at</p>
                        <a href="mailto:n.khatri@eurotechworld.net" className="modal-contact-value">
                          n.khatri@eurotechworld.net
                        </a>
                      </div>
                    </div>
                    <div className="modal-contact-item">
                      <div className="modal-icon modal-icon-green">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <div>
                        <p className="modal-contact-label">Call us now</p>
                        <a href="tel:+919056544487" className="modal-contact-value">
                          +91 90565 44487
                        </a>
                      </div>
                    </div>
                    <div className="modal-contact-item">
                      <div className="modal-icon modal-icon-whatsapp">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill="currentColor"/>
                        </svg>
                      </div>
                      <div>
                        <p className="modal-contact-label">WhatsApp us</p>
                        <a href="https://wa.me/919056544487" target="_blank" rel="noopener noreferrer" className="modal-contact-value">
                          +91 90565 44487
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="modal-benefits-card">
                  <h4 className="modal-benefits-title">Why Choose Us?</h4>
                  <ul className="modal-benefits-list">
                    <li className="modal-benefit-item">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M16.667 5L7.5 14.167 3.333 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span>Expert knowledge across all industries</span>
                    </li>
                    <li className="modal-benefit-item">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M16.667 5L7.5 14.167 3.333 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span>Fast turnaround times</span>
                    </li>
                    <li className="modal-benefit-item">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M16.667 5L7.5 14.167 3.333 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span>Comprehensive support throughout</span>
                    </li>
                    <li className="modal-benefit-item">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M16.667 5L7.5 14.167 3.333 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span>Competitive pricing</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Right Side - Form */}
              <div className="modal-right">
                <h3 className="modal-form-title">Get Your Free Quote</h3>
                
                {isSubmitted ? (
                  <div className="modal-success">
                    <div className="modal-success-icon">
                      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                        <circle cx="32" cy="32" r="30" fill="#10B981" opacity="0.1"/>
                        <circle cx="32" cy="32" r="24" stroke="#10B981" strokeWidth="3"/>
                        <path d="M20 32l8 8 16-16" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <h4 className="modal-success-title">Thank You for Your Request!</h4>
                    <p className="modal-success-text">
                      Your quote request has been successfully submitted. Our certification experts will review your requirements and get back to you within 24 hours.
                    </p>
                    
                    <div className="success-info-cards">
                      <div className="success-info-card">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <div>
                          <p className="success-info-label">Email Confirmation</p>
                          <p className="success-info-value">Check your inbox</p>
                        </div>
                      </div>
                      
                      <div className="success-info-card">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="10" stroke="#3b82f6" strokeWidth="2"/>
                          <path d="M12 6v6l4 2" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                        <div>
                          <p className="success-info-label">Response Time</p>
                          <p className="success-info-value">Within 24 hours</p>
                        </div>
                      </div>
                    </div>

                    <div className="success-actions">
                      <p className="success-actions-text">Need immediate assistance?</p>
                      <div className="success-contact-options">
                        <a href="https://wa.me/919056544487" target="_blank" rel="noopener noreferrer" className="success-contact-btn whatsapp-btn">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill="currentColor"/>
                          </svg>
                          WhatsApp
                        </a>
                        <a href="tel:+919056544487" target="_blank" rel="noopener noreferrer" className="success-contact-btn call-btn">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          Call Now
                        </a>
                      </div>
                    </div>
                    
                    <button onClick={() => { setIsSubmitted(false); setShowContactForm(false); }} className="success-close-btn">
                      Close
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="modal-form">
                    <div className="modal-form-row">
                      <div className="modal-form-group">
                        <label htmlFor="name" className="modal-label">Name *</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleFormChange}
                          className="modal-input"
                          placeholder="Your full name"
                        />
                      </div>
                      <div className="modal-form-group">
                        <label htmlFor="email" className="modal-label">Email *</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleFormChange}
                          className="modal-input"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div className="modal-form-group">
                      <label htmlFor="phone" className="modal-label">Phone *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleFormChange}
                        className="modal-input"
                        placeholder="Your phone number"
                      />
                    </div>

                    <div className="modal-form-group">
                      <label htmlFor="product" className="modal-label">Description of Product *</label>
                      <textarea
                        id="product"
                        name="product"
                        required
                        rows="4"
                        value={formData.product}
                        onChange={handleFormChange}
                        className="modal-textarea"
                        placeholder="Please describe your product, its intended use, and any specific requirements..."
                      />
                    </div>

                    <div className="modal-form-group">
                      <label htmlFor="message" className="modal-label">Additional Information</label>
                      <textarea
                        id="message"
                        name="message"
                        rows="3"
                        value={formData.message}
                        onChange={handleFormChange}
                        className="modal-textarea"
                        placeholder="Any additional details or questions..."
                      />
                    </div>

                    <button type="submit" className="modal-submit">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M18 2L9 11M18 2l-7 16-2-7-7-2 16-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Get Free Quote
                    </button>

                    <p className="modal-privacy">
                      Fields marked * are required. We respect your privacy and will never share your information.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Contact Buttons */}
      <div className="floating-buttons">
        {/* Call Button */}
        <a 
          href="tel:+919056544487" 
          className="call-float"
          aria-label="Call us"
        >
          <svg viewBox="0 0 24 24" className="call-icon">
            <path fill="currentColor" d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
          </svg>
        </a>

        {/* WhatsApp Button */}
        <a 
          href="https://wa.me/919056544487" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="whatsapp-float"
          aria-label="Chat on WhatsApp"
        >
          <svg viewBox="0 0 32 32" className="whatsapp-icon">
            <path fill="currentColor" d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.817 0 2.15-.515 2.478-1.318.13-.33.244-.73.244-1.088 0-.058 0-.144-.03-.215-.1-.172-2.434-1.39-2.678-1.39zm-2.908 7.593c-1.747 0-3.48-.53-4.942-1.49L7.793 24.41l1.132-3.337a8.955 8.955 0 0 1-1.72-5.272c0-4.955 4.04-8.995 8.997-8.995S25.2 10.845 25.2 15.8c0 4.958-4.04 8.998-8.998 8.998zm0-19.798c-5.96 0-10.8 4.842-10.8 10.8 0 1.964.53 3.898 1.546 5.574L5 27.176l5.974-1.92a10.807 10.807 0 0 0 16.03-9.455c0-5.958-4.842-10.8-10.802-10.8z"/>
          </svg>
        </a>

        {/* Gmail Button */}
        <a 
          href="https://mail.google.com/mail/?view=cm&fs=1&to=damnart.seo@gmail.com&su=EAC%20Certification%20Inquiry&body=Hello%2C%0A%0AI%20am%20interested%20in%20learning%20more%20about%20EAC%20certification%20services.%20Please%20provide%20me%20with%20more%20information.%0A%0AThank%20you!"
          target="_blank"
          rel="noopener noreferrer"
          className="gmail-float"
          aria-label="Send us an email via Gmail"
        >
          <svg viewBox="0 0 24 24" className="gmail-icon">
            <path fill="currentColor" d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-.904.732-1.636 1.636-1.636h.91L12 10.09l9.454-6.269h.91c.904 0 1.636.732 1.636 1.636z"/>
          </svg>
        </a>
      </div>
    </div>
  )
}

export default App

