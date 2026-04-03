import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { NOTIFICATIONS } from '../data/notificationsData';

export default function NotificationScreen() {
  
  // Helper to render the correct tiny icon on top of the avatar
  const renderTypeIcon = (type) => {
    switch (type) {
      case 'like': return <View className="bg-blue-500 p-1 rounded-full border-2 border-white"><Ionicons name="thumbs-up" size={10} color="white" /></View>;
      case 'friend': return <View className="bg-blue-600 p-1 rounded-full border-2 border-white"><Ionicons name="people" size={10} color="white" /></View>;
      case 'group': return <View className="bg-green-500 p-1 rounded-full border-2 border-white"><Ionicons name="apps" size={10} color="white" /></View>;
      case 'comment': return <View className="bg-red-500 p-1 rounded-full border-2 border-white"><MaterialCommunityIcons name="comment" size={10} color="white" /></View>;
      default: return null;
    }
  };

  return (
    <ScrollView className="flex-1 bg-white" showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View className="px-4 py-3 flex-row justify-between items-center">
        <Text className="text-2xl font-bold">Notifications</Text>
        <TouchableOpacity className="bg-gray-200 p-2 rounded-full">
          <Ionicons name="search" size={20} color="black" />
        </TouchableOpacity>
      </View>

      {/* Notifications List */}
      <View>
        {NOTIFICATIONS.map((item) => (
          <TouchableOpacity 
            key={item.id} 
            className={`flex-row items-center px-4 py-3 ${item.unread ? 'bg-blue-50' : 'bg-white'}`}
          >
            {/* Avatar with type icon overlay */}
            <View>
              <Image source={{ uri: item.avatar }} className="w-16 h-16 rounded-full" />
              <View className="absolute bottom-0 right-0">
                {renderTypeIcon(item.type)}
              </View>
            </View>

            {/* Text Content */}
            <View className="flex-1 ml-3">
              <Text className="text-[15px] leading-5">
                <Text className="font-bold">{item.user}</Text> {item.action}
              </Text>
              <Text className="text-gray-500 text-[13px] mt-1">{item.time}</Text>
            </View>

            {/* More Button */}
            <TouchableOpacity className="ml-2">
              <Ionicons name="ellipsis-horizontal" size={20} color="#65676b" />
            </TouchableOpacity>

            {/* Unread Dot */}
            {item.unread && (
              <View className="w-3 h-3 bg-blue-600 rounded-full ml-2" />
            )}
          </TouchableOpacity>
        ))}
      </View>

      <View className="h-20" />
    </ScrollView>
  );
}