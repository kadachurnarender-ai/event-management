import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import EventService from "../services/event.service";
import type { Event, Registration } from "../types";
import { Typography, Paper, Grid, TextField, Button, Box, Alert, Snackbar, Container } from "@mui/material";

const EventDetails = () => {
    const { id } = useParams();
    const [event, setEvent] = useState<Event | null>(null);
    const [formData, setFormData] = useState({
        userName: "",
        userEmail: "",
        userPhone: ""
    });
    const [message, setMessage] = useState("");
    const [severity, setSeverity] = useState<"success" | "error">("success");
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (id) {
            EventService.getEventById(Number(id)).then(
                (response) => {
                    setEvent(response.data);
                },
                (error) => {
                    console.error("Error fetching event", error);
                }
            );
        }
    }, [id]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setMessage("");

        if (!event || !event.id) return;

        const registration: Registration = {
            eventId: event.id,
            userName: formData.userName,
            userEmail: formData.userEmail,
            userPhone: formData.userPhone
        };

        EventService.registerForEvent(registration).then(
            () => {
                setMessage("Registration successful!");
                setSeverity("success");
                setOpen(true);
                setFormData({ userName: "", userEmail: "", userPhone: "" });
            },
            (error) => {
                const resMessage = error.response?.data?.message || "Registration failed.";
                setMessage(resMessage);
                setSeverity("error");
                setOpen(true);
            }
        );
    };

    if (!event) return <Typography>Loading...</Typography>;

    return (
        <Container maxWidth="md">
            <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
                <Typography variant="h3" gutterBottom>{event.title}</Typography>
                <Grid container spacing={2}>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Typography variant="subtitle1" color="text.secondary">Date & Time</Typography>
                        <Typography variant="body1">{event.date} at {event.time}</Typography>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Typography variant="subtitle1" color="text.secondary">Location</Typography>
                        <Typography variant="body1">{event.location}</Typography>
                    </Grid>
                </Grid>
                <Box sx={{ mt: 3, mb: 3 }}>
                    <Typography variant="body1">{event.description}</Typography>
                </Box>

                <Box sx={{ mt: 4, borderTop: 1, borderColor: 'divider', pt: 3 }}>
                    <Typography variant="h5" gutterBottom>Register for this Event</Typography>
                    <form onSubmit={handleSubmit}>
                        <Grid container spacing={2}>
                            <Grid size={{ xs: 12 }}>
                                <TextField
                                    fullWidth
                                    label="Full Name"
                                    name="userName"
                                    value={formData.userName}
                                    onChange={handleInputChange}
                                    required
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <TextField
                                    fullWidth
                                    label="Email Address"
                                    name="userEmail"
                                    type="email"
                                    value={formData.userEmail}
                                    onChange={handleInputChange}
                                    required
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <TextField
                                    fullWidth
                                    label="Phone Number"
                                    name="userPhone"
                                    value={formData.userPhone}
                                    onChange={handleInputChange}
                                    required
                                />
                            </Grid>
                            <Grid size={{ xs: 12 }}>
                                <Button type="submit" variant="contained" size="large">
                                    Register Now
                                </Button>
                            </Grid>
                        </Grid>
                    </form>
                </Box>
            </Paper>
            <Snackbar open={open} autoHideDuration={6000} onClose={() => setOpen(false)}>
                <Alert onClose={() => setOpen(false)} severity={severity} sx={{ width: '100%' }}>
                    {message}
                </Alert>
            </Snackbar>
        </Container>
    );
};

export default EventDetails;
