import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, Button, Tabs, Tab, Snackbar, Alert, Fade, Chip, Stack } from '@mui/material';
import {
  Add as AddIcon,
  Search as SearchIcon,
  Restaurant as RestIcon,
  Museum as MuseumIcon,
  TheaterComedy as ExpoIcon,
  Place as PlaceIcon,
  FlightTakeoff as FlightIcon,
  Explore as ExploreIcon,
  BookmarkAdded as BookmarkIcon,
  FilterList as FilterIcon
} from '@mui/icons-material';
import { useAuth } from '../hooks/useAuth';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';

import DestinationCard from '../components/DestinationCard';
import PlaceCard from '../components/PlaceCard';
import TripCard from '../components/TripCard';
import TripDialog from '../components/TripDialog';

function Home() {
  const { user } = useAuth();
  
  // URL Query Parameters ilə Tab idarəetməsi
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');

  const getTabFromParam = (param) => {
    if (param === 'places') return 1;
    if (param === 'trips') return 2;
    return 0; // default destinations
  };

  const getParamFromTab = (index) => {
    if (index === 1) return 'places';
    if (index === 2) return 'trips';
    return 'destinations';
  };

  const currentTab = getTabFromParam(tabParam);

  const handleTabChange = (e, newValue) => {
    setSearchParams({ tab: getParamFromTab(newValue) });
  };

  const [destinations, setDestinations] = useState([]);
  const [places, setPlaces] = useState([]);
  const [myTrips, setMyTrips] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Yeni Filtr State-ləri
  const [selectedCountry, setSelectedCountry] = useState('Bütün ölkələr');
  const [selectedCategory, setSelectedCategory] = useState('Bütün kateqoriyalar');

  const [open, setOpen] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  const [activityType, setActivityType] = useState('Restoran');
  const [activityName, setActivityName] = useState('');

  const [formData, setFormData] = useState({
    destination: '',
    startDate: '',
    endDate: '',
    budget: '',
    notes: '',
    imageUrl: '',
    activities: []
  });

  const fetchInitialData = async () => {
    try {
      const destRes = await api.get('/destinations');
      setDestinations(destRes.data);

      const placesRes = await api.get('/places');
      setPlaces(placesRes.data);

      if (user?.id) {
        const tripsRes = await api.get(`/trips?userId=${user.id}`);
        setMyTrips(tripsRes.data);
      }
    } catch (error) {
      console.error("Məlumatlar yüklənərkən xəta:", error);
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, [user]);

  const handleCloseSnackbar = (event, reason) => {
    if (reason === 'clickaway') return;
    setSnackbar({ ...snackbar, open: false });
  };

  const handleOpenModal = (item = null, isPlace = false) => {
    if (item) {
      if (isPlace) {
        setFormData({
          destination: item.city || '',
          startDate: '',
          endDate: '',
          budget: '',
          notes: item.description || '',
          imageUrl: item.imageUrl || '',
          activities: [{ type: item.category, name: item.name }]
        });
      } else {
        setFormData({
          destination: item.title,
          startDate: '',
          endDate: '',
          budget: '',
          notes: item.description,
          imageUrl: item.imageUrl,
          activities: item.activities || []
        });
      }
    } else {
      setFormData({
        destination: '',
        startDate: '',
        endDate: '',
        budget: '',
        notes: '',
        imageUrl: '',
        activities: []
      });
    }
    setOpen(true);
  };

  const handleAddToPlanAction = async (place) => {
    const matchingTrip = myTrips.find(trip => 
      trip.destination.toLowerCase().includes(place.city.toLowerCase())
    );

    if (matchingTrip) {
      const isAlreadyAdded = matchingTrip.activities?.some(act => act.name === place.name);
      if (isAlreadyAdded) {
        setSnackbar({
          open: true,
          message: `"${place.name}" artıq bu səyahət planınızda mövcuddur!`,
          severity: 'warning'
        });
        return;
      }

      try {
        const updatedActivities = [
          ...(matchingTrip.activities || []),
          { type: place.category, name: place.name }
        ];

        await api.patch(`/trips/${matchingTrip.id}`, { activities: updatedActivities });
        await fetchInitialData();
        setSnackbar({
          open: true,
          message: `"${place.name}" uğurla "${matchingTrip.destination}" planınıza əlavə olundu! 🎯`,
          severity: 'success'
        });
        setSearchParams({ tab: 'trips' });
      } catch (error) {
        console.error("Məkan əlavə edilərkən xəta:", error);
        setSnackbar({
          open: true,
          message: "Məkan əlavə edilərkən xəta baş verdi.",
          severity: 'error'
        });
      }
    } else {
      handleOpenModal(place, true);
    }
  };

  const handleAddActivity = () => {
    if (!activityName.trim()) return;

    setFormData({
      ...formData,
      activities: [...formData.activities, { type: activityType, name: activityName.trim() }]
    });
    setActivityName('');
  };

  const handleRemoveActivity = (indexToRemove) => {
    setFormData({
      ...formData,
      activities: formData.activities.filter((_, index) => index !== indexToRemove)
    });
  };

  const handleSubmitPlan = async (e) => {
    e.preventDefault();
    try {
      const tripData = {
        ...formData,
        userId: user.id,
        imageUrl: formData.imageUrl || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=500&q=80'
      };

      await api.post('/trips', tripData);
      setOpen(false);
      fetchInitialData();
      setSearchParams({ tab: 'trips' });
      setSnackbar({
        open: true,
        message: "Yeni səyahət planınız uğurla yaradıldı! ✈️",
        severity: 'success'
      });
    } catch (error) {
      console.error("Plan yadda saxlanılarkən xəta:", error);
      setSnackbar({
        open: true,
        message: "Plan yadda saxlanılarkən xəta baş verdi.",
        severity: 'error'
      });
    }
  };

  const handleDeleteFromPlan = async (id) => {
    try {
      await api.delete(`/trips/${id}`);
      fetchInitialData();
      setSnackbar({
        open: true,
        message: "Səyahət planı uğurla silindi! 🗑️",
        severity: 'success'
      });
    } catch (error) {
      console.error("Plan silinərkən xəta:", error);
      setSnackbar({
        open: true,
        message: "Plan silinərkən xəta baş verdi.",
        severity: 'error'
      });
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'Restoran': return <RestIcon color="warning" fontSize="small" />;
      case 'Muzey': return <MuseumIcon color="primary" fontSize="small" />;
      case 'Sərgi': return <ExpoIcon color="secondary" fontSize="small" />;
      default: return <PlaceIcon color="action" fontSize="small" />;
    }
  };

  const uniqueCountries = ['Bütün ölkələr', ...new Set([...destinations.map(d => d.title), ...places.map(p => p.city)])];
  const uniqueCategories = ['Bütün kateqoriyalar', ...new Set(places.map(p => p.category))];

  const filteredDestinations = destinations.filter(dest => {
    const matchesSearch = dest.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          dest.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCountry = selectedCountry === 'Bütün ölkələr' || dest.title.toLowerCase().includes(selectedCountry.toLowerCase());
    return matchesSearch && matchesCountry;
  });

  const filteredPlaces = places.filter(place => {
    const matchesSearch = place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          place.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          place.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCountry = selectedCountry === 'Bütün ölkələr' || place.city.toLowerCase().includes(selectedCountry.toLowerCase());
    const matchesCategory = selectedCategory === 'Bütün kateqoriyalar' || place.category === selectedCategory;
    return matchesSearch && matchesCountry && matchesCategory;
  });

  const filteredTrips = myTrips.filter(trip =>
    trip.destination.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
      {/* İMMERSİV HERO BANNER */}
      <Box 
        sx={{ 
          position: 'relative', 
          borderRadius: 6, 
          overflow: 'hidden', 
          mb: 5, 
          p: { xs: 4, md: 7 }, 
          background: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)',
          color: 'white',
          boxShadow: '0 25px 50px rgba(15, 32, 39, 0.3)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 4,
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '-50px',
            right: '-50px',
            width: '250px',
            height: '250px',
            background: 'radial-gradient(circle, rgba(79,195,247,0.2) 0%, rgba(0,0,0,0) 70%)',
            borderRadius: '50%',
            zIndex: 1
          }
        }}
      >
        <Box sx={{ maxWidth: '620px', position: 'relative', zIndex: 2 }}>
          <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, mb: 2, px: 2, py: 0.8, bgcolor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', borderRadius: 10, color: '#4fc3f7' }}>
            <FlightIcon fontSize="small" />
            <Typography variant="caption" sx={{ fontWeight: 800, letterSpacing: 1.5, textTransform: 'uppercase' }}>
              Travel Planner Elite Hub
            </Typography>
          </Box>
          <Typography variant="h3" sx={{ fontWeight: 900, mb: 2, fontSize: { xs: '2.2rem', md: '3rem' }, lineHeight: 1.15, letterSpacing: '-0.5px' }}>
            Dünyanı Kəşf Et & Arzularını Planla 🌍
          </Typography>
          <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.1rem', lineHeight: 1.6 }}>
            Sevimli istiqamətlər seç, spesifik məkanları 1 toxunuşla planına əlavə et və unudulmaz xatirələr yaşa.
          </Typography>
        </Box>
        <Button
          variant="contained"
          size="large"
          startIcon={<AddIcon />}
          onClick={() => handleOpenModal(null, false)}
          sx={{ 
            borderRadius: 3.5, 
            fontWeight: 800, 
            px: 4.5, 
            py: 2,
            bgcolor: '#ff4081',
            boxShadow: '0 12px 30px rgba(255, 64, 129, 0.45)',
            zIndex: 2,
            '&:hover': {
              bgcolor: '#f50057',
              transform: 'translateY(-4px)',
              boxShadow: '0 18px 35px rgba(255, 64, 129, 0.65)'
            },
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        >
          Yeni Plan Yarat
        </Button>
      </Box>

      {/* AXTARIŞ SƏTRİ VƏ FİLTRLƏR */}
      <Box 
        sx={{ 
          display: 'flex', 
          flexDirection: 'column',
          gap: 2.5,
          mb: 4.5, 
          bgcolor: 'background.paper', 
          borderRadius: 4, 
          boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
          border: '1px solid',
          borderColor: 'divider',
          p: 3,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
          <SearchIcon color="primary" sx={{ mr: 2, fontSize: '1.5rem' }} />
          <Box
            component="input"
            type="text"
            placeholder="Ölkə, şəhər, muzey, kafe, restoran və ya məkan axtar..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{
              width: '100%',
              border: 'none',
              outline: 'none',
              bgcolor: 'transparent',
              fontSize: '1.05rem',
              fontFamily: 'inherit',
              color: 'text.primary',
              '&::placeholder': { 
                color: 'text.secondary', 
                opacity: 0.7 
              }
            }}
          />
        </Box>

        {/* ÖLKƏ VƏ KATEQORIYA ÇİPLƏRİ (FİLTRLƏR) */}
        <Box sx={{ borderTop: '1px solid', borderColor: 'divider', pt: 2.5, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Box>
            <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', display: 'flex', alignItems: 'center', gap: 1, mb: 1, textTransform: 'uppercase', letterSpacing: 0.5 }}>
              <FilterIcon fontSize="small" color="primary" /> İstiqamət / Ölkə üzrə:
            </Typography>
            <Stack direction="row" spacing={1} sx={{ overflowX: 'auto', pb: 1, '&::-webkit-scrollbar': { height: '4px' }, '&::-webkit-scrollbar-thumb': { bgcolor: 'divider', borderRadius: '4px' } }}>
              {uniqueCountries.map((country, index) => (
                <Chip
                  key={index}
                  label={country}
                  onClick={() => setSelectedCountry(country)}
                  color={selectedCountry === country ? 'primary' : 'default'}
                  variant={selectedCountry === country ? 'filled' : 'outlined'}
                  sx={{ fontWeight: 700, borderRadius: 2.5, px: 1 }}
                />
              ))}
            </Stack>
          </Box>

          {currentTab === 1 && (
            <Box>
              <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', display: 'flex', alignItems: 'center', gap: 1, mb: 1, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                <FilterIcon fontSize="small" color="secondary" /> Kateqoriya üzrə:
              </Typography>
              <Stack direction="row" spacing={1} sx={{ overflowX: 'auto', pb: 1, '&::-webkit-scrollbar': { height: '4px' }, '&::-webkit-scrollbar-thumb': { bgcolor: 'divider', borderRadius: '4px' } }}>
                {uniqueCategories.map((cat, index) => (
                  <Chip
                    key={index}
                    label={cat}
                    onClick={() => setSelectedCategory(cat)}
                    color={selectedCategory === cat ? 'secondary' : 'default'}
                    variant={selectedCategory === cat ? 'filled' : 'outlined'}
                    sx={{ fontWeight: 700, borderRadius: 2.5, px: 1 }}
                  />
                ))}
              </Stack>
            </Box>
          )}
        </Box>
      </Box>

      {/* CAPSULE-STYLE (SEGMENTED) MODERN TAB MENYU */}
      <Box sx={{ mb: 5, display: 'flex', justifyContent: 'center' }}>
        <Tabs 
          value={currentTab} 
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            bgcolor: 'background.paper',
            p: 1,
            borderRadius: 4,
            boxShadow: '0 8px 30px rgba(0,0,0,0.04)',
            border: '1px solid',
            borderColor: 'divider',
            '& .MuiTabs-indicator': { display: 'none' },
            '& .MuiTab-root': { 
              textTransform: 'none', 
              fontSize: '15px', 
              fontWeight: 700, 
              minHeight: 48, 
              px: 3.5,
              borderRadius: 3,
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              color: 'text.secondary',
              '&.Mui-selected': {
                bgcolor: 'primary.main',
                color: 'white',
                boxShadow: '0 8px 20px rgba(25, 118, 210, 0.35)'
              }
            }
          }}
        >
          <Tab icon={<ExploreIcon sx={{ mr: 1 }} />} iconPosition="start" label="Ölkələr & Şəhərlər" />
          <Tab icon={<PlaceIcon sx={{ mr: 1 }} />} iconPosition="start" label="Maraqlı Məkanlar" />
          <Tab icon={<BookmarkIcon sx={{ mr: 1 }} />} iconPosition="start" label={`Seçdiyim Planlar (${myTrips.length})`} />
        </Tabs>
      </Box>

      {/* TAB 0: ÖLKƏLƏR & ŞƏHƏRLƏR */}
      {currentTab === 0 && (
        <Fade in timeout={400}>
          <Box>
            {filteredDestinations.length === 0 ? (
              <Box sx={{ textAlign: 'center', mt: 4, p: 8, bgcolor: 'background.paper', borderRadius: 5, boxShadow: '0 10px 30px rgba(0,0,0,0.03)', border: '1px dashed', borderColor: 'divider' }}>
                <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 600 }}>Heç bir uyğun istiqamət tapılmadı.</Typography>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, width: '100%' }}>
                {filteredDestinations.map((dest) => (
                  <Box key={dest.id} sx={{ width: '100%', maxWidth: '750px' }}>
                    <DestinationCard
                      dest={dest}
                      getActivityIcon={getActivityIcon}
                      onPlan={(d) => handleOpenModal(d, false)}
                    />
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        </Fade>
      )}

      {/* TAB 1: SPESİFİK MƏKANLAR */}
      {currentTab === 1 && (
        <Fade in timeout={400}>
          <Box>
            {filteredPlaces.length === 0 ? (
              <Box sx={{ textAlign: 'center', mt: 4, p: 8, bgcolor: 'background.paper', borderRadius: 5, boxShadow: '0 10px 30px rgba(0,0,0,0.03)', border: '1px dashed', borderColor: 'divider' }}>
                <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 600 }}>Heç bir spesifik məkan tapılmadı.</Typography>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, width: '100%' }}>
                {filteredPlaces.map((place) => (
                  <Box key={place.id} sx={{ width: '100%', maxWidth: '750px' }}>
                    <PlaceCard
                      place={place}
                      getActivityIcon={getActivityIcon}
                      onAddToPlan={handleAddToPlanAction}
                    />
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        </Fade>
      )}

      {/* TAB 2: MƏNİM PLANLARIM */}
      {currentTab === 2 && (
        <Fade in timeout={400}>
          <Box>
            {filteredTrips.length === 0 ? (
              <Box sx={{ textAlign: 'center', mt: 4, p: 8, bgcolor: 'background.paper', borderRadius: 5, boxShadow: '0 10px 30px rgba(0,0,0,0.03)', border: '1px dashed', borderColor: 'divider' }}>
                <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 600, mb: 2 }}>Hələ planlaşdırılmış marşrut yoxdur.</Typography>
                <Button 
                  variant="outlined" 
                  color="primary" 
                  sx={{ mt: 1, borderRadius: 3, fontWeight: 700, px: 3, py: 1.2 }}
                  onClick={() => setSearchParams({ tab: 'destinations' })}
                >
                  Məkanları kəşf etməyə başla
                </Button>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, width: '100%' }}>
                {filteredTrips.map((trip) => (
                  <Box key={trip.id} sx={{ width: '100%', maxWidth: '750px' }}>
                    <TripCard
                      trip={trip}
                      getActivityIcon={getActivityIcon}
                      onDelete={handleDeleteFromPlan}
                    />
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        </Fade>
      )}

      <TripDialog
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={handleSubmitPlan}
        formData={formData}
        setFormData={setFormData}
        activityType={activityType}
        setActivityType={setActivityType}
        activityName={activityName}
        setActivityName={setActivityName}
        handleAddActivity={handleAddActivity}
        handleRemoveActivity={handleRemoveActivity}
        getActivityIcon={getActivityIcon}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3500}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity={snackbar.severity} 
          variant="filled"
          sx={{ 
            width: '100%', 
            fontWeight: 700, 
            borderRadius: 3.5, 
            boxShadow: '0 15px 35px rgba(0,0,0,0.2)' 
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default Home;