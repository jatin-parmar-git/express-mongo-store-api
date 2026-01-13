const mongoose = require('mongoose');

const connectionString = 'mongodb+srv://jatinp_db_user:KOuEIE31hX9mdCQ7@expresstaskmanagerapple.yxekqtx.mongodb.net/?appName=ExpressTaskManagerAppLearning';

// mongoose.connect(connectionString)
//     .then(() => console.log('Connected to MongoDB'))
//     .catch((err) => console.error('Could not connect to MongoDB', err));

const connectDB = (url) => {
   return mongoose.connect(url);
};

module.exports = connectDB;