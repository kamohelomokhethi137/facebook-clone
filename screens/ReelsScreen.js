import React, { useRef, useState } from 'react';
import { View, Text, FlatList, Dimensions, Image, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Video } from 'expo-av'; 
import { REELS } from '../data/reelsData';

const { width, height } = Dimensions.get('window');
const REEL_HEIGHT = height - 110;

export default function ReelsScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const renderItem = ({ item, index }) => (
    <View style={{ width, height: REEL_HEIGHT }} className="bg-black relative overflow-hidden">
      
      {/* Video - Controlled by currentIndex */}
      <Video
        source={{ uri: item.videoUrl }}
        style={{ position: 'absolute', top: 0, left: 0, bottom: 0, right: 0 }}
        resizeMode="cover"
        shouldPlay={currentIndex === index}
        isLooping
        isMuted={true} // Set to true for easier testing on Web/Chrome
      />

      {/* Subtle Overlay for better text readability */}
      <View className="absolute inset-0 bg-black/20" />

     
      <View className="absolute right-4 bottom-28 items-center gap-y-6">
        <TouchableOpacity className="items-center">
          <Ionicons name="thumbs-up" size={30} color="white" />
          <Text className="text-white text-[12px] font-bold mt-1 shadow-sm">{item.likes}</Text>
        </TouchableOpacity>

        <TouchableOpacity className="items-center">
          <MaterialCommunityIcons name="comment-processing" size={30} color="white" />
          <Text className="text-white text-[12px] font-bold mt-1 shadow-sm">{item.comments}</Text>
        </TouchableOpacity>

        <TouchableOpacity className="items-center">
          <Ionicons name="share-social" size={30} color="white" />
          <Text className="text-white text-[12px] font-bold mt-1 shadow-sm">{item.shares}</Text>
        </TouchableOpacity>

        <TouchableOpacity className="mt-2">
          <Ionicons name="ellipsis-horizontal" size={24} color="white" />
        </TouchableOpacity>
      </View>

     
      <View className="absolute bottom-8 left-4 right-20">
        <View className="flex-row items-center mb-3">
          <Image 
            source={{ uri: item.avatar }} 
            className="w-9 h-9 rounded-full border border-white" 
          />
          <Text className="text-white font-bold ml-2 text-[15px] shadow-md">
            {item.user}
          </Text>
          <TouchableOpacity className="ml-3 border border-white px-2 py-0.5 rounded bg-black/30">
            <Text className="text-white text-[11px] font-bold">Follow</Text>
          </TouchableOpacity>
        </View>
        
        <Text 
          className="text-white text-[14px] leading-5 font-medium pr-4 shadow-sm" 
          numberOfLines={3}
        >
          {item.description}
        </Text>
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-black">
      <FlatList
        data={REELS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={REEL_HEIGHT}
        snapToAlignment="start"
        decelerationRate="fast"
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{
          itemVisiblePercentThreshold: 80,
        }}
      />
    </View>
  );
}