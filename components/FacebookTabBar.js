import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';

// Pass activeTab and onTabPress as props from the parent
export default function FacebookTabBar({ activeTab, onTabPress }) {
  const tabs = [
    { id: 'home', icon: 'home', type: Ionicons },
    { id: 'friends', icon: 'people-outline', type: Ionicons },
    { id: 'messages', icon: 'facebook-messenger', type: MaterialCommunityIcons },
    { id: 'video', icon: 'ondemand-video', type: MaterialIcons },
    { id: 'notifications', icon: 'notifications-outline', type: Ionicons },
  ];

  return (
    <View className="flex-row bg-white border-b border-gray-100">
      {tabs.map((tab) => {
        const IconComponent = tab.type;
        const isActive = activeTab === tab.id;

        return (
          <TouchableOpacity
            key={tab.id}
            onPress={() => onTabPress(tab.id)} 
            className={`flex-1 items-center pt-3 pb-2 ${
              isActive ? 'border-b-2 border-blue-600' : 'border-b-2 border-transparent'
            }`}
          >
            <IconComponent
              name={isActive && tab.id === 'home' ? 'home' : tab.icon}
              size={26}
              color={isActive ? '#1877F2' : '#65676b'}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}