export type ShippingRoute = {
  id: string;
  labelKey: 'middleEast' | 'europe' | 'northAmerica' | 'africa' | 'southEastAsia' | 'eastAsia';
  ports: string;
  transit: string;
  loading: string;
  path: string;
  destination: { x: number; y: number; label: string };
};

// Illustrative reference data only. These are not verified Mahakal Global Exim routes or commitments.
export const shippingRoutes: ShippingRoute[] = [
  { id: 'middle-east', labelKey: 'middleEast', ports: 'Jebel Ali · Dammam · Doha', transit: '4–7', loading: 'Mundra / Nhava Sheva', path: 'M 570 300 C 600 275 625 258 660 245', destination: { x: 660, y: 245, label: 'Jebel Ali' } },
  { id: 'europe', labelKey: 'europe', ports: 'Rotterdam · Hamburg · Antwerp', transit: '20–25', loading: 'Mundra / Nhava Sheva', path: 'M 570 300 C 535 240 500 165 450 118', destination: { x: 450, y: 118, label: 'Rotterdam' } },
  { id: 'north-america', labelKey: 'northAmerica', ports: 'New York · Houston · Toronto', transit: '28–35', loading: 'Mundra / Nhava Sheva', path: 'M 570 300 C 430 245 285 190 175 170', destination: { x: 175, y: 170, label: 'New York' } },
  { id: 'africa', labelKey: 'africa', ports: 'Mombasa · Durban · Lagos', transit: '10–14', loading: 'Mundra / Nhava Sheva', path: 'M 570 300 C 520 330 485 350 450 365', destination: { x: 450, y: 365, label: 'Mombasa' } },
  { id: 'south-east-asia', labelKey: 'southEastAsia', ports: 'Singapore · Port Klang · Jakarta', transit: '8–12', loading: 'Mundra / Nhava Sheva', path: 'M 570 300 C 635 320 700 340 755 360', destination: { x: 755, y: 360, label: 'Singapore' } },
  { id: 'east-asia', labelKey: 'eastAsia', ports: 'Busan · Shanghai · Tokyo', transit: '15–20', loading: 'Mundra / Nhava Sheva', path: 'M 570 300 C 675 245 790 190 845 165', destination: { x: 845, y: 165, label: 'Busan' } }
];
