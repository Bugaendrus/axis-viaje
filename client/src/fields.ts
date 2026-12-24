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
  loadToursMenus: Record<string, never>;
  loadJpaBase: Record<string, never>;
  trackAccess: Record<string, never>;
  getCatalog: Record<string, never>;
  registerClient: { name: FieldProps; email: FieldProps; whatsapp: FieldProps; homeCity: FieldProps; motivation: FieldProps; profile: FieldProps; password: FieldProps };
  loginClient: { email: FieldProps; password: FieldProps };
  getSession: { token: FieldProps };
  logoutClient: { token: FieldProps };
  ownerRevokeClientSessions: { token: FieldProps; clientId: FieldProps };
  updateClientProfile: { token: FieldProps; name: FieldProps; whatsapp: FieldProps; homeCity: FieldProps; motivation: FieldProps; profile: FieldProps };
  searchTrip: { token: FieldProps; originId: FieldProps; originLabel: FieldProps; originLat: FieldProps; originLon: FieldProps; macro: FieldProps; microText: FieldProps; pickedText: FieldProps; teto: FieldProps; diarias: FieldProps; motivation: FieldProps; profile: FieldProps; transport: FieldProps; evRange: FieldProps; evConsumption: FieldProps; people: FieldProps };
  searchHotels: { query: FieldProps };
  listHotels: { destId: FieldProps; profile: FieldProps; pinHotelId: FieldProps };
  requestMoreOptions: { token: FieldProps; destId: FieldProps; profile: FieldProps; note: FieldProps };
  listEstablishments: { destId: FieldProps; ticketBand: FieldProps };
  listTours: { destId: FieldProps; ticketBand: FieldProps };
  registerContact: { token: FieldProps; hotelId: FieldProps; channel: FieldProps; checkin: FieldProps; checkout: FieldProps };
  registerTourContact: { token: FieldProps; tourId: FieldProps; channel: FieldProps; date: FieldProps; people: FieldProps };
  registerTableReservation: { token: FieldProps; establishmentId: FieldProps; channel: FieldProps; date: FieldProps; time: FieldProps; people: FieldProps };
  buildItinerary: { destId: FieldProps; nights: FieldProps; motivation: FieldProps; profile: FieldProps; teto: FieldProps; people: FieldProps; hotelId: FieldProps };
  saveItinerary: { token: FieldProps; destId: FieldProps; nights: FieldProps; motivation: FieldProps; profile: FieldProps; teto: FieldProps; totalEstimado: FieldProps; itemsJson: FieldProps };
  planRoute: { originText: FieldProps; originLat: FieldProps; originLon: FieldProps; destText: FieldProps; destLat: FieldProps; destLon: FieldProps; mode: FieldProps };
  reverseGeocode: { lat: FieldProps; lon: FieldProps };
  placeHere: { lat: FieldProps; lon: FieldProps };
  ownerSetup: { password: FieldProps };
  ownerLogin: { password: FieldProps };
  ownerData: { token: FieldProps };
  ownerSaveTour: { token: FieldProps; id: FieldProps; destId: FieldProps; name: FieldProps; tipo: FieldProps; descricao: FieldProps; preco: FieldProps; precoTipo: FieldProps; duracao: FieldProps; horarioSaida: FieldProps; inclui: FieldProps; operadora: FieldProps; site: FieldProps; whats: FieldProps; tel: FieldProps; email: FieldProps; voucher: FieldProps; parceiro: FieldProps; rExt: FieldProps; nAval: FieldProps; fonteNota: FieldProps; fluxo: FieldProps; pq: FieldProps; fonte: FieldProps; fonteUrl: FieldProps; mediaText: FieldProps; ativo: FieldProps };
  ownerSaveMedia: { token: FieldProps; kind: FieldProps; id: FieldProps; mediaText: FieldProps };
  ownerDeleteTour: { token: FieldProps; id: FieldProps };
  ownerSaveEstablishment: { token: FieldProps; id: FieldProps; destId: FieldProps; name: FieldProps; tipo: FieldProps; rExt: FieldProps; nAval: FieldProps; fonteNota: FieldProps; ticket: FieldProps; parceiro: FieldProps; voucher: FieldProps; fluxo: FieldProps; pq: FieldProps; site: FieldProps; whats: FieldProps; tel: FieldProps; email: FieldProps; endereco: FieldProps; lat: FieldProps; lon: FieldProps; cardapioFonte: FieldProps; cardapioUrl: FieldProps; mediaText: FieldProps };
  loadPernambucoBase: Record<string, never>;
  loadAlagoasBase: Record<string, never>;
  suggestLocalities: { query: FieldProps };
  airportPlaces: { iata: FieldProps; mapsName: FieldProps; lat: FieldProps; lng: FieldProps; category: FieldProps };
  nearbyRestaurants: { lat: FieldProps; lon: FieldProps; placeText: FieldProps; radiusKm: FieldProps; ticketBand: FieldProps };
  ownerDeleteEstablishment: { token: FieldProps; id: FieldProps };
  ownerSaveMenuItem: { token: FieldProps; id: FieldProps; establishmentId: FieldProps; nome: FieldProps; descricao: FieldProps; preco: FieldProps; categoria: FieldProps; ordem: FieldProps };
  ownerDeleteMenuItem: { token: FieldProps; id: FieldProps };
  ownerSetRecordStatus: { token: FieldProps; recordId: FieldProps; status: FieldProps };
  ownerSaveApiKeys: { token: FieldProps; mapbox: FieldProps; googlePlaces: FieldProps; duffel: FieldProps };
  searchFlights: { fromIata: FieldProps; toIata: FieldProps; depart: FieldProps; ret: FieldProps; adults: FieldProps };
  refreshPrices: Record<string, never>;
  ownerRefreshPlacesRatings: { token: FieldProps; limit: FieldProps; force: FieldProps; target: FieldProps };
  savePriceRefresh: { updates: Record<string, FieldProps> };
  ownerExportRailway: { token: FieldProps };
}

export const FIELDS: FieldsMap = {
  "seedCatalog": {},
  "loadToursMenus": {},
  "loadJpaBase": {},
  "loadPernambucoBase": {},
  "loadAlagoasBase": {},
  "suggestLocalities": {
    "query": { "name": "query", "minLength": 2, "maxLength": 80, "required": true }
  },
  "airportPlaces": {
    "iata": { "name": "iata", "minLength": 3, "maxLength": 4, "required": true },
    "mapsName": { "name": "mapsName", "minLength": 2, "maxLength": 80, "required": true },
    "lat": { "name": "lat", "type": "number", "min": -90, "max": 90, "required": true },
    "lng": { "name": "lng", "type": "number", "min": -180, "max": 180, "required": true },
    "category": { "name": "category", "required": true }
  },
  "nearbyRestaurants": {
    "lat": { "name": "lat", "type": "number", "min": -90, "max": 90 },
    "lon": { "name": "lon", "type": "number", "min": -180, "max": 180 },
    "placeText": { "name": "placeText", "maxLength": 160, "required": true },
    "radiusKm": { "name": "radiusKm", "type": "number", "min": 0.5, "max": 50, "required": true },
    "ticketBand": { "name": "ticketBand", "type": "number", "min": 0, "max": 2, "step": 1, "required": true }
  },
  "trackAccess": {},
  "getCatalog": {},
  "registerClient": {
    "name": {
      "name": "name",
      "minLength": 3,
      "maxLength": 120,
      "required": true
    },
    "email": {
      "name": "email",
      "type": "email",
      "maxLength": 160,
      "required": true
    },
    "whatsapp": {
      "name": "whatsapp",
      "minLength": 8,
      "maxLength": 20,
      "required": true
    },
    "homeCity": {
      "name": "homeCity",
      "minLength": 2,
      "maxLength": 80,
      "required": true
    },
    "motivation": {
      "name": "motivation",
      "minLength": 1,
      "maxLength": 40,
      "required": true
    },
    "profile": {
      "name": "profile",
      "minLength": 1,
      "maxLength": 20,
      "required": true
    },
    "password": {
      "name": "password",
      "minLength": 6,
      "maxLength": 72,
      "required": true
    }
  },
  "loginClient": {
    "email": {
      "name": "email",
      "type": "email",
      "maxLength": 160,
      "required": true
    },
    "password": {
      "name": "password",
      "minLength": 1,
      "maxLength": 72,
      "required": true
    }
  },
  "getSession": {
    "token": {
      "name": "token",
      "maxLength": 200,
      "required": true
    }
  },
  "logoutClient": {
    "token": {
      "name": "token",
      "maxLength": 200,
      "required": true
    }
  },
  "updateClientProfile": {
    "token": {
      "name": "token",
      "maxLength": 200,
      "required": true
    },
    "name": {
      "name": "name",
      "minLength": 3,
      "maxLength": 120,
      "required": true
    },
    "whatsapp": {
      "name": "whatsapp",
      "minLength": 8,
      "maxLength": 20,
      "required": true
    },
    "homeCity": {
      "name": "homeCity",
      "minLength": 2,
      "maxLength": 80,
      "required": true
    },
    "motivation": {
      "name": "motivation",
      "minLength": 1,
      "maxLength": 40,
      "required": true
    },
    "profile": {
      "name": "profile",
      "minLength": 1,
      "maxLength": 20,
      "required": true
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
      "maxLength": 120,
      "required": true
    },
    "originLat": {
      "name": "originLat",
      "type": "number",
      "min": -90,
      "max": 90
    },
    "originLon": {
      "name": "originLon",
      "type": "number",
      "min": -180,
      "max": 180
    },
    "macro": {
      "name": "macro",
      "minLength": 1,
      "maxLength": 30,
      "required": true
    },
    "microText": {
      "name": "microText",
      "maxLength": 120,
      "required": true
    },
    "pickedText": {
      "name": "pickedText",
      "maxLength": 120
    },
    "teto": {
      "name": "teto",
      "type": "number",
      "min": 300,
      "max": 200000,
      "required": true
    },
    "diarias": {
      "name": "diarias",
      "type": "number",
      "min": 1,
      "max": 30,
      "step": 1,
      "required": true
    },
    "motivation": {
      "name": "motivation",
      "minLength": 1,
      "maxLength": 40,
      "required": true
    },
    "profile": {
      "name": "profile",
      "minLength": 1,
      "maxLength": 20,
      "required": true
    },
    "transport": {
      "name": "transport",
      "minLength": 1,
      "maxLength": 20,
      "required": true
    },
    "evRange": {
      "name": "evRange",
      "type": "number",
      "min": 100,
      "max": 800,
      "required": true
    },
    "evConsumption": {
      "name": "evConsumption",
      "type": "number",
      "min": 8,
      "max": 30,
      "required": true
    },
    "people": {
      "name": "people",
      "type": "number",
      "min": 1,
      "max": 8,
      "step": 1
    }
  },
  "searchHotels": {
    "query": {
      "name": "query",
      "minLength": 2,
      "maxLength": 80,
      "required": true
    }
  },
  "listHotels": {
    "destId": {
      "name": "destId",
      "minLength": 1,
      "maxLength": 20,
      "required": true
    },
    "profile": {
      "name": "profile",
      "minLength": 1,
      "maxLength": 20,
      "required": true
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
      "maxLength": 20,
      "required": true
    },
    "profile": {
      "name": "profile",
      "minLength": 1,
      "maxLength": 20,
      "required": true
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
      "maxLength": 20,
      "required": true
    },
    "ticketBand": {
      "name": "ticketBand",
      "type": "number",
      "min": 0,
      "max": 2,
      "step": 1,
      "required": true
    }
  },
  "listTours": {
    "destId": {
      "name": "destId",
      "minLength": 1,
      "maxLength": 20,
      "required": true
    },
    "ticketBand": {
      "name": "ticketBand",
      "type": "number",
      "min": 0,
      "max": 2,
      "step": 1,
      "required": true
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
      "min": 0,
      "step": 1,
      "required": true
    },
    "channel": {
      "name": "channel",
      "required": true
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
  "registerTourContact": {
    "token": {
      "name": "token",
      "maxLength": 200
    },
    "tourId": {
      "name": "tourId",
      "type": "number",
      "min": 0,
      "step": 1,
      "required": true
    },
    "channel": {
      "name": "channel",
      "required": true
    },
    "date": {
      "name": "date",
      "maxLength": 10
    },
    "people": {
      "name": "people",
      "type": "number",
      "min": 1,
      "max": 30,
      "step": 1,
      "required": true
    }
  },
  "registerTableReservation": {
    "token": {
      "name": "token",
      "maxLength": 200
    },
    "establishmentId": {
      "name": "establishmentId",
      "type": "number",
      "min": 0,
      "step": 1,
      "required": true
    },
    "channel": {
      "name": "channel",
      "required": true
    },
    "date": {
      "name": "date",
      "minLength": 10,
      "maxLength": 10,
      "required": true
    },
    "time": {
      "name": "time",
      "minLength": 4,
      "maxLength": 5,
      "required": true
    },
    "people": {
      "name": "people",
      "type": "number",
      "min": 1,
      "max": 30,
      "step": 1,
      "required": true
    }
  },
  "buildItinerary": {
    "destId": {
      "name": "destId",
      "minLength": 1,
      "maxLength": 20,
      "required": true
    },
    "nights": {
      "name": "nights",
      "type": "number",
      "min": 1,
      "max": 14,
      "step": 1,
      "required": true
    },
    "motivation": {
      "name": "motivation",
      "minLength": 1,
      "maxLength": 40,
      "required": true
    },
    "profile": {
      "name": "profile",
      "minLength": 1,
      "maxLength": 20,
      "required": true
    },
    "teto": {
      "name": "teto",
      "type": "number",
      "min": 300,
      "max": 200000,
      "required": true
    },
    "people": {
      "name": "people",
      "type": "number",
      "min": 1,
      "max": 10,
      "step": 1,
      "required": true
    },
    "hotelId": {
      "name": "hotelId",
      "type": "number",
      "min": 0,
      "step": 1
    }
  },
  "saveItinerary": {
    "token": {
      "name": "token",
      "maxLength": 200
    },
    "destId": {
      "name": "destId",
      "minLength": 1,
      "maxLength": 20,
      "required": true
    },
    "nights": {
      "name": "nights",
      "type": "number",
      "min": 1,
      "max": 14,
      "step": 1,
      "required": true
    },
    "motivation": {
      "name": "motivation",
      "minLength": 1,
      "maxLength": 40,
      "required": true
    },
    "profile": {
      "name": "profile",
      "minLength": 1,
      "maxLength": 20,
      "required": true
    },
    "teto": {
      "name": "teto",
      "type": "number",
      "min": 300,
      "max": 200000,
      "required": true
    },
    "totalEstimado": {
      "name": "totalEstimado",
      "type": "number",
      "min": 0,
      "max": 1000000
    },
    "itemsJson": {
      "name": "itemsJson",
      "minLength": 2,
      "maxLength": 20000,
      "required": true
    }
  },
  "planRoute": {
    "originText": {
      "name": "originText",
      "maxLength": 160,
      "required": true
    },
    "originLat": {
      "name": "originLat",
      "type": "number",
      "min": -90,
      "max": 90
    },
    "originLon": {
      "name": "originLon",
      "type": "number",
      "min": -180,
      "max": 180
    },
    "destText": {
      "name": "destText",
      "minLength": 2,
      "maxLength": 160,
      "required": true
    },
    "destLat": {
      "name": "destLat",
      "type": "number",
      "min": -90,
      "max": 90
    },
    "destLon": {
      "name": "destLon",
      "type": "number",
      "min": -180,
      "max": 180
    },
    "mode": {
      "name": "mode",
      "required": true
    }
  },
  "reverseGeocode": {
    "lat": {
      "name": "lat",
      "type": "number",
      "min": -90,
      "max": 90,
      "required": true
    },
    "lon": {
      "name": "lon",
      "type": "number",
      "min": -180,
      "max": 180,
      "required": true
    }
  },
  "placeHere": {
    "lat": {
      "name": "lat",
      "type": "number",
      "min": -90,
      "max": 90,
      "required": true
    },
    "lon": {
      "name": "lon",
      "type": "number",
      "min": -180,
      "max": 180,
      "required": true
    }
  },
  "ownerSetup": {
    "password": {
      "name": "password",
      "minLength": 8,
      "maxLength": 72,
      "required": true
    }
  },
  "ownerLogin": {
    "password": {
      "name": "password",
      "minLength": 1,
      "maxLength": 72,
      "required": true
    }
  },
  "ownerData": {
    "token": {
      "name": "token",
      "maxLength": 200,
      "required": true
    }
  },
  "ownerSaveTour": {
    "token": {
      "name": "token",
      "maxLength": 200,
      "required": true
    },
    "id": {
      "name": "id",
      "type": "number",
      "min": 0,
      "step": 1
    },
    "destId": {
      "name": "destId",
      "minLength": 1,
      "maxLength": 20,
      "required": true
    },
    "name": {
      "name": "name",
      "minLength": 3,
      "maxLength": 160,
      "required": true
    },
    "tipo": {
      "name": "tipo",
      "maxLength": 80
    },
    "descricao": {
      "name": "descricao",
      "maxLength": 600
    },
    "preco": {
      "name": "preco",
      "type": "number",
      "min": 0,
      "max": 100000
    },
    "precoTipo": {
      "name": "precoTipo",
      "required": true
    },
    "duracao": {
      "name": "duracao",
      "maxLength": 120
    },
    "horarioSaida": {
      "name": "horarioSaida",
      "maxLength": 160
    },
    "inclui": {
      "name": "inclui",
      "maxLength": 600
    },
    "operadora": {
      "name": "operadora",
      "maxLength": 120
    },
    "site": {
      "name": "site",
      "maxLength": 400
    },
    "whats": {
      "name": "whats",
      "maxLength": 20
    },
    "tel": {
      "name": "tel",
      "maxLength": 30
    },
    "email": {
      "name": "email",
      "maxLength": 160
    },
    "voucher": {
      "name": "voucher",
      "maxLength": 60
    },
    "parceiro": {
      "name": "parceiro",
      "required": true
    },
    "rExt": {
      "name": "rExt",
      "type": "number",
      "min": 0,
      "max": 5
    },
    "nAval": {
      "name": "nAval",
      "type": "number",
      "min": 0,
      "max": 1000000,
      "step": 1
    },
    "fonteNota": {
      "name": "fonteNota",
      "maxLength": 200
    },
    "fluxo": {
      "name": "fluxo",
      "type": "number",
      "min": 0,
      "max": 10
    },
    "pq": {
      "name": "pq",
      "maxLength": 600
    },
    "fonte": {
      "name": "fonte",
      "maxLength": 200
    },
    "fonteUrl": {
      "name": "fonteUrl",
      "maxLength": 400
    },
    "mediaText": {
      "name": "mediaText",
      "maxLength": 4000,
      "required": true
    },
    "ativo": {
      "name": "ativo",
      "required": true
    }
  },
  "ownerSaveMedia": {
    "token": {
      "name": "token",
      "maxLength": 200,
      "required": true
    },
    "kind": {
      "name": "kind",
      "required": true
    },
    "id": {
      "name": "id",
      "minLength": 1,
      "maxLength": 40,
      "required": true
    },
    "mediaText": {
      "name": "mediaText",
      "maxLength": 4000,
      "required": true
    }
  },
  "ownerRevokeClientSessions": {
    "token": {
      "name": "token",
      "maxLength": 200,
      "required": true
    },
    "clientId": {
      "name": "clientId",
      "type": "number",
      "min": 1,
      "step": 1,
      "required": true
    }
  },
  "ownerDeleteTour": {
    "token": {
      "name": "token",
      "maxLength": 200,
      "required": true
    },
    "id": {
      "name": "id",
      "type": "number",
      "min": 0,
      "step": 1,
      "required": true
    }
  },
  "ownerSaveEstablishment": {
    "token": {
      "name": "token",
      "maxLength": 200,
      "required": true
    },
    "id": {
      "name": "id",
      "type": "number",
      "min": 0,
      "step": 1
    },
    "destId": {
      "name": "destId",
      "minLength": 1,
      "maxLength": 20,
      "required": true
    },
    "name": {
      "name": "name",
      "minLength": 2,
      "maxLength": 160,
      "required": true
    },
    "tipo": {
      "name": "tipo",
      "maxLength": 100
    },
    "rExt": {
      "name": "rExt",
      "type": "number",
      "min": 0,
      "max": 5
    },
    "nAval": {
      "name": "nAval",
      "type": "number",
      "min": 0,
      "max": 1000000,
      "step": 1
    },
    "fonteNota": {
      "name": "fonteNota",
      "maxLength": 120
    },
    "ticket": {
      "name": "ticket",
      "type": "number",
      "min": 0,
      "max": 10000
    },
    "parceiro": {
      "name": "parceiro",
      "required": true
    },
    "voucher": {
      "name": "voucher",
      "maxLength": 60
    },
    "fluxo": {
      "name": "fluxo",
      "type": "number",
      "min": 0,
      "max": 10
    },
    "pq": {
      "name": "pq",
      "maxLength": 800
    },
    "site": {
      "name": "site",
      "maxLength": 400
    },
    "whats": {
      "name": "whats",
      "maxLength": 20
    },
    "tel": {
      "name": "tel",
      "maxLength": 30
    },
    "email": {
      "name": "email",
      "maxLength": 160
    },
    "endereco": {
      "name": "endereco",
      "maxLength": 240
    },
    "lat": {
      "name": "lat",
      "type": "number",
      "min": -90,
      "max": 90
    },
    "lon": {
      "name": "lon",
      "type": "number",
      "min": -180,
      "max": 180
    },
    "cardapioFonte": {
      "name": "cardapioFonte",
      "maxLength": 300
    },
    "cardapioUrl": {
      "name": "cardapioUrl",
      "maxLength": 400
    },
    "mediaText": {
      "name": "mediaText",
      "maxLength": 4000,
      "required": true
    }
  },
  "ownerDeleteEstablishment": {
    "token": {
      "name": "token",
      "maxLength": 200,
      "required": true
    },
    "id": {
      "name": "id",
      "type": "number",
      "min": 0,
      "step": 1,
      "required": true
    }
  },
  "ownerSaveMenuItem": {
    "token": {
      "name": "token",
      "maxLength": 200,
      "required": true
    },
    "id": {
      "name": "id",
      "type": "number",
      "min": 0,
      "step": 1
    },
    "establishmentId": {
      "name": "establishmentId",
      "type": "number",
      "min": 0,
      "step": 1,
      "required": true
    },
    "nome": {
      "name": "nome",
      "minLength": 2,
      "maxLength": 160,
      "required": true
    },
    "descricao": {
      "name": "descricao",
      "maxLength": 400
    },
    "preco": {
      "name": "preco",
      "type": "number",
      "min": 0,
      "max": 10000
    },
    "categoria": {
      "name": "categoria",
      "maxLength": 60
    },
    "ordem": {
      "name": "ordem",
      "type": "number",
      "min": 0,
      "max": 999,
      "step": 1,
      "required": true
    }
  },
  "ownerDeleteMenuItem": {
    "token": {
      "name": "token",
      "maxLength": 200,
      "required": true
    },
    "id": {
      "name": "id",
      "type": "number",
      "min": 0,
      "step": 1,
      "required": true
    }
  },
  "ownerSetRecordStatus": {
    "token": {
      "name": "token",
      "maxLength": 200,
      "required": true
    },
    "recordId": {
      "name": "recordId",
      "type": "number",
      "min": 0,
      "step": 1,
      "required": true
    },
    "status": {
      "name": "status",
      "required": true
    }
  },
  "ownerSaveApiKeys": {
    "token": {
      "name": "token",
      "maxLength": 200,
      "required": true
    },
    "mapbox": {
      "name": "mapbox",
      "maxLength": 400,
      "required": false
    },
    "googlePlaces": {
      "name": "googlePlaces",
      "maxLength": 400,
      "required": false
    },
    "duffel": {
      "name": "duffel",
      "maxLength": 400,
      "required": false
    }
  },
  "searchFlights": {
    "fromIata": { "name": "fromIata", "minLength": 3, "maxLength": 3, "required": true },
    "toIata": { "name": "toIata", "minLength": 3, "maxLength": 3, "required": true },
    "depart": { "name": "depart", "required": true },
    "ret": { "name": "ret", "required": true },
    "adults": { "name": "adults", "type": "number", "min": 1, "max": 9, "required": true }
  },
  "refreshPrices": {},
  "ownerRefreshPlacesRatings": {
    "token": {
      "name": "token",
      "minLength": 1,
      "maxLength": 200,
      "required": true
    },
    "limit": {
      "name": "limit",
      "type": "number",
      "min": 1,
      "max": 50
    },
    "force": {
      "name": "force",
      "type": "boolean"
    },
    "target": {
      "name": "target",
      "maxLength": 20
    }
  },
  "savePriceRefresh": {
    "updates": {
      "destId": {
        "name": "destId",
        "maxLength": 20,
        "required": true
      },
      "flightPrice": {
        "name": "flightPrice",
        "type": "number",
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
        "min": 0,
        "max": 5,
        "step": 1
      },
      "flightDurationH": {
        "name": "flightDurationH",
        "type": "number",
        "min": 0,
        "max": 60
      },
      "hotelNight": {
        "name": "hotelNight",
        "type": "number",
        "min": 0,
        "max": 100000
      },
      "hotelNightAlta": {
        "name": "hotelNightAlta",
        "type": "number",
        "min": 0,
        "max": 100000
      },
      "hotelNightAltaNote": {
        "name": "hotelNightAltaNote",
        "maxLength": 300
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
      "maxLength": 200,
      "required": true
    }
  }
};
