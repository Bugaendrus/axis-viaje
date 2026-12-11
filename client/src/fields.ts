// Form-input attributes for every action request field, generated from the
// server's zod request schemas (the same limits the server enforces:
// maxLength, minLength, required, type, min, max, step). Regenerate from
// server/src/actions.ts whenever a request schema changes.

export interface FieldProps {
  name: string;
  minLength?: number;
  maxLength?: number;
  required?: boolean;
  type?: string;
  min?: number;
  max?: number;
  step?: number | string;
}

export interface FieldsMap {
  seedCatalog: Record<string, never>;
  loadJpaBase: Record<string, never>;
  getCatalog: Record<string, never>;
  registerClient: { name: FieldProps; email: FieldProps; whatsapp: FieldProps; homeCity: FieldProps; motivation: FieldProps; profile: FieldProps; password: FieldProps };
  loginClient: { email: FieldProps; password: FieldProps };
  getSession: { token: FieldProps };
  logoutClient: { token: FieldProps };
  updateClientProfile: { token: FieldProps; name: FieldProps; whatsapp: FieldProps; homeCity: FieldProps; motivation: FieldProps; profile: FieldProps };
  searchTrip: { token: FieldProps; originId: FieldProps; originLabel: FieldProps; originLat: FieldProps; originLon: FieldProps; macro: FieldProps; microText: FieldProps; teto: FieldProps; diarias: FieldProps; motivation: FieldProps; profile: FieldProps; transport: FieldProps; evRange: FieldProps; evConsumption: FieldProps };
  searchHotels: { query: FieldProps };
  listHotels: { destId: FieldProps; profile: FieldProps; pinHotelId: FieldProps };
  requestMoreOptions: { token: FieldProps; destId: FieldProps; profile: FieldProps; note: FieldProps };
  listEstablishments: { destId: FieldProps; ticketBand: FieldProps };
  registerContact: { token: FieldProps; hotelId: FieldProps; channel: FieldProps; checkin: FieldProps; checkout: FieldProps };
  planRoute: { originText: FieldProps; originLat: FieldProps; originLon: FieldProps; destText: FieldProps; destLat: FieldProps; destLon: FieldProps; mode: FieldProps };
  reverseGeocode: { lat: FieldProps; lon: FieldProps };
  ownerSetup: { password: FieldProps };
  ownerLogin: { password: FieldProps };
  ownerData: { token: FieldProps };
  ownerSetRecordStatus: { token: FieldProps; recordId: FieldProps; status: FieldProps };
  ownerSaveApiKeys: { token: FieldProps; mapbox: FieldProps; googlePlaces: FieldProps; duffel: FieldProps };
  refreshPrices: Record<string, never>;
  savePriceRefresh: { updates: Record<string, FieldProps> };
  ownerExportRailway: { token: FieldProps };
}

export const FIELDS: FieldsMap = {
  "seedCatalog": {},
  "loadJpaBase": {},
  "getCatalog": {},
  "registerClient": {
    "name": {
      "name": "name",
      "minLength": 3,
      "required": true,
      "maxLength": 120
    },
    "email": {
      "name": "email",
      "maxLength": 160,
      "type": "email",
      "required": true
    },
    "whatsapp": {
      "name": "whatsapp",
      "minLength": 8,
      "required": true,
      "maxLength": 20
    },
    "homeCity": {
      "name": "homeCity",
      "minLength": 2,
      "required": true,
      "maxLength": 80
    },
    "motivation": {
      "name": "motivation",
      "minLength": 1,
      "required": true,
      "maxLength": 40
    },
    "profile": {
      "name": "profile",
      "minLength": 1,
      "required": true,
      "maxLength": 20
    },
    "password": {
      "name": "password",
      "minLength": 6,
      "required": true,
      "maxLength": 72
    }
  },
  "loginClient": {
    "email": {
      "name": "email",
      "maxLength": 160,
      "type": "email",
      "required": true
    },
    "password": {
      "name": "password",
      "minLength": 1,
      "required": true,
      "maxLength": 72
    }
  },
  "getSession": {
    "token": {
      "name": "token",
      "maxLength": 200
    }
  },
  "logoutClient": {
    "token": {
      "name": "token",
      "maxLength": 200
    }
  },
  "updateClientProfile": {
    "token": {
      "name": "token",
      "maxLength": 200
    },
    "name": {
      "name": "name",
      "minLength": 3,
      "required": true,
      "maxLength": 120
    },
    "whatsapp": {
      "name": "whatsapp",
      "minLength": 8,
      "required": true,
      "maxLength": 20
    },
    "homeCity": {
      "name": "homeCity",
      "minLength": 2,
      "required": true,
      "maxLength": 80
    },
    "motivation": {
      "name": "motivation",
      "minLength": 1,
      "required": true,
      "maxLength": 40
    },
    "profile": {
      "name": "profile",
      "minLength": 1,
      "required": true,
      "maxLength": 20
    }
  },
  "searchTrip": {
    "token": {
      "name": "token",
      "maxLength": 200
    },
    "originId": {
      "name": "originId",
      "maxLength": 20
    },
    "originLabel": {
      "name": "originLabel",
      "minLength": 2,
      "required": true,
      "maxLength": 120
    },
    "originLat": {
      "name": "originLat",
      "type": "number",
      "step": "any",
      "min": -90,
      "max": 90
    },
    "originLon": {
      "name": "originLon",
      "type": "number",
      "step": "any",
      "min": -180,
      "max": 180
    },
    "macro": {
      "name": "macro",
      "minLength": 1,
      "required": true,
      "maxLength": 30
    },
    "microText": {
      "name": "microText",
      "maxLength": 120
    },
    "teto": {
      "name": "teto",
      "type": "number",
      "step": "any",
      "required": true,
      "min": 300,
      "max": 200000
    },
    "diarias": {
      "name": "diarias",
      "type": "number",
      "step": 1,
      "required": true,
      "min": 1,
      "max": 30
    },
    "motivation": {
      "name": "motivation",
      "minLength": 1,
      "required": true,
      "maxLength": 40
    },
    "profile": {
      "name": "profile",
      "minLength": 1,
      "required": true,
      "maxLength": 20
    },
    "transport": {
      "name": "transport",
      "minLength": 1,
      "required": true,
      "maxLength": 20
    },
    "evRange": {
      "name": "evRange",
      "type": "number",
      "step": "any",
      "required": true,
      "min": 100,
      "max": 800
    },
    "evConsumption": {
      "name": "evConsumption",
      "type": "number",
      "step": "any",
      "required": true,
      "min": 8,
      "max": 30
    }
  },
  "searchHotels": {
    "query": {
      "name": "query",
      "minLength": 2,
      "required": true,
      "maxLength": 80
    }
  },
  "listHotels": {
    "destId": {
      "name": "destId",
      "minLength": 1,
      "required": true,
      "maxLength": 20
    },
    "profile": {
      "name": "profile",
      "minLength": 1,
      "required": true,
      "maxLength": 20
    },
    "pinHotelId": {
      "name": "pinHotelId",
      "type": "number",
      "step": 1
    }
  },
  "requestMoreOptions": {
    "token": {
      "name": "token",
      "maxLength": 200
    },
    "destId": {
      "name": "destId",
      "minLength": 1,
      "required": true,
      "maxLength": 20
    },
    "profile": {
      "name": "profile",
      "minLength": 1,
      "required": true,
      "maxLength": 20
    },
    "note": {
      "name": "note",
      "maxLength": 300
    }
  },
  "listEstablishments": {
    "destId": {
      "name": "destId",
      "minLength": 1,
      "required": true,
      "maxLength": 20
    },
    "ticketBand": {
      "name": "ticketBand",
      "type": "number",
      "step": 1,
      "required": true,
      "min": 0,
      "max": 2
    }
  },
  "registerContact": {
    "token": {
      "name": "token",
      "maxLength": 200
    },
    "hotelId": {
      "name": "hotelId",
      "type": "number",
      "step": 1,
      "required": true,
      "min": 1
    },
    "channel": {
      "name": "channel"
    },
    "checkin": {
      "name": "checkin",
      "maxLength": 10
    },
    "checkout": {
      "name": "checkout",
      "maxLength": 10
    }
  },
  "planRoute": {
    "originText": {
      "name": "originText",
      "maxLength": 160
    },
    "originLat": {
      "name": "originLat",
      "type": "number",
      "step": "any",
      "min": -90,
      "max": 90
    },
    "originLon": {
      "name": "originLon",
      "type": "number",
      "step": "any",
      "min": -180,
      "max": 180
    },
    "destText": {
      "name": "destText",
      "minLength": 2,
      "required": true,
      "maxLength": 160
    },
    "destLat": {
      "name": "destLat",
      "type": "number",
      "step": "any",
      "min": -90,
      "max": 90
    },
    "destLon": {
      "name": "destLon",
      "type": "number",
      "step": "any",
      "min": -180,
      "max": 180
    },
    "mode": {
      "name": "mode"
    }
  },
  "reverseGeocode": {
    "lat": {
      "name": "lat",
      "type": "number",
      "step": "any",
      "required": true,
      "min": -90,
      "max": 90
    },
    "lon": {
      "name": "lon",
      "type": "number",
      "step": "any",
      "required": true,
      "min": -180,
      "max": 180
    }
  },
  "ownerSetup": {
    "password": {
      "name": "password",
      "minLength": 8,
      "required": true,
      "maxLength": 72
    }
  },
  "ownerLogin": {
    "password": {
      "name": "password",
      "minLength": 1,
      "required": true,
      "maxLength": 72
    }
  },
  "ownerData": {
    "token": {
      "name": "token",
      "maxLength": 200
    }
  },
  "ownerSetRecordStatus": {
    "token": {
      "name": "token",
      "maxLength": 200
    },
    "recordId": {
      "name": "recordId",
      "type": "number",
      "step": 1,
      "required": true,
      "min": 1
    },
    "status": {
      "name": "status"
    }
  },
  "ownerSaveApiKeys": {
    "token": {
      "name": "token",
      "maxLength": 200
    },
    "mapbox": {
      "name": "mapbox",
      "maxLength": 400
    },
    "googlePlaces": {
      "name": "googlePlaces",
      "maxLength": 400
    },
    "duffel": {
      "name": "duffel",
      "maxLength": 400
    }
  },
  "refreshPrices": {},
  "savePriceRefresh": {
    "updates": {
      "destId": {
        "name": "destId",
        "maxLength": 20
      },
      "flightPrice": {
        "name": "flightPrice",
        "type": "number",
        "step": "any",
        "min": 0,
        "max": 1000000
      },
      "flightAirline": {
        "name": "flightAirline",
        "maxLength": 60
      },
      "flightStops": {
        "name": "flightStops",
        "type": "number",
        "step": 1,
        "min": 0,
        "max": 5
      },
      "flightDurationH": {
        "name": "flightDurationH",
        "type": "number",
        "step": "any",
        "min": 0,
        "max": 60
      },
      "hotelNight": {
        "name": "hotelNight",
        "type": "number",
        "step": "any",
        "min": 0,
        "max": 100000
      },
      "note": {
        "name": "note",
        "maxLength": 300
      }
    }
  },
  "ownerExportRailway": {
    "token": {
      "name": "token",
      "maxLength": 200
    }
  }
};
