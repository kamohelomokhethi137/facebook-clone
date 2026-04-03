import React from 'react';
import { View, ScrollView, Dimensions } from 'react-native';
import FacebookComposer from '../components/FacebookComposer';
import FacebookStories from '../components/FacebookStories';
import FacebookPost from '../components/FacebookPost';
import { MOCK_POSTS } from '../data/mockPosts';

const { width, height } = Dimensions.get('window');
const isSmallDevice = height < 700;

export default function HomeScreen({ onNavigateToProfile }) {
  const spacing = isSmallDevice ? 2 : 8;
  
  return (
    <View className="flex-1 bg-[#f0f2f5]">
      <ScrollView 
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ 
          paddingBottom: isSmallDevice ? 12 : 24,
        }}
      >
        <FacebookComposer onProfilePress={onNavigateToProfile} />
        <View className={`h-${spacing} bg-[#f0f2f5]`} />
        <FacebookStories />
        <View className={`h-${spacing} bg-[#f0f2f5]`} />
        
        {MOCK_POSTS.map((post, index) => (
          <View key={post.id}>
            <FacebookPost post={post} />
            {index !== MOCK_POSTS.length - 1 && (
              <View className={`h-${spacing} bg-[#f0f2f5]`} />
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}