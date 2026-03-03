import FavouriteIcon from '@/assets/images/icons/favourite';
import HomeIcon from '@/assets/images/icons/home';
import { BaseColors } from '@/constants/colors';
import { Tabs } from 'expo-router';
import React from 'react';
import { Text } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: BaseColors.highlightDarkest,
        tabBarInactiveTintColor: BaseColors.neutralLightMedium,
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name='index'
        options={{
          title: 'Home',
          tabBarLabel: ({ focused, color, children }) => (
            <Text
              style={{
                marginTop: 6,
                color: focused
                  ? BaseColors.neutralDarkDarkest
                  : BaseColors.neutralDarkLightest,
                fontSize: 12,
                fontFamily: focused ? 'Epilogue_700Bold' : 'Epilogue_500Medium',
              }}
            >
              {children}
            </Text>
          ),
          tabBarIcon: ({ color }) => <HomeIcon size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name='favourites'
        options={{
          title: 'Favourites',
          tabBarLabel: ({ focused, color, children }) => (
            <Text
              style={{
                marginTop: 6,
                color: focused
                  ? BaseColors.neutralDarkDarkest
                  : BaseColors.neutralDarkLightest,
                fontSize: 12,
                fontFamily: focused ? 'Epilogue_700Bold' : 'Epilogue_500Medium',
              }}
            >
              {children}
            </Text>
          ),
          tabBarIcon: ({ color }) => (
            <FavouriteIcon height={20} width={20} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
