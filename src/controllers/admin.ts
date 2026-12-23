import { ObjectId } from "mongodb";
import TryCatch from "../middlewares/TryCatch.js";
import { AuthenticateRequest } from "../middlewares/isAuth.js";
import { getRestaurantCollection, getRiderCollection } from "../utils/collections.js";

export const getPendingRestaurant = TryCatch(async (req, res)=>{
    const Restaurant = await getRestaurantCollection();
    const restaurants = await Restaurant.find({
        isVerified: false
    }).toArray();

    res.status(200).json({
        count: restaurants.length,
        restaurants
    })
})

export const getPendingRider = TryCatch(async (req, res)=>{
    const Rider = await getRiderCollection();
    const riders = await Rider.find({
        isVerified: false
    }).toArray();

    res.status(200).json({
        count: riders.length,
        riders
    })
})

export const verifyRestaurant = TryCatch(async (req, res)=>{
    const {id} = req.params;
    if(typeof id !=='string'){
        return res.status(400).json({
            message: 'invalid restaurant id'
        })
    }
    if(!ObjectId.isValid(id)){
        res.status(400).json({
            message: 'Invalid ObjectId'
        })
    }
    const Restaurant = await getRestaurantCollection();
    const restaurant = await Restaurant.findOneAndUpdate({
        _id: new ObjectId(id)
    },{
        $set:{
            isVerified: true,
            updatedAt: new Date()
        }
    },{
        returnDocument: 'after'
    })

    if(!restaurant){
        return res.status(404).json({
            message: 'Restaurant not found.'
        })
    }

    res.status(200).json({
        message: 'Restaurant verified successfully.',
    })
})

export const verifyRider = TryCatch(async (req, res)=>{
    const {id} = req.params;
    if(typeof id !=='string'){
        return res.status(400).json({
            message: 'invalid rider id'
        })
    }
    if(!ObjectId.isValid(id)){
        res.status(400).json({
            message: 'Invalid ObjectId'
        })
    }
    const Rider = await getRiderCollection();
    const rider = await Rider.findOneAndUpdate({
        _id: new ObjectId(id),
    },{
        $set:{
            isVerified: true,
            updatedAt: new Date()
        }
    },{
        returnDocument: 'after'
    })

    if(!rider){
        return res.status(404).json({
            message: 'Rider not found.'
        })
    }

    res.status(200).json({
        message: 'Rider verified successfully.',
    })
})
