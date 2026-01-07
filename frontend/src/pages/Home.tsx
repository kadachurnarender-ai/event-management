import { useEffect, useState } from "react";
import EventService from "../services/event.service";
import type { Event } from "../types";
import { Grid, Card, CardContent, Typography, CardActions, Button, Chip } from "@mui/material";
import { Link } from "react-router-dom";
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const Home = () => {
    const [events, setEvents] = useState<Event[]>([]);

    useEffect(() => {
        EventService.getAllEvents().then(
            (response) => {
                setEvents(response.data);
            },
            (error) => {
                console.error("Error fetching events", error);
            }
        );
    }, []);

    return (
        <div>
            <Typography variant="h4" gutterBottom>Upcoming Events</Typography>
            <Grid container spacing={4}>
                {events.map((event) => (
                    <Grid key={event.id} size={{ xs: 12, sm: 6, md: 4 }}>
                        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                            <CardContent sx={{ flexGrow: 1 }}>
                                <Typography gutterBottom variant="h5" component="h2">
                                    {event.title}
                                </Typography>
                                <Typography>
                                    {event.description.substring(0, 100)}...
                                </Typography>
                                <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                    <AccessTimeIcon fontSize="small" color="action" />
                                    <Typography variant="body2" color="text.secondary">
                                        {event.date} at {event.time}
                                    </Typography>
                                </div>
                                <div style={{ marginTop: '5px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                    <LocationOnIcon fontSize="small" color="action" />
                                    <Typography variant="body2" color="text.secondary">
                                        {event.location}
                                    </Typography>
                                </div>
                                <div style={{ marginTop: '10px' }}>
                                    <Chip label={`${event.maxSeats} Seats`} size="small" color="primary" variant="outlined" />
                                </div>
                            </CardContent>
                            <CardActions>
                                <Button size="small" component={Link} to={`/events/${event.id}`}>View Details & Register</Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </div>
    );
};

export default Home;
