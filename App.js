import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SplashScreen from "./Screens/SplashScreen";
import SignInScreen from "./Screens/SignInScreen";
import SignUpScreen from "./Screens/SignUpScreen";
import PaymentScreen from "./Screens/PaymentScreen";
import AddressScreen from "./Screens/AddressScreen";
import OrderSummaryScreen from "./Screens/OrderSummaryScreen";
import SuccessScreen from "./Screens/SuccessScreen";
import ProductDetails from "./Contest/Products/ProductDetails";
import BottomTab from "./Tabs/BottomTab";

import { CartProvider } from "./Contest/CartContest";
import { FavouriteProvider } from "./Contest/FavouriteContest";
import { StackScreen } from "react-native-screens";
import AccountDetailsScreen from "./Screens/AccountDetails";
import OrdersScreen from "./Screens/OrdersScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    
      <CartProvider>
        <FavouriteProvider>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>

            {/* AUTH SECTION */}
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="SignIn" component={SignInScreen} />
            <Stack.Screen name="SignUp" component={SignUpScreen} />
            <Stack.Screen name="Payment" component={PaymentScreen}/>
            <Stack.Screen name="Address" component={AddressScreen}/>
            <Stack.Screen name="OrderSummary" component={OrderSummaryScreen}/>
            <Stack.Screen name="Success" component={SuccessScreen}/>
            <Stack.Screen name="ProductDetails" component={ProductDetails}/>
            <Stack.Screen name="AccountDetails" component={AccountDetailsScreen}/>
            <Stack.Screen name="Orders" component={OrdersScreen}/>

            {/* AFTER LOGIN → ALWAYS SHOW TABS */}
            <Stack.Screen name="Home" component={BottomTab} />
          </Stack.Navigator>
        </NavigationContainer>
      </FavouriteProvider>
      </CartProvider>
    
  );
}
