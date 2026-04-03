import React from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function FacebookHeader() {
  return (
    <View className="bg-white pt-12 pb-2 px-4 shadow-sm border-b border-gray-100">
      <View className="flex-row items-center justify-between">
        
       
        <Text 
          className="text-[32px] font-bold text-blue-600"
          style={{ 
            letterSpacing: -1.8, 
            fontFamily: Platform.OS === 'ios' ? 'Arial Hebrew' : 'sans-serif-medium' 
          }}
        >
          facebook
        </Text>

        {/* Right Side Icons */}
        <View className="flex-row items-center gap-2">
          
          {/* Create/Plus Icon */}
          <TouchableOpacity className="w-9 h-9 bg-gray-100 rounded-full items-center justify-center active:bg-gray-200">
            <Ionicons name="add" size={26} color="#1c1e21" />
          </TouchableOpacity>

          {/* Search Icon */}
          <TouchableOpacity className="w-9 h-9 bg-gray-100 rounded-full items-center justify-center active:bg-gray-200">
            <Ionicons name="search" size={20} color="#1c1e21" />
          </TouchableOpacity>

          {/* Menu Icon */}
          <TouchableOpacity className="w-9 h-9 bg-gray-100 rounded-full items-center justify-center active:bg-gray-200">
            <Ionicons name="menu" size={26} color="#1c1e21" />
          </TouchableOpacity>
          
        </View>
      </View>
    </View>
  );
}