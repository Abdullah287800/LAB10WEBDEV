const mongoose = require('mongoose');
const app = require('./app');

const uri = process.env.MONGO_URI;
const port = process.env.PORT || 5000;

const databaseConnect = async () => {
  try {
    await mongoose.connect(uri);
    console.log('Successful Connection to MongoDB');

    app.listen(port, '0.0.0.0', () => {
      console.log(`Server running on ${port}`);
    });
  } catch (error) {
    console.log(error);
  }
};

databaseConnect();