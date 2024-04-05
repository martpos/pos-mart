import { connect } from "mongoose";

const { URL_MONGO_DB_ATLAS } = process.env;
const URL = URL_MONGO_DB_ATLAS ?? "mongodb://localhost:27017/mart-mvp";

export const connectDB = async () => {
  try {
    const { connection } = await connect(URL);
    if (connection.readyState === 1) {
      return Promise.resolve(true);
    }
  } catch (error) {
    return Promise.reject(false);
  }
};
