import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { USER_PROFILE, FRIENDS } from '../data/profileData';

const { width } = Dimensions.get('window');

export default function ProfileScreen({ onBack }) {
  return (
    <View className="flex-1 bg-white">
      {/* Sticky Header Bar */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-200 bg-white">
        <View className="flex-row items-center">
          <TouchableOpacity onPress={onBack} className="mr-3">
            <Ionicons name="arrow-back" size={24} color="black" />
          </TouchableOpacity>
          <Text className="text-xl font-bold">{USER_PROFILE.name.split(' ')[0]}</Text>
        </View>
        
        <View className="flex-row items-center gap-2">
          <TouchableOpacity className="bg-gray-100 w-9 h-9 rounded-full items-center justify-center">
            <Ionicons name="search" size={20} color="black" />
          </TouchableOpacity>
          <TouchableOpacity className="bg-gray-100 w-9 h-9 rounded-full items-center justify-center">
            <MaterialCommunityIcons name="menu" size={20} color="black" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Cover & Profile Section */}
        <View className="relative">
          <Image 
            source={{ uri: USER_PROFILE.coverImage }} 
            className="w-full h-48 bg-gray-200" 
          />
          
          {/* Profile Circle - Facebook Style */}
          <View className="absolute bottom-0 left-0 right-0 items-center">
            <View className="items-center justify-center -mb-16">
              {/* White border background */}
              <View className="bg-white rounded-full p-1 shadow-md">
                <Image 
                  source={{ uri: USER_PROFILE.profileImage }} 
                  className="w-32 h-32 rounded-full border-2 border-white" 
                />
              </View>
              
              {/* Camera icon overlay */}
              <TouchableOpacity className="absolute bottom-2 right-2 bg-gray-200 rounded-full p-1.5 border-2 border-white">
                <Ionicons name="camera" size={18} color="#1c1e21" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Profile Info */}
        <View className="px-4 mt-20 items-center">
          <Text className="text-2xl font-bold text-black text-center">{USER_PROFILE.name}</Text>
          <Text className="text-gray-600 text-[15px] mt-1 text-center px-4">
            {USER_PROFILE.bio}
          </Text>
          
          <View className="flex-row items-center mt-2">
            <Text className="font-bold text-black">{USER_PROFILE.friendsCount}</Text>
            <Text className="text-gray-500 ml-1">friends</Text>
          </View>

          {/* Action Buttons */}
          <View className="flex-row gap-2 w-full mt-4">
            <TouchableOpacity className="flex-1 bg-blue-600 h-10 rounded-md flex-row items-center justify-center">
              <Ionicons name="add-circle" size={18} color="white" />
              <Text className="text-white font-semibold ml-2 text-[15px]">Add to story</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 bg-gray-100 h-10 rounded-md flex-row items-center justify-center">
              <MaterialCommunityIcons name="pencil" size={16} color="black" />
              <Text className="text-black font-semibold ml-2 text-[15px]">Edit profile</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-gray-100 w-10 h-10 rounded-md items-center justify-center">
              <Ionicons name="ellipsis-horizontal" size={20} color="black" />
            </TouchableOpacity>
          </View>
        </View>

        <View className="h-[1px] bg-gray-200 mx-4 mt-6" />

        {/* Professional Details Section */}
        <View className="px-4 py-4 gap-y-3">
          <View className="flex-row items-start">
            <Ionicons name="briefcase" size={20} color="#65676b" style={{ marginTop: 2 }} />
            <Text className="ml-3 text-[15px] text-gray-700 flex-1">
              {USER_PROFILE.tagline}
            </Text>
          </View>
          
          <View className="flex-row items-center">
            <FontAwesome5 name="graduation-cap" size={16} color="#65676b" />
            <Text className="ml-3 text-[15px] text-gray-700">
              Studies at <Text className="font-semibold">{USER_PROFILE.education}</Text>
            </Text>
          </View>
          
          <View className="flex-row items-center">
            <Ionicons name="home" size={20} color="#65676b" />
            <Text className="ml-3 text-[15px] text-gray-700">
              Lives in <Text className="font-semibold">{USER_PROFILE.location}</Text>
            </Text>
          </View>
          
          <View className="flex-row items-center">
            <Ionicons name="ellipsis-horizontal-circle" size={20} color="#65676b" />
            <Text className="ml-3 text-[15px] text-gray-700">See your about info</Text>
          </View>
        </View>

        <View className="h-[1px] bg-gray-200 mx-4" />

        {/* Friends Grid Section */}
        <View className="px-4 mt-4 pb-10">
          <View className="flex-row justify-between items-center mb-4">
            <View>
              <Text className="text-lg font-bold">Friends</Text>
              <Text className="text-gray-500 text-sm">{USER_PROFILE.friendsCount} friends</Text>
            </View>
            <TouchableOpacity>
              <Text className="text-blue-600 font-medium">Find Friends</Text>
            </TouchableOpacity>
          </View>

          <View className="flex-row flex-wrap justify-between">
            {FRIENDS.map((friend) => (
              <TouchableOpacity key={friend.id} style={{ width: (width - 48) / 3 }} className="mb-4">
                <Image 
                  source={{ uri: friend.avatar }} 
                  className="w-full aspect-square rounded-lg bg-gray-100" 
                />
                <Text className="font-semibold mt-1 text-[13px] text-center" numberOfLines={1}>
                  {friend.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          
          <TouchableOpacity className="w-full bg-gray-100 py-2.5 rounded-md items-center mt-2">
            <Text className="font-semibold text-gray-700 text-[15px]">See all friends</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}