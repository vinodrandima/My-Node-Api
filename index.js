const express = require('express');
const app = express();
const PORT = 3000;

const { provinces, districts, stations, vehicles, pings } = require('./seed.json');

app.use(express.json());

app.get('/', (req, res) => {
    res.send('මගේ පළමු Node.js API එක සාර්ථකයි!');
});

// --- Provinces ---
app.get('/provinces', (req, res) => {
    res.json(provinces);
});

app.get('/provinces/:provinceId', (req, res) => {
    const province = provinces.find(p => p.province_id === parseInt(req.params.provinceId));
    if (province) {
        res.json(province);
    } else {
        res.status(404).json({ message: 'Province not found' });
    }
});

// --- Districts ---
app.get('/districts', (req, res) => {
    res.json(districts);
});

app.get('/districts/:districtId', (req, res) => {
    const district = districts.find(d => d.district_id === parseInt(req.params.districtId));
    if (district) {
        res.json(district);
    } else {
        res.status(404).json({ message: 'District not found' });
    }
});

// --- Stations ---
app.get('/stations', (req, res) => {
    res.json(stations);
});

app.get('/stations/:stationId', (req, res) => {
    const station = stations.find(s => s.station_id === parseInt(req.params.stationId));
    if (station) {
        res.json(station);
    } else {
        res.status(404).json({ message: 'Station not found' });
    }
});

// --- Vehicles ---
app.get('/vehicles', (req, res) => {
    res.json(vehicles);
});

app.get('/vehicles/:vehicleId/pings', (req, res) => {
    const vehiclePings = pings.filter(p => p.vehicle_id === parseInt(req.params.vehicleId));
    res.json(vehiclePings);
});

app.listen(PORT, () => {
    console.log(`Server running at: http://localhost:${PORT}`);
});
