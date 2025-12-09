import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import Main from "../screens/Main";
import password from "../screens/password"; // exemplo, pode trocar

const Tabs = createBottomTabNavigator();

export function Routes() {
    return (
        <Tabs.Navigator>
            <Tabs.Screen
                name="main"
                component={Main}
                options={{
                    tabBarIcon: ({ focused, size, color }) => {
                        if (focused) {
                            return (
                                <Ionicons
                                    size={size}
                                    color={color}
                                    name="home"
                                ></Ionicons>
                            );
                        }
                        return (
                            <Ionicons
                                size={size}
                                color={color}
                                name="home-outline"
                            ></Ionicons>
                        );
                    }
                }}
            ></Tabs.Screen>

            <Tabs.Screen
                name="password"
                component={password}
                options={{
                    tabBarIcon: ({ focused, size, color }) => {
                        if (focused) {
                            return (
                                <Ionicons
                                    size={size}
                                    color={color}
                                    name="look-closed"
                                ></Ionicons>
                            );
                        }
                        return (
                            <Ionicons
                                size={size}
                                color={color}
                                name="look-closed-outline"
                            ></Ionicons>
                        );
                    }
                }}
            ></Tabs.Screen>
        </Tabs.Navigator>
    );
}
