import React from 'react';
import { View, Text, Image, StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  return (
    <View className="flex-1 bg-white items-center justify-center">
      {/* Central Facebook Logo */}
      <View className="items-center justify-center">
        <Image 
          source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Facebook_Logo_%282019%29.png/600px-Facebook_Logo_%282019%29.png' }} 
          className="w-20 h-20"
          resizeMode="contain"
        />
      </View>

      {/* Bottom "from Meta" Branding */}
      <View className="absolute bottom-12 items-center">
        <Text className="text-gray-500 text-[13px] tracking-widest uppercase mb-1">
          from
        </Text>
        <View className="flex-row items-center">
          <Image 
            source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Meta_Platforms_Inc._logo.svg/1280px-Meta_Platforms_Inc._logo.svg.png' }} 
            className="w-24 h-6"
            resizeMode="contain"
          />
        </View>
      </View>
    </View>
  );
}