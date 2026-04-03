import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.30; 
const CARD_HEIGHT = 190;

export default function FacebookStories() {
  const stories = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    name: `User ${i + 1}`,
    image: `https://picsum.photos/400/600?random=${i + 1}`,
    count: Math.floor(Math.random() * 3) + 1, // Random number 1, 2, or 3
  }));

  return (
    <View className="bg-white py-3 border-b border-gray-200">
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ 
          paddingHorizontal: 12,
          flexDirection: 'row' 
        }}
      >
        {/* Create Story Card */}
        <TouchableOpacity 
          activeOpacity={0.9}
          style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}
          className="rounded-xl bg-gray-100 overflow-hidden mr-2 border border-gray-200"
        >
          <Image 
            source={{ uri: 'https://i.pravatar.cc/150?u=me' }} 
            style={{ height: '70%', width: '100%' }}
          />
          <View className="flex-1 bg-white items-center justify-center relative">
            <View className="absolute -top-4 bg-blue-600 w-8 h-8 rounded-full border-4 border-white items-center justify-center">
              <Ionicons name="add" size={20} color="white" />
            </View>
            <Text className="text-[11px] font-bold text-gray-800 mt-2">Create story</Text>
          </View>
        </TouchableOpacity>

        {/* Other People's Stories */}
        {stories.map((item) => (
          <TouchableOpacity 
            key={item.id}
            activeOpacity={0.9}
            style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}
            className="rounded-xl mr-2 overflow-hidden relative bg-gray-300"
          >
            <Image 
              source={{ uri: item.image }} 
              className="absolute inset-0 w-full h-full"
              resizeMode="cover"
            />
            
            <View className="absolute inset-0 bg-black/20" />

           
            <View className="absolute top-2 left-2 w-7 h-7 rounded-full bg-blue-600 border-2 border-white items-center justify-center shadow-sm">
              <Text className="text-white text-[12px] font-bold">
                {item.count}
              </Text>
            </View>

            {/* User Name */}
            <View className="absolute bottom-2 left-2 right-2">
              <Text 
                className="text-white text-[12px] font-bold leading-tight"
                numberOfLines={2}
                style={{ 
                  textShadowColor: 'rgba(0, 0, 0, 0.75)', 
                  textShadowOffset: { width: -1, height: 1 }, 
                  textShadowRadius: 6 
                }}
              >
                {item.name}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}