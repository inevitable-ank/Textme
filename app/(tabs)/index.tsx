import { View, Text, ScrollView, TouchableOpacity, RefreshControl, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';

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
    <SafeAreaView className="flex-1 bg-gradient-to-b from-indigo-50 to-gray-50 dark:from-gray-900 dark:to-gray-900">
      {/* Header */}
      <View className="bg-white dark:bg-gray-800 px-4 py-4 shadow-sm">
        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <View className="flex-row items-center mb-1">
              <View className="bg-gradient-to-r from-indigo-500 to-purple-500 p-1.5 rounded-lg mr-2">
                <MaterialCommunityIcons name="radar" size={20} color="#ffffff" />
              </View>
              <Text className="text-2xl font-bold text-gray-900 dark:text-white">
                Nearby
              </Text>
            </View>
            <View className="flex-row items-center mt-1">
              <View className="bg-indigo-100 dark:bg-indigo-900/50 px-2 py-1 rounded-full flex-row items-center">
                <Ionicons name="location-sharp" size={12} color="#6366f1" />
                <Text className="text-xs font-medium text-indigo-600 dark:text-indigo-400 ml-1">
                  Within 2 km
                </Text>
              </View>
            </View>
          </View>
          <View className="flex-row items-center gap-2">
            <TouchableOpacity
              className="bg-indigo-50 dark:bg-indigo-900/30 p-3 rounded-xl"
              onPress={() => router.push('/(modals)/settings')}
            >
              <Ionicons name="options" size={20} color="#6366f1" />
            </TouchableOpacity>
          </View>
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
              className={`bg-white dark:bg-gray-800 rounded-3xl p-5 shadow-lg border border-gray-100/50 dark:border-gray-700/50 ${index !== mockPosts.length - 1 ? 'mb-4' : ''}`}
              activeOpacity={0.7}
              onPress={() => router.push(`/(tabs)/post/${post.id}` as any)}
              style={styles.cardShadow}
            >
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
                <TouchableOpacity className="flex-1 flex-row items-center justify-center">
                  <View className="bg-emerald-50 dark:bg-emerald-900/30 p-2.5 rounded-xl mr-2">
                    <MaterialCommunityIcons name="thumb-up" size={18} color="#10b981" />
                  </View>
                  <Text className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                    {post.upvotes}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity className="flex-1 flex-row items-center justify-center">
                  <View className="bg-rose-50 dark:bg-rose-900/30 p-2.5 rounded-xl mr-2">
                    <MaterialCommunityIcons name="thumb-down" size={18} color="#f43f5e" />
                  </View>
                  <Text className="text-sm font-bold text-rose-600 dark:text-rose-400">
                    {post.downvotes}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity className="flex-1 flex-row items-center justify-center">
                  <View className="bg-blue-50 dark:bg-blue-900/30 p-2.5 rounded-xl mr-2">
                    <MaterialCommunityIcons name="comment-text" size={18} color="#3b82f6" />
                  </View>
                  <Text className="text-sm font-bold text-blue-600 dark:text-blue-400">
                    {post.comments}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity className="flex-row items-center justify-center px-2">
                  <View className="bg-amber-50 dark:bg-amber-900/30 p-2.5 rounded-xl">
                    <MaterialCommunityIcons name="share-variant" size={18} color="#f59e0b" />
                  </View>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        className="absolute bottom-8 right-6 w-16 h-16 rounded-2xl items-center justify-center shadow-2xl"
        activeOpacity={0.85}
        onPress={() => router.push('/(modals)/create-post')}
        style={styles.fabShadow}
      >
        <LinearGradient
          colors={['#8b5cf6', '#6366f1', '#3b82f6']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="w-full h-full rounded-2xl items-center justify-center"
        >
          <MaterialCommunityIcons name="plus-circle" size={32} color="#ffffff" />
        </LinearGradient>
      </TouchableOpacity>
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
  fabShadow: {
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
});
