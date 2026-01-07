import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import type { RootState } from "../store/store";
import EventService from "../services/event.service";
import type { Event, Registration } from "../types";
import {
    Container, Typography, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
    Dialog, DialogTitle, DialogContent, DialogActions, TextField, IconButton, Box, Collapse
} from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';

const AdminDashboard = () => {
    const { isLoggedIn } = useSelector((state: RootState) => state.auth);
    const [events, setEvents] = useState<Event[]>([]);
    const [openDialog, setOpenDialog] = useState(false);
    const [currentEvent, setCurrentEvent] = useState<Event>({
        title: "", description: "", date: "", time: "", location: "", maxSeats: 0
    });
    const [expandedEventId, setExpandedEventId] = useState<number | null>(null);
    const [registrations, setRegistrations] = useState<{ [key: number]: Registration[] }>({});

    useEffect(() => {
        if (isLoggedIn) {
            loadEvents();
        }
    }, [isLoggedIn]);

    const loadEvents = () => {
        EventService.getAllEvents().then(res => setEvents(res.data));
    };

    const handleOpenDialog = (event?: Event) => {
        if (event) {
            setCurrentEvent(event);
        } else {
            setCurrentEvent({ title: "", description: "", date: "", time: "", location: "", maxSeats: 0 });
        }
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
    };

    const handleSaveEvent = () => {
        if (currentEvent.id) {
            EventService.updateEvent(currentEvent.id, currentEvent).then(() => {
                loadEvents();
                handleCloseDialog();
            });
        } else {
            EventService.createEvent(currentEvent).then(() => {
                loadEvents();
                handleCloseDialog();
            });
        }
    };

    const handleDeleteEvent = (id: number) => {
        if (window.confirm("Are you sure you want to delete this event?")) {
            EventService.deleteEvent(id).then(() => loadEvents());
        }
    };

    const toggleRegistrations = (eventId: number) => {
        if (expandedEventId === eventId) {
            setExpandedEventId(null);
        } else {
            setExpandedEventId(eventId);
            if (!registrations[eventId]) {
                EventService.getRegistrations(eventId).then(res => {
                    setRegistrations(prev => ({ ...prev, [eventId]: res.data }));
                });
            }
        }
    };

    if (!isLoggedIn) {
        return <Navigate to="/login" />;
    }

    return (
        <Container maxWidth="lg" sx={{ mt: 4 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h4">Admin Dashboard</Typography>
                <Button variant="contained" color="primary" onClick={() => handleOpenDialog()}>
                    Add New Event
                </Button>
            </Box>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell />
                            <TableCell>Title</TableCell>
                            <TableCell>Date</TableCell>
                            <TableCell>Location</TableCell>
                            <TableCell>Seats</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {events.map((event) => (
                            <>
                                <TableRow key={event.id}>
                                    <TableCell>
                                        <IconButton size="small" onClick={() => toggleRegistrations(event.id!)}>
                                            {expandedEventId === event.id ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                                        </IconButton>
                                    </TableCell>
                                    <TableCell>{event.title}</TableCell>
                                    <TableCell>{event.date}</TableCell>
                                    <TableCell>{event.location}</TableCell>
                                    <TableCell>{event.maxSeats}</TableCell>
                                    <TableCell align="right">
                                        <IconButton color="primary" onClick={() => handleOpenDialog(event)}>
                                            <EditIcon />
                                        </IconButton>
                                        <IconButton color="secondary" onClick={() => handleDeleteEvent(event.id!)}>
                                            <DeleteIcon />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
                                        <Collapse in={expandedEventId === event.id} timeout="auto" unmountOnExit>
                                            <Box margin={1}>
                                                <Typography variant="h6" gutterBottom component="div">
                                                    Registrations
                                                </Typography>
                                                <Table size="small" aria-label="registrations">
                                                    <TableHead>
                                                        <TableRow>
                                                            <TableCell>Name</TableCell>
                                                            <TableCell>Email</TableCell>
                                                            <TableCell>Phone</TableCell>
                                                        </TableRow>
                                                    </TableHead>
                                                    <TableBody>
                                                        {registrations[event.id!]?.length > 0 ? (
                                                            registrations[event.id!].map((reg) => (
                                                                <TableRow key={reg.id}>
                                                                    <TableCell>{reg.userName}</TableCell>
                                                                    <TableCell>{reg.userEmail}</TableCell>
                                                                    <TableCell>{reg.userPhone}</TableCell>
                                                                </TableRow>
                                                            ))
                                                        ) : (
                                                            <TableRow>
                                                                <TableCell colSpan={3}>No registrations found.</TableCell>
                                                            </TableRow>
                                                        )}
                                                    </TableBody>
                                                </Table>
                                            </Box>
                                        </Collapse>
                                    </TableCell>
                                </TableRow>
                            </>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={openDialog} onClose={handleCloseDialog}>
                <DialogTitle>{currentEvent.id ? 'Edit Event' : 'Add Event'}</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Event Title"
                        fullWidth
                        value={currentEvent.title}
                        onChange={(e) => setCurrentEvent({ ...currentEvent, title: e.target.value })}
                    />
                    <TextField
                        margin="dense"
                        label="Description"
                        fullWidth
                        multiline
                        rows={4}
                        value={currentEvent.description}
                        onChange={(e) => setCurrentEvent({ ...currentEvent, description: e.target.value })}
                    />
                    <TextField
                        margin="dense"
                        label="Date"
                        type="date"
                        fullWidth
                        InputLabelProps={{ shrink: true }}
                        value={currentEvent.date}
                        onChange={(e) => setCurrentEvent({ ...currentEvent, date: e.target.value })}
                    />
                    <TextField
                        margin="dense"
                        label="Time"
                        type="time"
                        fullWidth
                        InputLabelProps={{ shrink: true }}
                        value={currentEvent.time}
                        onChange={(e) => setCurrentEvent({ ...currentEvent, time: e.target.value })}
                    />
                    <TextField
                        margin="dense"
                        label="Location"
                        fullWidth
                        value={currentEvent.location}
                        onChange={(e) => setCurrentEvent({ ...currentEvent, location: e.target.value })}
                    />
                    <TextField
                        margin="dense"
                        label="Max Seats"
                        type="number"
                        fullWidth
                        value={currentEvent.maxSeats}
                        onChange={(e) => setCurrentEvent({ ...currentEvent, maxSeats: Number(e.target.value) })}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog}>Cancel</Button>
                    <Button onClick={handleSaveEvent} variant="contained">Save</Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default AdminDashboard;
