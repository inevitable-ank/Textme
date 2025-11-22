import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';

export default function HomeScreen() {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);

  // Mock data - will be replaced with real data later
  const mockPosts = [
    {
      id: '1',
      content: 'Just discovered this amazing coffee shop nearby! The vibe is incredible ☕',
      distance: '0.5 km',
      time: '2m ago',
      upvotes: 12,
      downvotes: 1,
      comments: 3,
    },
    {
      id: '2',
      content: 'Anyone know what\'s happening at the park? Saw a lot of people gathering there.',
      distance: '1.2 km',
      time: '15m ago',
      upvotes: 8,
      downvotes: 0,
      comments: 5,
    },
    {
      id: '3',
      content: 'The sunset today was absolutely breathtaking! 🌅',
      distance: '0.8 km',
      time: '1h ago',
      upvotes: 24,
      downvotes: 2,
      comments: 7,
    },
  ];

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate refresh
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <View className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <Text className="text-2xl font-bold text-gray-900 dark:text-white">
              Nearby
            </Text>
            <View className="flex-row items-center mt-1">
              <Ionicons name="location" size={14} color="#6366f1" />
              <Text className="text-sm text-gray-600 dark:text-gray-400 ml-1">
                Within 2 km
              </Text>
            </View>
          </View>
          <TouchableOpacity
            className="bg-indigo-100 dark:bg-indigo-900 px-4 py-2 rounded-full flex-row items-center"
            onPress={() => router.push('/(modals)/settings')}
          >
            <Ionicons name="settings-outline" size={18} color="#6366f1" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Feed */}
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View className="px-4 py-4">
          {mockPosts.map((post, index) => (
            <TouchableOpacity
              key={post.id}
              className={`bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 ${index !== mockPosts.length - 1 ? 'mb-4' : ''}`}
              activeOpacity={0.7}
              onPress={() => router.push(`/(tabs)/post/${post.id}` as any)}
            >
              {/* Post Content */}
              <Text className="text-gray-900 dark:text-white text-base leading-6 mb-3">
                {post.content}
              </Text>

              {/* Post Meta */}
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <View className="flex-row items-center mr-4">
                    <Ionicons name="location-outline" size={14} color="#9ca3af" />
                    <Text className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                      {post.distance}
                    </Text>
                  </View>
                  <Text className="text-xs text-gray-500 dark:text-gray-400">
                    {post.time}
                  </Text>
                </View>
              </View>

              {/* Actions */}
              <View className="flex-row items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                <TouchableOpacity className="flex-row items-center">
                  <View className="bg-green-100 dark:bg-green-900 p-2 rounded-full mr-2">
                    <Ionicons name="arrow-up" size={18} color="#10b981" />
                  </View>
                  <Text className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {post.upvotes}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity className="flex-row items-center">
                  <View className="bg-red-100 dark:bg-red-900 p-2 rounded-full mr-2">
                    <Ionicons name="arrow-down" size={18} color="#ef4444" />
                  </View>
                  <Text className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {post.downvotes}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity className="flex-row items-center">
                  <View className="bg-blue-100 dark:bg-blue-900 p-2 rounded-full mr-2">
                    <Ionicons name="chatbubble-outline" size={18} color="#3b82f6" />
                  </View>
                  <Text className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {post.comments}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity className="flex-row items-center">
                  <View className="bg-gray-100 dark:bg-gray-700 p-2 rounded-full">
                    <Ionicons name="flag-outline" size={18} color="#6b7280" />
                  </View>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        className="absolute bottom-6 right-6 bg-indigo-600 dark:bg-indigo-500 w-14 h-14 rounded-full items-center justify-center shadow-lg"
        activeOpacity={0.8}
        onPress={() => router.push('/(modals)/create-post')}
      >
        <Ionicons name="add" size={28} color="#ffffff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}
