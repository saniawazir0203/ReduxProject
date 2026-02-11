import React from "react";
import {View, Text, Image, StyleSheet} from "react-native";
import { useSelector } from "react-redux";

const Header = () =>{
    const cardData = useSelector(state => state.cardData)
  return(
    <View style={styles.container}>
      <Text style={{fontSize:20, textAlign:"right", padding:20, backgroundColor:"#999"}} >
        {cardData?.length || 0}
      </Text>
    </View>
  );
};
const styles=StyleSheet.create({
  container:{
  },
});
export default Header;