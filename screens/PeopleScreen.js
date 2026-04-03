import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Import the separated data
import { FRIEND_REQUESTS, SUGGESTIONS } from '../data/friendsData';

export default function PeopleScreen() {
  return (
    <ScrollView className="flex-1 bg-white" showsVerticalScrollIndicator={false}>
      {/* Header Section */}
      <View className="px-4 py-2 border-b border-gray-200">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-2xl font-bold">Friends</Text>
          <TouchableOpacity className="bg-gray-200 p-2 rounded-full">
            <Ionicons name="search" size={20} color="black" />
          </TouchableOpacity>
        </View>

        <View className="flex-row mb-2">
          <TouchableOpacity className="bg-gray-200 px-4 py-2 rounded-full mr-2">
            <Text className="font-semibold text-[15px]">Suggestions</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-gray-200 px-4 py-2 rounded-full">
            <Text className="font-semibold text-[15px]">Your Friends</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Friend Requests Section */}
      <View className="px-4 pt-4 border-b border-gray-200 pb-2">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-xl font-bold">Friend Requests</Text>
          <TouchableOpacity>
            <Text className="text-blue-600 text-[16px]">See all</Text>
          </TouchableOpacity>
        </View>

        {FRIEND_REQUESTS.map((request) => (
          <View key={request.id} className="flex-row mb-6">
            <Image source={{ uri: request.avatar }} className="w-20 h-20 rounded-full bg-gray-100" />
            <div className="flex-1 ml-3 justify-center">
              <div className="flex-row justify-between items-center">
                <Text className="font-bold text-[17px]">{request.name}</Text>
                <Text className="text-gray-500 text-[13px]">2d</Text>
              </div>
              <Text className="text-gray-500 text-[14px] mb-2">{request.mutualFriends} mutual friends</Text>
              <View className="flex-row">
                <TouchableOpacity className="bg-blue-600 flex-1 py-2 rounded-lg items-center mr-2">
                  <Text className="text-white font-bold text-[15px]">Confirm</Text>
                </TouchableOpacity>
                <TouchableOpacity className="bg-gray-200 flex-1 py-2 rounded-lg items-center">
                  <Text className="text-black font-bold text-[15px]">Delete</Text>
                </TouchableOpacity>
              </View>
            </div>
          </View>
        ))}
      </View>

      {/* People You May Know Section */}
      <View className="px-4 pt-5">
        <Text className="text-xl font-bold mb-4">People You May Know</Text>

        {SUGGESTIONS.map((person) => (
          <View key={person.id} className="flex-row mb-6">
            <Image source={{ uri: person.avatar }} className="w-20 h-20 rounded-full bg-gray-100" />
            <View className="flex-1 ml-3 justify-center">
              <Text className="font-bold text-[17px]">{person.name}</Text>
              <Text className="text-gray-500 text-[14px] mb-2">{person.mutualFriends} mutual friends</Text>
              <View className="flex-row">
                <TouchableOpacity className="bg-blue-600 flex-1 py-2 rounded-lg items-center mr-2">
                  <Text className="text-white font-bold text-[15px]">Add Friend</Text>
                </TouchableOpacity>
                <TouchableOpacity className="bg-gray-200 flex-1 py-2 rounded-lg items-center">
                  <Text className="text-black font-bold text-[15px]">Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </View>
      
      <View className="h-20" />
    </ScrollView>
  );
}