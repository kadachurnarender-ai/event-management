import api from "./api";
import authHeader from "./auth-header.ts";
import type { Event, Registration } from "../types";

const API_URL = "/events";

const getAllEvents = () => {
    return api.get<Event[]>(API_URL);
};

const getEventById = (id: number) => {
    return api.get<Event>(API_URL + `/${id}`);
};

const createEvent = (event: Event) => {
    return api.post(API_URL, event, { headers: authHeader() });
};

const updateEvent = (id: number, event: Event) => {
    return api.put(API_URL + `/${id}`, event, { headers: authHeader() });
};

const deleteEvent = (id: number) => {
    return api.delete(API_URL + `/${id}`, { headers: authHeader() });
};

const registerForEvent = (registration: Registration) => {
    return api.post("/registrations", registration);
};

const getRegistrations = (eventId: number) => {
    return api.get<Registration[]>(`/registrations/${eventId}`, { headers: authHeader() });
};

const EventService = {
    getAllEvents,
    getEventById,
    createEvent,
    updateEvent,
    deleteEvent,
    registerForEvent,
    getRegistrations
};

export default EventService;
