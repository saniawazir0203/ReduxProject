import React from "react";
import {View, Text, Image, StyleSheet, Button, ScrollView} from "react-native";
import Header from "./components/Header";
import Product from "./components/Product";

const App = () =>{

  const products = [
    {
      name: "Samsung Mobile",
      color:"white",
      price:30000,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4xi1h1mH2tg-23DZO209U_V_AVQBkwTPFfg&s"
    },
    {
      name: "Apple Iphone",
      color:"Black",
      price:130000,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4xi1h1mH2tg-23DZO209U_V_AVQBkwTPFfg&s"

    },
    {
      name: "Nokia Mobile",
      color:"white",
      price:60000,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4xi1h1mH2tg-23DZO209U_V_AVQBkwTPFfg&s"

    },
  ]
  return(
    <View style={styles.container}>
      <Header />
      <ScrollView>
        {products.map((item)=>
        <Product item = {item} /> 
      )}
      </ScrollView>
      
      
    </View>
  );
};
const styles=StyleSheet.create({
  container:{
    flex:1,
  },
});
export default App;