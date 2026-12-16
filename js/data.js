/**
 * Solid Motors — Vehicle Inventory Data
 *
 * To add a new vehicle, copy one of the objects below and append it to the
 * `INVENTORY_DATA` array. Update the fields (id, year, make, model, price, etc.)
 * and save the file — the Home, Inventory, and Vehicle Details pages update automatically.
 */

const INVENTORY_DATA = [
  {
    id: "sm-001",
    year: 2022,
    make: "BMW",
    model: "M340i xDrive",
    trim: "Executive Package",
    price: 46900,
    mileage: 18450,
    badge: "Low Miles",
    featured: true,
    vin: "3MW5U9J08N8C41290",
    engine: "3.0L TwinPower Turbo Inline-6",
    transmission: "8-Speed Sport Automatic",
    drivetrain: "AWD (xDrive)",
    exteriorColor: "Black Sapphire Metallic",
    interiorColor: "Cognac Vernasca Leather",
    mpg: "23 City / 32 Hwy",
    description:
      "One-owner Florida vehicle with full BMW service history. Equipped with the M Sport Differential, Adaptive M Suspension, Live Cockpit Pro, and Harman Kardon Surround Sound.",
    features: [
      "Carfax 1-Owner",
      "M Sport Package & Brakes",
      "Head-Up Display",
      "Harman Kardon Surround Audio",
      "Apple CarPlay & Android Auto",
      "Heated Front & Rear Seats",
      "360° Surround View Camera",
      "Adaptive Cruise Control",
      "Panoramic Moonroof",
      "Wireless Charging"
    ],
    images: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: "sm-002",
    year: 2021,
    make: "Porsche",
    model: "Macan S",
    trim: "Premium Plus",
    price: 52400,
    mileage: 24100,
    badge: "Great Deal",
    featured: true,
    vin: "WP1AB2A59MLB38412",
    engine: "3.0L Turbocharged V6",
    transmission: "7-Speed PDK Dual-Clutch",
    drivetrain: "All-Wheel Drive",
    exteriorColor: "Volcano Grey Metallic",
    interiorColor: "Black Leather",
    mpg: "18 City / 24 Hwy",
    description:
      "Immaculate 2021 Porsche Macan S finished in Volcano Grey Metallic. Features Sport Chrono Package, PASM air suspension, 20-inch RS Spyder Design wheels, and BOSE Surround Sound.",
    features: [
      "Carfax 1-Owner",
      "Sport Chrono Package",
      "Panoramic Roof System",
      "BOSE Surround Sound System",
      "14-Way Power Seats w/ Memory",
      "Lane Change Assist (LCA)",
      "Heated & Ventilated Front Seats",
      "LED Headlights w/ PDLS+",
      "20\" RS Spyder Design Wheels"
    ],
    images: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: "sm-003",
    year: 2023,
    make: "Mercedes-Benz",
    model: "C 300",
    trim: "AMG Line",
    price: 41800,
    mileage: 11200,
    badge: "Low Miles",
    featured: true,
    vin: "W1KAF4GB8PR104922",
    engine: "2.0L Turbo I4 Mild-Hybrid",
    transmission: "9G-TRONIC 9-Speed Automatic",
    drivetrain: "Rear-Wheel Drive",
    exteriorColor: "Obsidian Black Metallic",
    interiorColor: "Sienna Brown MB-Tex",
    mpg: "25 City / 36 Hwy",
    description:
      "Nearly new 2023 C 300 AMG Line with ultra-low mileage. Features the latest 11.9-inch portrait MBUX touchscreen, Burmester 3D Surround Sound, and AMG body styling.",
    features: [
      "Carfax 1-Owner",
      "AMG Line Exterior & Interior",
      "11.9\" MBUX Touchscreen",
      "Burmester 3D Surround Sound",
      "64-Color Ambient Lighting",
      "Blind Spot Assist",
      "KEYLESS-GO & Hands-Free Access",
      "Wireless Apple CarPlay",
      "18\" AMG 5-Spoke Wheels"
    ],
    images: [
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: "sm-004",
    year: 2022,
    make: "Audi",
    model: "Q7 55 TFSI",
    trim: "Prestige quattro",
    price: 48500,
    mileage: 26300,
    badge: "Great Deal",
    featured: true,
    vin: "WA1VXAF72ND018544",
    engine: "3.0L Turbocharged V6",
    transmission: "8-Speed Tiptronic Automatic",
    drivetrain: "quattro All-Wheel Drive",
    exteriorColor: "Mythos Black Metallic",
    interiorColor: "Okapi Brown Valcona Leather",
    mpg: "18 City / 23 Hwy",
    description:
      "Three-row luxury SUV in top Prestige trim. Includes Adaptive Air Suspension, Matrix-Design LED headlights, Bang & Olufsen 3D Premium Sound, and Virtual Cockpit Plus.",
    features: [
      "3-Row Seating (7 Passengers)",
      "Prestige Package",
      "Bang & Olufsen 3D Sound",
      "Adaptive Air Suspension",
      "Head-Up Display",
      "Soft-Close Doors",
      "Four-Zone Climate Control",
      "Top View 360° Camera",
      "Tow Hitch Package"
    ],
    images: [
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: "sm-005",
    year: 2021,
    make: "Ford",
    model: "Mustang GT",
    trim: "Premium Fastback",
    price: 36900,
    mileage: 15800,
    badge: "Low Miles",
    featured: false,
    vin: "1FA6P8CF6M5129803",
    engine: "5.0L Ti-VCT V8 (460 HP)",
    transmission: "10-Speed SelectShift Automatic",
    drivetrain: "Rear-Wheel Drive",
    exteriorColor: "Race Red",
    interiorColor: "Ebony Leather",
    mpg: "15 City / 24 Hwy",
    description:
      "Clean 5.0L V8 Mustang GT Premium with Active Valve Performance Exhaust, 12-inch digital instrument cluster, and GT Performance Package.",
    features: [
      "Carfax 1-Owner",
      "5.0L Coyote V8",
      "Active Valve Performance Exhaust",
      "12\" Digital LCD Cluster",
      "Brembo 6-Piston Front Brakes",
      "Heated & Cooled Leather Seats",
      "SYNC 3 w/ Apple CarPlay",
      "Torsen Limited-Slip Differential"
    ],
    images: [
      "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1547744152-14d985cb937f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: "sm-006",
    year: 2022,
    make: "Tesla",
    model: "Model 3",
    trim: "Long Range AWD",
    price: 33500,
    mileage: 21400,
    badge: "Great Deal",
    featured: false,
    vin: "5YJ3E1EB9NF241890",
    engine: "Dual Motor Electric AWD",
    transmission: "Single-Speed Direct Drive",
    drivetrain: "Dual-Motor AWD",
    exteriorColor: "Pearl White Multi-Coat",
    interiorColor: "All Black Premium",
    mpg: "358 Mi EPA Range",
    description:
      "Long Range Dual-Motor Model 3 with Autopilot, 15-inch touchscreen, glass roof, and heat pump. Inspected and battery health verified at 96%.",
    features: [
      "Carfax 1-Owner",
      "358-Mile EPA Range",
      "Autopilot Included",
      "All-Glass Panoramic Roof",
      "14-Speaker Premium Audio",
      "Heated Front & Rear Seats",
      "Heated Steering Wheel",
      "Sentry Mode & Dashcam",
      "19\" Sport Wheels"
    ],
    images: [
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1536700503339-1e4b06520771?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571127236794-81c0bbfe1ce3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: "sm-007",
    year: 2020,
    make: "Lexus",
    model: "RX 350",
    trim: "F SPORT",
    price: 38900,
    mileage: 29400,
    badge: "Great Deal",
    featured: false,
    vin: "2T2HZMDA3LC240195",
    engine: "3.5L V6 DOHC",
    transmission: "8-Speed Automatic",
    drivetrain: "Front-Wheel Drive",
    exteriorColor: "Ultra White",
    interiorColor: "Circuit Red NuLuxe",
    mpg: "20 City / 27 Hwy",
    description:
      "Renowned Lexus reliability paired with aggressive F SPORT styling. Features 12.3-inch navigation display, Mark Levinson audio, and Lexus Safety System+ 2.0.",
    features: [
      "Carfax 1-Owner",
      "F SPORT Tuned Suspension",
      "12.3\" Multimedia Touchscreen",
      "Apple CarPlay & Android Auto",
      "Panoramic View Monitor",
      "Blind Spot Monitor w/ RCTA",
      "Heated & Ventilated Seats",
      "Power Rear Liftgate"
    ],
    images: [
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: "sm-008",
    year: 2022,
    make: "Chevrolet",
    model: "Corvette Stingray",
    trim: "2LT Z51 Coupe",
    price: 68900,
    mileage: 7400,
    badge: "Low Miles",
    featured: false,
    vin: "1G1YB2D41N5114209",
    engine: "6.2L LT2 V8 (495 HP)",
    transmission: "8-Speed Dual-Clutch",
    drivetrain: "Rear-Wheel Drive",
    exteriorColor: "Torch Red",
    interiorColor: "Jet Black Mulan Leather",
    mpg: "16 City / 24 Hwy",
    description:
      "Garage-kept mid-engine Corvette Stingray 2LT with the coveted Z51 Performance Package, Magnetic Selective Ride Control, and Performance Data Recorder.",
    features: [
      "Carfax 1-Owner",
      "Z51 Performance Package",
      "Magnetic Selective Ride Control",
      "Head-Up Display",
      "Bose Performance Series 14-Speaker",
      "Front Lift Adjustable Height",
      "Performance Exhaust",
      "Removable Roof Panel"
    ],
    images: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=80"
    ]
  }
];
