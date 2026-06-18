const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected ✅');

    // Models register කරන්න
    require('./models/User');
    require('./models/Doctor');
    require('./models/Patient');
    require('./models/Appointment');

    // Routes
    app.use('/api/auth',         require('./routes/auth'));
    app.use('/api/doctors',      require('./routes/doctors'));
    app.use('/api/patients',     require('./routes/patients'));
    app.use('/api/appointments', require('./routes/appointments'));

  })
  .catch(err => console.log(err));

app.listen(5000, () => console.log('Server running on port 5000 🚀'));