import type { Profile } from "../types/profile.ts";

export const mockData: Profile[] = [
  {
    "id": 1,
    "deviceName": "Anycubic Mega S",
    "status": "Active",
    "logs": [
      {
        "id": 1,
        "type": "maintenance",
        "description": "Cleaned the print bed and lubricated the Z-axis rods",
        "cost": 12
      },
      {
        "id": 2,
        "type": "replacement",
        "description": "Replaced the worn brass nozzle",
        "cost": 15
      }
    ]
  },
  {
    "id": 2,
    "deviceName": "MSI Katana 15 B13V",
    "status": "Active",
    "logs": [
      {
        "id": 3,
        "type": "maintenance",
        "description": "Cleaned dust from the cooling vents",
        "cost": 8
      },
      {
        "id": 4,
        "type": "other",
        "description": "Updated drivers and checked system temperatures",
        "cost": 0
      }
    ]
  },
  {
    "id": 3,
    "deviceName": "Project Motorcycle",
    "status": "Postponed",
    "logs": [
      {
        "id": 5,
        "type": "replacement",
        "description": "Replaced the rear brake light",
        "cost": 24
      },
      {
        "id": 6,
        "type": "fix",
        "description": "Tightened the loose exhaust mounting bracket",
        "cost": 18
      }
    ]
  },
  {
    "id": 4,
    "deviceName": "Old Workshop Laptop",
    "status": "Abandoned",
    "logs": []
  }
];