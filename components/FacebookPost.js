import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function FacebookPost({ post }) {
  const [liked, setLiked] = useState(false);

  return (
    <View className="bg-white mt-2 pb-3 shadow-sm">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-3">
        <View className="flex-row items-center">
          <Image source={{ uri: post.userAvatar }} className="w-10 h-10 rounded-full bg-gray-200" />
          <View className="ml-3">
            {post.type === 'group' ? (
              <View className="flex-row items-center">
                <Text className="font-bold text-[15px]">{post.groupName}</Text>
                <Text className="text-gray-500 text-[14px]"> is with </Text>
                <Text className="font-semibold text-[14px]">{post.userName}</Text>
              </View>
            ) : (
              <Text className="font-bold text-[16px]">{post.userName}</Text>
            )}
            <View className="flex-row items-center">
              <Text className="text-gray-500 text-[12px]">{post.time}</Text>
              <Text className="text-gray-500 text-[12px] mx-1">•</Text>
              <Ionicons 
                name={post.type === 'ad' ? 'globe-outline' : 'people'} 
                size={12} 
                color="#65676b" 
              />
              {post.type === 'ad' && <Text className="ml-1 text-[12px] text-gray-500 font-semibold">Sponsored</Text>}
            </View>
          </View>
        </View>
        <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={20} color="#65676b" />
        </TouchableOpacity>
      </View>

      {/* Post Body */}
      {post.content && (
        <View className="px-4 pb-3">
          <Text className="text-[15px] leading-5">{post.content}</Text>
        </View>
      )}
      
      {post.postImage && (
        <Image 
          source={{ uri: post.postImage }} 
          className="w-full h-80 bg-gray-100"
          resizeMode="cover"
        />
      )}

      {/* Reactions Section */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-100">
        <View className="flex-row items-center">
          <View className="flex-row items-center">
            <View className="bg-blue-500 w-5 h-5 rounded-full items-center justify-center z-10 border border-white">
              <Ionicons name="thumbs-up" size={10} color="white" />
            </View>
            <View className="bg-red-500 w-5 h-5 rounded-full items-center justify-center -ml-1 border border-white">
              <Ionicons name="heart" size={10} color="white" />
            </View>
          </View>
          <Text className="ml-2 text-gray-500 text-[13px]">{post.likes}K</Text>
        </View>
        <Text className="text-gray-500 text-[13px]">{post.comments} comments • {post.shares} shares</Text>
      </View>

      {/* Action Buttons with Gray Circular Backgrounds */}
      <View className="flex-row items-center justify-around pt-3 px-2">
        <TouchableOpacity 
          onPress={() => setLiked(!liked)}
          className={`flex-row items-center py-2 flex-1 justify-center rounded-full mx-1 ${liked ? 'bg-blue-50' : 'bg-gray-100'}`}
        >
          <Ionicons 
            name={liked ? "thumbs-up" : "thumbs-up-outline"} 
            size={18} 
            color={liked ? "#1877F2" : "#65676b"} 
          />
          {/* <Text className={`ml-2 text-[13px] font-semibold ${liked ? 'text-blue-600' : 'text-gray-600'}`}>
            Like
          </Text> */}
        </TouchableOpacity>

        <TouchableOpacity className="flex-row items-center py-2 flex-1 justify-center bg-gray-100 rounded-full mx-1">
          <MaterialCommunityIcons name="comment-outline" size={18} color="#65676b" />
          {/* <Text className="ml-2 text-[13px] text-gray-600 font-semibold">
            Comment
          </Text> */}
        </TouchableOpacity>

        <TouchableOpacity className="flex-row items-center py-2 flex-1 justify-center bg-gray-100 rounded-full mx-1">
          <MaterialCommunityIcons name="share-outline" size={20} color="#65676b" />
          {/* <Text className="ml-2 text-[13px] text-gray-600 font-semibold">
            Share
          </Text> */}
        </TouchableOpacity>
      </View>
    </View>
  );
}