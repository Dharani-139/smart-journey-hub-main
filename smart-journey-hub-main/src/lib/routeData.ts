export type TransportMode = "walk" | "bus" | "metro" | "train" | "cab" | "bike" | "auto";

export interface RouteSegment {
  mode: TransportMode;
  from: string;
  to: string;
  duration: number;
  cost: number;
  distance: string;
  details: string;
  app?: string; // e.g. "Rapido", "Uber", "Ola"
}

export interface Route {
  id: string;
  totalDuration: number;
  totalCost: number;
  transfers: number;
  segments: RouteSegment[];
  tags: ("fastest" | "cheapest" | "recommended")[];
  waitTime: number;
}

export function generateRoutes(source: string, destination: string): Route[] {
  return [
    {
      id: "1",
      totalDuration: 32,
      totalCost: 45,
      transfers: 1,
      waitTime: 5,
      tags: ["fastest"],
      segments: [
        { mode: "walk", from: source, to: "Koyambedu Metro", duration: 5, cost: 0, distance: "400m", details: "Walk south towards Koyambedu Metro Station" },
        { mode: "metro", from: "Koyambedu Metro", to: "Alandur Metro", duration: 18, cost: 35, distance: "12 km", details: "Blue Line → Alandur Metro Station" },
        { mode: "walk", from: "Alandur Metro", to: destination, duration: 9, cost: 0, distance: "700m", details: "Walk east towards destination" },
      ],
    },
    {
      id: "2",
      totalDuration: 40,
      totalCost: 25,
      transfers: 1,
      waitTime: 8,
      tags: ["cheapest"],
      segments: [
        { mode: "walk", from: source, to: "T. Nagar Bus Stand", duration: 3, cost: 0, distance: "200m", details: "Walk to T. Nagar Bus Stand" },
        { mode: "bus", from: "T. Nagar Bus Stand", to: "Broadway Bus Terminus", duration: 22, cost: 15, distance: "9 km", details: "MTC Bus Route 27B → Broadway" },
        { mode: "walk", from: "Broadway Bus Terminus", to: "Mannadi Metro", duration: 4, cost: 0, distance: "300m", details: "Cross the pedestrian bridge" },
        { mode: "bus", from: "Mannadi Metro", to: destination, duration: 11, cost: 10, distance: "5 km", details: "MTC Bus Route 21G → Destination" },
      ],
    },
    {
      id: "3",
      totalDuration: 35,
      totalCost: 58,
      transfers: 2,
      waitTime: 6,
      tags: ["recommended"],
      segments: [
        { mode: "auto", from: source, to: "Saidapet Metro", duration: 7, cost: 18, distance: "2.5 km", details: "Auto-rickshaw to Saidapet Metro", app: "Ola Auto" },
        { mode: "metro", from: "Saidapet Metro", to: "Nandanam Metro", duration: 14, cost: 20, distance: "8 km", details: "Green Line → Nandanam Metro Station" },
        { mode: "walk", from: "Nandanam Metro", to: destination, duration: 8, cost: 0, distance: "600m", details: "Walk north on Nandanam Road" },
      ],
    },
    {
      id: "4",
      totalDuration: 25,
      totalCost: 280,
      transfers: 0,
      waitTime: 3,
      tags: [],
      segments: [
        { mode: "cab", from: source, to: destination, duration: 25, cost: 280, distance: "14 km", details: "Direct cab ride via Anna Salai", app: "Uber Cab" },
      ],
    },
    {
      id: "5",
      totalDuration: 48,
      totalCost: 45,
      transfers: 2,
      waitTime: 10,
      tags: [],
      segments: [
        { mode: "walk", from: source, to: "Mambalam Railway Station", duration: 6, cost: 0, distance: "500m", details: "Walk to Mambalam Railway Station" },
        { mode: "train", from: "Mambalam Railway Station", to: "Guindy Railway Station", duration: 20, cost: 15, distance: "11 km", details: "Suburban Local → Guindy" },
        { mode: "bike", from: "Guindy Railway Station", to: destination, duration: 12, cost: 30, distance: "4 km", details: "Bike taxi to destination", app: "Rapido Bike" },
      ],
    },
    {
      id: "6",
      totalDuration: 38,
      totalCost: 75,
      transfers: 1,
      waitTime: 4,
      tags: [],
      segments: [
        { mode: "bike", from: source, to: "Vadapalani Metro", duration: 10, cost: 25, distance: "3 km", details: "Bike taxi to Vadapalani Metro", app: "Rapido Bike" },
        { mode: "metro", from: "Vadapalani Metro", to: "Ashok Nagar Metro", duration: 16, cost: 30, distance: "10 km", details: "Blue Line → Ashok Nagar Metro Station" },
        { mode: "walk", from: "Ashok Nagar Metro", to: destination, duration: 6, cost: 0, distance: "450m", details: "Short walk to final destination" },
      ],
    },
    {
      id: "7",
      totalDuration: 22,
      totalCost: 250,
      transfers: 0,
      waitTime: 2,
      tags: [],
      segments: [
        { mode: "cab", from: source, to: destination, duration: 22, cost: 250, distance: "13 km", details: "Direct cab via Mount Road", app: "Ola Cab" },
      ],
    },
    {
      id: "8",
      totalDuration: 30,
      totalCost: 120,
      transfers: 0,
      waitTime: 3,
      tags: [],
      segments: [
        { mode: "auto", from: source, to: destination, duration: 30, cost: 120, distance: "10 km", details: "Direct auto ride via Inner Ring Road", app: "Rapido Auto" },
      ],
    },
  ];
}
