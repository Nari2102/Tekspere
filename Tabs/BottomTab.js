import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../Screens/HomeScreen";
import MobilesScreen from "../Screens/MobilesScreen";
import TvsScreen from "../Screens/TvsScreen";
import LaptopsScreen from "../Screens/LaptopsScreen";
import HeadphonesScreen from "../Screens/HeadphonesScreen";
import CamerasScreen from "../Screens/CamerasScreen";
import RefrigeratorsScreen from "../Screens/RefrigeratorsScreen";
import AccountDetailsScreen from "../Screens/AccountDetails";
import OrdersScreen from "../Screens/OrdersScreen";
import FilterScreen from "../Screens/FilterScreen";


import FavouriteScreen from "../Screens/FavouriteScreen";
import CartScreen from "../Screens/CartScreen";
import ProfileScreen from "../Screens/ProfileScreen";
import NotificationScreen from "../Screens/NotificationScreen";

const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();

function HomeStackScreens() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="HomeTabs" component={HomeScreen} />
      <HomeStack.Screen name="Mobiles" component={MobilesScreen} />
      <HomeStack.Screen name="TVs" component={TvsScreen} />
      <HomeStack.Screen name="Laptops" component={LaptopsScreen} />
      <HomeStack.Screen name="Headphones" component={HeadphonesScreen} />
      <HomeStack.Screen name="Cameras" component={CamerasScreen} />
      <HomeStack.Screen name="Refrigerators" component={RefrigeratorsScreen} />
      <HomeStack.Screen name="Account" component={AccountDetailsScreen}/>
      <HomeStack.Screen name="Notifications"component={NotificationScreen}/>
      <HomeStack.Screen name="Orders" component={OrdersScreen}/>
      <HomeStack.Screen name="Filter" component={FilterScreen}/>
    </HomeStack.Navigator>
  );
}

export default function BottomTab() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ size, color }) => {
          let icon = "home-outline";

          if (route.name === "Home") icon = "home-outline";
          else if (route.name === "Favourite") icon = "heart-outline";
          else if (route.name === "Cart") icon = "cart-outline";
          else if (route.name === "Profile") icon = "person-outline";

          return <Ionicons name={icon} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeStackScreens} />
      <Tab.Screen name="Favourite" component={FavouriteScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
