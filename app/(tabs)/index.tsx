import { View, Text, ScrollView, TouchableOpacity, RefreshControl, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function HomeScreen() {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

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

  const gradientColors = isDark ? ['#111827', '#111827'] as const : ['#eef2ff', '#f9fafb'] as const;
  // Match Stack background to prevent white flash during navigation transitions
  const fallbackBg = isDark ? '#111827' : '#f9fafb';

  return (
    <View style={{ flex: 1, backgroundColor: fallbackBg }}>
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={{ flex: 1 }}
      >
        <SafeAreaView style={{ flex: 1, backgroundColor: 'transparent' }}>
        {/* Header */}
        <View className="bg-white dark:bg-gray-800 px-4 py-4 shadow-sm">
        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <View className="flex-row items-center mb-1">
              <MaterialCommunityIcons name="radar" size={24} color="#6366f1" style={{ marginRight: 8 }} />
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
              onPress={() => router.push('/(modals)/settings')}
            >
              <MaterialCommunityIcons name="fire" size={24} color="#a855f7" />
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
              onPress={() => router.push(`/post/${post.id}` as any)}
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

      {/* Floating Action Button */}
      <TouchableOpacity
        className="absolute bottom-8 right-6 items-center justify-center"
        activeOpacity={0.85}
        onPress={() => router.push('/(modals)/create-post')}
        style={styles.fabButton}
      >
        <LinearGradient
          colors={['#8b5cf6', '#6366f1', '#3b82f6']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.fabGradient}
        >
          <Ionicons name="chatbubble-outline" size={28} color="#ffffff" />
        </LinearGradient>
      </TouchableOpacity>
        </SafeAreaView>
      </LinearGradient>
    </View>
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
  fabButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  fabGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
