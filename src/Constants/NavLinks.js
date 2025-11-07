export const NavLinksByRole = {
  admin: [
    { name: "membership management", path: "/membership" },
    { name: "subcription Plans", path: "/subscriptions" },
    { name: "Revenue Management", path: "/revenue" },
    { name: "System Analytics", path: "/analytics" },
    { name: "User Management", path: "/users" },
  ],
  salonAdmin: [
    { name: "Service Catalog", path: "/services" },
    // { name: "Portfolio Management", path: "/portfolio" },
    { name: "Availability Management", path: "/availability" },
    { name: "Manage Appointments", path: "/appointments" },
    { name: "Calendar Integration", path: "/calendar" },
    { name: "Customer Management", path: "/customers" },
  ],
  user: [
    { name: "Home", path: "/" },
    { name: "Salon Discovery", path: "/service" },
    { name: "About", path: "/about" },
    // { name: "Real-time Status", path: "/status" },
    { name: "Contact Us", path: "/contact" },
    { name: "Appointment History", path: "/history" },
    // { name: "Notifications", path: "/notifications" },
  ],
};
