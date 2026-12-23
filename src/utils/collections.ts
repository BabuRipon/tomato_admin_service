import { getDB } from "../config/db.js";

export const getRestaurantCollection = async () => {
    const db = getDB();
    return db.collection('restaurants')
}

export const getRiderCollection = async () => {
    const db = getDB();
    return db.collection('riders')
}