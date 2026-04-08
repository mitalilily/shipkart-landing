export const companyInfo = {
  name: "Courier Cart",
  displayName: "COURIER",
  subName: "CART",
  tagline: "Smart Shipping For Smarter Sellers",
  primaryPhone: "9711116864",
  addressLine1: "Maruti Kunj Road, Defence Enclave, First Floor, Shop Number 5 & 6",
  addressLine2: "Sohna Road Bhondsi 122102",
  authPath: "/auth",
  dashboardPath: "/dashboard",
  posterImage: "/images/shipkart-poster.jpeg",
};

export const headerLinks = [
  { label: "Home", to: "/" },
  { label: "Order Tracking", to: "/order-tracking" },
  { label: "Volumetric Calculator", to: "/volumetric-calculator" },
  { label: "Weight Calculator", to: "/weight-calculator" },
];

export const heroStats = [
  { value: "10+ Platforms", label: "Shopify, WooCommerce, Amazon, Flipkart and more" },
  { value: "27+ Couriers", label: "Blue Dart, Delhivery, XpressBees, FedEx, and more" },
  { value: "Real-time", label: "Tracking, COD updates, and delivery insights" },
];

export const brandMarquee = [
  { label: "Blue Dart", mark: "BD", color: "#e8f7ff" },
  { label: "Delhivery", mark: "D", color: "#d6f5e5" },
  { label: "FedEx", mark: "FD", color: "#eadbff" },
  { label: "Ekart", mark: "EK", color: "#e1f0ff" },
  { label: "DHL", mark: "DHL", color: "#fff2c6" },
  { label: "Shadowfax", mark: "SF", color: "#e9e0ff" },
  { label: "DTDC", mark: "DT", color: "#ffe0e0" },
  { label: "XpressBees", mark: "XB", color: "#ffe7d6" },
  { label: "Gati", mark: "G", color: "#fff1dd" },
  { label: "Safexpress", mark: "SE", color: "#e5ffe5" },
];

export const powerfulFeatures = [
  {
    icon: "inventory_2",
    title: "Order Management",
    description:
      "Auto-sync orders across channels and ship effortlessly from a single dashboard.",
  },
  {
    icon: "bolt",
    title: "Next-Day Delivery",
    description:
      "Convert more visitors into customers with faster delivery options and better promise dates.",
  },
  {
    icon: "verified_user",
    title: "Order Verification",
    description:
      "Validate orders and addresses before dispatch to improve delivery rates and reduce RTO.",
  },
  {
    icon: "track_changes",
    title: "Order Tracking",
    description:
      "Real-time shipment tracking for sellers and customers so everyone stays updated.",
  },
  {
    icon: "hub",
    title: "Channel Connections",
    description:
      "Connect Shopify, WooCommerce, Amazon, Flipkart, and more to sync orders seamlessly.",
  },
  {
    icon: "local_shipping",
    title: "Courier Connections",
    description:
      "Integrated with 27+ couriers like Blue Dart, Delhivery, XpressBees, FedEx, and more.",
  },
];

export const whatYouGet = [
  {
    title: "Multi-Channel Integration",
    description:
      "Connect Shopify, WooCommerce, Amazon, Flipkart, and more in one shipping workspace.",
  },
  {
    title: "27+ Courier Partners",
    description:
      "Ship with Blue Dart, Delhivery, XpressBees, FedEx, and more from one platform.",
  },
  {
    title: "Auto Order Sync",
    description:
      "Orders from all channels are auto-synced and ready to ship instantly.",
  },
  {
    title: "Automated Label Generation",
    description:
      "Labels are generated using courier rules so manual work disappears.",
  },
  {
    title: "Unified Dashboard",
    description:
      "Manage orders, shipments, analytics, and support in one clean dashboard.",
  },
];

export const insightCards = [
  {
    title: "Delivery Performance",
    description: "Track delivery metrics and courier performance in real time.",
  },
  {
    title: "Financial Analytics",
    description: "Monitor courier costs, COD collection, and RTO trends with clarity.",
  },
  {
    title: "Customer Metrics",
    description: "Access detailed reports on customer satisfaction and order trends.",
  },
];

export const integrationHighlights = [
  {
    title: "Automatic Order Sync",
    description: "Orders from all connected channels are synced to your dashboard.",
  },
  {
    title: "AWB Number Update",
    description: "AWB numbers are automatically updated back to your store or marketplace.",
  },
  {
    title: "Real-time Tracking Updates",
    description: "Tracking updates stay synced in real time to keep customers informed.",
  },
];

export const productHighlights = [
  {
    title: "Order Management System",
    description:
      "Manage customer orders from a single dashboard to reduce manual errors and dispatch faster.",
  },
  {
    title: "Inventory Tracking",
    description:
      "Keep real-time visibility on stock levels, movement, and availability.",
  },
  {
    title: "Analytics Dashboard",
    description:
      "Make data-driven decisions using delivery performance, courier cost, COD, and RTO insights.",
  },
];

export const featureHighlights = [
  {
    title: "Order Verification",
    description: "Reduce fraud and fake COD orders with automated verification.",
  },
  {
    title: "Next Day Delivery",
    description: "Delight customers with faster deliveries across major locations.",
  },
  {
    title: "Dedicated Shipping Advisors",
    description: "Get personalized support from expert shipping advisors.",
  },
  {
    title: "RapidCOD",
    description: "Receive COD payments faster than traditional cycles.",
  },
  {
    title: "Multi-Carrier Access",
    description: "Access leading carriers from a single platform.",
  },
  {
    title: "RTO Reduction",
    description: "Minimize return-to-origin losses with smart tools.",
  },
  {
    title: "Shipment Security",
    description: "Ensure secure handling and protection against loss or damage.",
  },
];

export const footerGroups = [
  {
    title: "Product",
    links: [
      { label: "Order Management System", to: "/" },
      { label: "Inventory Tracking", to: "/" },
      { label: "Analytics Dashboard", to: "/" },
    ],
  },
  {
    title: "Features",
    links: [
      { label: "Order Verification", to: "/" },
      { label: "Next Day Delivery", to: "/" },
      { label: "RapidCOD", to: "/" },
      { label: "Multi-Carrier Access", to: "/" },
    ],
  },
  {
    title: "Contact Us",
    links: [
      { label: `Phone: ${companyInfo.primaryPhone}`, href: `tel:${companyInfo.primaryPhone}`, kind: "external" },
      { label: companyInfo.addressLine1, kind: "muted" },
      { label: companyInfo.addressLine2, kind: "muted" },
    ],
  },
  {
    title: "Terms & Conditions",
    links: [
      { label: "Refund & Cancellation Policy", to: "/refund-policy" },
      { label: "Privacy Policy", to: "/privacy-policy" },
      { label: "Terms of Service", to: "/terms-of-service" },
    ],
  },
];
