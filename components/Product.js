import React from "react";
import { View, Text, Image, StyleSheet, Button, TouchableOpacity } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./redux/slices/cartSlice"
const Product = (props) => {
    const item = props.item;
    const dispatch = useDispatch();

    const data = useSelector((state) => {
        return state.cardData
    });

    console.log(data, 'data from store');


    const handleAddToCart = (payload) => {
        dispatch(addItem(payload));

    }

    return (
        <View style={{ alignItems: "center", borderBottomColor: "orange", borderBottomWidth: 1, padding: 20, }}>
            <Text style={{ fontSize: 24, }}>{item.name}</Text>
            <Text style={{ fontSize: 24, }}>{item.color}</Text>
            <Text style={{ fontSize: 24, }}>{item.price}</Text>
            <Image style={{ width: 200, height: 200, }} source={{ uri: item.image }} />
            <TouchableOpacity onPress={() => handleAddToCart(item)}>
                <Text style={{ padding: 10, backgroundColor: "#999", borderRadius: 20 }}>ADD TO CART</Text>
            </TouchableOpacity>
        </View>
    );
};

export default Product;
