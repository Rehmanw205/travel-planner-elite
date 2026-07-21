import React from 'react';
import { 
  Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button, Grid, Divider, Chip, 
  FormControl, InputLabel, Select, MenuItem, List, ListItem, ListItemText, ListItemSecondaryAction, IconButton, Typography, Box
} from '@mui/material';
import { Delete as DeleteIcon, Add as AddIcon, TravelExplore as TravelIcon } from '@mui/icons-material';

const TripDialog = ({
  open,
  onClose,
  onSubmit,
  formData,
  setFormData,
  activityType,
  setActivityType,
  activityName,
  setActivityName,
  handleAddActivity,
  handleRemoveActivity,
  getActivityIcon
}) => {
  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
      fullWidth 
      slotProps={{
        paper: {
          sx: { 
            borderRadius: 4, 
            boxShadow: '0 25px 50px rgba(0,0,0,0.15)',
            p: 1
          }
        }
      }}
    >
      <DialogTitle sx={{ fontWeight: 800, fontSize: '1.4rem', pb: 1, display: 'flex', alignItems: 'center', gap: 1.5, color: 'primary.main' }}>
        <TravelIcon color="primary" /> Create Travel Itinerary
      </DialogTitle>
      <form onSubmit={onSubmit}>
        <DialogContent sx={{ pt: 2 }}>
          <TextField
            required
            margin="normal"
            label="Where are you going? (Country / City)"
            fullWidth
            value={formData.destination}
            onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
            sx={{ mb: 2, '& .MuiOutlinedInput-root': { borderRadius: 2.5 } }}
          />

          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={6}>
              <TextField
                required
                type="date"
                label="Start Date"
                slotProps={{ inputLabel: { shrink: true } }}
                fullWidth
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5 } }}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                required
                type="date"
                label="End Date"
                slotProps={{ inputLabel: { shrink: true } }}
                fullWidth
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5 } }}
              />
            </Grid>
          </Grid>

          <TextField
            margin="normal"
            label="Estimated Budget ($)"
            type="number"
            fullWidth
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            sx={{ mb: 2, '& .MuiOutlinedInput-root': { borderRadius: 2.5 } }}
          />

          {(!formData.imageUrl || formData.destination === '') && (
            <TextField
              margin="normal"
              label="Image URL"
              fullWidth
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
              sx={{ mb: 2, '& .MuiOutlinedInput-root': { borderRadius: 2.5 } }}
            />
          )}

          <Divider sx={{ my: 3 }}><Chip label="Places to Visit" size="small" sx={{ fontWeight: 700 }} /></Divider>

          <Grid container spacing={1.5} sx={{ mb: 2, alignItems: 'center' }}>
            <Grid item xs={4}>
              <FormControl fullWidth size="small">
                <InputLabel>Type</InputLabel>
                <Select
                  value={activityType}
                  label="Type"
                  onChange={(e) => setActivityType(e.target.value)}
                  sx={{ borderRadius: 2 }}
                >
                  <MenuItem value="Restoran">🍽️ Restaurant</MenuItem>
                  <MenuItem value="Muzey">🏛️ Museum</MenuItem>
                  <MenuItem value="Sərgi">🎨 Exhibition</MenuItem>
                  <MenuItem value="Gəzinti">🌲 Sightseeing</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Place Name"
                fullWidth
                size="small"
                value={activityName}
                onChange={(e) => setActivityName(e.target.value)}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              />
            </Grid>
            <Grid item xs={2}>
              <Button
                variant="contained"
                color="primary"
                onClick={handleAddActivity}
                fullWidth
                sx={{ height: '40px', borderRadius: 2, minWidth: 0, boxShadow: 'none' }}
              >
                <AddIcon />
              </Button>
            </Grid>
          </Grid>

          <List dense sx={{ bgcolor: 'background.default', borderRadius: 3, maxHeight: '160px', overflow: 'auto', p: 1.5, border: '1px solid', borderColor: 'divider' }}>
            {formData.activities.map((act, index) => (
              <ListItem key={index} sx={{ bgcolor: 'background.paper', mb: 1, borderRadius: 2, boxShadow: '0 2px 8px rgba(0,0,0,0.03)', border: '1px solid', borderColor: 'divider' }}>
                {getActivityIcon(act.type)}
                <ListItemText
                  primary={<Typography variant="body2" sx={{ fontWeight: 600 }}>{act.name}</Typography>}
                  secondary={act.type}
                  sx={{ ml: 1.5 }}
                />
                <ListItemSecondaryAction>
                  <IconButton edge="end" color="error" size="small" onClick={() => handleRemoveActivity(index)}>
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
            {formData.activities.length === 0 && (
              <Typography variant="body2" display="block" align="center" sx={{ py: 2, color: 'text.secondary' }}>
                No places added yet.
              </Typography>
            )}
          </List>

          <TextField
            margin="normal"
            label="General Notes"
            fullWidth
            multiline
            rows={2}
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            sx={{ mt: 2, '& .MuiOutlinedInput-root': { borderRadius: 2.5 } }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 1 }}>
          <Button onClick={onClose} color="inherit" sx={{ fontWeight: 600, borderRadius: 2 }}>Cancel</Button>
          <Button 
            type="submit" 
            variant="contained" 
            color="secondary" 
            sx={{ 
              fontWeight: 700, 
              borderRadius: 2.5, 
              px: 4, 
              py: 1,
              boxShadow: '0 8px 20px rgba(156, 39, 176, 0.3)' 
            }}
          >
            Save Itinerary
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default TripDialog;