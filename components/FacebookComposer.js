import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// We accept 'onProfilePress' as a prop from the parent (HomeScreen)
export default function FacebookComposer({ onProfilePress }) {
  return (
    <View className="bg-white px-4 py-3 flex-row items-center border-b border-gray-200">
     
      <TouchableOpacity onPress={onProfilePress} activeOpacity={0.8}>
        <Image 
          source={{ uri: 'https://i.pravatar.cc/300?u=thabiso' }} 
          className="w-10 h-10 rounded-full bg-gray-200"
        />
      </TouchableOpacity>

      {/* Input Area */}
      <TouchableOpacity 
        className="flex-1 h-10 border border-gray-300 rounded-full ml-3 px-4 justify-center"
        activeOpacity={0.7}
      >
        <Text className="text-[16px] text-gray-800">What's on your mind?</Text>
      </TouchableOpacity>

      {/* Photo Icon */}
      <TouchableOpacity className="ml-3 items-center justify-center" activeOpacity={0.7}>
        <Ionicons name="images" size={24} color="#45bd62" />
        <Text className="text-[10px] text-gray-500 font-semibold mt-0.5">Photo</Text>
      </TouchableOpacity>
    </View>
  );
}