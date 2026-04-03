import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { ACTIVE_FRIENDS, CHATS } from '../data/messagesData';

export default function MessagesScreen() {
  return (
    <ScrollView className="flex-1 bg-white" showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View className="px-4 py-3 flex-row justify-between items-center">
        <Text className="text-2xl font-bold">Messages</Text>
        <View className="flex-row gap-3">
          <TouchableOpacity className="bg-gray-100 p-2 rounded-full">
            <Ionicons name="camera" size={22} color="black" />
          </TouchableOpacity>
          <TouchableOpacity className="bg-gray-100 p-2 rounded-full">
            <Feather name="edit" size={20} color="black" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar */}
      <View className="px-4 mb-4">
        <View className="bg-gray-100 flex-row items-center px-3 py-2 rounded-full">
          <Ionicons name="search" size={18} color="#65676b" />
          <TextInput 
            placeholder="Search" 
            className="ml-2 flex-1 text-[16px]"
            placeholderTextColor="#65676b"
          />
        </View>
      </View>

      {/* Active Friends Horizontal List */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        className="pl-4 mb-6"
      >
        {ACTIVE_FRIENDS.map((friend) => (
          <TouchableOpacity key={friend.id} className="items-center mr-5">
            <View>
              <Image source={{ uri: friend.avatar }} className="w-14 h-14 rounded-full" />
              <View className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
            </View>
            <Text className="text-[12px] mt-1 text-gray-600">{friend.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Chat List */}
      <View className="px-4">
        {CHATS.map((chat) => (
          <TouchableOpacity key={chat.id} className="flex-row items-center mb-5">
            <Image source={{ uri: chat.avatar }} className="w-16 h-16 rounded-full" />
            
            <View className="flex-1 ml-3 justify-center">
              <Text className={`text-[16px] ${chat.unread ? 'font-bold text-black' : 'text-gray-900'}`}>
                {chat.user}
              </Text>
              <View className="flex-row items-center">
                <Text 
                  className={`text-[14px] flex-1 ${chat.unread ? 'font-bold text-black' : 'text-gray-500'}`} 
                  numberOfLines={1}
                >
                  {chat.lastMessage}
                </Text>
                <Text className="text-gray-400 text-[12px] ml-2">· {chat.time}</Text>
              </View>
            </View>

            {chat.unread && (
              <View className="w-3 h-3 bg-blue-600 rounded-full ml-2" />
            )}
          </TouchableOpacity>
        ))}
      </View>

      <View className="h-20" />
    </ScrollView>
  );
}