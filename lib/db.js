import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';

const JSON_DB_PATH = path.join(process.cwd(), 'data', 'db.json');

// Mongoose Schemas definition
const ArtistSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  linkedin: { type: String, required: true },
  bio: { type: String, required: true }
});

const RelicSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  imageSecureUrl: { type: String, required: true }
});

const BookingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  date: { type: String, required: true }, // Format: YYYY-MM-DD
  slots: { type: String, required: true }, // e.g. "1 person", "2 people", "Group (4+)"
  createdAt: { type: Date, default: Date.now }
});

// Avoid model recompilation errors during Next.js hot-reloads
let ArtistModel;
let RelicModel;
let BookingModel;

try {
  ArtistModel = mongoose.model('Artist');
} catch {
  ArtistModel = mongoose.model('Artist', ArtistSchema);
}

try {
  RelicModel = mongoose.model('Relic');
} catch {
  RelicModel = mongoose.model('Relic', RelicSchema);
}

try {
  BookingModel = mongoose.model('Booking');
} catch {
  BookingModel = mongoose.model('Booking', BookingSchema);
}

let isMongoConnected = false;

// Attempt to connect to MongoDB
export async function connectToDatabase() {
  if (isMongoConnected) return true;

  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    console.log('No MONGODB_URI environment variable. Running in local JSON database mode.');
    return false;
  }

  try {
    // Set connection timeout to 3 seconds to avoid blocking the app
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 3000,
      connectTimeoutMS: 3000
    });
    isMongoConnected = true;
    console.log('Successfully connected to MongoDB.');
    return true;
  } catch (error) {
    console.warn('MongoDB connection failed. Falling back to local JSON database mode.', error.message);
    isMongoConnected = false;
    return false;
  }
}

// JSON Database Helper Methods
function readJsonDb() {
  try {
    if (!fs.existsSync(JSON_DB_PATH)) {
      // Create empty db structures if doesn't exist
      const defaultDb = { artist: {}, relics: [], bookings: [] };
      fs.writeFileSync(JSON_DB_PATH, JSON.stringify(defaultDb, null, 2), 'utf-8');
      return defaultDb;
    }
    const rawData = fs.readFileSync(JSON_DB_PATH, 'utf-8');
    return JSON.parse(rawData);
  } catch (error) {
    console.error('Error reading JSON DB file:', error);
    return { artist: {}, relics: [], bookings: [] };
  }
}

function writeJsonDb(data) {
  try {
    fs.writeFileSync(JSON_DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing to JSON DB file:', error);
  }
}

// Global DB CRUD abstraction
export async function getArtist() {
  const isConnected = await connectToDatabase();
  if (isConnected) {
    try {
      const artist = await ArtistModel.findOne();
      if (artist) return artist.toObject();
    } catch (err) {
      console.error('MongoDB read artist error, falling back to JSON:', err.message);
    }
  }
  const db = readJsonDb();
  return db.artist;
}

export async function updateArtist(artistData) {
  const isConnected = await connectToDatabase();
  if (isConnected) {
    try {
      let artist = await ArtistModel.findOne();
      if (!artist) {
        artist = new ArtistModel(artistData);
      } else {
        Object.assign(artist, artistData);
      }
      await artist.save();
      return artist.toObject();
    } catch (err) {
      console.error('MongoDB write artist error, falling back to JSON:', err.message);
    }
  }
  const db = readJsonDb();
  db.artist = { ...db.artist, ...artistData };
  writeJsonDb(db);
  return db.artist;
}

export async function getRelics() {
  const isConnected = await connectToDatabase();
  if (isConnected) {
    try {
      const relics = await RelicModel.find();
      if (relics && relics.length > 0) {
        return relics.map(r => r.toObject());
      }
    } catch (err) {
      console.error('MongoDB read relics error, falling back to JSON:', err.message);
    }
  }
  const db = readJsonDb();
  return db.relics;
}

export async function createRelic(relicData) {
  const isConnected = await connectToDatabase();
  if (isConnected) {
    try {
      const relic = new RelicModel(relicData);
      await relic.save();
      return relic.toObject();
    } catch (err) {
      console.error('MongoDB create relic error, falling back to JSON:', err.message);
    }
  }
  const db = readJsonDb();
  const newRelic = {
    id: `relic-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    ...relicData
  };
  db.relics.push(newRelic);
  writeJsonDb(db);
  return newRelic;
}

export async function updateRelic(id, relicData) {
  const isConnected = await connectToDatabase();
  if (isConnected) {
    try {
      // Try finding by id or MongoDB _id
      let relic = await RelicModel.findById(id);
      if (!relic && mongoose.Types.ObjectId.isValid(id)) {
        relic = await RelicModel.findById(id);
      }
      if (relic) {
        Object.assign(relic, relicData);
        await relic.save();
        return relic.toObject();
      }
    } catch (err) {
      console.error('MongoDB update relic error, falling back to JSON:', err.message);
    }
  }
  const db = readJsonDb();
  const index = db.relics.findIndex(r => r.id === id || r._id === id);
  if (index !== -1) {
    db.relics[index] = { ...db.relics[index], ...relicData };
    writeJsonDb(db);
    return db.relics[index];
  }
  return null;
}

export async function deleteRelic(id) {
  const isConnected = await connectToDatabase();
  if (isConnected) {
    try {
      await RelicModel.findByIdAndDelete(id);
      return true;
    } catch (err) {
      console.error('MongoDB delete relic error, falling back to JSON:', err.message);
    }
  }
  const db = readJsonDb();
  const initialLength = db.relics.length;
  db.relics = db.relics.filter(r => r.id !== id && r._id !== id);
  writeJsonDb(db);
  return db.relics.length < initialLength;
}

export async function getBookings() {
  const isConnected = await connectToDatabase();
  if (isConnected) {
    try {
      const bookings = await BookingModel.find().sort({ date: 1 });
      return bookings.map(b => b.toObject());
    } catch (err) {
      console.error('MongoDB read bookings error, falling back to JSON:', err.message);
    }
  }
  const db = readJsonDb();
  return db.bookings.sort((a, b) => a.date.localeCompare(b.date));
}

export async function createBooking(bookingData) {
  const isConnected = await connectToDatabase();
  if (isConnected) {
    try {
      const booking = new BookingModel(bookingData);
      await booking.save();
      return booking.toObject();
    } catch (err) {
      console.error('MongoDB create booking error, falling back to JSON:', err.message);
    }
  }
  const db = readJsonDb();
  const newBooking = {
    id: `booking-${Date.now()}`,
    createdAt: new Date().toISOString(),
    ...bookingData
  };
  db.bookings.push(newBooking);
  writeJsonDb(db);
  return newBooking;
}

export async function isDateAvailable(dateStr) {
  // We define fully booked as 5 bookings on a single date.
  const isConnected = await connectToDatabase();
  if (isConnected) {
    try {
      const count = await BookingModel.countDocuments({ date: dateStr });
      return count < 5;
    } catch (err) {
      console.error('MongoDB count bookings error, falling back to JSON:', err.message);
    }
  }
  const db = readJsonDb();
  const count = db.bookings.filter(b => b.date === dateStr).length;
  return count < 5;
}
