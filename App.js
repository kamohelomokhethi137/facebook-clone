import React, { useState, useEffect } from 'react';
import "./global.css";
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import HomeScreen from './screens/HomeScreen';
import PeopleScreen from './screens/PeopleScreen';
import NotificationScreen from './screens/NotificationScreen';
import ReelsScreen from './screens/ReelsScreen'; 
import MessagesScreen from './screens/MessagesScreen';
import ProfileScreen from './screens/ProfileScreen'; 
import SplashScreen from './screens/SplashScreen';
import FacebookHeader from './components/FacebookHeader';
import FacebookTabBar from './components/FacebookTabBar';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen onNavigateToProfile={() => setActiveTab('profile')} />;
      case 'friends':
        return <PeopleScreen />;
      case 'notifications':
        return <NotificationScreen />;
      case 'video': 
        return <ReelsScreen />;
      case 'messages':
        return <MessagesScreen />;
      case 'profile': 
        return <ProfileScreen onBack={() => setActiveTab('home')} />;
      default:
        return <HomeScreen />;
    }
  };

  const isVideoTab = activeTab === 'video';
  const isProfileTab = activeTab === 'profile';

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar 
          barStyle={(isVideoTab || isProfileTab) ? "light-content" : "dark-content"} 
          backgroundColor={(isVideoTab || isProfileTab) ? "#000" : "#fff"} 
        />
        
        <SafeAreaView 
          style={{ 
            flex: 1, 
            backgroundColor: (isVideoTab || isProfileTab) ? '#000' : '#fff' 
          }}
        >
          
          {/* 1. Header only shows on Home */}
          {activeTab === 'home' && <FacebookHeader />}

          {/* 2. TAB BAR - Hide completely if on profile screen */}
          {!isProfileTab && (
            <View className={isVideoTab ? "bg-black" : "bg-white"}>
              <FacebookTabBar 
                activeTab={activeTab} 
                onTabPress={(tabId) => setActiveTab(tabId)} 
              />
            </View>
          )}

          {/* 3. Main Content Area */}
          <View className="flex-1">
            {renderContent()}
          </View>

        </SafeAreaView>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}