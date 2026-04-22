export const projects = [
  {
    id: "01",
    title: "Rhace — Reservation & Booking Platform",
    desc: "Rhace is a reservation platform for restaurants, clubs, and hotels that allows customers to book tables and rooms seamlessly. We designed and built the full UI/UX and core experience for the system, which is currently live in its early ideation phase. The platform includes a split-payment system between the owner and vendors, making group bookings and shared payments seamless. It also features a multi-vendor dashboard where vendors can manage reservations in real time, track inventory, monitor payments, and view analytics on top-performing services.",
    image: "/images/project-1.png",
    tools: ["React.js", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Paystack API", "Socket.IO",  "Cloudinary"],
    liveUrl: "https://rhace-frontend.vercel.app/",
    githubUrl: "https://github.com/your-username/project-01",
  },

  {
    id: "02",
    title: "Restaurant Back Office System",
    desc: "A full operational system designed for restaurants to manage internal workflows. It acts as the core engine for restaurant operations, enabling owners to track waiters, monitor performance, manage inventory, and oversee order progress in real time. The system also supports QR code generation for tables, printing workflows, and provides structured analytics to help owners optimize staff efficiency and inventory usage.",
    image: "/images/project-2.png",
      tools: ["React", "Typescript", "PostgreSQL", "Django", "Tailwind CSS", "Socket.IO", "Paystack API", "Cloudinary"],
    liveUrl: "https://back-office.rhace.co/",
    githubUrl: "https://github.com/your-username/project-02",
  },

  {
    id: "03",
    title: "Customer QR Ordering System",
    desc: "A customer-facing ordering system built as an extension of the Rhace ecosystem. Users can scan a QR code at a restaurant, instantly access the menu, place orders, and complete payments within the app. The system supports both individual and group payments, including split-bill functionality for shared dining experiences. It improves ordering speed, reduces friction, and enhances overall dining efficiency.",
    image: "/images/project-3.png",
    tools: ["Next.js", "Typescript", "Socket.IO", "Paystack API", "Tailwind CSS"],
    liveUrl: "https://customer.rhace.co",
    githubUrl: "https://github.com/your-username/project-03",
  },

  {
    id: "04",
    title: "Real Estate Listing & CMS Platform (Lekki / Ikoyi)",
    desc: "A real estate listing platform focused on premium properties in locations like Lekki and Ikoyi. It displays structured property listings with detailed information for buyers and investors. A custom CMS was also built for property owners to independently manage, update, and publish listings without technical assistance, giving full control over their portfolio and ensuring real-time content updates.",
    image: "/images/project-4.png",
    tools: ["Next.js", "Mongodb", "Tailwind CSS", "Cloudinary"],
    liveUrl: "https://www.lekkikoyi.com/",
    githubUrl: "https://github.com/your-username/project-04",
  },
];
// No changes needed here if you use the SVG components directly in the component
// But if you want to keep the data file clean, just remove the icon field
// and import the SVGs directly in the component (shown below)

export const aboutItems = [
  {
    id: 1,
    title: "3+ Years of Experience",
    text: "Consistently building and shipping across design, frontend, and backend — growing with every project.",
  },
  {
    id: 2,
    title: "Over 5 Projects Delivered",
    text: "From concept to deployment, each build is crafted with precision and care for the end user.",
  },
  {
    id: 3,
    title: "5 Satisfied Clients",
    text: "Real partnerships, real results — clients who trusted the process and came back for more.",
  },
];