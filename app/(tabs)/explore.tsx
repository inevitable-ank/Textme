import { View, Text, ScrollView, TouchableOpacity, RefreshControl, StyleSheet, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';

export default function ExploreScreen() {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data - will be replaced with real data later
  const trendingTopics = [
    { id: '1', title: 'Coffee Shops', icon: '☕', count: 24, color: '#8b5cf6' },
    { id: '2', title: 'Events', icon: '🎉', count: 18, color: '#ec4899' },
    { id: '3', title: 'Food', icon: '🍕', count: 32, color: '#f59e0b' },
    { id: '4', title: 'Sports', icon: '⚽', count: 15, color: '#10b981' },
    { id: '5', title: 'Music', icon: '🎵', count: 21, color: '#3b82f6' },
    { id: '6', title: 'Art', icon: '🎨', count: 12, color: '#a855f7' },
  ];

  const popularPosts = [
    {
      id: '1',
      content: 'Best sunset spot in the city! The view from the hill is absolutely stunning 🌅',
      distance: '0.3 km',
      time: '5m ago',
      upvotes: 45,
      comments: 12,
      category: 'Nature',
    },
    {
      id: '2',
      content: 'Free concert happening at the park tonight! Everyone is welcome 🎸',
      distance: '1.1 km',
      time: '12m ago',
      upvotes: 38,
      comments: 8,
      category: 'Events',
    },
    {
      id: '3',
      content: 'New food truck just arrived! The tacos are incredible 🌮',
      distance: '0.7 km',
      time: '25m ago',
      upvotes: 52,
      comments: 15,
      category: 'Food',
    },
  ];

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-gray-900">
      {/* Content */}
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View className="bg-white dark:bg-gray-800 px-4 py-4 shadow-sm">
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-1">
              <View className="flex-row items-center mb-1">
                <MaterialCommunityIcons name="compass-outline" size={24} color="#6366f1" style={{ marginRight: 8 }} />
                <Text className="text-2xl font-bold text-gray-900 dark:text-white">
                  Explore
                </Text>
              </View>
              <Text className="text-sm text-gray-600 dark:text-gray-400">
                Discover what's happening nearby
              </Text>
            </View>
          </View>

          {/* Search Bar */}
          <View className="flex-row items-center bg-gray-100 dark:bg-gray-700 rounded-2xl px-4 py-2">
            <Ionicons name="search-outline" size={20} color="#9ca3af" style={{ marginRight: 10 }} />
            <TextInput
              placeholder="Search topics, places, events..."
              placeholderTextColor="#9ca3af"
              value={searchQuery}
              onChangeText={setSearchQuery}
              className="flex-1 text-gray-900 dark:text-white text-base"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={20} color="#9ca3af" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Trending Topics */}
        <View className="px-4 py-4">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-lg font-bold text-gray-900 dark:text-white">
              Trending Topics
            </Text>
            <TouchableOpacity>
              <Text className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                See All
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mb-6"
          >
            {trendingTopics.map((topic, index) => (
              <TouchableOpacity
                key={topic.id}
                className={`${index !== trendingTopics.length - 1 ? 'mr-3' : ''}`}
                activeOpacity={0.7}
              >
                <View className="bg-white dark:bg-gray-800 rounded-2xl p-4 items-center min-w-[100px] shadow-sm border border-gray-100 dark:border-gray-700">
                  <Text className="text-3xl mb-2">{topic.icon}</Text>
                  <Text className="text-sm font-semibold text-gray-900 dark:text-white text-center mb-1">
                    {topic.title}
                  </Text>
                  <Text className="text-xs text-gray-500 dark:text-gray-400">
                    {topic.count} posts
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Popular Posts */}
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-lg font-bold text-gray-900 dark:text-white">
              Popular Nearby
            </Text>
            <TouchableOpacity>
              <Text className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                See All
              </Text>
            </TouchableOpacity>
          </View>

          {popularPosts.map((post, index) => (
            <TouchableOpacity
              key={post.id}
              className={`bg-white dark:bg-gray-800 rounded-3xl p-5 shadow-lg border border-gray-100/50 dark:border-gray-700/50 ${index !== popularPosts.length - 1 ? 'mb-4' : 'mb-6'}`}
              activeOpacity={0.7}
              onPress={() => router.push(`/(tabs)/post/${post.id}` as any)}
              style={styles.cardShadow}
            >
              {/* Category Badge */}
              <View className="flex-row items-center mb-3">
                <View className="bg-indigo-100 dark:bg-indigo-900/30 px-3 py-1 rounded-full">
                  <Text className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    {post.category}
                  </Text>
                </View>
              </View>

              {/* Post Content */}
              <Text className="text-gray-900 dark:text-white text-base leading-7 mb-4 font-normal">
                {post.content}
              </Text>

              {/* Post Meta */}
              <View className="flex-row items-center justify-between mb-4">
                <View className="flex-row items-center">
                  <View className="bg-purple-50 dark:bg-purple-900/30 px-3 py-1.5 rounded-full flex-row items-center mr-3">
                    <MaterialCommunityIcons name="map-marker-radius" size={14} color="#a855f7" />
                    <Text className="text-xs font-semibold text-purple-600 dark:text-purple-400 ml-1">
                      {post.distance}
                    </Text>
                  </View>
                  <View className="flex-row items-center">
                    <Ionicons name="time-outline" size={14} color="#9ca3af" />
                    <Text className="text-xs text-gray-500 dark:text-gray-400 ml-1 font-medium">
                      {post.time}
                    </Text>
                  </View>
                </View>
              </View>

              {/* Actions */}
              <View className="flex-row items-center justify-around pt-4 border-t border-gray-100 dark:border-gray-700">
                <TouchableOpacity className="flex-row items-center">
                  <MaterialCommunityIcons name="heart" size={24} color="#ec4899" style={{ marginRight: 8 }} />
                  <Text className="text-base font-bold text-pink-600 dark:text-pink-400">
                    {post.upvotes}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity className="flex-row items-center">
                  <Ionicons name="chatbubble-ellipses-outline" size={24} color="#6366f1" style={{ marginRight: 8 }} />
                  <Text className="text-base font-bold text-indigo-600 dark:text-indigo-400">
                    {post.comments}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity className="flex-row items-center justify-center">
                  <MaterialCommunityIcons name="repeat-variant" size={24} color="#14b8a6" />
                </TouchableOpacity>

                <TouchableOpacity className="flex-row items-center justify-center">
                  <MaterialCommunityIcons name="share-variant" size={24} color="#f59e0b" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  cardShadow: {
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
});
